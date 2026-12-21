/* ---------- Interações 1 a 18 com física de mola (receitas d3motion); 19 a 28 em interacoes-mais.js, 29 em diante em interacoes-detalhes.js ----------
   Cada item tem: html, init(el) que liga a versão interativa, e demo(t) que desenha o estado no segundo t.
   demo(t) é pura (mesmo t, mesmo quadro): o botão Gravar GIF usa para gravar quadro a quadro. */
(function(){
const T=Mola.t,{mix,seg,clamp,spring,soft,io,kf}=T;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tween=(ms,fn,fim)=>{const t0=performance.now();let id;const tk=now=>{const p=Math.min(1,(now-t0)/ms);fn(p);if(p<1)id=requestAnimationFrame(tk);else fim&&fim()};id=requestAnimationFrame(tk);return()=>cancelAnimationFrame(id)};
const CHECK=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const ITENS=[];
const def=(o)=>ITENS.push(o);

/* Odômetro: colunas de 0 a 9; cada dígito rola de a para b com mola (stagger da esquerda para a direita) */
function odoHTML(n){return String(n).split("").map(d=>`<span class="c"><span>${Array.from({length:10},(_,i)=>`<b>${i}</b>`).join("")}</span></span>`).join("")}
function odoSet(box,from,to,p){
  const a=String(from),b=String(to),n=Math.max(a.length,b.length);
  if(box.children.length!==n||box.dataset.n!==String(n)){box.innerHTML=odoHTML("0".repeat(n));box.dataset.n=n}
  const A=a.padStart(n,"0"),B=b.padStart(n,"0");
  [...box.children].forEach((c,i)=>{const q=spring(clamp((p-i*.06)/.9));const y=mix(+A[i],+B[i],q);c.firstChild.style.transform=`translateY(${-y*1.2}em)`;
    c.style.opacity=(i===0&&n>1&&+B[0]===0&&+A[0]===0)?0:1});
}

/* 1. Botão magnético */
def({id:"mag",titulo:"Botão magnético",desc:"Chegue perto: o botão é atraído pelo ponteiro e o texto acompanha com profundidade.",mola:"follow 900/50 · settle 280/22",dur:4,
 html:`<div class="ix-mag-area"><button class="ix-mag"><span>Começar agora</span></button></div><i class="ix-cursor"></i>`,
 init(el){const area=el.querySelector(".ix-mag-area"),b=el.querySelector(".ix-mag"),s=b.firstChild,cur=el.querySelector(".ix-cursor");
  const m=[0,0,0,0].map(()=>Mola.criar(0,"follow"));
  const draw=()=>{b.style.transform=`translate(${m[0].x}px,${m[1].x}px)`;s.style.transform=`translate(${m[2].x}px,${m[3].x}px)`};
  const an=Mola.animar(m,draw);
  area.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy),on=d<150;
    m.forEach(x=>x.preset(on?"follow":"settle"));m[0].alvo=on?dx*.35:0;m[1].alvo=on?dy*.35:0;m[2].alvo=on?dx*.15:0;m[3].alvo=on?dy*.15:0;an.iniciar()});
  area.addEventListener("pointerleave",()=>{m.forEach(x=>{x.preset("settle");x.alvo=0});an.iniciar()});
  return{demo(t){const st=el.querySelector(".an-stage"),W=st.clientWidth,H=st.clientHeight,a=t/4*Math.PI*3,R=kf(t,[[0,170],[.9,60],[3.1,60],[4,170]]);
    const dx=Math.cos(a)*R,dy=Math.sin(a)*R*.55,f=soft(seg(150-R,0,50));
    b.style.transform=`translate(${dx*.35*f}px,${dy*.35*f}px)`;s.style.transform=`translate(${dx*.15*f}px,${dy*.15*f}px)`;
    cur.style.transform=`translate(${W/2+dx}px,${H/2+dy}px)`},reset(){m.forEach(x=>x.fixar(0));draw()}}}
});

/* 2. Segurar para confirmar */
def({id:"hold",titulo:"Segurar para confirmar",desc:"Mantenha pressionado (ou a barra de espaço). Soltando antes, a barra volta com mola.",mola:"soft 260/24 · pop 520/16",dur:4,
 html:`<button class="ix-hold"><span class="fill"></span><span class="lb">Segure para excluir</span><span class="ok">${CHECK} Excluído</span></button>`,
 init(el){const b=el.querySelector(".ix-hold"),fill=b.querySelector(".fill"),lb=b.querySelector(".lb"),ok=b.querySelector(".ok"),pth=ok.querySelector("path");
  const draw=(p,d,sc)=>{fill.style.transform=`scaleX(${p})`;lb.style.opacity=1-d;ok.style.opacity=d;pth.style.strokeDashoffset=1-d;b.style.transform=`scale(${sc})`};
  const mp=Mola.criar(0,"soft"),ms=Mola.criar(1,"pop");let done=0,t0=0,raf=0,timer=0;
  const an=Mola.animar([mp,ms],()=>draw(mp.x,done,ms.x));
  const start=()=>{if(done)return;cancelAnimationFrame(raf);an.parar();const p0=mp.x;t0=performance.now()-p0*1000;
    const tk=now=>{const p=Math.min(1,(now-t0)/1000);mp.fixar(p);draw(p,0,1);if(p<1)raf=requestAnimationFrame(tk);else{done=1;ms.fixar(.92);ms.alvo=1;an.iniciar();
      timer=setTimeout(()=>{done=0;mp.alvo=0;an.iniciar()},1800)}};raf=requestAnimationFrame(tk)};
  const stop=()=>{cancelAnimationFrame(raf);if(!done){mp.alvo=0;an.iniciar()}};
  b.addEventListener("pointerdown",start);b.addEventListener("pointerup",stop);b.addEventListener("pointerleave",stop);
  b.addEventListener("keydown",e=>{if(e.key===" "&&!e.repeat){e.preventDefault();start()}});b.addEventListener("keyup",e=>{if(e.key===" ")stop()});
  return{demo(t){const p=t<3.3?seg(t,.3,1.3):1-soft(seg(t,3.3,3.9)),d=t>=1.3&&t<3.3?1:0,sc=t>=1.3&&t<3.3?mix(.92,1,spring(seg(t,1.3,1.8))):1;draw(p,d?soft(seg(t,1.3,1.6)):0,sc)},
    reset(){clearTimeout(timer);done=0;mp.fixar(0);ms.fixar(1);draw(0,0,1)}}}
});

