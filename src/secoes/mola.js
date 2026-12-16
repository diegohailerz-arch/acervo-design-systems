/* ---------- Mola: física de mola e curvas em função do tempo, usadas por todas as seções ----------
   Presets de rigidez/amortecimento seguem o d3motion (follow, settle, soft, lead, trail, pop, fade).
   - Mola.criar(x0, preset): mola interativa; .alvo = destino, .passo(dt), .parada()
   - Mola.animar(molas, desenhar): roda requestAnimationFrame até todas pararem
   - Mola.t: curvas puras de p em [0,1] (spring, soft, expo, io) para animação por tempo / GIF quadro a quadro
   - Mola.css(): grava as molas como linear() nas variáveis --mola-* */
(function(){
const PRESETS={follow:[900,50],settle:[280,22],soft:[260,24],lead:[620,36],trail:[190,19],pop:[520,16],fade:[420,32]};

function integrar(s,k,c,dt){const n=Math.max(1,Math.ceil(dt/(1/120))),h=dt/n;for(let i=0;i<n;i++){const f=-k*(s.x-s.t)-c*s.v;s.v+=f*h;s.x+=s.v*h}}

function criar(x0=0,preset="settle"){
  let [k,c]=PRESETS[preset]||preset;const s={x:x0,v:0,t:x0};
  return{get x(){return s.x},get v(){return s.v},get alvo(){return s.t},set alvo(t){s.t=t},
    preset(p){[k,c]=PRESETS[p]||p;return this},fixar(x){s.x=s.t=x;s.v=0},empurrar(v){s.v+=v},
    passo(dt){integrar(s,k,c,dt);return s.x},
    parada(eps=.02){return Math.abs(s.x-s.t)<eps&&Math.abs(s.v)<eps*8}};
}

function animar(molas,desenhar){
  let id=null,last=0;
  const tick=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;molas.forEach(m=>m.passo(dt));
    if(molas.every(m=>m.parada())){molas.forEach(m=>m.fixar(m.alvo));desenhar();id=null;return}
    desenhar();id=requestAnimationFrame(tick)};
  return{iniciar(){if(id===null){last=performance.now();id=requestAnimationFrame(tick)}},parar(){if(id!==null)cancelAnimationFrame(id);id=null},get ativa(){return id!==null}};
}

/* Curvas por tempo (puras, sem estado): mesmo resultado para o mesmo p */
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const sprRaw=p=>1-Math.exp(-6.5*p)*(Math.cos(9.86*p)+(6.5/9.86)*Math.sin(9.86*p));
const t={
  clamp,mix:(a,b,p)=>a+(b-a)*p,seg:(x,a,b)=>clamp((x-a)/(b-a)),
  spring:p=>p<=0?0:p>=1?1:sprRaw(p)/sprRaw(1),
  soft:p=>{const f=q=>1-Math.exp(-7*q)*(1+7*q);return p<=0?0:p>=1?1:f(p)/f(1)},
  expo:p=>p<=0?0:p>=1?1:(1-Math.pow(2,-10*p))/(1-Math.pow(2,-10)),
  io:p=>{p=clamp(p);return p<.5?16*p**5:1-Math.pow(-2*p+2,5)/2},
};
/* Quadros-chave: [[t, valor], ...] com curva entre eles */
t.kf=(x,keys,ease=t.soft)=>{if(x<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++)if(x<=keys[i][0])return t.mix(keys[i-1][1],keys[i][1],ease(t.seg(x,keys[i-1][0],keys[i][0])));return keys[keys.length-1][1]};

/* Resposta ao degrau de um preset (de 0 a 1, partindo do repouso), amostrada como linear() */
function curva(preset){
  const m=criar(0,preset);m.alvo=1;const pts=[0];let tt=0;const dt=1/240;
  while(tt<3){m.passo(dt);tt+=dt;pts.push(m.x);if(tt>.15&&m.parada(.001))break}
  const n=40,out=[];for(let i=0;i<=n;i++){const v=pts[Math.round(i/n*(pts.length-1))];out.push(+v.toFixed(4))}
  out[n]=1;return{css:`linear(${out.join(",")})`,ms:Math.round(tt*1000)};
}
function css(){
  try{if(!CSS.supports("transition-timing-function","linear(0, 1)"))return}catch(e){return}
  const r=document.documentElement.style;
  ["follow","settle","soft","pop","fade"].forEach(p=>{const c=curva(p);r.setProperty(`--mola-${p}`,c.css);r.setProperty(`--mola-${p}-t`,c.ms+"ms")});
}
css();

/* Segmented control com pílula deslizante: bordas com molas lead/trail (estica como borracha).
   Segue o botão com aria-pressed="true". Ignora mudanças durante a gravação quadro a quadro (.ix-demo). */
function segmentado(seg){
  if(seg.querySelector(":scope > .thumb"))return;
  const th=document.createElement("span");th.className="thumb";seg.prepend(th);seg.classList.add("mola");
  const eL=criar(0,"lead"),eR=criar(0,"trail");
  const draw=()=>{th.style.transform=`translateX(${eL.x}px)`;th.style.width=Math.max(8,eR.x-eL.x)+"px"};
  const an=animar([eL,eR],draw);
  const geo=b=>[b.offsetLeft,b.offsetLeft+b.offsetWidth];
  const mover=agora=>{if(seg.closest(".ix-demo"))return;const b=seg.querySelector('button[aria-pressed="true"]');if(!b)return;const[l,r]=geo(b);
    if(agora||matchMedia("(prefers-reduced-motion: reduce)").matches){eL.fixar(l);eR.fixar(r);draw();return}
    const dir=l>eL.x;eL.preset(dir?"trail":"lead");eR.preset(dir?"lead":"trail");eL.alvo=l;eR.alvo=r;an.iniciar()};
  new MutationObserver(()=>mover()).observe(seg,{subtree:true,attributes:true,attributeFilter:["aria-pressed"]});
  requestAnimationFrame(()=>mover(true));
  /* Para demos por tempo: posiciona a pílula entre os botões a e b, com progresso p */
  seg.__pilula=(a,b,p)=>{const bs=seg.querySelectorAll("button"),[l0,r0]=geo(bs[a]),[l1,r1]=geo(bs[b]),pl=t.spring(clamp(p*1.15)),pr=t.spring(clamp(p*.85));
    const dir=l1>l0;eL.fixar(t.mix(l0,l1,dir?pr:pl));eR.fixar(t.mix(r0,r1,dir?pl:pr));draw()};
}

window.Mola={PRESETS,criar,animar,t,curva,css,segmentado,
  reduzir:()=>matchMedia("(prefers-reduced-motion: reduce)").matches};
})();
