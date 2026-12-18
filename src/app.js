/* Dados injetados por scripts/build.mjs a partir de data/*.json */
const DATA = /*__DATA__*/null;
/* Tipos de data/diretorios.json que pertencem à página Motion; o resto fica em Diretórios */
const MOTION_TIPOS = ["Animação e motion","Motion em design systems","Transições","Componentes animados","Filme e direção"];
const REFS_MOTION = DATA.diretorios.filter(d=>MOTION_TIPOS.includes(d.tipo));
/* Peças de filme (data/pecas.json): cada item aponta para o arquivo de origem no catálogo do Cinetic */
const PECAS_FONTE = "https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic/kit/src/kit/library/";
const SYS = DATA.sistemas, DIRS = DATA.diretorios.filter(d=>!MOTION_TIPOS.includes(d.tipo)), PORTALS = DATA.portais, COMPS = DATA.componentes, CHECK = DATA.checklist;
const CATS = {all:"Todos",big:"Big tech",saas:"Produto e SaaS",fin:"Finanças",cons:"Varejo, viagem e consumo",midia:"Mídia",gov:"Governo",oss:"Open source",br:"Brasil"};

/* ---------- Utilidades ---------- */
const $ = s=>document.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const limpo = s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const host = u=>u.replace(/^https?:\/\//,"").replace(/\/$/,"");
const initials = s=>s.replace(/\(.*?\)/g,"").replace(/[^A-Za-zÀ-ÿ0-9. ]/g,"").split(/[\s.]+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const arrow = `<svg width="18" height="10" viewBox="0 0 18 10" fill="currentColor" aria-hidden="true"><rect x="0" y="4" width="2" height="2"/><rect x="4" y="4" width="2" height="2"/><rect x="8" y="4" width="2" height="2"/><rect x="12" y="0" width="2" height="2"/><rect x="12" y="8" width="2" height="2"/><rect x="14" y="2" width="2" height="2"/><rect x="14" y="6" width="2" height="2"/><rect x="16" y="4" width="2" height="2"/><rect x="12" y="4" width="2" height="2"/></svg>`;
const store = {get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ext = (u,t,cls="")=>`<a class="${cls}" href="${u}" target="_blank" rel="noopener">${t}</a>`;

/* Tipos de data/audio.json que pertencem à página Trilha sonora; o resto fica em Áudio */
const TRILHA_TIPOS = ["Efeitos de cinema","Música livre","Instrumentos e samples","IA generativa","Compor por código","Mixagem e entrega","Teoria de trilha"];
const REFS_TRILHA = DATA.audio.filter(r=>TRILHA_TIPOS.includes(r.tipo)), REFS_AUDIO = DATA.audio.filter(r=>!TRILHA_TIPOS.includes(r.tipo));
const ROUTES = [
 ["inicio","Início"],["sistemas","Sistemas",SYS.length],["diretorios","Diretórios",DIRS.length],
 ["componentes","Componentes",COMPS.length],["vitrine","Vitrine"],["graficos","Gráficos"],["animacoes","Animações"],["transicoes","Transições"],["interacoes","Interações"],["laboratorio","Laboratório"],["motion","Motion",REFS_MOTION.length],["pecas","Peças de filme",DATA.pecas.length],["estilos","Estilos",DATA.estilos.length],["audio","Áudio",DATA.sons.length+REFS_AUDIO.length],["trilha","Trilha sonora",DATA.trilhaElementos.length+DATA.trilhaCues.length+REFS_TRILHA.length],["videos","Launch videos",DATA.videos.length],["portais","Portais dev",PORTALS.length],["checklist","Checklist"],["sobre","Sobre"]
];
$("#nav").innerHTML = ROUTES.map(([id,l,c])=>`<a href="#${id}" data-r="${id}">${l}${c?`<small>${c}</small>`:""}</a>`).join("");

function sysRow(s){
  const links=[["Site",s.site],["Repositório",s.repo],["Storybook",s.storybook],["Docs dev",s.docs],["Recursos",s.figma]].filter(x=>x[1]);
  return `<div class="item">
    <span class="mono-badge" style="background:${s.cor}" aria-hidden="true">${esc(initials(s.empresa))}</span>
    <div style="min-width:0"><a class="t" href="${s.site}" target="_blank" rel="noopener">${esc(s.empresa)} <em>${esc(s.nome)}</em></a>
      <div class="meta">${esc(s.plataformas)} · ${CATS[s.cat]}${s.br?" · Brasil":""}</div></div>
    <div class="links">${links.map(([l,u])=>ext(u,l)).join("")}</div>
    <a class="go" href="${s.site}" target="_blank" rel="noopener" aria-label="Abrir ${esc(s.empresa)} ${esc(s.nome)}">${arrow}</a>
  </div>`;
}
function linkCard(d,kind){return `<a class="card" href="${d.url}" target="_blank" rel="noopener"><span class="kind">${esc(kind)}</span><h3>${esc(d.nome)}</h3><p>${esc(d.desc)}</p><span class="url">${host(d.url)}</span></a>`}

/* Glifos dos componentes, desenhados em HTML com tokens */
function glyph(k){
  const L='background:var(--line)',F='background:var(--fg)',A='background:var(--accent)',S='background:var(--soft)';
  const bar=(w,bg=L,h=7)=>`<i style="display:block;width:${w}px;height:${h}px;border-radius:4px;${bg}"></i>`;
  const col=(...x)=>`<span style="display:flex;flex-direction:column;gap:5px">${x.join("")}</span>`;
  const g={
   btn:`<span style="${F};color:var(--panel);padding:6px 14px;border-radius:999px;font-size:12px;font-weight:600">Salvar</span>`,
   bgroup:`<span style="display:flex;border:1.5px solid var(--line);border-radius:7px;font-size:11px;overflow:hidden"><span style="padding:4px 9px">B</span><span style="padding:4px 9px;border-left:1.5px solid var(--line);font-style:italic">I</span><span style="padding:4px 9px;border-left:1.5px solid var(--line);text-decoration:underline">U</span></span>`,
   tgl:`<span style="${A};width:40px;height:22px;border-radius:11px;position:relative"><i style="position:absolute;right:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff"></i></span>`,
   chk:`<span style="display:flex;gap:6px;align-items:center;font-size:12px"><i style="${A};width:16px;height:16px;border-radius:4px"></i>Aceito</span>`,
   radio:`<span style="display:flex;gap:6px"><i style="width:16px;height:16px;border-radius:50%;border:5px solid var(--accent)"></i><i style="width:16px;height:16px;border-radius:50%;border:1.5px solid var(--muted)"></i></span>`,
   sld:`<span style="width:110px;height:4px;${L};border-radius:2px;position:relative"><b style="position:absolute;inset:0 45% 0 0;${F};border-radius:2px"></b><i style="position:absolute;left:55%;top:-6px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:var(--panel);border:2px solid var(--fg)"></i></span>`,
   badge:`<span style="background:var(--accent-soft);color:var(--accent);font-family:var(--mono);font-size:11px;padding:3px 8px;border-radius:999px">Novo</span>`,
   label:`<span style="font-size:12px;font-weight:600">E-mail <span style="color:var(--accent)">*</span></span>`,
   av:`<span style="display:flex"><i style="width:28px;height:28px;border-radius:50%;background:#F59E0B;border:2px solid var(--panel)"></i><i style="width:28px;height:28px;border-radius:50%;${A};border:2px solid var(--panel);margin-left:-8px"></i><i style="width:28px;height:28px;border-radius:50%;background:#10B981;border:2px solid var(--panel);margin-left:-8px"></i></span>`,
   tabs:`<span style="display:flex;gap:12px;font-size:12px;border-bottom:1px solid var(--line)"><b style="border-bottom:2px solid var(--fg);padding-bottom:4px">Geral</b><span style="color:var(--muted)">Uso</span><span style="color:var(--muted)">API</span></span>`,
   input:`<span style="width:130px;height:28px;border:1.5px solid var(--accent);border-radius:7px;font-size:12px;padding:5px 8px;color:var(--muted)">Nome</span>`,
   area:`<span style="width:130px;height:44px;border:1.5px solid var(--line);border-radius:7px;padding:6px 8px;position:relative">${col(bar(90),bar(60))}<i style="position:absolute;right:3px;bottom:3px;width:6px;height:6px;border-right:1.5px solid var(--muted);border-bottom:1.5px solid var(--muted)"></i></span>`,
   dinput:`<span style="display:flex;gap:5px;font-family:var(--mono);font-size:11px">${["DD","MM","AAAA"].map(x=>`<span style="border:1.5px solid var(--line);border-radius:5px;padding:4px 6px">${x}</span>`).join("")}</span>`,
   prog:`<span style="width:120px;height:6px;${L};border-radius:3px;overflow:hidden"><b style="display:block;width:68%;height:100%;${A}"></b></span>`,
   spin:`<span style="width:24px;height:24px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--fg)"></span>`,
   tip:`<span style="${F};color:var(--panel);font-size:11px;padding:4px 8px;border-radius:5px">Copiar link</span>`,
   pop:`<span style="width:110px;padding:8px;border-radius:8px;background:var(--panel);border:1px solid var(--line);box-shadow:0 6px 16px -6px rgba(0,0,0,.3)">${col(bar(70,F),bar(90),bar(50))}</span>`,
   toast:`<span style="${F};color:var(--panel);font-size:11px;padding:7px 10px;border-radius:8px;display:flex;gap:10px">Publicado <b style="opacity:.7">Desfazer</b></span>`,
   alert:`<span style="display:flex;gap:8px;align-items:center;background:var(--accent-soft);border-radius:7px;padding:7px 10px;font-size:11px;color:var(--fg)"><b style="width:16px;height:16px;border-radius:50%;${A};color:#fff;display:grid;place-items:center;font-size:10px">i</b>Nova versão disponível</span>`,
   seg:`<span style="display:flex;${S};border-radius:7px;padding:2px;font-size:11px"><b style="background:var(--panel);padding:3px 9px;border-radius:5px;box-shadow:0 1px 2px rgba(0,0,0,.15)">Dia</b><span style="padding:3px 9px;color:var(--muted)">Mês</span><span style="padding:3px 9px;color:var(--muted)">Ano</span></span>`,
   step:`<span style="display:flex;align-items:center;gap:4px"><i style="width:12px;height:12px;border-radius:50%;${A}"></i><i style="width:24px;height:2px;${A}"></i><i style="width:12px;height:12px;border-radius:50%;${A}"></i><i style="width:24px;height:2px;${L}"></i><i style="width:12px;height:12px;border-radius:50%;border:2px solid var(--line)"></i></span>`,
   counter:`<span style="display:flex;align-items:center;border:1.5px solid var(--line);border-radius:7px;font-size:13px;font-family:var(--mono)"><span style="padding:3px 10px">−</span><b style="padding:3px 10px;border-inline:1.5px solid var(--line)">2</b><span style="padding:3px 10px">+</span></span>`,
   rate:`<span style="font-size:16px;letter-spacing:2px;color:#F59E0B">★★★★<span style="color:var(--line)">★</span></span>`,
   crumb:`<span style="font-size:11px;color:var(--muted)">Início / Sistemas / <b style="color:var(--fg)">Carbon</b></span>`,
   pag:`<span style="display:flex;gap:4px;font-size:11px;font-family:var(--mono)"><span style="padding:2px 6px">1</span><b style="${F};color:var(--panel);padding:2px 6px;border-radius:4px">2</b><span style="padding:2px 6px">3</span><span style="padding:2px 6px">…</span></span>`,
   skel:`<span style="display:flex;gap:8px;align-items:center"><i style="width:26px;height:26px;border-radius:50%;${L}"></i>${col(bar(80),bar(50))}</span>`,
   modal:`<span style="width:96px;height:56px;border-radius:7px;background:var(--panel);box-shadow:0 6px 18px -4px rgba(0,0,0,.3);border:1px solid var(--line);display:flex;align-items:flex-end;justify-content:flex-end;padding:6px"><i style="width:28px;height:10px;border-radius:3px;${F}"></i></span>`,
   drawer:`<span style="width:120px;height:56px;border-radius:6px;${S};display:flex;justify-content:flex-end;overflow:hidden"><span style="width:46px;background:var(--panel);border-left:1px solid var(--line);padding:6px">${col(bar(30,F,5),bar(26,L,5),bar(20,L,5))}</span></span>`,
   select:`<span style="width:120px;height:28px;border:1.5px solid var(--line);border-radius:7px;font-size:12px;padding:5px 8px;display:flex;justify-content:space-between">Brasil <span style="color:var(--muted)">▾</span></span>`,
   combo:`<span style="display:flex;flex-direction:column;gap:3px"><span style="width:120px;height:26px;border:1.5px solid var(--accent);border-radius:7px;font-size:12px;padding:4px 8px">Cur</span><span style="width:120px;border:1px solid var(--line);border-radius:6px;font-size:11px;padding:3px 8px;background:var(--panel)"><b>Cur</b>itiba</span></span>`,
   menu:`<span style="width:100px;border:1px solid var(--line);border-radius:7px;background:var(--panel);font-size:11px;padding:3px;box-shadow:0 6px 16px -6px rgba(0,0,0,.25)"><span style="display:block;padding:3px 6px;${S};border-radius:4px">Editar</span><span style="display:block;padding:3px 6px">Duplicar</span><span style="display:block;padding:3px 6px;color:#D92D20">Excluir</span></span>`,
   search:`<span style="width:130px;height:28px;${S};border-radius:999px;font-size:12px;padding:5px 10px;color:var(--muted)">⌕ Buscar</span>`,
   sep:`<span style="width:120px;height:1px;${F}"></span>`,
   link:`<span style="color:var(--accent);text-decoration:underline;font-size:13px">Ver documentação</span>`,
   card:`<span style="width:84px;border:1px solid var(--line);border-radius:8px;padding:5px;display:flex;flex-direction:column;gap:4px"><i style="height:24px;border-radius:4px;background:var(--accent-soft)"></i>${bar(60,F,5)}${bar(40,L,5)}</span>`,
   acc:`<span style="width:130px;font-size:11px;border-top:1px solid var(--line)"><span style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line)"><b>Tokens</b>−</span><span style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line);color:var(--muted)">Cores<span>+</span></span></span>`,
   car:`<span style="display:flex;align-items:center;gap:6px"><span style="color:var(--muted)">‹</span><i style="width:70px;height:40px;border-radius:6px;background:var(--accent-soft)"></i><span style="color:var(--muted)">›</span></span>`,
   date:`<span style="display:grid;grid-template-columns:repeat(5,12px);gap:3px">${Array.from({length:15},(_,i)=>`<i style="width:12px;height:12px;border-radius:3px;${i===7?A:L}"></i>`).join("")}</span>`,
   color:`<span style="display:flex;gap:4px">${["#E5484D","#F59E0B","#30A46C","#0091FF","#8E4EC6"].map((c,i)=>`<i style="width:18px;height:18px;border-radius:50%;background:${c};${i===3?"outline:2px solid var(--fg);outline-offset:2px":""}"></i>`).join("")}</span>`,
   empty:`<span style="display:flex;flex-direction:column;align-items:center;gap:5px"><i style="width:26px;height:20px;border:1.5px dashed var(--muted);border-radius:4px"></i><span style="font-size:10px;color:var(--muted)">Nada por aqui</span></span>`,
   file:`<span style="width:120px;height:46px;border:1.5px dashed var(--accent);border-radius:8px;font-size:10px;color:var(--accent);display:grid;place-items:center">Arraste arquivos</span>`,
   filec:`<span style="display:flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:7px;padding:5px 8px;font-size:11px"><b style="background:#D92D20;color:#fff;font-size:8px;padding:3px 3px;border-radius:3px">PDF</b>proposta.pdf</span>`,
   fieldset:`<span style="border:1.5px solid var(--line);border-radius:6px;padding:10px 8px 6px;position:relative;width:110px"><b style="position:absolute;top:-7px;left:8px;background:var(--panel);font-size:10px;padding:0 3px">Endereço</b>${col(bar(90),bar(70))}</span>`,
   form:`<span style="display:flex;flex-direction:column;gap:4px;width:100px">${bar(40,F,5)}<i style="height:12px;border:1.5px solid var(--line);border-radius:4px"></i>${bar(40,F,5)}<i style="height:12px;border:1.5px solid var(--line);border-radius:4px"></i></span>`,
   head:`<span style="width:130px;height:24px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between"><i style="width:16px;height:16px;border-radius:4px;${F}"></i><span style="display:flex;gap:5px">${bar(16)}${bar(16)}${bar(16)}</span></span>`,
   foot:`<span style="width:130px;padding-top:8px;border-top:1px solid var(--line);display:flex;gap:10px">${col(bar(24,F,5),bar(30,L,4),bar(20,L,4))}${col(bar(24,F,5),bar(26,L,4),bar(30,L,4))}</span>`,
   heading:`<span style="font-weight:700;font-size:20px;letter-spacing:-.03em">Aa <span style="font-size:14px">Aa</span> <span style="font-size:11px">Aa</span></span>`,
   hero:`<span style="width:120px;height:52px;border-radius:7px;background:var(--accent-soft);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px">${bar(70,F,7)}${bar(40,A,8)}</span>`,
   icon:`<span style="display:flex;gap:10px;color:var(--fg);font-size:16px">☆ ⚙ ✉</span>`,
   img:`<span style="width:70px;height:46px;border-radius:6px;background:linear-gradient(160deg,var(--accent-soft) 55%,var(--line) 55%)"></span>`,
   list:`<span style="display:flex;flex-direction:column;gap:5px">${[60,80,50].map(w=>`<span style="display:flex;gap:6px;align-items:center"><i style="width:5px;height:5px;border-radius:50%;${F}"></i>${bar(w)}</span>`).join("")}</span>`,
   nav:`<span style="display:flex;flex-direction:column;gap:3px;width:90px;font-size:11px"><b style="${S};padding:2px 6px;border-radius:4px">Início</b><span style="padding:2px 6px;color:var(--muted)">Sistemas</span><span style="padding:2px 6px;color:var(--muted)">Sobre</span></span>`,
   quote:`<span style="border-left:3px solid var(--accent);padding-left:8px;font-size:12px;font-style:italic">“Menos, porém melhor.”</span>`,
   rte:`<span style="width:120px;border:1px solid var(--line);border-radius:6px;overflow:hidden"><span style="display:flex;gap:7px;padding:3px 6px;border-bottom:1px solid var(--line);font-size:10px"><b>B</b><i>I</i><u>U</u><span>≡</span></span><span style="display:block;padding:5px 6px">${bar(80)}</span></span>`,
   skip:`<span style="${F};color:var(--panel);font-size:11px;padding:4px 8px;border-radius:4px;outline:2px solid var(--accent);outline-offset:2px">Pular para o conteúdo</span>`,
   stack:`<span style="display:flex;flex-direction:column;gap:4px">${[0,1,2].map(()=>`<i style="width:70px;height:10px;border-radius:3px;background:var(--accent-soft);border:1px solid var(--accent)"></i>`).join("")}</span>`,
   table:`<span style="display:grid;grid-template-columns:repeat(3,34px);gap:4px">${Array.from({length:9},(_,i)=>`<i style="height:7px;border-radius:3px;${i<3?F:L}"></i>`).join("")}</span>`,
   tree:`<span style="font-size:11px;font-family:var(--mono);line-height:1.5">▾ src<br>&nbsp;&nbsp;▸ tokens<br>&nbsp;&nbsp;&nbsp;&nbsp;button.tsx</span>`,
   video:`<span style="width:96px;height:54px;border-radius:6px;${F};display:grid;place-items:center;color:var(--panel);font-size:16px">▶</span>`,
   vh:`<span style="font-size:11px;font-family:var(--mono);color:var(--muted);border:1.5px dashed var(--line);padding:4px 8px;border-radius:5px">sr-only</span>`,
   /* padrões vindos de Kobra, beUI, Reverse UI, Libraries.dev e Evil Charts */
   cmd:`<span style="width:130px;border:1px solid var(--line);border-radius:8px;background:var(--panel);box-shadow:0 8px 20px -8px rgba(0,0,0,.3);font-size:11px;overflow:hidden"><span style="display:flex;justify-content:space-between;padding:5px 8px;border-bottom:1px solid var(--line)"><span>⌕ Novo pro<i style="display:inline-block;width:1px;height:11px;${F};vertical-align:-2px"></i></span><b style="font-family:var(--mono);font-size:9px;color:var(--muted)">⌘K</b></span><span style="display:block;padding:3px 8px;${S}">Novo projeto</span></span>`,
   cal:`<span style="display:flex;flex-direction:column;gap:4px;font-size:9px;font-family:var(--mono)"><span style="display:flex;justify-content:space-between;width:92px"><span>‹</span><b>Dez</b><span>›</span></span><span style="display:grid;grid-template-columns:repeat(7,10px);gap:3px">${Array.from({length:21},(_,i)=>`<i style="width:10px;height:10px;border-radius:3px;${i>=9&&i<=13?(i===9||i===13?A:"background:var(--accent-soft)"):L}"></i>`).join("")}</span></span>`,
   kbd:`<span style="display:flex;gap:4px;align-items:center;font-family:var(--mono);font-size:11px">${["⌘","⇧","P"].map(k=>`<b style="padding:3px 7px;border:1px solid var(--line);border-bottom-width:3px;border-radius:5px;background:var(--panel)">${k}</b>`).join("")}</span>`,
   otp:`<span style="display:flex;gap:4px;font-family:var(--mono);font-size:13px">${["4","8","2","",""].map((d,i)=>`<b style="width:20px;height:26px;display:grid;place-items:center;border:1.5px solid ${i===3?"var(--accent)":"var(--line)"};border-radius:5px">${d}</b>`).join("")}</span>`,
   ctx:`<span style="position:relative;width:120px;height:56px;border-radius:6px;${S}"><i style="position:absolute;left:34px;top:14px;width:10px;height:10px;border-left:2px solid var(--fg);border-top:2px solid var(--fg);transform:rotate(-15deg)"></i><span style="position:absolute;left:44px;top:18px;width:66px;border:1px solid var(--line);border-radius:6px;background:var(--panel);font-size:9px;padding:2px;box-shadow:0 6px 14px -6px rgba(0,0,0,.3)"><span style="display:block;padding:2px 5px;${S};border-radius:3px">Copiar</span><span style="display:block;padding:2px 5px">Colar</span></span></span>`,
   hover:`<span style="display:flex;flex-direction:column;align-items:flex-start;gap:3px"><span style="width:110px;padding:6px;border:1px solid var(--line);border-radius:7px;background:var(--panel);box-shadow:0 6px 16px -6px rgba(0,0,0,.25);display:flex;gap:6px;align-items:center"><i style="width:18px;height:18px;border-radius:50%;${A}"></i>${col(bar(50,F,5),bar(36,L,4))}</span><span style="font-size:11px;color:var(--accent);text-decoration:underline;margin-left:8px">@didi</span></span>`,
   sheet:`<span style="width:120px;height:58px;border-radius:7px;${S};display:flex;align-items:flex-end;overflow:hidden"><span style="width:100%;height:34px;background:var(--panel);border-radius:10px 10px 0 0;box-shadow:0 -4px 14px -6px rgba(0,0,0,.3);padding:5px 10px;display:flex;flex-direction:column;align-items:center;gap:5px"><i style="width:26px;height:3px;border-radius:2px;${L}"></i>${bar(70,F,5)}${bar(50,L,4)}</span></span>`,
   sidebar:`<span style="width:120px;height:58px;border-radius:7px;border:1px solid var(--line);display:flex;overflow:hidden"><span style="width:42px;${S};padding:6px 5px;display:flex;flex-direction:column;gap:5px">${[true,false,false].map(a=>`<span style="display:flex;gap:3px;align-items:center"><i style="width:7px;height:7px;border-radius:2px;${a?F:L}"></i><i style="width:18px;height:4px;border-radius:2px;${a?F:L}"></i></span>`).join("")}</span></span>`,
   menubar:`<span style="width:130px;font-size:10px;display:flex;flex-direction:column;align-items:flex-start"><span style="display:flex;gap:9px;padding:3px 6px;border-bottom:1px solid var(--line);width:100%"><b style="${S};padding:1px 5px;border-radius:3px">Arquivo</b><span>Editar</span><span>Ver</span></span><span style="width:58px;margin-left:4px;border:1px solid var(--line);border-top:0;border-radius:0 0 6px 6px;background:var(--panel);padding:3px 6px;color:var(--muted)">Novo <b style="float:right;font-family:var(--mono)">⌘N</b></span></span>`,
   resize:`<span style="width:120px;height:52px;border:1px solid var(--line);border-radius:7px;display:flex;overflow:hidden"><span style="width:45%"></span><span style="width:4px;${L};position:relative"><i style="position:absolute;left:-2px;top:20px;width:8px;height:12px;border-radius:3px;${F}"></i></span><span style="flex:1;${S}"></span></span>`,
   scroll:`<span style="width:110px;height:54px;border:1px solid var(--line);border-radius:7px;padding:6px 10px 6px 7px;position:relative;display:flex;flex-direction:column;gap:5px;overflow:hidden">${bar(70)}${bar(84)}${bar(60)}${bar(78)}<i style="position:absolute;right:3px;top:8px;width:4px;height:20px;border-radius:2px;${F}"></i></span>`,
   code:`<span style="width:124px;border-radius:7px;${F};color:var(--panel);font-family:var(--mono);font-size:9px;padding:6px 8px;line-height:1.6;text-align:left"><span style="opacity:.5">1 </span><span style="color:#FF9500">const</span> ds = <span style="color:#34C759">"Didi"</span><br><span style="opacity:.5">2 </span>build(ds)</span>`,
   tagin:`<span style="width:130px;border:1.5px solid var(--accent);border-radius:7px;padding:4px;display:flex;gap:3px;flex-wrap:wrap;font-size:10px">${["React","CSS"].map(t=>`<span style="${S};padding:1px 6px;border-radius:4px">${t} ×</span>`).join("")}<span style="color:var(--muted)">Figm<i style="display:inline-block;width:1px;height:10px;${F};vertical-align:-1px"></i></span></span>`,
   tglgrp:`<span style="display:flex;border:1.5px solid var(--line);border-radius:7px;overflow:hidden;font-size:12px">${["≡","≡","≡"].map((x,i)=>`<span style="padding:3px 8px;${i===1?F+";color:var(--panel)":""};border-left:${i?"1.5px solid var(--line)":"0"}">${x}</span>`).join("")}</span>`,
   toolbar:`<span style="display:flex;gap:6px;align-items:center;padding:4px 6px;border:1px solid var(--line);border-radius:8px;background:var(--panel);font-size:11px"><b>B</b><i>I</i><u>U</u><i style="width:1px;height:14px;${L}"></i><span>≡</span><span>⋮</span><i style="width:1px;height:14px;${L}"></i><span style="color:var(--accent)">↗</span></span>`,
   kanban:`<span style="display:flex;gap:5px">${[[2,F],[3,A],[1,L]].map(([n,c])=>`<span style="width:34px;${S};border-radius:5px;padding:4px 3px;display:flex;flex-direction:column;gap:3px"><i style="width:14px;height:3px;border-radius:2px;${c}"></i>${Array.from({length:n},()=>`<i style="height:9px;border-radius:3px;background:var(--panel);border:1px solid var(--line)"></i>`).join("")}</span>`).join("")}</span>`,
   chips:`<span style="display:flex;gap:4px;flex-wrap:wrap;width:130px;font-size:10px;justify-content:center">${[["Todos",1],["Figma",0],["React",1],["Grátis",0]].map(([t,on])=>`<span style="padding:2px 8px;border-radius:999px;${on?F+";color:var(--panel)":"border:1px solid var(--line)"}">${on?"✓ ":""}${t}</span>`).join("")}</span>`,
   marquee:`<span style="width:130px;overflow:hidden;display:flex;gap:10px;align-items:center;mask-image:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent)">${["◆","●","▲","■","◆","●"].map(x=>`<span style="font-size:14px;color:var(--muted)">${x}</span>`).join("")}</span>`,
   stream:`<span style="font-size:12px;width:120px;text-align:left;line-height:1.5">O design system <span style="color:var(--muted)">reúne tok</span><i style="display:inline-block;width:7px;height:12px;${F};vertical-align:-2px;border-radius:1px"></i></span>`,
   reason:`<span style="width:124px;font-size:10px;display:flex;flex-direction:column;gap:4px;text-align:left"><span style="color:var(--muted)">▾ Pensou por 4 s</span>${[["Buscou tokens",F],["Comparou cores",F],["Escrevendo…",A]].map(([t,c])=>`<span style="display:flex;gap:5px;align-items:center;padding-left:6px"><i style="width:6px;height:6px;border-radius:50%;${c}"></i>${t}</span>`).join("")}</span>`,
   sign:`<span style="width:120px;height:50px;border:1.5px dashed var(--line);border-radius:7px;display:grid;place-items:center;position:relative"><svg width="90" height="30" viewBox="0 0 90 30" fill="none" stroke="var(--fg)" stroke-width="2" stroke-linecap="round"><path d="M4 22c8-14 14-16 12-6s-6 16 2 8 10-18 14-8 2 14 10 6 10-14 16-6 8 10 26 2"/></svg><i style="position:absolute;left:10px;right:10px;bottom:9px;height:1px;${L}"></i></span>`,
   qr:`<span style="display:grid;grid-template-columns:repeat(7,6px);gap:1px;padding:5px;background:#fff;border-radius:5px">${[1,1,1,0,1,1,1,1,0,1,0,1,0,1,1,1,1,0,1,1,1,0,0,0,1,0,0,0,1,1,1,0,1,1,1,1,0,1,0,1,0,1,1,1,1,0,1,1,1].map(b=>`<i style="width:6px;height:6px;background:${b?"#000":"transparent"}"></i>`).join("")}</span>`,
   lightbox:`<span style="width:120px;height:58px;border-radius:7px;${F};display:flex;align-items:center;justify-content:center;position:relative"><i style="width:60px;height:38px;border-radius:4px;background:linear-gradient(160deg,var(--accent-soft) 55%,var(--line) 55%)"></i><b style="position:absolute;top:4px;right:7px;color:var(--panel);font-size:10px">✕</b></span>`,
   emoji:`<span style="width:112px;border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:5px;display:flex;flex-direction:column;gap:4px;box-shadow:0 6px 16px -6px rgba(0,0,0,.25)"><i style="height:12px;border-radius:4px;${S}"></i><span style="display:grid;grid-template-columns:repeat(5,1fr);font-size:13px;text-align:center">😀🎉❤️👍🔥</span></span>`,
   phone:`<span style="width:130px;height:28px;border:1.5px solid var(--line);border-radius:7px;font-size:11px;display:flex;align-items:center;overflow:hidden"><span style="padding:0 7px;border-right:1.5px solid var(--line);${S};height:100%;display:flex;align-items:center;gap:3px">🇧🇷 <b style="font-size:9px">▾</b></span><span style="padding:0 7px;font-family:var(--mono)">+55 41 9…</span></span>`,
   paycard:`<span style="width:112px;height:66px;border-radius:9px;background:linear-gradient(135deg,var(--fg),var(--accent));color:var(--panel);padding:8px 10px;display:flex;flex-direction:column;justify-content:space-between;text-align:left"><i style="width:20px;height:14px;border-radius:3px;background:rgba(255,255,255,.45)"></i><span style="font-family:var(--mono);font-size:9px;letter-spacing:.08em">•••• 4821</span></span>`,
   prompt:`<span style="width:130px;border:1.5px solid var(--line);border-radius:10px;padding:6px 8px;display:flex;flex-direction:column;gap:6px;background:var(--panel)"><span style="font-size:11px;color:var(--muted);text-align:left">Pergunte algo…</span><span style="display:flex;justify-content:space-between;align-items:center"><span style="display:flex;gap:5px;font-size:11px;color:var(--muted)"><b>+</b><span>Opus</span></span><i style="width:18px;height:18px;border-radius:50%;${F};display:grid;place-items:center;color:var(--panel);font-size:10px">↑</i></span></span>`,
   island:`<span style="display:flex;flex-direction:column;align-items:center;gap:5px"><i style="width:60px;height:16px;border-radius:999px;background:#000"></i><span style="width:120px;height:30px;border-radius:999px;background:#000;color:#fff;display:flex;align-items:center;gap:8px;padding:0 8px;font-size:10px"><i style="width:16px;height:16px;border-radius:50%;${A}"></i><span style="flex:1;text-align:left">Tocando</span><i style="width:3px;height:10px;background:#34C759;border-radius:2px"></i><i style="width:3px;height:14px;background:#34C759;border-radius:2px"></i><i style="width:3px;height:7px;background:#34C759;border-radius:2px"></i></span></span>`,
   wheel:`<span style="display:flex;flex-direction:column;align-items:center;font-size:12px;line-height:1.3;width:70px;position:relative"><span style="color:var(--muted);opacity:.35;transform:scaleY(.8)">08</span><span style="color:var(--muted);opacity:.7">09</span><b style="font-size:15px">10</b><span style="color:var(--muted);opacity:.7">11</span><span style="color:var(--muted);opacity:.35;transform:scaleY(.8)">12</span><i style="position:absolute;inset:36% 0;border-radius:6px;${S};z-index:-1"></i></span>`,
   beforeafter:`<span style="width:120px;height:56px;border-radius:7px;overflow:hidden;position:relative;background:linear-gradient(90deg,var(--line) 0 50%,var(--accent-soft) 50%)"><i style="position:absolute;left:50%;top:0;bottom:0;width:2px;background:var(--panel);margin-left:-1px"></i><i style="position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:var(--panel);box-shadow:0 2px 6px rgba(0,0,0,.3)"></i></span>`,
   magnet:`<span style="position:relative;display:inline-block"><span style="${F};color:var(--panel);padding:6px 14px;border-radius:999px;font-size:12px;font-weight:600;display:inline-block;transform:translate(3px,-2px) rotate(-3deg)">Entrar</span><i style="position:absolute;right:-8px;bottom:-8px;width:10px;height:10px;border-left:2px solid var(--fg);border-top:2px solid var(--fg);transform:rotate(-15deg)"></i></span>`,
   like:`<span style="position:relative;display:flex;align-items:center;gap:6px;font-size:12px;font-family:var(--mono)"><span style="font-size:22px;color:#E5484D;line-height:1">♥</span><b>128</b><i style="position:absolute;left:-6px;top:-4px;width:4px;height:4px;border-radius:50%;background:#F59E0B"></i><i style="position:absolute;left:22px;top:-6px;width:3px;height:3px;border-radius:50%;background:#0091FF"></i><i style="position:absolute;left:4px;bottom:-4px;width:3px;height:3px;border-radius:50%;background:#30A46C"></i></span>`,
   dock:`<span style="display:flex;align-items:flex-end;gap:5px;padding:4px 7px;border-radius:12px;${S};border:1px solid var(--line)">${[18,22,30,22,18].map((s,i)=>`<i style="width:${s}px;height:${s}px;border-radius:${s*0.28}px;background:${["#0091FF","#30A46C","#F59E0B","#8E4EC6","#E5484D"][i]}"></i>`).join("")}</span>`,
   timeline:`<span style="display:flex;flex-direction:column;gap:6px;width:110px;text-align:left;font-size:10px">${[["Enviado",A],["Aprovado",A],["Publicado",L]].map(([t,c],i)=>`<span style="display:flex;gap:7px;align-items:center;position:relative"><i style="width:9px;height:9px;border-radius:50%;${c};flex:none"></i><span style="color:${i<2?"var(--fg)":"var(--muted)"}">${t}</span>${i<2?`<i style="position:absolute;left:4px;top:10px;width:1.5px;height:8px;${i===1?L:A}"></i>`:""}</span>`).join("")}</span>`,
   scramble:`<span style="font-family:var(--mono);font-size:14px;letter-spacing:.04em"><b>DES</b><span style="color:var(--accent)">I#</span><span style="color:var(--muted)">%G&amp;</span></span>`,
   linkprev:`<span style="display:flex;flex-direction:column;align-items:flex-start;gap:3px"><span style="width:116px;border:1px solid var(--line);border-radius:7px;background:var(--panel);overflow:hidden;box-shadow:0 6px 16px -6px rgba(0,0,0,.25)"><i style="display:block;height:26px;background:linear-gradient(160deg,var(--accent-soft) 55%,var(--line) 55%)"></i><span style="display:flex;flex-direction:column;gap:3px;padding:5px">${bar(60,F,4)}${bar(80,L,3)}</span></span><span style="font-size:11px;color:var(--accent);text-decoration:underline;margin-left:6px">component.gallery</span></span>`,
   radial:`<span style="position:relative;width:60px;height:60px"><i style="position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;${F}"></i>${[0,60,120,180,240,300].map(a=>`<i style="position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;${a===60?A:S};border:1px solid var(--line);transform:rotate(${a}deg) translateY(-22px)"></i>`).join("")}</span>`,
   stackc:`<span style="position:relative;width:96px;height:58px">${[[0,0.4,.9],[6,0.65,.95],[12,1,1]].map(([y,o,s])=>`<i style="position:absolute;left:0;right:0;top:${y}px;height:44px;border-radius:8px;background:var(--panel);border:1px solid var(--line);box-shadow:0 6px 14px -8px rgba(0,0,0,.35);opacity:${o};transform:scale(${s})"></i>`).join("")}</span>`,
   voice:`<span style="display:flex;align-items:center;gap:3px;height:30px">${[6,14,24,18,28,12,20,8].map(h=>`<i style="width:4px;height:${h}px;border-radius:2px;${A}"></i>`).join("")}</span>`,
   beam:`<span style="position:relative;width:110px;height:50px;border-radius:9px;background:var(--panel);overflow:hidden;display:grid;place-items:center"><i style="position:absolute;inset:-40%;background:conic-gradient(from 200deg,transparent 0 70%,var(--accent) 86%,transparent 100%)"></i><i style="position:absolute;inset:1.5px;border-radius:8px;background:var(--panel)"></i><span style="position:relative;font-size:11px">Pro</span></span>`,
   gooey:`<span style="display:flex;align-items:center;filter:blur(.3px)"><i style="width:28px;height:28px;border-radius:50%;${F}"></i><i style="width:20px;height:20px;border-radius:50%;${F};margin-left:-9px"></i><i style="width:14px;height:14px;border-radius:50%;${F};margin-left:-6px"></i><i style="width:10px;height:10px;border-radius:50%;${F};margin-left:-3px"></i></span>`,
   chart:`<span style="display:flex;align-items:flex-end;gap:4px;height:40px;border-bottom:1px solid var(--line);padding-bottom:0">${[14,24,18,34,28,38].map((h,i)=>`<i style="width:9px;height:${h}px;border-radius:3px 3px 0 0;${i===5?A:L}"></i>`).join("")}</span>`
  };
  return g[k] || `<span style="width:56px;height:30px;border-radius:6px;border:1.5px dashed var(--line)"></span>`;
}

/* ---------- Views ---------- */
let sysCat="all", sysQ="", compQ="", dirK="Todos", portalQ="";

const V = {
 inicio(){
  const pop = SYS.filter(s=>s.destaque);
  return `
  <section class="hero">
    <h1><span class="cp-w" style="--i:0">Didi's</span> <span class="cp-w" style="--i:1">Design</span> <span class="cp-w" style="--i:2">Systems</span><span class="px">Archive</span></h1>
    <p>${SYS.length} design systems públicos de empresas como Apple, Adobe, Atlassian, IBM e Microsoft, com diretórios, componentes e portais de desenvolvedores em um só lugar.</p>
    <a class="explore" href="#sistemas">Explorar <span class="dot">${arrow}</span></a>
    <div class="stage" id="palco" aria-hidden="true">
      <div class="prim p-btn" data-nome="Button"><span class="pl-rot">Publicar</span></div>
      <div class="prim p-tip">Ctrl + Enter</div>
      <div class="prim p-tgl on" data-nome="Switch"><i></i></div>
      <div class="prim p-card" data-nome="Card"><div class="img"></div><div class="ln"></div><div class="ln s"></div></div>
      <div class="prim p-sld" data-nome="Slider"><b></b><i></i></div>
      <div class="prim p-chk on" data-nome="Checkbox"><span><svg viewBox="0 0 24 24" width="16" height="16"><path d="M5.5 12.5l4.2 4.2 8.8-9.4"/></svg></span>Tokens</div>
      <div class="prim p-av" data-nome="Avatar group"><span style="background:#F59E0B">AP</span><span style="background:var(--accent)">AT</span><span style="background:#EB1000">AD</span></div>
      <div class="prim p-badge" data-nome="Badge"><span class="pl-ver">v2.4.0</span></div>
      <div class="pl-sel"><span class="pl-tag"></span><i></i><i></i><i></i><i></i></div>
      <div class="pl-cur pl-lais"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 2l13 7.2-5.8 1.4L7.6 17z"/></svg><span>Lais</span></div>
      <div class="pl-cur pl-diego"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 2l13 7.2-5.8 1.4L7.6 17z"/></svg><span>Diego</span></div>
    </div>
  </section>
  <section class="tiles">
    <a class="tile" href="#sistemas"><span class="ico"><svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="currentColor"><circle cx="28" cy="28" r="27"/><g fill="currentColor" stroke="none"><rect x="26.5" y="16" width="3" height="3"/><rect x="21" y="21" width="2.5" height="2.5"/><rect x="32.5" y="21" width="2.5" height="2.5"/><rect x="16" y="26.5" width="3" height="3"/><rect x="26.5" y="26.5" width="3" height="3"/><rect x="37" y="26.5" width="3" height="3"/><rect x="21" y="32.5" width="2.5" height="2.5"/><rect x="32.5" y="32.5" width="2.5" height="2.5"/><rect x="26.5" y="37" width="3" height="3"/></g></svg></span><span class="row">Design systems <span>${SYS.length}</span></span></a>
    <a class="tile" href="#diretorios"><span class="ico"><svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="currentColor"><rect x="5" y="9" width="46" height="38"/><g fill="var(--panel)"><rect x="2" y="6" width="6" height="6"/><rect x="48" y="6" width="6" height="6"/><rect x="2" y="44" width="6" height="6"/><rect x="48" y="44" width="6" height="6"/></g><text x="28" y="34" text-anchor="middle" font-family="Silkscreen,monospace" font-size="15" fill="currentColor" stroke="none">Aa</text></svg></span><span class="row">Diretórios <span>${DIRS.length}</span></span></a>
    <a class="tile" href="#componentes"><span class="ico"><svg width="64" height="56" viewBox="0 0 64 56" fill="none" stroke="currentColor"><rect x="1" y="14" width="62" height="28" rx="9"/><g fill="currentColor" stroke="none"><rect x="21" y="27" width="2.5" height="2.5"/><rect x="28" y="27" width="2.5" height="2.5"/><rect x="35" y="27" width="2.5" height="2.5"/><rect x="42" y="27" width="2.5" height="2.5"/></g></svg></span><span class="row">Componentes <span>${COMPS.length}</span></span></a>
  </section>
  <section class="sec">
    <div class="sec-h"><h2>Sistemas em destaque</h2><a href="#sistemas">Ver todos</a></div>
    <div class="list">${pop.map(sysRow).join("")}</div>
  </section>
  <section class="sec">
    <div class="sec-h"><h2>Feitos no Brasil</h2><a href="#sistemas" data-cat="br">Ver todos</a></div>
    <div class="list">${SYS.filter(s=>s.br).map(sysRow).join("")}</div>
  </section>
  <section class="sec">
    <div class="sec-h"><h2>Portais de desenvolvedores</h2><a href="#portais">Ver todos</a></div>
    <div class="grid">${["Apple Developer","Atlassian Developer","Adobe Developer","Claude Developer Platform"].map(n=>PORTALS.find(p=>p.nome===n)).filter(Boolean).map(p=>linkCard(p,p.grupo)).join("")}</div>
  </section>`;
 },
 sistemas(){
  const counts=Object.fromEntries(Object.keys(CATS).map(k=>[k,k==="all"?SYS.length:k==="br"?SYS.filter(s=>s.br).length:SYS.filter(s=>s.cat===k).length]));
  return `<section class="sec">
    <div class="sec-h"><h2>Sistemas</h2></div>
    <p class="lede">Design systems públicos com documentação aberta. Cada linha leva ao site oficial e, quando existem, ao repositório, ao Storybook e aos recursos de design.</p>
    <div class="tools">
      <label class="field"><span style="color:var(--muted)">⌕</span><input id="sysQ" placeholder="Filtrar por empresa, nome ou plataforma (ex.: React, Vue, iOS)" value="${esc(sysQ)}"></label>
    </div>
    <div class="chips" id="sysChips" style="margin-bottom:10px">${Object.entries(CATS).map(([k,l])=>`<button class="chip ${k===sysCat?"on":""}" data-c="${k}">${l} <span style="opacity:.6">${counts[k]}</span></button>`).join("")}</div>
    <div class="count" id="sysCount"></div>
    <div class="list" id="sysList"></div>
  </section>`;
 },
 diretorios(){
  const kinds=["Todos",...new Set(DIRS.map(d=>d.tipo))];
  return `<section class="sec">
    <div class="sec-h"><h2>Diretórios</h2></div>
    <p class="lede">Guias, bases de dados, ferramentas de tokens, ícones, acessibilidade e ferramentas para pesquisar e construir design systems. As referências de animação, transições e componentes animados ficam em <a href="#motion" style="color:var(--accent)">Motion</a>.</p>
    <div class="tools"><div class="chips" id="dirChips">${kinds.map(k=>`<button class="chip ${k===dirK?"on":""}" data-k="${k}">${k}</button>`).join("")}</div></div>
    <div class="grid" id="dirGrid"></div>
  </section>`;
 },
 componentes(){
  return `<section class="sec">
    <div class="sec-h"><h2>Componentes</h2></div>
    <p class="lede">Os componentes mais comuns, com os nomes que cada sistema usa para eles. Cada card abre os exemplos reunidos no The Component Gallery ou, nos padrões animados mais novos, a referência em Kobra, beUI, Reverse UI, Libraries.dev e Evil Charts (selo azul). Para ver componentes prontos e interativos, abra a <a href="#vitrine" style="color:var(--accent)">Vitrine</a>.</p>
    <div class="tools"><label class="field"><span style="color:var(--muted)">⌕</span><input id="compQ" placeholder="Busque por nome ou apelido: snackbar, switch, dialog…" value="${esc(compQ)}"></label></div>
    <div class="count" id="compCount"></div>
    <div class="grid" id="compGrid"></div>
  </section>`;
 },
 portais(){
  const groups=[...new Set(PORTALS.map(p=>p.grupo))];
  return `<section class="sec">
    <div class="sec-h"><h2>Portais de desenvolvedores</h2></div>
    <p class="lede">Sites de documentação para devs. Servem de referência de navegação, referência de API, exemplos de código e busca.</p>
    ${groups.map(g=>`<h3 class="grouph">${g} <small>${PORTALS.filter(p=>p.grupo===g).length}</small></h3><div class="grid">${PORTALS.filter(p=>p.grupo===g).map(p=>linkCard(p,"Portal dev")).join("")}</div>`).join("")}
  </section>`;
 },
 checklist(){
  return `<section class="sec">
    <div class="sec-h"><h2>Checklist</h2></div>
    <p class="lede">Roteiro para montar ou auditar um design system, baseado nas categorias do Design System Checklist. O progresso fica salvo neste navegador.</p>
    <div class="cl-top"><div class="bar"><b id="clBar"></b></div><span class="pct" id="clPct"></span><button class="ghost" id="clReset" type="button">Limpar marcações</button></div>
    ${CHECK.map((g,gi)=>`<div class="cl-group"><h3>${g.titulo} <small id="clg${gi}"></small></h3><p>${g.desc}</p>
      <div class="cl">${g.itens.map((it,ii)=>{const id=`c${gi}-${ii}`;return `<label><input type="checkbox" id="${id}"><span>${it}</span></label>`}).join("")}</div></div>`).join("")}
  </section>`;
 },
 sobre(){
  return `<section class="sec"><div class="sec-h"><h2>Sobre</h2></div>
   <div class="prose">
    <p>Este acervo reúne em uma página ${SYS.length} design systems públicos, ${DIRS.length} diretórios e ferramentas, ${COMPS.length} componentes e ${PORTALS.length} portais de documentação para desenvolvedores.</p>
    <h3>Fontes usadas como base</h3>
    <p>${ext("https://thedesignsystem.guide","The Design System Guide")} (guia), ${ext("https://collection.componly.co","Componly")} (componentes), ${ext("https://www.designsystemchecklist.com","Design System Checklist")} (checklist), ${ext("https://designsystems.surf","Design Systems Surf")} (base de dados), ${ext("https://designsystemsrepo.com","Design Systems Repo")} (recursos) e ${ext("https://component.gallery","The Component Gallery")} (pesquisa de componentes).</p>
    <h3>Como os links são mantidos</h3>
    <p>Todos os links passam por um verificador automático antes de cada publicação. Links que retornam erro são corrigidos ou removidos. As iniciais coloridas substituem os logotipos das marcas.</p>
    <div class="note">A Anthropic não publica um design system aberto. Ela aparece em Portais dev pela documentação da Claude Developer Platform.</div>
    <h3>Atalhos</h3>
    <p><kbd>Ctrl</kbd> + <kbd>K</kbd> ou <kbd>/</kbd> abre a busca geral.</p>
   </div></section>`;
 }
};

/* ---------- Comportamento por view ---------- */
const AFTER = {
 inicio(){ document.querySelector('[data-cat="br"]')?.addEventListener("click",()=>{sysCat="br"}) },
 sistemas(){
  const draw=()=>{
   const q=sysQ.toLowerCase();
   const r=SYS.filter(s=>(sysCat==="all"||(sysCat==="br"?s.br:s.cat===sysCat))&&(`${s.empresa} ${s.nome} ${s.plataformas}`.toLowerCase().includes(q)));
   $("#sysList").innerHTML=r.length?r.map(sysRow).join(""):`<div class="empty">Nenhum sistema encontrado. Tente outro termo ou a categoria Todos.</div>`;
   $("#sysCount").textContent=`${r.length} de ${SYS.length} sistemas`;
  };
  $("#sysQ").addEventListener("input",e=>{sysQ=e.target.value;draw()});
  $("#sysChips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;sysCat=b.dataset.c;
   document.querySelectorAll("#sysChips .chip").forEach(c=>c.classList.toggle("on",c===b));draw()});
  draw();
 },
 diretorios(){
  const draw=()=>{$("#dirGrid").innerHTML=DIRS.filter(d=>dirK==="Todos"||d.tipo===dirK).map(d=>linkCard(d,d.tipo)).join("")};
  $("#dirChips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;dirK=b.dataset.k;
   document.querySelectorAll("#dirChips .chip").forEach(c=>c.classList.toggle("on",c===b));draw()});
  draw();
 },
 componentes(){
  const draw=()=>{
   const q=compQ.toLowerCase();
   const r=COMPS.filter(c=>`${c.nome} ${c.aka.join(" ")} ${c.desc}`.toLowerCase().includes(q));
   $("#compGrid").innerHTML=r.length?r.map(c=>`<a class="card" href="${c.url||`https://component.gallery/components/${c.slug}/`}" target="_blank" rel="noopener" title="Abrir em ${c.fonte||"The Component Gallery"}">
     <div class="glyph">${glyph(c.glifo)}</div><h3>${c.nome}</h3><p>${c.desc}</p><div class="aka">${c.aka.map(x=>`<span>${x}</span>`).join("")}<span class="src">${c.fonte||"Component Gallery"}</span></div></a>`).join("")
     :`<div class="empty">Nenhum componente com esse nome. Tente um apelido em inglês, como "dialog" ou "switch".</div>`;
   $("#compCount").textContent=`${r.length} componentes`;
  };
  $("#compQ").addEventListener("input",e=>{compQ=e.target.value;draw()});
  draw();
 },
 checklist(){
  const total=CHECK.reduce((a,g)=>a+g.itens.length,0);
  const done0=store.get("ds-check",{});
  document.querySelectorAll(".cl input").forEach(i=>{i.checked=!!done0[i.id]});
  const upd=()=>{
   const done=store.get("ds-check",{});let n=0;
   CHECK.forEach((g,gi)=>{let k=0;g.itens.forEach((_,ii)=>{if(done[`c${gi}-${ii}`])k++});n+=k;$("#clg"+gi).textContent=`${k}/${g.itens.length}`});
   $("#clBar").style.width=(n/total*100)+"%";$("#clPct").textContent=`${n} de ${total} itens · ${Math.round(n/total*100)}%`;
  };
  $("#view").addEventListener("change",e=>{if(e.target.type!=="checkbox")return;const d=store.get("ds-check",{});d[e.target.id]=e.target.checked;store.set("ds-check",d);upd()});
  $("#clReset").addEventListener("click",()=>{store.set("ds-check",{});document.querySelectorAll(".cl input").forEach(i=>i.checked=false);upd()});
  upd();
 }
};