/* 3. Copiar */
def({id:"copy",titulo:"Copiar link",desc:"O ícone troca para um check e o texto para Copiado, com blur e mola. Copia de verdade.",mola:"soft 260/24",dur:3.4,
 html:`<div style="display:flex;flex-direction:column;align-items:center"><button class="ix-copy"><span class="sw"><span class="a"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></span><span class="b ok">${CHECK}</span></span><span class="sw tx"><span class="a">Copiar link</span><span class="b ok">Copiado</span></span></button><div class="ix-url">diegohailerz-arch.github.io/acervo-design-systems</div></div>`,
 init(el){const b=el.querySelector(".ix-copy"),A=[...b.querySelectorAll(".a")],B=[...b.querySelectorAll(".b")];
  const draw=p=>{A.forEach(x=>{x.style.opacity=1-p;x.style.filter=`blur(${p*2}px)`;x.style.transform=`scale(${1-p*.25})`});
    B.forEach(x=>{x.style.opacity=p;x.style.filter=`blur(${(1-p)*2}px)`;x.style.transform=`scale(${.75+p*.25})`})};
  const m=Mola.criar(0,"soft"),an=Mola.animar([m],()=>draw(clamp(m.x)));let tm=0;draw(0);
  b.addEventListener("click",()=>{try{navigator.clipboard.writeText("https://diegohailerz-arch.github.io/acervo-design-systems/").catch(()=>{})}catch(e){}
    clearTimeout(tm);m.alvo=1;an.iniciar();tm=setTimeout(()=>{m.alvo=0;an.iniciar()},1600)});
  return{demo(t){draw(clamp(soft(seg(t,.5,.85))-soft(seg(t,2.4,2.75))))},reset(){clearTimeout(tm);m.fixar(0);draw(0)}}}
});

/* 4. Menu gosmento */
const GOO=[["#FF9500","✎"],["#34C759","↗"],["#AF52DE","★"],["#FF2D55","♥"]],ANG=[-160,-120,-60,-20].map(a=>a*Math.PI/180);
def({id:"goo",titulo:"Menu gosmento",desc:"Os botões saem do principal como gotas, com filtro SVG de metaball e molas em cascata.",mola:"settle 280/22 · stagger 40ms",dur:4,
 html:`<div class="ix-goo-wrap"><svg width="0" height="0" style="position:absolute"><filter id="ix-goo-f"><feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="g"/><feComposite in="SourceGraphic" in2="g" operator="atop"/></filter></svg>
  <div class="ix-goo" style="filter:url(#ix-goo-f)">${GOO.map(([c])=>`<span class="b it" style="background:${c}"></span>`).join("")}<span class="b"></span></div>
  <div class="ix-goo-icons">${GOO.map(([,i])=>`<span>${i}</span>`).join("")}<span class="pl" style="font-size:26px;font-weight:400">+</span></div><button class="ix-goo-main" aria-label="Abrir menu" aria-expanded="false"></button></div>`,
 init(el){const its=[...el.querySelectorAll(".ix-goo .it")],ics=[...el.querySelectorAll(".ix-goo-icons span")],pl=ics.pop(),btn=el.querySelector(".ix-goo-main");
  const draw=(rs,rot)=>{rs.forEach((r,i)=>{const x=Math.cos(ANG[i])*r,y=Math.sin(ANG[i])*r,s=.5+.5*clamp(r/80);its[i].style.transform=ics[i].style.transform=`translate(${x}px,${y}px) scale(${s})`;ics[i].style.opacity=clamp(r/60)});pl.style.transform=`rotate(${rot}deg)`};
  const m=ANG.map(()=>Mola.criar(0,"settle")),mr=Mola.criar(0,"soft");const an=Mola.animar([...m,mr],()=>draw(m.map(x=>x.x),mr.x));let open=false,tms=[];draw([0,0,0,0],0);
  btn.addEventListener("click",()=>{open=!open;btn.setAttribute("aria-expanded",open);tms.forEach(clearTimeout);mr.alvo=open?45:0;
    m.forEach((x,i)=>tms.push(setTimeout(()=>{x.alvo=open?86:0;an.iniciar()},(open?i:3-i)*40)));an.iniciar()});
  return{demo(t){draw(m.map((_,i)=>86*(spring(seg(t,.4+i*.05,1.2+i*.05))-soft(seg(t,2.6+(3-i)*.04,3.2+(3-i)*.04)))),45*(soft(seg(t,.4,.9))-soft(seg(t,2.6,3.1))))},
    reset(){open=false;m.forEach(x=>x.fixar(0));mr.fixar(0);draw([0,0,0,0],0)}}}
});

/* 5. Tooltip que desliza */
const TT=[["⌂","Início"],["⚙","Configurações"],["✉","Mensagens"],["⇪","Exportar relatório"]];
def({id:"tt",titulo:"Tooltip que desliza",desc:"Um tooltip só, que viaja entre os botões mudando de largura, em vez de sumir e reaparecer.",mola:"soft 260/24 · fade 420/32",dur:4,
 html:`<div class="ix-tt-row"><div class="ix-tt">${TT.map(([,l])=>`<span>${l}</span>`).join("")}</div>${TT.map(([i,l])=>`<button aria-label="${l}">${i}</button>`).join("")}</div>`,
 init(el){const row=el.querySelector(".ix-tt-row"),tt=row.querySelector(".ix-tt"),sp=[...tt.children],bs=[...row.querySelectorAll("button")];
  const W=sp.map(s=>{s.style.position="static";s.style.padding="0 12px";const w=s.offsetWidth;s.style.position="";s.style.padding="";return w});
  const geo=i=>{const b=bs[i];return{x:b.offsetLeft+b.offsetWidth/2-W[i]/2,w:W[i]}};
  const draw=(x,w,o,lab)=>{tt.style.transform=`translateX(${x}px)`;tt.style.width=w+"px";tt.style.opacity=o;sp.forEach((s,i)=>{const q=clamp(1-Math.abs(lab-i));s.style.opacity=q;s.style.filter=`blur(${(1-q)*2}px)`})};
  const mx=Mola.criar(0,"soft"),mw=Mola.criar(60,"soft"),mo=Mola.criar(0,"fade"),ml=Mola.criar(0,"soft");const an=Mola.animar([mx,mw,mo,ml],()=>draw(mx.x,mw.x,clamp(mo.x),ml.x));
  bs.forEach((b,i)=>{const go=()=>{const g=geo(i);if(mo.x<.05){mx.fixar(g.x);mw.fixar(g.w);ml.fixar(i)}mx.alvo=g.x;mw.alvo=g.w;ml.alvo=i;mo.alvo=1;an.iniciar()};b.addEventListener("pointerenter",go);b.addEventListener("focus",go)});
  row.addEventListener("pointerleave",()=>{mo.alvo=0;an.iniciar()});
  return{demo(t){const idx=kf(t,[[0,0],[1.2,0],[1.55,1],[2,1],[2.35,3],[2.8,3],[3.15,2],[4,2]],soft),lo=Math.floor(idx),hi=Math.min(3,lo+1),f=idx-lo,g0=geo(lo),g1=geo(hi);
    draw(mix(g0.x,g1.x,f),mix(g0.w,g1.w,f),soft(seg(t,.4,.6))-soft(seg(t,3.5,3.7)),idx)},reset(){mo.fixar(0);draw(0,60,0,0)}}}
});

