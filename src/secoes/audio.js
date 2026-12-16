/* Áudio: sistema de sons de interface sintetizado com Web Audio (sem arquivos) e referências de som em produto */
(()=>{
const SONS = DATA.sons, REFS = REFS_AUDIO;
/* Kits: o mesmo conjunto de eventos com timbres diferentes, como um tema claro/escuro para o ouvido */
const KITS = {
  suave:  {nome:"Suave",  onda:"sine",     ataque:.008, cauda:1,   harm:0,   ganho:1,   desc:"Senoide pura, ataque macio."},
  vidro:  {nome:"Vidro",  onda:"triangle", ataque:.002, cauda:1.9, harm:.35, ganho:.9,  desc:"Triângulo com oitava acima e cauda longa."},
  digital:{nome:"Digital",onda:"square",   ataque:.001, cauda:.6,  harm:0,   ganho:.4,  desc:"Onda quadrada, seca e curta."}
};
let kit="suave", vol=.6, ctx=null, master=null, fila=0;
const tempo = s=>Math.max(...s.notas.map(n=>n[0]+n[1]*KITS[kit].cauda), s.ruido?s.ruido[0]+s.ruido[1]:0);

/* Motor */
function motor(){
  if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    ctx=new C();master=ctx.createGain();master.gain.value=vol;master.connect(ctx.destination)}
  if(ctx.state==="suspended")ctx.resume();
  return ctx;
}
function osc(tipo,f0,f1,t,dur,pico,ataque){
  const o=ctx.createOscillator(),g=ctx.createGain(),fim=t+dur;
  o.type=tipo;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,fim);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(pico,t+ataque);g.gain.exponentialRampToValueAtTime(.0001,fim);
  o.connect(g).connect(master);o.start(t);o.stop(fim+.03);
}
function chiado(t,dur,pico){
  const n=Math.ceil(ctx.sampleRate*dur),buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
  s.buffer=buf;f.type="highpass";f.frequency.value=2400;g.gain.value=pico;
  s.connect(f).connect(g).connect(master);s.start(t);
}
/* Toca um som pelo id. Devolve a duração em segundos (0 se o navegador não tem Web Audio) */
function tocar(id,quando=0){
  const s=SONS.find(x=>x.id===id),k=KITS[kit];if(!s||!motor())return 0;
  const t0=ctx.currentTime+.01+quando;
  for(const [ini,dur,f0,f1,g=1] of s.notas){
    const pico=.5*g*k.ganho;
    osc(k.onda,f0,f1,t0+ini,dur*k.cauda,pico,k.ataque);
    if(k.harm)osc("sine",f0*2,f1?f1*2:0,t0+ini,dur*k.cauda*.6,pico*k.harm,k.ataque);
  }
  if(s.ruido)chiado(t0+s.ruido[0],s.ruido[1],.22*k.ganho);
  return tempo(s);
}
/* Sons nas demonstrações (Vitrine, Animações, Interações): desligado por padrão, ligado pelo botão da barra lateral */
const COM_SOM = ["vitrine","animacoes","interacoes","laboratorio"];
let somLigado = store.get("som",false), ultimo = 0;
const naDemo = e=>somLigado && COM_SOM.includes(location.hash.slice(1)) && e.target.closest && e.target.closest("#view") && !e.target.closest(".gif-btn,.codigo-btn");
const raro = (id,ms)=>{const t=performance.now();if(t-ultimo<ms)return;ultimo=t;tocar(id)};
document.addEventListener("change",e=>{if(!naDemo(e))return;const t=e.target;
  if(t.matches("input[type=checkbox],input[type=radio]"))tocar(t.checked?"ligar":"desligar")},true);
document.addEventListener("input",e=>{if(!naDemo(e))return;const t=e.target;
  if(t.matches("input[type=range]"))raro("tique",45);else if(t.matches("input:not([type=checkbox]):not([type=radio]),textarea"))raro("tecla",30)},true);
document.addEventListener("click",e=>{if(!naDemo(e))return;const b=e.target.closest("button,[role=button],[role=switch],[role=tab],summary");if(!b||b.disabled)return;
  const p=b.getAttribute("aria-pressed")||b.getAttribute("aria-checked");
  if(b.matches("[role=switch]"))setTimeout(()=>tocar(b.getAttribute("aria-checked")==="true"?"ligar":"desligar"),0);
  else if(b.matches("summary"))tocar(b.parentElement.open?"fechar":"abrir");
  else raro("toque",40)},true);
const somBtn = document.querySelector("#somBtn");
const pintar = ()=>{if(somBtn){somBtn.textContent=`Som: ${somLigado?"ligado":"desligado"}`;somBtn.setAttribute("aria-pressed",somLigado)}};
if(somBtn)somBtn.addEventListener("click",()=>{somLigado=!somLigado;store.set("som",somLigado);pintar();if(somLigado)tocar("ligar")});
pintar();
window.acervoSom = {tocar, kits:Object.keys(KITS), kit:k=>{if(KITS[k])kit=k}, volume:v=>{vol=v;if(master)master.gain.value=v}};

