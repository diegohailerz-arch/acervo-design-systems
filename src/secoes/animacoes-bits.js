/* ---------- Animações, parte 4 (cards 47 a 55): texto e fundos. Releituras em HTML, CSS e JS puro de componentes do React Bits, Magic UI,
   Aceternity UI e Motion Primitives (a origem de cada um vai na descrição do card). Mesma forma de animacoes-mais.js: MAIS_V e MAIS_AFTER,
   e o botão Código lê este arquivo pelos cards com data-fonte. ---------- */
(function(){
const card=(id,t,d,stage,again=true)=>`<div class="an-card" id="an-${id}" data-fonte="animacoes-bits"><div class="an-stage">${stage}</div><div class="an-meta"><div><h3>${t}</h3><p>${d}</p></div>${again?`<button class="an-again" data-again="${id}">Repetir</button>`:""}</div></div>`;
const GIRA=["se move","responde","respira","convida"];
const FUNDE=["Rascunho","Protótipo","Produto"];
const PROX="Chegue mais perto";
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ic={bolt:svg(`<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`),chart:svg(`<rect x="3" y="12" width="4" height="9" rx="1.5"/><rect x="10" y="7" width="4" height="14" rx="1.5"/><rect x="17" y="3" width="4" height="18" rx="1.5"/>`),
 user:svg(`<circle cx="12" cy="8" r="4.5"/><path d="M3 21a9 9 0 0 1 18 0z"/>`),sino:svg(`<path d="M12 2a6 6 0 0 0-6 6v4l-2 4h16l-2-4V8a6 6 0 0 0-6-6zM9.5 18a2.5 2.5 0 0 0 5 0z"/>`),check:svg(`<path d="M9.5 17.6 4 12.1l2.1-2.1 3.4 3.4L17.9 5 20 7.1z"/>`)};
const METEOROS=[[-6,3.2,0],[10,4.6,-1.2],[26,2.8,-2.6],[42,5.2,-.6],[56,3.8,-3.3],[70,4.2,-1.9],[84,3,-.3]];
const ORBITA=[[50,9,0,"s1","chart",""],[50,9,.5,"s2","sino",""],[88,16,0,"s3","user","inv"],[88,16,.333,"s4","check","inv"],[88,16,.666,"s1","bolt","inv"]];
const FEIXES=[["M22 26C70 26 70 80 116 80","s1",0],["M22 80H116","s2",-.9],["M22 134C70 134 70 80 116 80","s4",-1.7],["M116 80H210","s3",-1.3]];

const MAIS_V=()=>`
 ${card("abGira","Texto giratório","A palavra troca sozinha: as letras sobem em cascata e a pílula ajusta a largura com mola. Releitura do Rotating Text (React Bits).",`<div class="an-gira"><span>Design que</span><span class="pl" id="abGira"></span></div>`,false)}
 ${card("abFunde","Texto que se funde","Uma palavra derrete na outra: desfoque cruzado mais um filtro de limiar, que junta as duas formas. Releitura do Morphing Text (Magic UI).",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="an-funde-f"><feColorMatrix in="SourceGraphic" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 255 -140"/></filter></svg><div class="an-funde" id="abFunde"><b class="on">${FUNDE[0]}</b><b></b></div>`,false)}
 ${card("abProx","Texto por proximidade","Passe o ponteiro: cada letra cresce, sobe e ganha cor conforme a distância. Releitura do Variable Proximity (React Bits).",`<div class="an-prox" id="abProx" role="img" aria-label="${PROX}">${[...PROX].map(c=>`<i aria-hidden="true">${c===" "?"&nbsp;":c}</i>`).join("")}</div>`)}
 ${card("abCont","Contorno revelado","O texto é só contorno; uma luz segue o ponteiro com mola e acende o traço em degradê. Releitura do Text Hover Effect (Aceternity UI).",`<svg class="an-cont" id="abCont" viewBox="0 0 300 100" role="img" aria-label="Acervo"><defs><linearGradient id="an-cont-g" x1="0" x2="1"><stop offset="0" style="stop-color:var(--vt-s2)"/><stop offset=".5" style="stop-color:var(--vt-s3)"/><stop offset="1" style="stop-color:var(--vt-s1)"/></linearGradient><radialGradient id="an-cont-r" gradientUnits="userSpaceOnUse" cx="150" cy="50" r="85"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="an-cont-m"><rect x="-20" y="-20" width="340" height="140" fill="url(#an-cont-r)"/></mask></defs><text x="150" y="50">ACERVO</text><text class="c" x="150" y="50" mask="url(#an-cont-m)">ACERVO</text></svg>`,false)}
 ${card("abCirc","Texto circular","A frase gira devagar em volta do botão; no hover, o anel dá um tranco com mola. Releitura do Circular Text (React Bits) e do Spinning Text (Motion Primitives).",`<div class="an-circ"><div class="gi"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="an-circ-p" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0"/></defs><text><textPath href="#an-circ-p" textLength="470">ACERVO DE DESIGN SYSTEMS · EM MOVIMENTO · </textPath></text></svg></div><b>↗</b></div>`,false)}
 ${card("abMet","Meteoros","Riscos de luz cruzam o cartão em diagonal, cada um com seu tempo. Só CSS. Releitura do Meteors (Magic UI e Aceternity UI).",`<div class="an-met">${METEOROS.map(([x,t,d])=>`<i style="--x:${x}%;--t:${t}s;--d:${d}s"></i>`).join("")}<div class="in"><span class="vt-eyebrow">Lançamento</span><b>Versão 3.0</b></div></div>`,false)}
 ${card("abOndas","Ondas concêntricas","Anéis respiram em volta do botão; o clique solta um pulso que atravessa todos. Releitura do Ripple (Magic UI).",`<button class="an-ondas" id="abOndas" aria-label="Emitir pulso">${[0,1,2,3].map(i=>`<i style="--i:${i}"></i>`).join("")}<b>${ic.bolt}</b></button>`)}
 ${card("abOrb","Órbitas","Ícones giram em duas órbitas, em sentidos opostos, sem tombar. Pare o ponteiro em cima para pausar. Releitura do Orbiting Circles (Magic UI).",`<div class="an-orb"><span class="tr" style="--r:50px"></span><span class="tr" style="--r:88px"></span>${ORBITA.map(([r,t,f,c,k,cl])=>`<i class="${cl}" style="--r:${r}px;--t:${t}s;--f:${f};--c:var(--vt-${c})">${ic[k]}</i>`).join("")}<b>d.</b></div>`,false)}
 ${card("abFeixe","Feixe entre nós","Um feixe de luz corre pelas linhas das fontes até o centro e dali para a saída: mostra dados em trânsito. Releitura do Animated Beam (Magic UI).",`<div class="an-feixe"><svg viewBox="0 0 232 160" aria-hidden="true">${FEIXES.map(([d])=>`<path class="tr" d="${d}"/>`).join("")}${FEIXES.map(([d,c,t])=>`<path class="fx" pathLength="1" d="${d}" style="--c:var(--vt-${c});--d:${t}s"/>`).join("")}</svg><span class="no" style="left:22px;top:26px;--c:var(--vt-s1)">${ic.chart}</span><span class="no" style="left:22px;top:80px;--c:var(--vt-s2)">${ic.sino}</span><span class="no" style="left:22px;top:134px;--c:var(--vt-s4)">${ic.user}</span><span class="no hub" style="left:116px;top:80px">${ic.bolt}</span><span class="no" style="left:210px;top:80px;--c:var(--vt-s3)">${ic.check}</span></div>`,false)}