/* 6. Slider gelatina */
def({id:"jelly",titulo:"Slider gelatina",desc:"Arraste: o botão estica na direção do movimento conforme a velocidade e volta ao formato ao parar.",mola:"follow 900/50 · settle 280/22",dur:4,
 html:`<div class="ix-jelly"><div class="ix-jv">50</div><div class="ix-jt" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="Valor"><span class="f"></span><span class="k"></span></div></div>`,
 init(el){const tr=el.querySelector(".ix-jt"),k=tr.querySelector(".k"),f=tr.querySelector(".f"),v=el.querySelector(".ix-jv");const W=()=>tr.clientWidth;
  const draw=(x,vel)=>{const s=1+Math.min(.55,Math.abs(vel)*.0011),sk=clamp(vel*.012,-14,14);k.style.transform=`translateX(${x}px) scale(${s},${1-(s-1)*.5}) skewX(${-sk}deg)`;f.style.width=x+"px";
    const val=Math.round(x/Math.max(1,W())*100);v.textContent=val;tr.setAttribute("aria-valuenow",val)};
  const m=Mola.criar(0,"follow");const an=Mola.animar([m],()=>draw(m.x,m.v));let drag=false;
  requestAnimationFrame(()=>{m.fixar(W()/2);draw(m.x,0)});
  const at=e=>{const r=tr.getBoundingClientRect();return clamp(e.clientX-r.left,0,r.width)};
  tr.addEventListener("pointerdown",e=>{drag=true;tr.setPointerCapture(e.pointerId);m.preset("follow");m.alvo=at(e);an.iniciar()});
  tr.addEventListener("pointermove",e=>{if(!drag)return;m.alvo=at(e);an.iniciar()});
  const up=()=>{drag=false;m.preset("settle");an.iniciar()};tr.addEventListener("pointerup",up);tr.addEventListener("pointercancel",up);
  tr.addEventListener("keydown",e=>{const d=e.key==="ArrowRight"?.1:e.key==="ArrowLeft"?-.1:0;if(!d)return;e.preventDefault();m.preset("settle");m.alvo=clamp(m.alvo+d*W(),0,W());an.iniciar()});
  const X=t=>W()*kf(t,[[0,.2],[.4,.2],[1.3,.85],[2.1,.85],[3.1,.3],[4,.3]],spring);
  return{demo(t){draw(X(t),(X(t+.01)-X(t-.01))/.02)},reset(){m.fixar(W()/2);draw(m.x,0)}}}
});

/* 7. Cordinha */
def({id:"cord",titulo:"Cordinha de luz",desc:"Puxe a cordinha para baixo e solte: ela balança com mola e acende a luz. Aqui ela troca o tema do site.",mola:"mola subamortecida 180/7",dur:4,
 html:`<div class="ix-cord"><svg viewBox="0 0 180 220"><circle class="glow" cx="90" cy="40" r="46" fill="#FFD60A" opacity="0" style="filter:blur(14px)"/><path d="M70 10h40l6 22H64z" fill="var(--vt-ink2)"/><circle class="bulb" cx="90" cy="44" r="16" fill="var(--vt-fill2)"/><path class="c" d="M90 60 Q90 105 90 150" stroke="var(--vt-ink2)" stroke-width="2.5" fill="none" stroke-linecap="round"/><g class="h"><circle cx="0" cy="0" r="11" fill="var(--vt-ink)"/><circle cx="0" cy="0" r="4" fill="var(--vt-card)"/></g></svg></div>`,
 init(el){const sv=el.querySelector("svg"),c=sv.querySelector(".c"),h=sv.querySelector(".h"),bulb=sv.querySelector(".bulb"),glow=sv.querySelector(".glow");
  const draw=(x,y,cx,cy,on)=>{h.setAttribute("transform",`translate(${90+x} ${150+y})`);c.setAttribute("d",`M90 60 Q${90+cx} ${105+cy} ${90+x} ${150+y}`);bulb.style.fill=on?"#FFD60A":"var(--vt-fill2)";glow.style.opacity=on?.55:0};
  const K=[180,7],mx=Mola.criar(0,K),my=Mola.criar(0,K),cx=Mola.criar(0,"trail"),cy=Mola.criar(0,"trail");let on=document.documentElement.dataset.theme==="dark",drag=false,p0;
  const an=Mola.animar([mx,my,cx,cy],()=>{cx.alvo=mx.x*.5;cy.alvo=my.x*.5;draw(mx.x,my.x,cx.x,cy.x,on)});draw(0,0,0,0,on);
  const pt=e=>{const r=sv.getBoundingClientRect();return[(e.clientX-r.left)*180/r.width,(e.clientY-r.top)*220/r.height]};
  h.addEventListener("pointerdown",e=>{drag=true;h.setPointerCapture(e.pointerId);an.parar();p0=pt(e)});
  h.addEventListener("pointermove",e=>{if(!drag)return;const[x,y]=pt(e);const dx=clamp(x-p0[0],-40,40),dy=clamp(y-p0[1],-10,60);mx.fixar(dx);my.fixar(dy);cx.alvo=dx*.5;cy.alvo=dy*.5;cx.passo(1/60);cy.passo(1/60);draw(dx,dy,cx.x,cy.x,on)});
  const up=()=>{if(!drag)return;drag=false;if(my.x>45){on=!on;document.documentElement.dataset.theme=on?"dark":"light"}mx.alvo=0;my.alvo=0;an.iniciar()};
  h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up);
  return{demo(t){const pull=t<1.1?60*soft(seg(t,.3,1)):0,p=t-1.1,osc=t>=1.1?60*Math.exp(-2.6*p)*Math.cos(9*p):0,wob=t>=1.1?16*Math.exp(-2.6*p)*Math.sin(7*p):0,y=t<1.1?pull:osc;
    draw(wob,y,wob*.6,y*.5,t>=1.1)},reset(){mx.fixar(0);my.fixar(0);cx.fixar(0);cy.fixar(0);on=document.documentElement.dataset.theme==="dark";draw(0,0,0,0,on)}}}
});