/* Partitura do som: tempo no eixo x, altura (log) no eixo y */
function partitura(s){
  const T=Math.max(tempo(s),.12), y=f=>34-Math.log2(f/100)/Math.log2(24)*28, x=t=>2+t/T*96;
  const tr=s.notas.map(([ini,dur,f0,f1])=>`<path d="M${x(ini).toFixed(1)} ${y(f0).toFixed(1)}L${x(ini+dur*KITS[kit].cauda).toFixed(1)} ${y(f1||f0).toFixed(1)}"/>`).join("");
  const ru=s.ruido?`<rect x="${x(s.ruido[0]).toFixed(1)}" y="3" width="${Math.max(1.5,s.ruido[1]/T*96).toFixed(1)}" height="5" rx="1"/>`:"";
  return `<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><g class="au-tr">${tr}</g><g class="au-ru">${ru}</g></svg><i class="au-cur"></i>`;
}
const cardSom = s=>`<button type="button" class="au-som" data-som="${s.id}" style="--d:${Math.round(tempo(s)*1000)}ms">
  <span class="au-roll">${partitura(s)}</span>
  <span class="au-nome">${esc(s.nome)}<small>${Math.round(tempo(s)*1000)} ms</small></span>
  <span class="au-uso">${esc(s.uso)}</span>
</button>`;

V.audio = ()=>{
  const tipos=[...new Set(REFS.map(r=>r.tipo))];
  return `<section class="sec au">
    <div class="sec-h"><h2>Áudio</h2></div>
    <p class="lede">Som como parte do design system: ${SONS.length} eventos de interface sintetizados na hora com Web Audio, em três kits de timbre, e ${REFS.length} referências de diretrizes, bibliotecas de sons e motores de áudio.</p>
    <div class="au-painel">
      <div class="tools">
        <div class="chips" id="auKits">${Object.entries(KITS).map(([k,v])=>`<button class="chip ${k===kit?"on":""}" data-kit="${k}" title="${esc(v.desc)}">${v.nome}</button>`).join("")}</div>
        <label class="au-vol">Volume <input type="range" id="auVol" min="0" max="1" step="0.05" value="${vol}"></label>
        <button type="button" class="chip" id="auTodos">Tocar todos</button>
      </div>
      <p class="au-nota" id="auNota">${esc(KITS[kit].desc)} Clique em um cartão para ouvir.</p>
      <div class="au-grid" id="auGrid"></div>
    </div>
    <h3 class="grouph">Princípios</h3>
    <ol class="au-regras">
      <li><b>Silêncio é o padrão.</b> Som só onde a tela sozinha não basta: algo aconteceu fora de vista, ou a ação precisa de confirmação.</li>
      <li><b>Quanto mais frequente, mais curto e baixo.</b> No kit Suave, toque e tique ficam abaixo de 60 ms; sucesso e notificação chegam perto de 300 a 400 ms porque são raros.</li>
      <li><b>Direção tem significado.</b> Tom que sobe abre, liga e envia; tom que desce fecha, desliga e exclui.</li>
      <li><b>Uma família só.</b> Todos os eventos saem do mesmo timbre (o kit). Trocar o kit muda a marca sem mudar o significado.</li>
      <li><b>Nunca só o som.</b> Todo evento também aparece na tela, e o produto precisa funcionar no mudo. Respeite o volume e o modo silencioso do sistema.</li>
    </ol>
    <h3 class="grouph">Como usar em outro projeto</h3>
    <p class="au-nota">As receitas ficam em <code>data/sons.json</code> (início, duração, frequência inicial e final, ganho) e o motor em <code>src/secoes/audio.js</code>, cerca de 40 linhas sem dependências. Nesta página: <code>acervoSom.tocar("sucesso")</code>, <code>acervoSom.kit("vidro")</code>, <code>acervoSom.volume(0.4)</code>.</p>
    ${tipos.map(t=>{const rs=REFS.filter(r=>r.tipo===t);return `<h3 class="grouph">${esc(t)} <small>${rs.length}</small></h3><div class="grid">${rs.map(r=>linkCard(r,t)).join("")}</div>`}).join("")}
  </section>`;
};

AFTER.audio = ()=>{
  const grid=$("#auGrid"), draw=()=>{grid.innerHTML=SONS.map(cardSom).join("")};
  const acender=(id,atraso=0)=>{const c=grid.querySelector(`[data-som="${id}"]`);if(!c)return;
    setTimeout(()=>{c.classList.remove("tocando");void c.offsetWidth;c.classList.add("tocando")},atraso*1000)};
  const semAudio=()=>{$("#auNota").textContent="Este navegador não tem Web Audio; os cartões mostram só a partitura."};
  grid.addEventListener("click",e=>{const c=e.target.closest(".au-som");if(!c)return;
    fila++;if(tocar(c.dataset.som))acender(c.dataset.som);else semAudio()});
  $("#auKits").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;kit=b.dataset.kit;
    document.querySelectorAll("#auKits .chip").forEach(c=>c.classList.toggle("on",c===b));
    $("#auNota").textContent=`${KITS[kit].desc} Clique em um cartão para ouvir.`;draw();tocar("toque")});
  $("#auVol").addEventListener("input",e=>window.acervoSom.volume(+e.target.value));
  $("#auTodos").addEventListener("click",()=>{
    if(!motor())return semAudio();
    const minha=++fila;let t=0;
    for(const s of SONS){const quando=t;setTimeout(()=>{if(fila===minha&&location.hash==="#audio"){tocar(s.id);acender(s.id)}},quando*1000);t+=tempo(s)+.32}
  });
  draw();
};
})();
