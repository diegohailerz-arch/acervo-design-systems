/* ---------- Passagem entre a página inicial e uma seção ----------
   A tela se fecha em blocos na ordem de uma matriz de Bayer 8×8 (pontilhado), mostra o número e o nome da seção em pixel,
   troca a rota por baixo e se abre de novo na mesma ordem. Movimento reduzido: troca direto.
   API: window.acervoPassagem.ir("#rota", "Nome", "05"). Prefixo ps- */
(()=>{
const B8=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
let ocupado=false;
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
function ir(rota,nome,num){
  if(ocupado)return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){location.hash=rota;return}
  ocupado=true;
  const cv=document.createElement("canvas");cv.className="ps-tela";cv.setAttribute("aria-hidden","true");document.body.appendChild(cv);
  const g=cv.getContext("2d"),dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight,C=Math.max(22,Math.round(Math.min(W,H)/26));
  cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);
  const cs=getComputedStyle(document.documentElement),noite=cs.getPropertyValue("--st-noite").trim()||"#060608",amarelo=cs.getPropertyValue("--st-amarelo").trim()||"#F5C518";
  const cols=Math.ceil(W/C),rows=Math.ceil(H/C),ru=Float32Array.from({length:cols*rows},()=>Math.random());
  /* Cobertura p de 0 a 1: blocos acendem pela ordem de Bayer; a borda da frente pisca em amarelo */
  const pinta=(p,titulo)=>{g.clearRect(0,0,W,H);
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const lim=(B8[(r&7)*8+(c&7)]+.5)/64*.7+ru[r*cols+c]*.3;if(p<lim)continue;
      g.fillStyle=p-lim<.06&&p<1?amarelo:noite;g.fillRect(c*C,r*C,C+.5,C+.5)}
    if(titulo>0){g.globalAlpha=titulo;g.textAlign="center";g.textBaseline="middle";
      const fs=Math.min(96,W/(nome.length*.75+2));g.fillStyle=amarelo;g.font=`${Math.round(fs*.42)}px Silkscreen, monospace`;g.fillText(num?`${num}`:"",W/2,H/2-fs*.72);
      g.fillStyle="#f2f2f2";g.font=`${Math.round(fs)}px Silkscreen, monospace`;g.fillText(nome.toUpperCase(),W/2,H/2+fs*.1);g.globalAlpha=1}};
  const anima=(ms,de,para,tit,fim)=>{const t0=performance.now();const f=agora=>{const p=Math.min(1,(agora-t0)/ms),v=de+(para-de)*ease(p);pinta(v,tit(p));p<1?requestAnimationFrame(f):fim()};requestAnimationFrame(f)};
  anima(420,0,1,p=>Math.max(0,(p-.55)/.45),()=>{
    location.hash=rota;
    setTimeout(()=>anima(560,1,0,p=>Math.max(0,1-p*2.2),()=>{cv.remove();ocupado=false}),260);
  });
}
window.acervoPassagem={ir};
})();