/* 8. Stepper com odômetro */
def({id:"step",titulo:"Stepper com odômetro",desc:"Os dígitos rolam como um odômetro e o conjunto dá um empurrãozinho na direção da mudança.",mola:"spring por tempo ζ≈0,55",dur:4,
 html:`<div class="ix-step"><button aria-label="Diminuir">−</button><div class="ix-odo" aria-live="polite"></div><button aria-label="Aumentar">+</button></div>`,
 init(el){const box=el.querySelector(".ix-odo"),wrap=el.querySelector(".ix-step"),[menos,mais]=el.querySelectorAll("button");let v=7,cancel=null;odoSet(box,v,v,1);
  const nud=Mola.criar(0,"settle"),an=Mola.animar([nud],()=>wrap.style.transform=`translateX(${nud.x}px)`);
  const go=d=>{const nv=clamp(v+d,0,99);if(nv===v)return;const from=v;v=nv;cancel&&cancel();cancel=tween(700,p=>odoSet(box,from,v,p));nud.fixar(d*4);nud.alvo=0;an.iniciar()};
  menos.addEventListener("click",()=>go(-1));mais.addEventListener("click",()=>go(1));
  const seq=[[.3,7,8],[1.1,8,9],[1.9,9,10],[2.9,10,9]];
  return{demo(t){let s=seq[0];seq.forEach(x=>{if(t>=x[0])s=x});const p=clamp((t-s[0])/.7);odoSet(box,s[1],s[2],t<seq[0][0]?0:p);
    const d=s[2]>s[1]?1:-1,q=t-s[0];wrap.style.transform=`translateX(${t<seq[0][0]?0:d*4*Math.exp(-6*q)*Math.cos(12*q)}px)`},reset(){cancel&&cancel();v=7;odoSet(box,7,7,1);wrap.style.transform=""}}}
});

/* 9. Menção */
const PESSOAS=[["Ana Ribeiro","#FF9500"],["Bruno Lima","#007AFF"],["Carla Souza","#AF52DE"],["Diego Hailer","#34C759"]];
def({id:"men",titulo:"Menção com @",desc:"Digite @ no campo: a lista entra em cascata e o destaque segue as setas com mola. Enter escolhe.",mola:"soft 260/24 · stagger 40ms",dur:4,
 html:`<div class="ix-men"><input class="ix-field" placeholder="Escreva e use @ para mencionar" aria-label="Mensagem"><div class="ix-pop" role="listbox"><span class="hl"></span>${PESSOAS.map(([n,c],i)=>`<div class="r" role="option" data-i="${i}"><i style="background:${c}">${n.split(" ").map(w=>w[0]).join("")}</i>${n}</div>`).join("")}</div></div>`,
 init(el){const inp=el.querySelector("input"),pop=el.querySelector(".ix-pop"),hl=pop.querySelector(".hl"),rows=[...pop.querySelectorAll(".r")];let sel=0,open=false;
  const show=(o,stag)=>{pop.style.opacity=o;pop.style.transform=`translateY(${(1-o)*-6}px) scale(${.97+o*.03})`;rows.forEach((r,i)=>{const q=stag?stag(i):o;r.style.opacity=q;r.style.transform=`translateY(${(1-q)*6}px)`})};
  const mh=Mola.criar(0,"soft"),mo=Mola.criar(0,"soft"),an=Mola.animar([mh,mo],()=>{hl.style.transform=`translateY(${mh.x*36}px)`;show(clamp(mo.x))});show(0);
  const abrir=v=>{open=v;pop.classList.toggle("on",v);mo.alvo=v?1:0;if(v){sel=0;mh.fixar(0)}an.iniciar()};
  const escolher=i=>{inp.value=inp.value.replace(/@\w*$/,"@"+PESSOAS[i][0]+" ");abrir(false);inp.focus()};
  inp.addEventListener("input",()=>abrir(/@\w*$/.test(inp.value)));
  inp.addEventListener("keydown",e=>{if(!open)return;if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();sel=(sel+(e.key==="ArrowDown"?1:3))%4;mh.alvo=sel;an.iniciar()}else if(e.key==="Enter"){e.preventDefault();escolher(sel)}else if(e.key==="Escape")abrir(false)});
  rows.forEach((r,i)=>{r.addEventListener("pointerenter",()=>{sel=i;mh.alvo=i;an.iniciar()});r.addEventListener("pointerdown",e=>{e.preventDefault();escolher(i)})});
  inp.addEventListener("blur",()=>setTimeout(()=>abrir(false),120));
  return{demo(t){const txt="Oi @",n=Math.floor(clamp((t-.2)/.15,0,4));inp.value=t<2.9?txt.slice(0,n):"Oi @Carla Souza ";
    const o=t<2.9?soft(seg(t,.8,1.1)):1-soft(seg(t,2.9,3.1));pop.style.opacity=o;pop.style.transform=`translateY(${(1-o)*-6}px) scale(${.97+o*.03})`;
    rows.forEach((r,i)=>{const q=t<2.9?soft(seg(t,.8+i*.04,1.15+i*.04)):o;r.style.opacity=q;r.style.transform=`translateY(${(1-q)*6}px)`});
    hl.style.transform=`translateY(${kf(t,[[0,0],[1.6,0],[1.95,1],[2.2,1],[2.55,2]])*36}px)`},reset(){inp.value="";abrir(false);mo.fixar(0);show(0)}}}
});

