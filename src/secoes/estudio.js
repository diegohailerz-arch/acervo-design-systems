/* ---------- Página inicial: estúdio 3D e cartões das seções principais ----------
   Referências: basement.studio (cena 3D do estúdio com pessoa e cachorro, seleção hachurada) e
   rauno.me (faixa de cartões grandes na horizontal, texto em linhas recuadas, uma forma geométrica por cartão, régua com indicador).
   O 3D vem de estudio-modelos.js + estudio-moveis.js + estudio-cenario.js + estudio-gente.js + estudio-3d.js + estudio-pos.js; a janela de carregamento, de carregando.js.
   O movimento dos cartões, da régua e do rodapé fica em estudio-pagina.js. Prefixo st- */
(()=>{
const THREE_URL="https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js";
/* Seções principais (as mesmas da barra superior). Cada cartão: nome, número grande, frase e uma prévia viva do conteúdo */
const nomeRota=id=>(ROUTES.find(r=>r[0]===id)||[,id])[1];
/* Número da seção: a mesma ordem das etiquetas do 3D e da passagem em pixels */
const NUM=id=>{const i=ROUTES.filter(([r])=>!["inicio","sobre"].includes(r)).findIndex(([r])=>r===id);return i<0?"":String(i+1).padStart(2,"0")};
const SETA_BAIXO='<svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor" aria-hidden="true"><path d="M4 0h2v8h2v2H6v2H4v-2H2V8h2zM0 6h2v2H0zM8 6h2v2H8zM4 12h2v2H4z"/></svg>';
/* Odômetro: uma coluna de 0 a 9 por dígito; o CSS rola até o dígito certo quando o cartão aparece (o <u> invisível dá a largura do dígito final) */
const digitos=n=>`<span class="st-vh">${n}</span>`+String(n).split("").map((d,i)=>`<span class="st-dig" style="--d:${d};--i:${i}" aria-hidden="true"><u>${d}</u><i>${"0123456789".split("").join("<br>")}</i></span>`).join("");
/* Rodapé: esteira de monogramas, índice de todas as seções e a marca em pixel */
const conta=(id,c)=>{try{return c||CONTA[id]||""}catch(e){return c||""}};
/* Pronto para copiar: as seções de elementos com botão Código, cada uma com uma prévia em CSS (pausa fora da tela por pausarFora) */
const COPIA=[["animacoes","Componentes animados, texto e fundos que reagem ao ponteiro.","<i></i><i></i><i></i><i></i><i></i>"],
  ["interacoes","Microinterações com física de mola: arrastar, segurar, puxar.",'<span class="trilho"><i></i></span>'],
  ["transicoes","Trocas de tela e de estado, do fade ao container transform.",'<span class="a"></span><span class="b"></span>'],
  ["graficos","Gráficos em SVG sem biblioteca, com cores testadas para daltonismo.",[1,2,3,4].map(k=>`<i style="--c:var(--vt-s${k});--k:${k}"></i>`).join("")],
  ["vitrine","Controles no estilo Apple: calendário, anéis, roda de horário.",'<span class="sw"><i></i></span>'],
  ["laboratorio","O exemplo mínimo de dez bibliotecas de animação e 3D.",'<svg viewBox="0 0 64 40"><ellipse cx="32" cy="20" rx="28" ry="15" pathLength="1"/></svg>']];
const totalCopia=()=>COPIA.reduce((s,[id])=>s+(+conta(id)||0),0);
const copia=()=>`<section class="st-copia" aria-label="Elementos prontos para copiar">
    <div class="st-copia-topo"><h2>Pronto para copiar</h2><p>${totalCopia()} elementos em HTML, CSS e JavaScript puros, sem framework. O botão <b>Código</b> de cada um baixa um arquivo que abre sozinho.</p></div>
    <ul>${COPIA.map(([id,txt,vis])=>`<li><a class="st-cp" href="#${id}" data-r="${id}"><div class="st-cp-vis st-p-${id}" aria-hidden="true">${vis}</div>
      <div class="st-cp-txt"><small>${NUM(id)}</small><b>${esc(nomeRota(id))}</b><span>${conta(id)}</span><p>${txt}</p></div></a></li>`).join("")}</ul>
  </section>`;
const fim=()=>`<section class="st-fim" aria-label="Todas as seções">
    <div class="st-indice"><h2>O acervo inteiro</h2><ol>${ROUTES.filter(([id])=>id!=="inicio").map(([id,nome,c])=>`<li><a href="#${id}" data-r="${id}"><small>${NUM(id)}</small><b>${esc(nome)}</b><span>${conta(id,c)}</span>${arrow}</a></li>`).join("")}</ol></div>
    <p class="st-assina">Feito por Diego Hailer, com a Lais e a Amora.</p>
    <p class="st-marca" aria-hidden="true">ARCHIVE</p>
  </section>`;
const thumbMux=v=>`https://image.mux.com/${v.mux}/thumbnail.webp?time=${v.thumbT||5}&width=320`;
const CARTOES=()=>[
  ["sistemas",SYS.length,"design systems públicos, com site, código e Storybook.",
    ()=>`<ul class="st-v-sis">${[...SYS.filter(x=>x.destaque),...SYS.filter(x=>!x.destaque)].filter((x,i,a)=>a.findIndex(y=>y.empresa===x.empresa)===i).slice(0,10).map(x=>`<li style="--c:${x.cor}"><i></i><b>${esc(x.empresa)}</b><span>${esc(x.nome)}</span></li>`).join("")}</ul>`],
  ["diretorios",DIRS.length,"guias, tokens, ícones, acessibilidade e ferramentas.",
    ()=>`<ul class="st-v-lista">${DIRS.slice(0,6).map(d=>`<li><b>${esc(d.nome)}</b><span>${esc(d.tipo)}</span></li>`).join("")}</ul>`],
  ["componentes",COMPS.length,"padrões de componente com os nomes que cada sistema usa.",
    ()=>`<div class="st-v-comp">${[["btn","Botão"],["tgl","Switch"],["chk","Checkbox"],["sld","Slider"],["tabs","Abas"],["av","Avatares"]].map(([k,n])=>`<figure>${glyph(k)}<figcaption>${n}</figcaption></figure>`).join("")}</div>`],
  ["animacoes",null,"elementos de interface animados com molas, gestos e microinterações.",
    ()=>`<div class="st-v-anim"><span class="bola"></span><span class="chave"><i></i></span><span class="barras"><i></i><i></i><i></i><i></i></span></div>`],
  ["motion",REFS_MOTION.length,"referências de animação, transições e direção de filme.",
    ()=>`<canvas class="st-v-tela" width="360" height="240" aria-hidden="true"></canvas>`],
  ["videos",DATA.videos.length,"vídeos de lançamento com capítulos, créditos e o post original.",
    ()=>`<div class="st-v-vid">${DATA.videos.slice(0,6).map(v=>`<span><b>${esc(initials(v.empresa))}</b><img src="${thumbMux(v)}" alt="" loading="lazy" onerror="this.remove()"></span>`).join("")}</div>`]];

V.inicio=()=>{
  const cs=CARTOES();
  return `
  <section class="st-inicio">
    <div class="st-palco" id="estudio">
      <div class="st-hud"><h1 class="st-titulo" aria-label="Didi's Design Systems Archive">${["Didi's","Design","Systems"].map((p,i)=>`<b style="--i:${i}" aria-hidden="true">${p}</b>`).join(" ")} <span aria-hidden="true">${[..."Archive"].map((c,i)=>`<i style="--i:${i}">${c}</i>`).join("")}</span></h1>
        <p class="st-lede" style="--i:4">${SYS.length} design systems, referências de motion e ${totalCopia()} elementos de interface prontos para copiar. <span class="st-dica-mouse">Cada objeto do estúdio abre uma seção.</span><span class="st-dica-toque">Toque num marcador para abrir a seção.</span></p></div>
      <svg class="st-sel" aria-hidden="true"><defs><pattern id="stHachura" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6"/></pattern></defs><polygon points=""/></svg><span class="st-tag" aria-hidden="true"></span>
      <div class="st-falha" hidden><span>ARCHIVE</span><p>Não deu para carregar o estúdio 3D agora. O resto da página funciona normalmente.</p></div>
      <button type="button" class="st-role"><span class="st-dica-mouse">Role</span><span class="st-dica-toque">Ver as seções</span> ${SETA_BAIXO}</button><div class="st-costura" aria-hidden="true"></div>
    </div>
  </section>
  <section class="st-faixa" aria-label="Seções principais">
    <div class="st-faixa-topo"><h2>Por onde começar</h2>
      <div class="st-regua" id="stRegua" role="scrollbar" aria-orientation="horizontal" aria-controls="stCards" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0" aria-label="Posição na faixa de seções">${"<i></i>".repeat(18)}<b></b></div></div>
    <div class="st-cards" id="stCards">${cs.map(([id,n,frase,vis])=>{const nome=nomeRota(id);
      const qtd=n??(()=>{try{return CONTA[id]}catch(e){return ""}})();
      return `<a class="st-card" href="#${id}" data-r="${id}">
        <div class="st-info"><h3><small>${NUM(id)}</small>${esc(nome)}</h3><p class="st-num">${qtd?digitos(qtd):""}</p><p class="st-frase">${frase}</p><span class="st-abrir">Abrir ${arrow}</span></div>
        <div class="st-vis" aria-hidden="true">${vis()}</div></a>`}).join("")}</div>
    <div class="st-pontos" aria-hidden="true">${"<i></i>".repeat(cs.length)}</div>
  </section>${copia()}${fim()}`;
};

/* Prévia de Motion: o ato Harmonia (John Whitney) do campo de pixels, rodando só enquanto o cartão aparece na tela */
function telaMotion(){
  const cv=document.querySelector(".st-v-tela");if(!cv)return()=>{};
  const g=cv.getContext("2d"),ato=(window.acervoAtos||[])[1],W=cv.width,H=cv.height;let raf=0,vis=false,t0=performance.now();
  const cores=["#E8E8EC","#7C98FF","#D946EF","#4FC98A","#F59E0B"];
  const pinta=agora=>{const t=(agora-t0)/1000;g.fillStyle="rgba(10,11,14,.35)";g.fillRect(0,0,W,H);
    if(ato){const e={t,tl:t%9,W,H,G:10,mouse:null};ato.quadro(e);g.save();
      ato.livres(e,(c,a,x,y,sz)=>{g.globalAlpha=Math.min(1,a);g.fillStyle=cores[c]||cores[0];g.fillRect(x-sz/2,y-sz/2,sz,sz)});g.restore();g.globalAlpha=1}
    raf=vis?requestAnimationFrame(pinta):0};
  const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting&&!Mola.reduzir();if(vis&&!raf)raf=requestAnimationFrame(pinta)});io.observe(cv);
  if(Mola.reduzir())pinta(performance.now()+4000);
  return()=>{vis=false;cancelAnimationFrame(raf);io.disconnect()};
}

