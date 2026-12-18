/* ---------- Página inicial: estúdio 3D, trilho de seções e mural de sistemas ----------
   Referências: Lusion (topo com frase e painel 3D arredondado), basement.studio (cena 3D do estúdio com pessoa e cachorro,
   botão Humano/Máquina, mural de marcas em grade), Rauno Freiberg (cards horizontais com régua e formas geométricas).
   O 3D vem de estudio-modelos.js + estudio-3d.js; a janela de carregamento, de carregando.js. Prefixo st- */
(()=>{
const THREE_URL="https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js";
const DESC={sistemas:"Design systems públicos com site, repositório e Storybook.",diretorios:"Guias, tokens, ícones, acessibilidade e ferramentas.",
  componentes:"Padrões de componente com os nomes que cada sistema usa.",vitrine:"Calendário, anéis, ajustes e seletores no estilo Apple.",
  graficos:"Tipos de gráfico com tooltip, animação e tabela.",animacoes:"Elementos de interface animados com molas e gestos.",
  transicoes:"Trocas de tela e de estado com os tokens de movimento.",interacoes:"Microinterações com mola, cada uma com demonstração.",
  laboratorio:"Motion, Anime.js, Three.js, Lottie e outras bibliotecas ao vivo.",motion:"Referências de animação, transições e direção de filme.",
  pecas:"Vocabulário de movimentos para filmes de produto.",estilos:"Linguagens visuais para filmes e animações por código.",
  audio:"Sons de interface sintetizados e referências.",trilha:"Elementos de cinema, cues e exportação em WAV.",
  videos:"Vídeos de lançamento com capítulos e créditos.",portais:"Portais de documentação para desenvolvedores.",checklist:"O que um design system precisa ter, item por item."};
const FORMAS=["circulo","quadrado","meia","anel","barras","losango"];

V.inicio=()=>{
  /* Mural: os destaques primeiro, completando 24 com big tech e produto */
  const secs=ROUTES.filter(([id])=>DESC[id]),pop=[...SYS.filter(s=>s.destaque),...SYS.filter(s=>!s.destaque&&["big","saas"].includes(s.cat))].slice(0,24);
  return `
  <section class="st-inicio">
    <div class="st-palco" id="estudio">
      <div class="st-hud">
        <div class="st-titulo">
          <h1>Didi's Design Systems <span>Archive</span></h1>
          <p>Um estúdio com ${secs.length} seções de design systems, componentes, motion e som. Cada objeto abre uma.</p>
        </div>
        <div class="st-acoes"><button class="st-pilula" id="stBuscar" type="button">Buscar <kbd>Ctrl K</kbd></button><a class="st-pilula forte" href="#sistemas">Explorar <span>${SYS.length}</span></a></div>
      </div>
      <p class="st-status"><i></i>Diego no estúdio · Amora de olho na bola</p>
      <svg class="st-sel" aria-hidden="true"><defs><pattern id="stHachura" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6"/></pattern></defs><polygon points=""/></svg><span class="st-tag" aria-hidden="true"></span>
      <div class="st-falha" hidden><span>ARCHIVE</span><p>Não deu para carregar o estúdio 3D agora. O resto da página funciona normalmente.</p></div>
      <div class="st-modo" role="group" aria-label="Como ver o estúdio"><button type="button" data-m="humano" aria-pressed="true">Humano</button><button type="button" data-m="maquina" aria-pressed="false">Máquina</button></div>
      <p class="st-dica">Passe o mouse nos objetos · clique para abrir</p>
    </div>
    <div class="st-mais" aria-hidden="true"><span>+</span><span>+</span><span>Role para explorar</span><span>+</span><span>+</span></div>
  </section>
  <section class="st-tese">
    <h2>Referências que dá para abrir, tocar e recriar.</h2>
    <p>${SYS.length} design systems públicos de empresas como Apple, Adobe, Atlassian, IBM e Microsoft, com diretórios, componentes, portais de desenvolvedores e um laboratório de movimento e som.</p>
  </section>
  <section class="st-trilho" aria-label="Seções do acervo">
    <div class="st-regua" role="tablist" aria-label="Ir para a seção">${secs.map(([id,l],i)=>`<button type="button" role="tab" data-i="${i}" aria-label="${esc(l)}"></button>`).join("")}</div>
    <div class="st-cards" id="stCards">${secs.map(([id,l,c],i)=>`<a class="st-card" href="#${id}" data-r="${id}">
      <span class="st-forma ${FORMAS[i%FORMAS.length]}" aria-hidden="true"></span>
      <span class="st-num">${String(i+1).padStart(2,"0")}</span>
      <h3>${esc(l)}</h3><p>${DESC[id]}</p><b class="st-qtd">${c||""}</b></a>`).join("")}</div>
  </section>
  <section class="st-mural">
    <div class="st-mural-h"><h2>Sistemas em destaque</h2><a href="#sistemas">Ver os ${SYS.length}</a></div>
    <div class="st-grade">${pop.map(s=>`<a class="st-logo" href="${s.site}" target="_blank" rel="noopener" style="--c:${s.cor}"><b>${esc(s.empresa)}</b><small>${esc(s.nome)}</small><i></i><i></i><i></i><i></i></a>`).join("")}</div>
  </section>
  <section class="sec">
    <div class="sec-h"><h2>Feitos no Brasil</h2><a href="#sistemas" data-cat="br">Ver todos</a></div>
    <div class="list">${SYS.filter(s=>s.br).map(sysRow).join("")}</div>
  </section>
  <section class="sec">
    <div class="sec-h"><h2>Portais de desenvolvedores</h2><a href="#portais">Ver todos</a></div>
    <div class="grid">${["Apple Developer","Atlassian Developer","Adobe Developer","Claude Developer Platform"].map(n=>PORTALS.find(p=>p.nome===n)).filter(Boolean).map(p=>linkCard(p,p.grupo)).join("")}</div>
  </section>`;
};

let jaCarregou=false;
const antes=AFTER.inicio;
AFTER.inicio=()=>{
  antes&&antes();
  const el=$("#estudio");if(!el)return;
  $("#stBuscar").addEventListener("click",()=>$("#openPal").click());
  trilho();

  /* Contagens das seções de demonstração vêm da barra lateral (rotas.js conta os cards) */
  document.querySelectorAll(".st-card").forEach(c=>{const q=c.querySelector(".st-qtd");if(!q.textContent){const s=document.querySelector(`#menu a[data-r="${c.dataset.r}"] small`);q.textContent=s?s.textContent:""}});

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
    if(mostrar){L.progresso(.94,"Chamando a Amora");await new Promise(r=>setTimeout(r,Math.max(0,1500-(performance.now()-t0))));await L.fechar()}
  }).catch(err=>{clearInterval(fila);if(mostrar)L.fechar();el.querySelector(".st-falha").hidden=false;el.classList.add("falhou")});

  el.querySelector(".st-modo").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!ctl)return;
    el.querySelectorAll(".st-modo button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));ctl.modo(b.dataset.m)});
  const fim=()=>{vivo=false;ctl&&ctl.parar();removeEventListener("hashchange",fim)};
  addEventListener("hashchange",fim);
};