/* 10. Código OTP */
def({id:"otp",titulo:"Código de verificação",desc:"Digite 246810: cada dígito pula ao entrar e o código certo faz uma onda verde. Errado, o campo treme.",mola:"pop 520/16 · stagger 35ms",dur:3.6,
 html:`<div><div class="ix-otp">${Array.from({length:6},(_,i)=>`<input inputmode="numeric" maxlength="1" aria-label="Dígito ${i+1}" style="--i:${i}">`).join("")}</div><div class="ix-hint">Código de teste: 246810</div></div>`,
 init(el){const box=el.querySelector(".ix-otp"),ins=[...box.querySelectorAll("input")];
  const check=()=>{const v=ins.map(i=>i.value).join("");if(v.length<6)return;box.classList.remove("ok","err");void box.offsetWidth;box.classList.add(v==="246810"?"ok":"err");
    if(v!=="246810")setTimeout(()=>{box.classList.remove("err");ins.forEach(i=>i.value="");ins[0].focus()},600)};
  ins.forEach((i,k)=>{i.addEventListener("input",()=>{i.value=i.value.replace(/\D/g,"").slice(-1);box.classList.remove("ok");if(i.value){i.classList.remove("pop");void i.offsetWidth;i.classList.add("pop");ins[k+1]?.focus()}check()});
    i.addEventListener("keydown",e=>{if(e.key==="Backspace"&&!i.value&&k)ins[k-1].focus()});
    i.addEventListener("paste",e=>{const d=(e.clipboardData.getData("text")||"").replace(/\D/g,"").slice(0,6);if(!d)return;e.preventDefault();d.split("").forEach((c,j)=>ins[j]&&(ins[j].value=c));ins[Math.min(5,d.length)]?.focus();check()})});
  return{demo(t){box.classList.remove("ok","err");"246810".split("").forEach((c,i)=>{const t0=.3+i*.3,in_=t>=t0;ins[i].value=in_?c:"";ins[i].style.animation="none";
    const w=seg(t,2.3+i*.035,2.8+i*.035),y=-6*Math.sin(Math.PI*w);ins[i].style.transform=`translateY(${y}px) scale(${in_?mix(.7,1,spring(seg(t,t0,t0+.45))):1})`;
    ins[i].style.borderColor=t>=2.3+i*.035?"var(--vt-green)":""})},reset(){ins.forEach(i=>{i.value="";i.style.cssText=`--i:${ins.indexOf(i)}`});box.classList.remove("ok","err")}}}
});

/* 11. Força da senha */
const REGRAS=[["8+ caracteres",s=>s.length>=8],["Uma maiúscula",s=>/[A-Z]/.test(s)],["Um número",s=>/\d/.test(s)],["Um símbolo",s=>/[^A-Za-z0-9]/.test(s)]];
const NIVEL=[["",""],["Fraca","var(--vt-red)"],["Média","var(--vt-s2)"],["Boa","var(--vt-blue)"],["Forte","var(--vt-green)"]];
def({id:"pw",titulo:"Força da senha",desc:"A barra enche por segmentos e cada regra cumprida desenha o seu check. O nível vem escrito, não só na cor.",mola:"500ms ease-smooth-out",dur:4,
 html:`<div class="ix-pw"><input class="ix-field" type="text" placeholder="Crie uma senha" aria-label="Senha" autocomplete="off"><div class="ix-bars">${"<i><b></b></i>".repeat(4)}</div><div class="ix-lvl" aria-live="polite"></div><div class="ix-rules">${REGRAS.map(([l])=>`<div><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--vt-green)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" stroke="var(--vt-sep)" stroke-width="2"/><path pathLength="1" d="M7 12.5l3.2 3.2L17 9"/></svg>${l}</div>`).join("")}</div></div>`,
 init(el){const inp=el.querySelector("input"),bars=[...el.querySelectorAll(".ix-bars b")],lvl=el.querySelector(".ix-lvl"),rs=[...el.querySelectorAll(".ix-rules div")];
  const draw=(fills,checks,n)=>{const cor=NIVEL[n][1]||"var(--vt-fill2)";bars.forEach((b,i)=>{b.style.transform=`scaleX(${fills[i]})`;b.style.background=cor});
    rs.forEach((r,i)=>{r.querySelector("path").style.strokeDashoffset=1-checks[i];r.style.color=checks[i]>.5?"var(--vt-ink)":""});lvl.textContent=NIVEL[n][0];lvl.style.color=NIVEL[n][1]};
  const mf=[0,0,0,0].map(()=>Mola.criar(0,"soft")),mc=[0,0,0,0].map(()=>Mola.criar(0,"soft"));let n=0;
  const an=Mola.animar([...mf,...mc],()=>draw(mf.map(m=>clamp(m.x)),mc.map(m=>clamp(m.x)),n));draw([0,0,0,0],[0,0,0,0],0);
  inp.addEventListener("input",()=>{const s=inp.value,ok=REGRAS.map(([,f])=>f(s));n=s?Math.max(1,ok.filter(Boolean).length):0;mf.forEach((m,i)=>m.alvo=i<n?1:0);mc.forEach((m,i)=>m.alvo=ok[i]?1:0);an.iniciar()});
  const SENHA="solAn2026!",TT=i=>.2+i*.22,quando=f=>{for(let i=1;i<=SENHA.length;i++)if(f(SENHA.slice(0,i)))return TT(i-1);return 99};
  const tR=REGRAS.map(([,f])=>quando(f)),tN=[1,2,3,4].map(k=>{for(let i=1;i<=SENHA.length;i++){const s=SENHA.slice(0,i);if(Math.max(1,REGRAS.filter(([,f])=>f(s)).length)>=k)return TT(i-1)}return 99});
  return{demo(t){const c=Math.floor(clamp((t-.2)/.22+1,0,SENHA.length));inp.value=SENHA.slice(0,c);const s=inp.value,nn=s?Math.max(1,REGRAS.filter(([,f])=>f(s)).length):0;
    draw(tN.map(x=>soft(seg(t,x,x+.4))),tR.map(x=>soft(seg(t,x,x+.5))),nn)},reset(){inp.value="";n=0;[...mf,...mc].forEach(m=>m.fixar(0));draw([0,0,0,0],[0,0,0,0],0)}}}
});