let jaCarregou=false;
const antes=AFTER.inicio;
AFTER.inicio=()=>{
  antes&&antes();
  const el=$("#estudio");if(!el)return;
  trilho();const pararMotion=telaMotion(),pararPagina=window.acervoInicio?acervoInicio.ligar():()=>{};
  /* Título: espera o estúdio (e a janela de carregamento) para entrar palavra por palavra */
  const hud=el.querySelector(".st-hud"),entra=()=>hud.classList.replace("espera","entrou");if(!Mola.reduzir())hud.classList.add("espera");

  /* 3D: janela de carregamento só na primeira visita da sessão */
  const reduzir=Mola.reduzir(),mostrar=!jaCarregou&&!reduzir;jaCarregou=true;
  const L=window.acervoCarregando;if(mostrar)L.abrir();
  const arquivos=["sistemas.json","diretorios.json","componentes.json","pecas.json","estilos.json","videos.json","sons.json","three.module.min.js"];
  let k=0;const fila=mostrar?setInterval(()=>{if(k<arquivos.length-1){L.progresso((k+1)/(arquivos.length+2),`Carregando ${arquivos[k]}`);k++}},170):0;
  const t0=performance.now();let ctl=null,vivo=true;
  import(THREE_URL).then(async T=>{
    if(!vivo)return;clearInterval(fila);
    if(mostrar){L.progresso(.82,"Montando o estúdio");await new Promise(r=>setTimeout(r,60))}
    try{await document.fonts.load("64px Silkscreen")}catch(e){}
    ctl=window.acervoEstudio3D.iniciar(el,T);
    /* Espera os programas do 3D compilarem (fora da thread principal) antes de fechar a janela de carregamento */
    await ctl.pronto;
    if(mostrar){L.progresso(.94,"Chamando a Amora");await new Promise(r=>setTimeout(r,Math.max(0,1500-(performance.now()-t0))));await L.fechar()}
    entra();
  }).catch(err=>{entra();clearInterval(fila);if(mostrar)L.fechar();el.querySelector(".st-falha").hidden=false;el.classList.add("falhou")});

  const fim=()=>{vivo=false;ctl&&ctl.parar();pararMotion();pararPagina();removeEventListener("hashchange",fim)};
  addEventListener("hashchange",fim);
};