/* Trilho estilo Rauno: cards na horizontal, régua de traços em cima marca o card da vez; clique num traço leva até ele */
function trilho(){
  const box=$("#stCards"),traços=[...document.querySelectorAll(".st-regua button")],cards=[...box.children];
  /* Os cards também abrem a seção com a passagem em pixels */
  cards.forEach(c=>c.addEventListener("click",e=>{if(!window.acervoPassagem||e.ctrlKey||e.metaKey)return;e.preventDefault();
    acervoPassagem.ir("#"+c.dataset.r,c.querySelector("h3").textContent,c.querySelector(".st-num").textContent)}));
  const marca=()=>{const meio=box.scrollLeft+box.clientWidth*.35;let i=cards.findIndex(c=>c.offsetLeft+c.offsetWidth>meio);if(i<0)i=cards.length-1;
    traços.forEach((t,j)=>{t.classList.toggle("on",j===i);t.setAttribute("aria-selected",String(j===i))})};
  box.addEventListener("scroll",marca,{passive:true});marca();
  traços.forEach((t,i)=>t.addEventListener("click",()=>box.scrollTo({left:cards[i].offsetLeft-box.offsetLeft,behavior:Mola.reduzir()?"auto":"smooth"})));
  /* Roda do mouse na vertical vira rolagem horizontal enquanto houver card para os lados */
  box.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const max=box.scrollWidth-box.clientWidth;
    if((e.deltaY>0&&box.scrollLeft<max-2)||(e.deltaY<0&&box.scrollLeft>2)){e.preventDefault();box.scrollLeft+=e.deltaY}},{passive:false});
}
})();
