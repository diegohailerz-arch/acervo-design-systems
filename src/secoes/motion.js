/* ---------- Motion: referências de animação, movimento em design systems, transições, componentes animados e direção de filme ---------- */
/* Os itens vêm de data/diretorios.json; entram aqui os tipos listados em MOTION_TIPOS (src/app.js). Sem CSS próprio: reusa .tools, .chips, .grouph e .grid */
(()=>{
const REFS = REFS_MOTION, TIPOS = MOTION_TIPOS.filter(t=>REFS.some(r=>r.tipo===t));
let tipo="Todos", q="";

V.motion = () => `<section class="sec">
    <div class="sec-h"><h2>Motion</h2></div>
    <p class="lede">Bibliotecas de animação, diretrizes de movimento dos design systems, padrões de transição, componentes animados prontos para copiar e guias de direção de filme. Para ver movimento rodando aqui mesmo, abra <a href="#animacoes" style="color:var(--accent)">Animações</a>, <a href="#transicoes" style="color:var(--accent)">Transições</a>, <a href="#interacoes" style="color:var(--accent)">Interações</a> ou o <a href="#laboratorio" style="color:var(--accent)">Laboratório</a>. O vocabulário de movimentos de filme está em <a href="#pecas" style="color:var(--accent)">Peças de filme</a>.</p>
    <div class="tools"><label class="field"><span style="color:var(--muted)">⌕</span><input id="moQ" placeholder="Filtrar por nome ou descrição: mola, scroll, Lottie, React…" value="${esc(q)}"></label></div>
    <div class="chips" id="moChips" style="margin-bottom:10px">${["Todos",...TIPOS].map(t=>`<button class="chip ${t===tipo?"on":""}" data-k="${esc(t)}">${esc(t)} <span style="opacity:.6">${t==="Todos"?REFS.length:REFS.filter(r=>r.tipo===t).length}</span></button>`).join("")}</div>
    <div class="count" id="moCount"></div>
    <div id="moLista"></div>
  </section>`;

AFTER.motion = () => {
  /* Lista agrupada por tipo */
  const draw=()=>{
    const termo=limpo(q.trim());
    const r=REFS.filter(d=>(tipo==="Todos"||d.tipo===tipo)&&limpo(`${d.nome} ${d.desc} ${d.url}`).includes(termo));
    $("#moLista").innerHTML=r.length?TIPOS.map(t=>{const rs=r.filter(d=>d.tipo===t);
      return rs.length?`<h3 class="grouph">${esc(t)} <small>${rs.length}</small></h3><div class="grid">${rs.map(d=>linkCard(d,t)).join("")}</div>`:""}).join("")
      :`<div class="empty">Nenhuma referência encontrada. Tente outro termo ou o tipo Todos.</div>`;
    $("#moCount").textContent=`${r.length} de ${REFS.length} referências`;
  };
  $("#moQ").addEventListener("input",e=>{q=e.target.value;draw()});
  $("#moChips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;tipo=b.dataset.k;
    document.querySelectorAll("#moChips .chip").forEach(c=>c.classList.toggle("on",c===b));draw()});
  draw();
};
})();