/* 12. Limite de caracteres */
const LIM=80,TXT="Visita técnica confirmada para quinta às 9h na Usina Araucária. Levar drone e câmera térmica.";
def({id:"lim",titulo:"Limite de caracteres",desc:"O anel enche conforme você digita, fica âmbar perto do limite, vermelho ao passar e treme.",mola:"settle 280/22",dur:4,
 html:`<div class="ix-lim"><textarea class="ix-field" placeholder="Escreva um recado (até ${LIM} caracteres)" aria-label="Recado"></textarea><svg class="ix-ring" viewBox="0 0 28 28"><circle cx="14" cy="14" r="11" stroke="var(--vt-fill2)"/><circle class="p" cx="14" cy="14" r="11" stroke-dasharray="69.1" stroke-dashoffset="69.1"/><text x="14" y="17.5"></text></svg></div>`,
 init(el){const ta=el.querySelector("textarea"),ring=el.querySelector(".ix-ring"),p=ring.querySelector(".p"),tx=ring.querySelector("text");
  const draw=(n,shake,sc)=>{const r=n/LIM,c=r>1?"var(--vt-red)":r>=.9?"var(--vt-s2)":"var(--vt-blue)";p.style.strokeDashoffset=69.1*(1-Math.min(1,r));p.style.stroke=c;tx.textContent=r>=.9?LIM-n:"";tx.style.fill=c;
    ring.style.transform=`translateX(${shake}px) scale(${sc})`};
  const ms=Mola.criar(0,[700,10]),mz=Mola.criar(1,"pop"),an=Mola.animar([ms,mz],()=>draw(ta.value.length,ms.x,mz.x));let prev=0;draw(0,0,1);
  ta.addEventListener("input",()=>{const n=ta.value.length;if(n>LIM&&n>prev){ms.empurrar(260)}if((n/LIM>=.9)!==(prev/LIM>=.9)){mz.fixar(1.25);mz.alvo=1}prev=n;draw(n,ms.x,mz.x);an.iniciar()});
  return{demo(t){const n=Math.round(clamp(t/3.2)*86);ta.value=TXT.slice(0,n);const over=t>=(LIM+1)/86*3.2,q=t-(LIM+1)/86*3.2;draw(n,over?6*Math.exp(-5*q)*Math.sin(30*q):0,1)},reset(){ta.value="";prev=0;draw(0,0,1)}}}
});

/* 13. Convidar pessoas */
def({id:"inv",titulo:"Convidar pessoas",desc:"Digite um e-mail e Enter: o chip entra com mola. Ao remover, ele encolhe antes de sair.",mola:"pop 520/16 · 350ms ease-smooth-out",dur:4,
 html:`<div class="ix-inv"><div class="ix-chips"></div><input class="ix-field" placeholder="nome@empresa.com e Enter" aria-label="E-mail para convidar"></div>`,
 init(el){const box=el.querySelector(".ix-chips"),inp=el.querySelector("input");
  const chip=(t,anim=true)=>{const c=document.createElement("span");c.className="ix-chip"+(anim?" in":"");c.innerHTML=`${esc(t)}<button aria-label="Remover ${esc(t)}">×</button>`;
    c.querySelector("button").addEventListener("click",()=>{c.style.maxWidth=c.offsetWidth+"px";void c.offsetWidth;c.classList.add("out");setTimeout(()=>c.remove(),360)});box.appendChild(c);return c};
  const base=()=>{box.innerHTML="";["ana@solan.com.br","bruno@solan.com.br"].forEach(e=>chip(e,false))};base();
  inp.addEventListener("keydown",e=>{if(e.key!=="Enter")return;e.preventDefault();const v=inp.value.trim();if(!v)return;chip(v);inp.value=""});
  const D=[["ana@solan.com.br",.3],["bruno@solan.com.br",.9],["carla@solan.com.br",1.5],["diego@solan.com.br",2.1]];
  return{demo(t){box.innerHTML="";D.forEach(([e,t0],i)=>{if(t<t0)return;const c=chip(e,false);const q=spring(seg(t,t0,t0+.5)),o=soft(seg(t,t0,t0+.25));c.style.transform=`scale(${mix(.8,1,q)})`;c.style.opacity=o;
    if(i===1&&t>=3){const r=soft(seg(t,3,3.35));c.style.maxWidth=mix(170,0,r)+"px";c.style.opacity=1-r;c.style.paddingLeft=c.style.paddingRight=mix(8,0,r)+"px";c.style.marginRight=mix(0,-6,r)+"px"}});
    inp.value=t<.3?"ana@sol":""},reset(){inp.value="";base()}}}
});

/* 14. Soltar arquivos */
const ARQ=[["relatorio-araucaria.pdf","2,4 MB"],["termografia.jpg","5,1 MB"],["inversores.xlsx","380 KB"]];
def({id:"drop",titulo:"Soltar arquivos",desc:"Arraste arquivos para a área (ou clique): ela cresce, as miniaturas se abrem em leque e o upload aparece em lista.",mola:"settle 280/22",dur:4,
 html:`<div class="ix-drop"><label class="ix-zone"><input type="file" multiple hidden><div class="ix-stack"><i style="background:#FF9500"></i><i style="background:#AF52DE"></i><i style="background:#007AFF"></i></div><span class="lbl">Solte aqui ou clique para escolher</span></label><div class="ix-files"></div></div>`,
 init(el){const z=el.querySelector(".ix-zone"),fi=z.querySelector("input"),cards=[...z.querySelectorAll(".ix-stack i")],list=el.querySelector(".ix-files");
  const leque=(p)=>cards.forEach((c,i)=>{const a=(i-1)*12*p;c.style.transform=`translateX(${(i-1)*14*p}px) rotate(${a}deg) translateY(${-6*p*(i===1)}px)`});leque(0);
  const add=(nome,tam,delay=0)=>{const r=document.createElement("div");r.className="ix-file";r.innerHTML=`<span>${esc(nome)}</span><span style="color:var(--vt-ink3)">${esc(tam)}</span><span class="bar"><b></b></span>`;list.prepend(r);
    while(list.children.length>3)list.lastChild.remove();const b=r.querySelector("b");setTimeout(()=>tween(1400,p=>b.style.transform=`scaleX(${io(p)})`),delay)};
  const over=v=>{z.classList.toggle("over",v);leque(v?1:0)};
  z.addEventListener("dragover",e=>{e.preventDefault();over(true)});z.addEventListener("dragleave",()=>over(false));
  z.addEventListener("drop",e=>{e.preventDefault();over(false);[...e.dataTransfer.files].slice(0,3).forEach((f,i)=>add(f.name,(f.size/1024/1024).toFixed(1).replace(".",",")+" MB",i*150))});
  fi.addEventListener("change",()=>{[...fi.files].slice(0,3).forEach((f,i)=>add(f.name,(f.size/1024/1024).toFixed(1).replace(".",",")+" MB",i*150));fi.value=""});
  return{demo(t){const o=soft(seg(t,.3,.7))-soft(seg(t,1.2,1.5));cards.forEach(c=>c.style.transition="none");z.style.transition="none";leque(o);z.classList.toggle("over",t>=.3&&t<1.35);z.style.transform=`scale(${1+.03*o})`;
    list.innerHTML="";ARQ.forEach(([n,s],i)=>{const t0=1.3+i*.15;if(t<t0)return;const r=document.createElement("div");r.className="ix-file";r.style.animation="none";
      r.innerHTML=`<span>${n}</span><span style="color:var(--vt-ink3)">${s}</span><span class="bar"><b style="transform:scaleX(${io(seg(t,t0+.1,t0+1.6))})"></b></span>`;
      const q=spring(seg(t,t0,t0+.45));r.style.transform=`scale(${mix(.8,1,q)})`;r.style.opacity=soft(seg(t,t0,t0+.2));list.appendChild(r)})},
    reset(){list.innerHTML="";cards.forEach(c=>c.style.transition="");z.style.transition="";z.style.transform="";over(false)}}}
});

