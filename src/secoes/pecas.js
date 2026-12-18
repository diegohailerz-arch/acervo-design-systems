/* ---------- Peças de filme: vocabulário de movimentos para filmes de produto (catálogo do Cinetic, MIT, traduzido) ---------- */
/* Dados em data/pecas.json. Cada peça: nome do componente, categoria, função no filme, tom, duração em quadros a 30 fps, resumo, quando usar e o que evitar */
(()=>{
const PECAS = DATA.pecas;
const CATS_PF = ["Tipografia","Interface","Objetos","Viradas","Efeitos","Câmera","Fundos","Visuais","Molduras de app"].filter(c=>PECAS.some(p=>p.cat===c));
const FUNCOES = ["Entrada","Saída","Emenda","Ênfase","Construção","Em repouso","Loop"].filter(f=>PECAS.some(p=>p.funcao.includes(f)));
const MOMENTOS_GRUPOS = ["Gancho","Prova","Virada","Chamada final"].filter(g=>DATA.momentos.some(x=>x.grupo===g));
let cat="Todas", fun="Todas", q="";
const seg = n=>(n/30).toLocaleString("pt-BR",{maximumFractionDigits:1});
const chips = (id,itens,atual,conta)=>`<div class="chips" id="${id}">${itens.map(t=>`<button class="chip ${t===atual?"on":""}" data-k="${esc(t)}">${esc(t)} <span style="opacity:.6">${conta(t)}</span></button>`).join("")}</div>`;

function pecaCard(p){
  return `<div class="card pf-card"><span class="kind">${esc(p.funcao.join(" · "))}</span><h3>${esc(p.nome)}</h3><p>${esc(p.resumo)}</p>
    <dl><dt>Use</dt><dd>${esc(p.usar)}</dd>${p.evitar?`<dt>Evite</dt><dd>${esc(p.evitar)}</dd>`:""}</dl>
    <div class="pf-tons">${p.tom.map(t=>`<span>${esc(t)}</span>`).join("")}</div>
    <div class="pf-pe"><span>${p.quadros} quadros · ${seg(p.quadros)} s</span>${ext(PECAS_FONTE+p.arq,"Ver o código")}</div></div>`;
}

V.pecas = () => `<section class="sec">
    <div class="sec-h"><h2>Peças de filme</h2></div>
    <p class="lede pf-lede">${PECAS.length} movimentos nomeados para filmes de lançamento: entradas de texto, viradas entre cenas, efeitos, gestos de interface, câmera e fundos, cada um com quando usar e o que evitar. Traduzido do catálogo do ${ext("https://github.com/Leonxlnx/cinetic","Cinetic")} (licença MIT), onde cada peça é um componente de Remotion. As durações são a 30 quadros por segundo.</p>
    <div class="tools"><label class="field"><span style="color:var(--muted)">⌕</span><input id="pfQ" placeholder="Filtrar por nome ou descrição: íris, cartão, número, cursor, zoom…" value="${esc(q)}"></label></div>
    <div class="pf-filtros">
      <div class="pf-linha"><span>Categoria</span>${chips("pfCats",["Todas",...CATS_PF],cat,t=>t==="Todas"?PECAS.length:PECAS.filter(p=>p.cat===t).length)}</div>
      <div class="pf-linha"><span>Função</span>${chips("pfFuns",["Todas",...FUNCOES],fun,t=>t==="Todas"?PECAS.length:PECAS.filter(p=>p.funcao.includes(t)).length)}</div>
    </div>
    <div class="count" id="pfCount"></div>
    <div id="pfLista"></div>
    <h3 class="grouph" id="momentos">Momentos de launch film <small>${DATA.momentos.length}</small></h3>
    <p class="lede pf-lede">Momentos estudados em filmes de lançamento feitos por motion designers, com o motivo de cada um funcionar, separados pelo papel no filme: gancho, prova, virada e chamada final. Do catálogo do ${ext("https://github.com/Tejashmakwana/motionmaxxing","motionmaxxing")} de Tejas Makwana (Apache-2.0), traduzido e adaptado; o próprio autor marca esse catálogo como não verificado.</p>
    ${MOMENTOS_GRUPOS.map(g=>{const ms=DATA.momentos.filter(x=>x.grupo===g);return `<h3 class="grouph pf-sub">${esc(g)} <small>${ms.length}</small></h3><div class="grid">${ms.map(x=>`<div class="card"><span class="kind">${esc(g)}</span><h3>${esc(x.nome)}</h3><p>${esc(x.desc)}</p></div>`).join("")}</div>`}).join("")}
  </section>`;

AFTER.pecas = () => {
  /* Lista agrupada por categoria */
  const draw=()=>{
    const termo=limpo(q.trim());
    const r=PECAS.filter(p=>(cat==="Todas"||p.cat===cat)&&(fun==="Todas"||p.funcao.includes(fun))&&limpo(`${p.nome} ${p.resumo} ${p.usar} ${p.evitar||""} ${p.tom.join(" ")}`).includes(termo));
    $("#pfLista").innerHTML=r.length?CATS_PF.map(c=>{const rs=r.filter(p=>p.cat===c);
      return rs.length?`<h3 class="grouph">${esc(c)} <small>${rs.length}</small></h3><div class="grid">${rs.map(pecaCard).join("")}</div>`:""}).join("")
      :`<div class="empty">Nenhuma peça com esses filtros. Tente outro termo ou volte para Todas.</div>`;
    $("#pfCount").textContent=`${r.length} de ${PECAS.length} peças`;
  };
  const liga=(id,set)=>$("#"+id).addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;set(b.dataset.k);
    document.querySelectorAll(`#${id} .chip`).forEach(c=>c.classList.toggle("on",c===b));draw()});
  $("#pfQ").addEventListener("input",e=>{q=e.target.value;draw()});
  liga("pfCats",v=>{cat=v});liga("pfFuns",v=>{fun=v});
  draw();
};
})();
