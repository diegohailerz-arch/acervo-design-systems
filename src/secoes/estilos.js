/* ---------- Estilos: linguagens visuais e sonoras para filmes feitos por código ---------- */
/* Dados em data/estilos.json, traduzidos de quatro repositórios (Explainer Video, MG Styles 15, Huashu Art Motion, Anidoodle). Reusa .tools .chips .grouph .grid .card e .pf-* de pecas.css */
(()=>{
const ESTILOS = DATA.estilos;
const FONTES = [
  ["Explainer Video","https://github.com/doorlessai/explainer-video","MIT","Ver a demo"],
  ["MG Styles 15","https://github.com/Vincentwei1021/mg-styles-15","MIT","Ver o filme"],
  ["Huashu Art Motion","https://github.com/alchaincyf/huashu-art-motion","MIT","Ver a fonte"],
  ["Anidoodle","https://github.com/alexgreensh/anidoodle","Apache-2.0","Ver a fonte"]
].filter(f=>ESTILOS.some(e=>e.fonte===f[0]));
let fonte="Todas", grupo="Todos", q="";
const gruposDe = f=>[...new Set(ESTILOS.filter(e=>f==="Todas"||e.fonte===f).map(e=>e.grupo))];
const conta = (f,g)=>ESTILOS.filter(e=>(f==="Todas"||e.fonte===f)&&(g==="Todos"||e.grupo===g)).length;
const chips = (id,itens,atual,n)=>`<div class="chips" id="${id}">${itens.map(t=>`<button class="chip ${t===atual?"on":""}" data-k="${esc(t)}">${esc(t)} <span style="opacity:.6">${n(t)}</span></button>`).join("")}</div>`;

function estiloCard(e){
  const f=FONTES.find(x=>x[0]===e.fonte);
  return `<div class="card pf-card"><span class="kind">${esc(e.grupo)}</span><h3 class="es-nome">${esc(e.nome)}</h3><p>${esc(e.desc)}</p>
    ${e.prompt?`<dl><dt>Prompt</dt><dd>${esc(e.prompt)}</dd></dl>`:""}
    <div class="pf-pe"><span class="es-fonte">${esc(e.fonte)}${e.tecnica?` · ${esc(e.tecnica)}`:""}</span>${ext(e.url,f?f[3]:"Abrir")}</div></div>`;
}

V.estilos = () => `<section class="sec">
    <div class="sec-h"><h2>Estilos</h2></div>
    <p class="lede pf-lede">${ESTILOS.length} linguagens para filmes e animações feitos por código: estilos de explicativo, de motion design, de pintura em movimento, de traço, de câmera e de música, cada um com como ele se parece e como se move. Traduzido de ${FONTES.map(f=>`${ext(f[1],f[0])} (${f[2]})`).join(", ")}. Nomes de estúdios e séries foram trocados por descrições do estilo.</p>
    <div class="tools"><label class="field"><span style="color:var(--muted)">⌕</span><input id="esQ" placeholder="Filtrar: aquarela, pixel, 3D, mapa, giz, jazz…" value="${esc(q)}"></label></div>
    <div class="pf-filtros">
      <div class="pf-linha"><span>Fonte</span>${chips("esFontes",["Todas",...FONTES.map(f=>f[0])],fonte,t=>conta(t,"Todos"))}</div>
      <div class="pf-linha"><span>Grupo</span><div id="esGruposBox"></div></div>
    </div>
    <div class="count" id="esCount"></div>
    <div id="esLista"></div>
  </section>`;

AFTER.estilos = () => {
  /* Grupos dependem da fonte escolhida */
  const grupos=()=>{const gs=gruposDe(fonte);if(grupo!=="Todos"&&!gs.includes(grupo))grupo="Todos";
    $("#esGruposBox").innerHTML=chips("esGrupos",["Todos",...gs],grupo,t=>conta(fonte,t))};
  const draw=()=>{
    const termo=limpo(q.trim());
    const r=ESTILOS.filter(e=>(fonte==="Todas"||e.fonte===fonte)&&(grupo==="Todos"||e.grupo===grupo)&&limpo(`${e.nome} ${e.desc} ${e.grupo} ${e.tecnica||""} ${e.prompt||""}`).includes(termo));
    $("#esLista").innerHTML=r.length?gruposDe(fonte).map(g=>{const rs=r.filter(e=>e.grupo===g);
      return rs.length?`<h3 class="grouph">${esc(g)} <small>${rs.length}</small></h3><div class="grid">${rs.map(estiloCard).join("")}</div>`:""}).join("")
      :`<div class="empty">Nenhum estilo com esses filtros. Tente outro termo ou volte para Todas.</div>`;
    $("#esCount").textContent=`${r.length} de ${ESTILOS.length} estilos`;
  };
  $("#esQ").addEventListener("input",e=>{q=e.target.value;draw()});
  $("#esFontes").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;fonte=b.dataset.k;
    document.querySelectorAll("#esFontes .chip").forEach(c=>c.classList.toggle("on",c===b));grupos();draw()});
  $("#esGruposBox").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;grupo=b.dataset.k;
    document.querySelectorAll("#esGrupos .chip").forEach(c=>c.classList.toggle("on",c===b));draw()});
  grupos();draw();
};
})();