/* 15. Troca de plano */
def({id:"plan",titulo:"Troca de plano",desc:"A pílula desliza entre Mensal e Anual, o preço rola como odômetro e o selo de desconto pula.",mola:"lead 620/36 · trail 190/19 · pop",dur:4,
 html:`<div class="ix-plan"><div class="vt-seg"><button aria-pressed="true" data-p="m">Mensal</button><button aria-pressed="false" data-p="a">Anual</button></div><div class="ix-price"><small>R$</small><div class="ix-odo"></div><small>/mês</small></div><span class="ix-badge">Economize 20%</span></div>`,
 init(el){const seg_=el.querySelector(".vt-seg"),odo=el.querySelector(".ix-odo"),bd=el.querySelector(".ix-badge"),bs=[...seg_.querySelectorAll("button")];let anual=false,cancel=null;odoSet(odo,29,29,1);
  const mb=Mola.criar(0,"pop"),an=Mola.animar([mb],()=>bd.style.transform=`scale(${Math.max(0,mb.x)})`);
  seg_.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.p==="a";if(a===anual)return;anual=a;bs.forEach(x=>x.setAttribute("aria-pressed",x===b));
    const f=a?29:24,t=a?24:29;cancel&&cancel();cancel=tween(700,p=>odoSet(odo,f,t,p));mb.alvo=a?1:0;an.iniciar()});
  return{demo(t){const a=t>=.6&&t<2.6;bs[0].setAttribute("aria-pressed",!a);bs[1].setAttribute("aria-pressed",a);seg_.__pilula&&(t<2.6?seg_.__pilula(0,1,seg(t,.6,1.2)):seg_.__pilula(1,0,seg(t,2.6,3.2)));
    if(t<.6)odoSet(odo,29,29,1);else if(t<2.6)odoSet(odo,29,24,clamp((t-.6)/.7));else odoSet(odo,24,29,clamp((t-2.6)/.7));
    bd.style.transform=`scale(${Math.max(0,t<2.6?spring(seg(t,.6,1.1)):1-soft(seg(t,2.6,2.9)))})`},reset(){anual=false;bs[0].setAttribute("aria-pressed",true);bs[1].setAttribute("aria-pressed",false);odoSet(odo,29,29,1);mb.fixar(0);bd.style.transform="scale(0)"}}}
});

/* 16. Modo foco */
def({id:"focus",titulo:"Modo foco",desc:"Ligue o foco: o resto escurece e desfoca, e o cartão ativo cresce um pouco. Clique em outro cartão para trocar.",mola:"400ms ease-smooth-out",dur:4,
 html:`<div class="ix-focus"><div class="ix-frow"><span>Modo foco</span><input type="checkbox" class="vt-switch" aria-label="Modo foco"></div><div class="ix-fcards">${["Geração","Chamados","Contratos"].map((n,i)=>`<button data-i="${i}">${n}<i></i><i style="width:60%"></i></button>`).join("")}</div></div>`,
 init(el){const sw=el.querySelector("input"),cs=[...el.querySelectorAll(".ix-fcards button")];let ativo=0;
  const draw=(p,act,prev=act,q=1)=>cs.forEach((c,i)=>{const isA=i===act?q:i===prev?1-q:0,dim=p*(1-isA);c.style.opacity=1-dim*.75;c.style.filter=`blur(${dim*2}px)`;c.style.transform=`scale(${1+.04*p*isA})`});
  const mp=Mola.criar(0,"soft"),an=Mola.animar([mp],()=>draw(clamp(mp.x),ativo));draw(0,0);
  sw.addEventListener("change",()=>{mp.alvo=sw.checked?1:0;an.iniciar()});
  cs.forEach((c,i)=>c.addEventListener("click",()=>{ativo=i;an.iniciar();draw(clamp(mp.x),ativo)}));
  return{demo(t){const p=soft(seg(t,.4,.9))-soft(seg(t,3.2,3.7));sw.checked=t>=.4&&t<3.2;draw(p,1,0,soft(seg(t,1.8,2.3)))},reset(){sw.checked=false;mp.fixar(0);ativo=0;draw(0,0)}}}
});