`;

const MAIS_AFTER=()=>{
  const alive=()=>!!document.getElementById("an-abGira");
  const later=(f,t)=>setTimeout(()=>{if(alive())f()},t);
  const fora=el=>!!el.closest(".fora-da-tela");/* fora da tela não anima (classe posta por pausarFora, em rotas.js) */

  /* Texto giratório */
  const gira=$("#abGira");let giraI=0;
  const giraPoe=()=>{const w=GIRA[giraI++%GIRA.length],de=gira.offsetWidth;
    gira.innerHTML=[...w].map((c,i)=>`<i style="--i:${i}">${c}</i>`).join("");gira.setAttribute("aria-label",w);
    gira.style.width="auto";const para=gira.offsetWidth;if(giraI>1){gira.style.width=de+"px";void gira.offsetWidth}gira.style.width=para+"px"};
  const giraLoop=()=>later(()=>{if(!fora(gira)){gira.classList.add("sai");later(()=>{gira.classList.remove("sai");giraPoe()},Mola.reduzir()?0:160)}giraLoop()},2300);
  giraPoe();giraLoop();

  /* Texto que se funde */
  const funde=$("#abFunde"),fundeB=[...funde.children];let fundeI=0;
  const fundeLoop=()=>later(()=>{if(!fora(funde)){fundeI++;const entra=fundeB[fundeI%2];entra.textContent=FUNDE[fundeI%FUNDE.length];fundeB.forEach(b=>b.classList.toggle("on",b===entra))}fundeLoop()},2500);
  fundeLoop();

  /* Texto por proximidade */
  const prox=$("#abProx"),proxL=[...prox.children],proxPalco=prox.closest(".an-stage");
  const proxEm=(x,y)=>proxL.forEach(l=>{const r=l.getBoundingClientRect(),d=Math.hypot(x-r.left-r.width/2,(y-r.top-r.height/2)*.6);l.style.setProperty("--p",Math.max(0,1-d/70).toFixed(3))});
  proxPalco.addEventListener("pointermove",e=>proxEm(e.clientX,e.clientY));
  proxPalco.addEventListener("pointerleave",()=>proxEm(-999,-999));
  const runProx=()=>{const r=prox.getBoundingClientRect(),t0=performance.now();
    const f=now=>{if(!alive())return;const p=(now-t0)/1500;if(p>=1)return proxEm(-999,-999);proxEm(r.left-30+(r.width+60)*p,r.top+r.height/2);requestAnimationFrame(f)};requestAnimationFrame(f)};

  /* Contorno revelado */
  const cont=$("#abCont"),contR=$("#an-cont-r"),contM=[Mola.criar(150,"soft"),Mola.criar(50,"soft")],contPalco=cont.closest(".an-stage");
  const contA=Mola.animar(contM,()=>{contR.setAttribute("cx",contM[0].x.toFixed(1));contR.setAttribute("cy",contM[1].x.toFixed(1))});
  const contIr=(x,y)=>{contM[0].alvo=x;contM[1].alvo=y;contA.iniciar()};
  contPalco.addEventListener("pointermove",e=>{const r=cont.getBoundingClientRect();contIr((e.clientX-r.left)/r.width*300,(e.clientY-r.top)/r.height*100)});
  contPalco.addEventListener("pointerleave",()=>contIr(150,50));

  /* Ondas concêntricas */
  const ondas=$("#abOndas");
  const runOndas=()=>{ondas.classList.remove("pulso");void ondas.offsetWidth;ondas.classList.add("pulso");later(()=>ondas.classList.remove("pulso"),900)};
  ondas.addEventListener("click",runOndas);

  /* Botões Repetir */
  document.querySelector(".an-grid").addEventListener("click",e=>{const a=e.target.closest("[data-again]");if(!a)return;const k=a.dataset.again;
    if(k==="abProx")runProx();if(k==="abOndas")runOndas()});
};

/* Liga os cards novos à página de Animações */
V.animacoes=(antes=>()=>antes().replace(/\s*<\/div><\/div><\/section>\s*$/,MAIS_V()+" </div></div></section>"))(V.animacoes);
AFTER.animacoes=(antes=>()=>{antes&&antes();MAIS_AFTER()})(AFTER.animacoes);
})();
