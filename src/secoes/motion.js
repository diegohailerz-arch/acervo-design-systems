/* ---------- Motion: referências de animação, movimento em design systems, transições, componentes animados e direção de filme ---------- */
/* Os itens vêm de data/diretorios.json; entram aqui os tipos listados em MOTION_TIPOS (src/app.js). Reusa .tools, .chips, .grouph e .grid; a tabela de tempos (data/tempos.json) usa motion.css */
(()=>{
const REFS = REFS_MOTION, TIPOS = MOTION_TIPOS.filter(t=>REFS.some(r=>r.tipo===t));
let tipo="Todos", q="";

V.motion = () => `<section class="sec">
    <div class="sec-h"><h2>Motion</h2></div>
    <p class="lede">Bibliotecas de animação, diretrizes de movimento dos design systems, padrões de transição, componentes animados prontos para copiar e guias de direção de filme. Para ver movimento rodando aqui mesmo, abra <a href="#animacoes" style="color:var(--accent)">Animações</a>, <a href="#transicoes" style="color:var(--accent)">Transições</a>, <a href="#interacoes" style="color:var(--accent)">Interações</a> ou o <a href="#laboratorio" style="color:var(--accent)">Laboratório</a>. O vocabulário de movimentos de filme está em <a href="#pecas" style="color:var(--accent)">Peças de filme</a>. No fim da página fica a tabela de tempos de referência, com durações e curvas por tipo de movimento.</p>
    <div class="tools"><label class="field"><span style="color:var(--muted)">⌕</span><input id="moQ" placeholder="Filtrar por nome ou descrição: mola, scroll, Lottie, React…" value="${esc(q)}"></label></div>
    <div class="chips" id="moChips" style="margin-bottom:10px">${["Todos",...TIPOS].map(t=>`<button class="chip ${t===tipo?"on":""}" data-k="${esc(t)}">${esc(t)} <span style="opacity:.6">${t==="Todos"?REFS.length:REFS.filter(r=>r.tipo===t).length}</span></button>`).join("")}</div>
    <div class="count" id="moCount"></div>
    <div id="moLista"></div>
    <h3 class="grouph" id="tempos">Tempos de referência <small>${DATA.tempos.length}</small></h3>
    <p class="lede mo-lede">Durações e curvas recomendadas por tipo de movimento, com o token de <code>mola.css</code> mais próximo. As linhas de interface vêm do ${ext("https://github.com/LottieFiles/motion-design-skill","motion-design-skill")} da LottieFiles (MIT); as de filme, de medições do ${ext("https://github.com/Tejashmakwana/motionmaxxing","motionmaxxing")} de Tejas Makwana (Apache-2.0), traduzidas e adaptadas.</p>
    <div class="chips" id="moTChips" style="margin-bottom:10px">${["Tudo","LottieFiles","motionmaxxing"].map((t,i)=>`<button class="chip ${i?"":"on"}" data-k="${t}">${t==="LottieFiles"?"Interface":t==="motionmaxxing"?"Filme":t}</button>`).join("")}</div>
    <div class="mo-tabela"><table><thead><tr><th>Movimento</th><th>Duração</th><th>Curva</th><th>Token do acervo</th><th>Nota</th></tr></thead><tbody id="moTempos"></tbody></table></div>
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
  /* Tabela de tempos, filtrada por origem (interface ou filme) */
  const tempos=k=>{$("#moTempos").innerHTML=DATA.tempos.filter(t=>k==="Tudo"||t.fonte===k).map(t=>`<tr><td>${esc(t.movimento)}</td><td class="mo-num">${esc(t.duracao)}</td><td>${esc(t.curva)}</td><td class="mo-tok">${esc(t.token)}</td><td>${esc(t.nota)}</td></tr>`).join("")};
  $("#moTChips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;
    document.querySelectorAll("#moTChips .chip").forEach(c=>c.classList.toggle("on",c===b));tempos(b.dataset.k)});
  tempos("Tudo");
};
})();