/* 17. Mordida no cookie */
const BITES=[[-40,.4],[60,1.3],[170,2.2]];
def({id:"cookie",titulo:"Mordida no cookie",desc:"Clique no biscoito: a mordida abre com mola, as migalhas voam e ele dá uma tremida.",mola:"pop 520/16",dur:4,
 html:`<div class="ix-cookie"><svg viewBox="-80 -80 160 160" role="img" aria-label="Cookie"><defs><mask id="ix-bite"><rect x="-100" y="-100" width="200" height="200" fill="#fff"/><g class="bites"></g></mask></defs><g class="ck" mask="url(#ix-bite)"><circle r="62" fill="#D9A066"/><circle r="62" fill="none" stroke="#B9773B" stroke-width="3"/>${[[-25,-20],[18,-30],[30,12],[-10,22],[-35,10],[8,0],[-5,-42],[40,-12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#5B3A1E"/>`).join("")}</g><g class="crumbs"></g></svg></div>`,
 init(el){const sv=el.querySelector("svg"),bites=sv.querySelector(".bites"),crumbs=sv.querySelector(".crumbs"),ck=sv.querySelector(".ck");let lista=[],raf=0,t0=performance.now();
  const desenhar=(agora,lst)=>{bites.innerHTML=lst.map(b=>{const p=spring(seg(agora,b.t,b.t+.35)),r=24*p;return [0,1,2].map(k=>`<circle cx="${Math.cos(b.a)*64+Math.cos(b.a+(k-1)*.5)*10}" cy="${Math.sin(b.a)*64+Math.sin(b.a+(k-1)*.5)*10}" r="${r*(k===1?1:.6)}" fill="#000"/>`).join("")}).join("");
    crumbs.innerHTML=lst.map(b=>{const p=seg(agora,b.t,b.t+.8);if(p<=0||p>=1)return"";return Array.from({length:6},(_,k)=>{const a=b.a+(k-2.5)*.35,d=64+50*io(p),y=30*p*p;return `<circle class="crumb" cx="${Math.cos(a)*d}" cy="${Math.sin(a)*d+y}" r="${3*(1-p)+.5}" opacity="${1-p}"/>`}).join("")}).join("");
    const ult=lst.filter(b=>agora>=b.t).pop(),q=ult?agora-ult.t:9;ck.setAttribute("transform",`rotate(${4*Math.exp(-6*q)*Math.sin(28*q)})`)};
  const loop=()=>{const a=(performance.now()-t0)/1000;desenhar(a,lista);if(lista.some(b=>a-b.t<1.2))raf=requestAnimationFrame(loop)};
  sv.addEventListener("click",e=>{const r=sv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*160-80,y=(e.clientY-r.top)/r.height*160-80;
    if(lista.length>=6){lista=[];t0=performance.now()}lista.push({a:Math.atan2(y,x),t:(performance.now()-t0)/1000});cancelAnimationFrame(raf);loop()});
  return{demo(t){desenhar(t,BITES.map(([g,tt])=>({a:g*Math.PI/180,t:tt})))},reset(){lista=[];desenhar(0,[])}}}
});

/* 18. Dock com lupa */
const DOCK=[["#007AFF","⌂"],["#34C759","✆"],["#FF9500","✎"],["#FF2D55","♫"],["#AF52DE","★"]];
def({id:"dock",titulo:"Dock com lupa",desc:"Passe o mouse sobre o dock: os ícones perto do ponteiro crescem, com queda suave para os vizinhos.",mola:"follow 900/50 · settle 280/22",dur:4,
 html:`<div class="ix-dock">${DOCK.map(([c,i])=>`<i style="background:${c}">${i}</i>`).join("")}</div><i class="ix-cursor"></i>`,
 init(el){const dock=el.querySelector(".ix-dock"),ics=[...dock.children],cur=el.querySelector(".ix-cursor");
  const escala=px=>ics.map(ic=>{const c=ic.offsetLeft+ic.offsetWidth/2,d=Math.abs(px-c);return 1+.6*Math.max(0,Math.cos(Math.min(Math.PI/2,d/100*Math.PI/2)))});
  const draw=ss=>ics.forEach((ic,i)=>ic.style.transform=`scale(${ss[i]})`);
  const m=ics.map(()=>Mola.criar(1,"follow")),an=Mola.animar(m,()=>draw(m.map(x=>x.x)));
  dock.addEventListener("pointermove",e=>{const x=e.clientX-dock.getBoundingClientRect().left;escala(x).forEach((s,i)=>{m[i].preset("follow");m[i].alvo=s});an.iniciar()});
  dock.addEventListener("pointerleave",()=>{m.forEach(x=>{x.preset("settle");x.alvo=1});an.iniciar()});
  return{demo(t){const W=dock.clientWidth,x=kf(t,[[0,-60],[.5,-60],[3.2,W+60],[4,W+60]],io),st=el.querySelector(".an-stage"),sr=st.getBoundingClientRect(),dr=dock.getBoundingClientRect();
    draw(escala(x));cur.style.transform=`translate(${dr.left-sr.left+x}px,${dr.top-sr.top+dock.clientHeight-30}px)`},reset(){m.forEach(x=>x.fixar(1));draw(m.map(()=>1))}}}
});

const todos=()=>[...ITENS,...(window.acervoIxMais||[]),...(window.acervoIxDetalhes||[])];
V.interacoes=()=>`<section class="sec"><div class="vt">
 <div class="vt-intro"><div><h2>Interações</h2><p>${todos().length} microinterações com física de mola de verdade: rigidez e amortecimento em vez de curvas fixas. Cada card mostra o preset de mola que usa. Do 29 em diante são detalhes de acabamento (troca de ícone, raio concêntrico, números tabulares, menu com origem, tabela que vira cartões…) tirados de Jakub Krehel, Emil Kowalski, Vercel, transitions.dev e Responsive Strategy. O botão GIF grava cada uma quadro a quadro, a 25 quadros por segundo.</p></div><span class="vt-tag">d3motion e detalhes de acabamento</span></div>
 <div class="an-grid">${todos().map(o=>`<div class="an-card ix${o.wide?" wide":""}" id="ix-${o.id}"${o.fonte?` data-fonte="${o.fonte}"`:""}><div class="an-stage">${o.html}</div><div class="an-meta"><div><h3>${o.titulo}</h3><p>${o.desc}</p><span class="ix-mola">Mola: ${o.mola}</span></div></div></div>`).join("")}</div>
</div></section>`;

AFTER.interacoes=()=>{document.querySelectorAll(".ix .vt-seg").forEach(Mola.segmentado);todos().forEach(o=>{const el=document.getElementById("ix-"+o.id);if(!el)return;
  try{const api=o.init(el);el.__dur=o.dur;el.__renderAt=t=>{el.classList.add("ix-demo");api.demo(t)};el.__fim=()=>{el.classList.remove("ix-demo");api.reset()}}
  catch(e){console.error("Interação "+o.id,e)}})};
})();
