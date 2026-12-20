/* ---------- Animações, parte 5 (cards 56 a 64): componentes que respondem ao ponteiro. Releituras em HTML, CSS e JS puro de componentes do
   React Bits, Magic UI, Aceternity UI, Motion Primitives e Animate UI (a origem de cada um vai na descrição do card). Mesma forma de
   animacoes-mais.js: MAIS_V e MAIS_AFTER, e o botão Código lê este arquivo pelos cards com data-fonte. ---------- */
(function(){
const card=(id,t,d,stage,again=true)=>`<div class="an-card" id="an-${id}" data-fonte="animacoes-ponteiro"><div class="an-stage">${stage}</div><div class="an-meta"><div><h3>${t}</h3><p>${d}</p></div>${again?`<button class="an-again" data-again="${id}">Repetir</button>`:""}</div></div>`;
const MENU=[["Visão geral","12"],["Usinas","48"],["Alertas","3"],["Relatórios","27"]];
const LEQUE=[["Tokens",-57,-10,"s1","s3"],["Ícones",-19,4,"s2","red"],["Padrões",19,-5,"s3","s1"],["Gráficos",57,9,"s4","s1"]];
const GALERIA=[["Tokens","142 variáveis","s1","s3"],["Ícones","1.204 SVGs","s2","red"],["Componentes","58 prontos","s3","s1"],["Padrões","21 fluxos","s4","s1"],["Gráficos","22 tipos","s1","s4"]];
const BARRAS=[[38,"s1"],[62,"s2"],[48,"s3"],[84,"s4"],[70,"s1"]];
const painel=`<b></b><div class="br">${BARRAS.map(([h,c])=>`<i style="--h:${h}%;--c:var(--vt-${c})"></i>`).join("")}</div>`;

const MAIS_V=()=>`
 ${card("apPix","Grade de pixels","No hover, pixels acendem do centro para as bordas e ficam cintilando; ao sair, apagam de fora para dentro. Releitura do Pixel Card (React Bits).",`<div class="an-pix" id="apPix"><canvas aria-hidden="true"></canvas><div class="in"><span class="vt-eyebrow">Plano</span><b>Estúdio</b></div></div>`)}
 ${card("apFa","Faíscas no clique","Cada clique solta oito riscos que se afastam e somem: resposta imediata, em qualquer ponto da área. Releitura do Click Spark (React Bits).",`<div class="an-faisca" id="apFa"><b>Clique em qualquer lugar</b><small>cada clique solta faíscas</small></div>`)}
 ${card("apLente","Lente","Uma lupa segue o ponteiro e amplia o que está embaixo: boa para letra miúda, mapa e detalhe de produto. Releitura do Lens (Aceternity UI e Magic UI).",`<div class="an-lente" id="apLente"><div class="ct"><b>Contrato de manutenção</b><p>Cláusula 4.2: visitas preventivas a cada 90 dias, com relatório em até 5 dias úteis e limpeza dos módulos inclusa.</p><div class="br">${BARRAS.map(([h,c])=>`<i style="--h:${h}%;--c:var(--vt-${c})"></i>`).join("")}</div><small>Letra miúda: reajuste anual pelo IPCA, com aviso de 30 dias.</small></div><div class="lp" aria-hidden="true"></div></div>`)}
 ${card("apSegue","Destaque que segue","O fundo do item viaja com mola até a linha sob o ponteiro, em vez de piscar de uma para outra. Releitura do Animated Background (Motion Primitives).",`<div class="an-segue" id="apSegue"><i class="pl"></i>${MENU.map(([a,b])=>`<button>${a}<span>${b}</span></button>`).join("")}</div>`)}
 ${card("apBorda","Entrada pela borda","A camada entra pelo lado por onde o ponteiro chegou e sai pelo lado por onde ele foi embora. Releitura do Direction Aware Hover (Aceternity UI).",`<div class="an-borda" id="apBorda">${[["Relatórios","12 novos","s1","s3"],["Alertas","3 abertos","s2","red"]].map(([a,b,c1,c2])=>`<button class="t" style="--a:var(--vt-${c1});--b:var(--vt-${c2})"><b>${a}</b><span class="ov"><b>Abrir</b><small>${b}</small></span></button>`).join("")}</div>`)}
 ${card("apLeque","Cartões em leque","Os cartões chegam quicando e ficam em leque; o que recebe o ponteiro endireita e empurra os vizinhos. Releitura do Bounce Cards (React Bits).",`<div class="an-leque on" id="apLeque">${LEQUE.map(([n,x,r,c1,c2],i)=>`<i style="--x:${x}px;--r0:${r}deg;--i:${i};--a:var(--vt-${c1});--b:var(--vt-${c2})">${n}</i>`).join("")}</div>`)}
 ${card("apComp","Antes e depois","Arraste a alça (ou use as setas) para comparar o rascunho com a tela final. Releitura do Compare (Aceternity UI) e do Image Comparison (Motion Primitives).",`<div class="an-comp" id="apComp" role="slider" tabindex="0" aria-label="Comparar antes e depois" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><div class="cm d">${painel}</div><div class="cm a">${painel}</div><i class="al"><b></b></i><span class="rt" style="left:8px">Antes</span><span class="rt" style="right:8px">Depois</span></div>`)}
 ${card("apC3d","Carrossel 3D","Os cartões ficam em perspectiva e o escolhido vem para a frente com mola. Clique num cartão, arraste ou use as setas. Releitura do carrossel 3D do ExpoKit e da Circular Gallery (React Bits).",`<div class="an-c3d" id="apC3d" role="group" aria-label="Carrossel 3D">${GALERIA.map(([a,b,c1,c2],i)=>`<button class="cd" style="--o:${i-2};--ab:${Math.abs(i-2)};z-index:${10-Math.abs(i-2)};align-items:${i>2?"flex-end":"flex-start"};--a:var(--vt-${c1});--b:var(--vt-${c2})"><b>${a}</b><span>${b}</span></button>`).join("")}</div>`)}
 ${card("apCur","Cursor com etiqueta","O cursor vira uma seta com nome, a etiqueta vem atrás com uma mola mais lenta e muda conforme o alvo. Releitura do Cursor (Animate UI e Motion Primitives).",`<div class="an-cur" id="apCur"><div class="al" data-n="Relatório"><b>Relatório</b><small>PDF · 2,4 MB</small></div><div class="al" data-n="Usina"><b>Araucária</b><small>412 kW agora</small></div><span class="pt" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 3l15 7.5-6.5 2-2 6.5z"/></svg><em>Você</em></span></div>`)}
`;

const MAIS_AFTER=()=>{
  const alive=()=>!!document.getElementById("an-apPix");
  const later=(f,t)=>setTimeout(()=>{if(alive())f()},t);
  const lim=(x,a,b)=>Math.max(a,Math.min(b,x));

  /* Grade de pixels */
  const pix=$("#apPix"),pixC=pix.querySelector("canvas"),pixG=pixC.getContext("2d");let pixOn=false,pixN=0,pixU=0,pixId=0,pixCor=[],pixW=0,pixH=0;
  const pixQuadro=now=>{pixId=0;if(!alive())return;const dt=Math.min(.05,(now-pixU)/1000),m=Math.hypot(pixW,pixH)/2;pixU=now;pixN=lim(pixN+(pixOn?2.4:-3.4)*dt,0,1.5);
    pixG.clearRect(0,0,pixW,pixH);
    for(let y=4;y<pixH;y+=9)for(let x=4;x<pixW;x+=9){const v=lim((pixN-Math.hypot(x-pixW/2,y-pixH/2)/m)/.3,0,1);if(!v)continue;
      const k=(x*7+y*13)%10,s=v*(2.4+(Mola.reduzir()?0:1.6*Math.sin(now/260+k)));pixG.globalAlpha=.3+.5*v;pixG.fillStyle=pixCor[k%3];pixG.fillRect(x-s/2,y-s/2,s,s)}
    if(pixOn||pixN>0)pixId=requestAnimationFrame(pixQuadro)};
  const pixLiga=v=>{pixOn=v;
    if(v){const r=pix.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),cs=getComputedStyle(pix);pixW=r.width;pixH=r.height;pixC.width=Math.round(pixW*d);pixC.height=Math.round(pixH*d);pixG.setTransform(d,0,0,d,0,0);
      pixCor=["--vt-s1","--vt-s3","--vt-ink3"].map(c=>cs.getPropertyValue(c).trim())}
    if(!pixId){pixU=performance.now();pixId=requestAnimationFrame(pixQuadro)}};
  pix.addEventListener("pointerenter",()=>pixLiga(true));pix.addEventListener("pointerleave",()=>pixLiga(false));
  const runPix=()=>{pixLiga(true);later(()=>{if(!pix.matches(":hover"))pixLiga(false)},1600)};

  /* Faíscas no clique */
  const fa=$("#apFa");
  const faisca=(x,y)=>{const s=document.createElement("span");s.className="an-fa";s.style.transform=`translate(${x}px,${y}px)`;s.innerHTML=Array.from({length:8},(_,i)=>`<i style="--a:${i*45}deg"></i>`).join("");fa.appendChild(s);setTimeout(()=>s.remove(),600)};
  fa.addEventListener("pointerdown",e=>{const r=fa.getBoundingClientRect();faisca(e.clientX-r.left,e.clientY-r.top)});
  const runFa=()=>[[.3,.32],[.7,.5],[.42,.78]].forEach(([a,b],i)=>later(()=>faisca(fa.clientWidth*a,fa.clientHeight*b),i*220));

  /* Lente */
  const lente=$("#apLente"),lenteL=lente.querySelector(".lp");lenteL.innerHTML=lente.querySelector(".ct").outerHTML;
  const lenteEm=(x,y)=>{lente.style.setProperty("--w",lente.clientWidth+"px");lente.style.setProperty("--x",x.toFixed(1)+"px");lente.style.setProperty("--y",y.toFixed(1)+"px");lente.classList.add("on")};
  lente.addEventListener("pointermove",e=>{const r=lente.getBoundingClientRect();lenteEm(e.clientX-r.left,e.clientY-r.top)});
  lente.addEventListener("pointerleave",()=>lente.classList.remove("on"));
  const runLente=()=>{const w=lente.clientWidth,h=lente.clientHeight,t0=performance.now();
    const f=now=>{if(!alive())return;const p=(now-t0)/2400;if(p>=1){if(!lente.matches(":hover"))lente.classList.remove("on");return}lenteEm(w*(.15+.7*p),h*(.5+.3*Math.sin(p*Math.PI*2)));requestAnimationFrame(f)};requestAnimationFrame(f)};

  /* Destaque que segue */
  const segue=$("#apSegue"),segueB=[...segue.querySelectorAll("button")];
  const segueEm=b=>{const novo=!segue.classList.contains("on");segue.classList.toggle("pula",novo);segue.style.setProperty("--y",b.offsetTop+"px");if(novo)void segue.offsetWidth;segue.classList.remove("pula");segue.classList.add("on")};
  segueB.forEach(b=>{b.addEventListener("pointerenter",()=>segueEm(b));b.addEventListener("focus",()=>segueEm(b))});
  segue.addEventListener("pointerleave",()=>segue.classList.remove("on"));
  const runSegue=()=>{segueB.forEach((b,i)=>later(()=>segueEm(b),i*380));later(()=>{if(!segue.matches(":hover"))segue.classList.remove("on")},segueB.length*380+500)};

  /* Entrada pela borda */
  const borda=$("#apBorda"),bordaT=[...borda.querySelectorAll(".t")];
  const lado=(e,el)=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;return Math.abs(x)>Math.abs(y)?[x<0?-101:101,0]:[0,y<0?-101:101]};
  const bordaPoe=(t,[x,y],anima)=>{const ov=t.querySelector(".ov");ov.classList.toggle("sem",!anima);ov.style.setProperty("--x",x+"%");ov.style.setProperty("--y",y+"%");if(!anima)void ov.offsetWidth};
  const bordaIn=(t,d)=>{bordaPoe(t,d,false);bordaPoe(t,[0,0],true)},bordaOut=(t,d)=>bordaPoe(t,d,true);
  bordaT.forEach(t=>{t.addEventListener("pointerenter",e=>bordaIn(t,lado(e,t)));t.addEventListener("pointerleave",e=>bordaOut(t,lado(e,t)));
    t.addEventListener("focus",()=>{if(t.matches(":focus-visible"))bordaIn(t,[0,101])});t.addEventListener("blur",()=>{if(!t.matches(":hover"))bordaOut(t,[0,101])})});
  const runBorda=()=>{const[a,b]=bordaT;bordaIn(a,[-101,0]);later(()=>bordaOut(a,[101,0]),900);later(()=>bordaIn(b,[0,-101]),700);later(()=>bordaOut(b,[0,101]),1700)};

  /* Cartões em leque */
  const leque=$("#apLeque"),lequeC=[...leque.children];
  const lequeEm=k=>lequeC.forEach((c,i)=>{c.classList.toggle("f",i===k);c.style.setProperty("--e",k<0||i===k?"0px":(i<k?-20:20)+"px")});
  lequeC.forEach((c,i)=>{c.addEventListener("pointerenter",()=>lequeEm(i));c.addEventListener("click",()=>lequeEm(i))});
  leque.addEventListener("pointerleave",()=>lequeEm(-1));
  const runLeque=()=>{lequeEm(-1);leque.classList.remove("on");void leque.offsetWidth;leque.classList.add("on")};

  /* Antes e depois */
  const comp=$("#apComp");
  const compPoe=p=>{p=lim(p,0,100);comp.style.setProperty("--p",p.toFixed(1)+"%");comp.setAttribute("aria-valuenow",Math.round(p));return p};
  const compM=Mola.criar(50,"soft"),compA=Mola.animar([compM],()=>compPoe(compM.x));
  const compDe=e=>{const r=comp.getBoundingClientRect();compA.parar();compM.fixar(compPoe((e.clientX-r.left)/r.width*100))};
  comp.addEventListener("pointerdown",e=>{comp.setPointerCapture(e.pointerId);compDe(e)});
  comp.addEventListener("pointermove",e=>{if(comp.hasPointerCapture(e.pointerId))compDe(e)});
  comp.addEventListener("keydown",e=>{const d={ArrowLeft:-5,ArrowRight:5}[e.key];if(d){e.preventDefault();compM.alvo=lim(compM.alvo+d,0,100);compA.iniciar()}});
  const runComp=()=>[18,84,50].forEach((v,i)=>later(()=>{compM.alvo=v;compA.iniciar()},i*650));

  /* Carrossel 3D */
  const c3=$("#apC3d"),c3C=[...c3.children];let c3I=2,c3X=0,c3Arr=false;
  const c3Ir=i=>{c3I=lim(i,0,c3C.length-1);c3C.forEach((c,k)=>{c.style.setProperty("--o",k-c3I);c.style.setProperty("--ab",Math.abs(k-c3I));c.style.zIndex=10-Math.abs(k-c3I);c.style.alignItems=k>c3I?"flex-end":"flex-start";c.tabIndex=k===c3I?0:-1})};
  c3.addEventListener("pointerdown",e=>{c3X=e.clientX;c3Arr=false});
  c3.addEventListener("pointerup",e=>{const d=e.clientX-c3X;if(Math.abs(d)>24){c3Arr=true;c3Ir(c3I-Math.sign(d)*(Math.abs(d)>90?2:1))}});
  c3C.forEach((c,k)=>c.addEventListener("click",()=>{if(!c3Arr)c3Ir(k);c3Arr=false}));
  c3.addEventListener("keydown",e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();c3Ir(c3I+d);c3C[c3I].focus({preventScroll:true})}});
  c3Ir(2);
  const runC3=()=>[0,1,2,3,4,2].forEach((v,i)=>later(()=>c3Ir(v),i*420));

  /* Cursor com etiqueta */
  const cur=$("#apCur"),curP=cur.querySelector(".pt"),curE=curP.querySelector("em"),curAl=[...cur.querySelectorAll(".al")];
  const curM=[Mola.criar(34,"lead"),Mola.criar(34,"lead"),Mola.criar(34,"trail"),Mola.criar(34,"trail")];
  const curA=Mola.animar(curM,()=>{const[x,y,a,b]=curM.map(m=>m.x);curP.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;curE.style.setProperty("--lx",(a-x).toFixed(1)+"px");curE.style.setProperty("--ly",(b-y).toFixed(1)+"px")});
  const curIr=(x,y)=>{curM.forEach((m,i)=>m.alvo=i%2?y:x);curA.iniciar();const r=cur.getBoundingClientRect();let nome="Você";
    curAl.forEach(a=>{const q=a.getBoundingClientRect(),h=x>q.left-r.left&&x<q.right-r.left&&y>q.top-r.top&&y<q.bottom-r.top;a.classList.toggle("h",h);if(h)nome=a.dataset.n});curE.textContent=nome};
  cur.addEventListener("pointermove",e=>{const r=cur.getBoundingClientRect();curIr(e.clientX-r.left,e.clientY-r.top)});
  cur.addEventListener("pointerleave",()=>curIr(34,34));
  const runCur=()=>{const w=cur.clientWidth,h=cur.clientHeight;[[.3,.5],[.72,.52],[.5,.86],[.14,.18]].forEach(([a,b],i)=>later(()=>curIr(w*a,h*b),i*650))};
  curIr(34,34);

  /* Botões Repetir */
  document.querySelector(".an-grid").addEventListener("click",e=>{const a=e.target.closest("[data-again]");if(!a)return;const k=a.dataset.again;
    if(k==="apPix")runPix();if(k==="apFa")runFa();if(k==="apLente")runLente();if(k==="apSegue")runSegue();if(k==="apBorda")runBorda();
    if(k==="apLeque")runLeque();if(k==="apComp")runComp();if(k==="apC3d")runC3();if(k==="apCur")runCur()});
};

/* Liga os cards novos à página de Animações */
V.animacoes=(antes=>()=>antes().replace(/\s*<\/div><\/div><\/section>\s*$/,MAIS_V()+" </div></div></section>"))(V.animacoes);
AFTER.animacoes=(antes=>()=>{antes&&antes();MAIS_AFTER()})(AFTER.animacoes);
})();