/* Faixa estilo Rauno: cartões na horizontal; na régua, o retângulo desliza conforme a rolagem; clicar ou arrastar na régua leva até lá */
function trilho(){
  const box=$("#stCards"),regua=$("#stRegua"),ind=regua.querySelector("b"),cards=[...box.querySelectorAll(".st-card")];
  cards.forEach(c=>c.addEventListener("click",e=>{if(!window.acervoPassagem||e.ctrlKey||e.metaKey)return;e.preventDefault();acervoPassagem.ir("#"+c.dataset.r,nomeRota(c.dataset.r),NUM(c.dataset.r))}));
  const marca=()=>{const max=box.scrollWidth-box.clientWidth,p=max>0?box.scrollLeft/max:0;ind.style.setProperty("--p",p.toFixed(4));regua.setAttribute("aria-valuenow",Math.round(p*100))};
  box.addEventListener("scroll",marca,{passive:true});addEventListener("resize",marca);marca();
  const ir=(p,suave)=>box.scrollTo({left:Math.max(0,Math.min(1,p))*(box.scrollWidth-box.clientWidth),behavior:suave&&!Mola.reduzir()?"smooth":"auto"});
  const pos=e=>{const r=regua.getBoundingClientRect();return(e.clientX-r.left)/r.width};
  let arrasta=false;
  regua.addEventListener("pointerdown",e=>{arrasta=true;regua.setPointerCapture(e.pointerId);box.style.scrollSnapType="none";ir(pos(e),true)});
  regua.addEventListener("pointermove",e=>{if(arrasta)ir(pos(e),false)});
  regua.addEventListener("pointerup",()=>{arrasta=false;box.style.scrollSnapType=""});
  regua.addEventListener("keydown",e=>{const d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!d)return;e.preventDefault();box.scrollBy({left:d*cards[0].offsetWidth,behavior:Mola.reduzir()?"auto":"smooth"})});
  /* Roda do mouse na vertical passa um cartão inteiro por vez enquanto houver cartão para aquele lado; depois a página volta a rolar.
     (Somar o delta ao scrollLeft não funciona: o encaixe obrigatório puxa de volta e a página fica presa no lugar.) */
  let trava=0,acum=0;
  box.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const max=box.scrollWidth-box.clientWidth,d=Math.sign(e.deltaY);
    if(!(d>0&&box.scrollLeft<max-2||d<0&&box.scrollLeft>2))return;e.preventDefault();
    const agora=performance.now();if(agora<trava)return;if(Math.sign(acum)!==d)acum=0;acum+=e.deltaY;if(Math.abs(acum)<40)return;acum=0;trava=agora+380;
    const passo=cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:box.clientWidth,i=Math.round(box.scrollLeft/passo)+d;
    box.scrollTo({left:Math.max(0,Math.min(max,i*passo)),behavior:Mola.reduzir()?"auto":"smooth"})},{passive:false});
}
})();
