// Gera docs/catalogo/<seção>.md: um elemento por linha, com as faixas de linhas do HTML, do JS e do CSS de cada um,
// e reescreve o bloco de tamanhos do README (entre <!-- gerado:inicio --> e <!-- gerado:fim -->).
// Serve para outro projeto (ou uma IA) escolher e copiar um elemento sem ler os arquivos inteiros.
// Uso: node scripts/catalogo.mjs  (o build já chama)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SEC = "src/secoes/";
const txt = f => readFileSync(join(root, f), "utf8");
const cache = {};
const ler = f => cache[f] || (cache[f] = txt(SEC + f).split(/\r?\n/));

/* ---------- Seções com elementos de código ---------- */
// tipo: como os elementos aparecem no código. css: folhas onde procurar as classes (a ordem não importa).
const SECOES = [
  { nome: "vitrine", titulo: "Vitrine", tipo: "vitrine", js: ["vitrine.js"], css: ["vitrine.css"] },
  { nome: "graficos", titulo: "Gráficos", tipo: "graficos", js: ["graficos.js"], css: ["graficos.css", "vitrine.css"] },
  { nome: "animacoes", titulo: "Animações", tipo: "cards", js: ["animacoes.js", "animacoes-mais.js", "animacoes-bits.js", "animacoes-ponteiro.js"], css: ["animacoes.css", "animacoes-mais.css", "animacoes-bits.css", "animacoes-ponteiro.css", "vitrine.css"] },
  { nome: "transicoes", titulo: "Transições", tipo: "cards", js: ["transicoes.js"], css: ["transicoes.css", "animacoes.css", "vitrine.css"] },
  { nome: "interacoes", titulo: "Interações", tipo: "def", js: ["interacoes.js", "interacoes-mais.js", "interacoes-detalhes.js"], css: ["interacoes.css", "interacoes-mais.css", "interacoes-detalhes.css", "animacoes.css", "vitrine.css"] },
  { nome: "laboratorio", titulo: "Laboratório", tipo: "cards", js: ["laboratorio.js"], css: ["laboratorio.css", "animacoes.css", "vitrine.css"] },
];
const CASCA = ["an-card", "an-stage", "an-meta", "an-again", "an-grid", "an-hint"];   // moldura do card do acervo: quase nunca vai junto

/* ---------- Utilidades ---------- */
const escRx = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RX_CLASSE = /(?<![\w-])(?:an|ts|ix|lab|gx|vt)-[a-z][\w-]*/g;
const classesDe = t => new Set(t.match(RX_CLASSE) || []);
const frase = s => { const m = s.match(/^.*?[.!?](?=\s|$)/); return (m ? m[0] : s).replace(/\|/g, "/"); };
// Junta linhas vizinhas em faixas (tolera uma linha de intervalo): [3,4,5,7,20] -> "3-7,20"
const faixas = ns => {
  const out = [];
  for (const n of [...new Set(ns)].sort((a, b) => a - b)) { const u = out[out.length - 1]; if (u && n - u[1] <= 2) u[1] = n; else out.push([n, n]); }
  return out.map(([a, b]) => a === b ? a : `${a}-${b}`).join(",");
};
class Refs {   // arquivo -> linhas (1 = primeira)
  constructor() { this.m = new Map(); }
  add(f, a, b = a) { const l = this.m.get(f) || []; for (let i = a; i <= b; i++) l.push(i + 1); this.m.set(f, l); return this; }
  get vazio() { return !this.m.size; }
  toString() { return this.vazio ? "—" : [...this.m].map(([f, l]) => `\`${f}:${faixas(l)}\``).join(" "); }
}
const aparar = (L, a, b) => { while (b > a && !L[b].trim()) b--; return b; };

/* ---------- CSS: unidades (regra, bloco de várias linhas ou keyframes) com as classes que citam ---------- */
function folha(f) {
  const L = ler(f), un = [], kf = new Map();
  const bal = l => (l.match(/\{/g) || []).length - (l.match(/\}/g) || []).length;
  let pai = null;   // linha do @media aberto, quando as regras de dentro ficam uma por linha
  for (let i = 0; i < L.length; i++) {
    const l = L[i]; let b = bal(l);
    if (!l.trim()) continue;
    if (pai !== null && b < 0 && !l.replace(/[}\s]/g, "")) { pai = null; continue; }
    if (/^\s*@(media|supports|container)\b/.test(l) && b > 0 && !classesDe(l).size) { pai = i; continue; }
    let j = i; while (b > 0 && j + 1 < L.length) { j++; b += bal(L[j]); }
    const t = L.slice(i, j + 1).join("\n"), u = { f, a: i, b: j, t, cls: classesDe(t), pai };
    for (const m of t.matchAll(/@keyframes\s+([\w-]+)/g)) kf.set(m[1], u);
    un.push(u);
    if (pai !== null && b < 0) pai = null;
    i = j;
  }
  return { un, kf };
}
function cssDe(sec, classes) {
  const r = new Refs(); if (!classes.size) return r;
  for (const f of sec.css) {
    const { un, kf } = folha(f), pegas = un.filter(u => [...u.cls].some(c => classes.has(c)));
    const tudo = pegas.map(u => u.t).join("\n");
    for (const [nome, u] of kf) if (!pegas.includes(u) && new RegExp(`(?<![\\w-])${escRx(nome)}(?![\\w-])`).test(tudo)) pegas.push(u);
    for (const u of pegas) { r.add(f, u.a, u.b); if (u.pai !== null) r.add(f, u.pai); }
  }
  return r;
}

/* ---------- JS: declarações de apoio (topo do arquivo), elementos e blocos do comportamento ---------- */
// Declarações na coluna 0 antes da linha `ate`: const/let/function com o trecho que ocupam
function apoios(f, ate) {
  const L = ler(f), ini = [];
  for (let i = 0; i < ate; i++) { const m = L[i].match(/^(?:const|let|function)\s+([\w$]+)/); if (m) ini.push({ nome: m[1], a: i }); }
  const corte = i => /^(?:const|let|function|V\.|AFTER\.|\/\*|def\(|window\.)/.test(L[i]);
  return ini.map(d => { let b = d.a + 1; while (b < ate && !corte(b)) b++; b = aparar(L, d.a, b - 1); return { ...d, f, b, t: L.slice(d.a, b + 1).join("\n") }; });
}
const usa = (t, nome) => nome.length > 1 ? new RegExp(`(?<![\\w$.])${escRx(nome)}(?![\\w$])`).test(t) : new RegExp(`(?<![\\w$.])${escRx(nome)}[(\\[.]`).test(t);
function apoiosUsados(t, lista) {   // fecho: apoio que usa outro apoio também entra
  const out = new Set(); let mudou = true, tudo = t;
  while (mudou) { mudou = false; for (const d of lista) if (!out.has(d) && usa(tudo, d.nome)) { out.add(d); tudo += "\n" + d.t; mudou = true; } }
  return [...out];
}
// Blocos do comportamento: comentários de linha inteira, todos com o mesmo recuo, a partir da linha `de`
function blocos(f, de) {
  const L = ler(f), rx = /^(\s+)\/\*\s*-*\s*(.+?)\s*-*\s*\*\/\s*$/, out = []; let rec = null, fim = L.length, pre = null;
  for (let i = de; i < L.length; i++) {
    if (pre === null && /AFTER/.test(L[i])) pre = i;
    if (out.length && /^\}/.test(L[i])) { fim = i; break; }
    const m = L[i].match(rx);
    if (m && (rec === null || m[1].length === rec) && !(out.length && out[out.length - 1].a === i - 1)) {   // comentário logo abaixo do título é nota, não bloco novo
      rec = m[1].length; out.push({ f, nome: m[2], a: i }); }
  }
  out.forEach((b, k) => { b.b = aparar(L, b.a, (out[k + 1]?.a ?? fim) - 1); b.t = L.slice(b.a, b.b + 1).join("\n"); });
  return { lista: out, pre: pre !== null && out.length && pre < out[0].a - 1 ? [pre, aparar(L, pre, out[0].a - 1)] : null };
}
const rxIds = ids => { const alt = ids.map(escRx).join("|"); return new RegExp("[#\"'`](?:" + alt + ")(?![\\w-])|=(?:" + alt + ")\\]"); };
const idsDe = (t, extra = []) => [...new Set([...extra, ...[...t.matchAll(/\bid="([\w-]+)"/g)].map(m => m[1])])].filter(Boolean);

/* ---------- Leitura de cada tipo de seção: devolve { els, cab } ---------- */
function lerCards(sec) {   // ${card("id","Título","descrição",`html`)} (no Laboratório: id, biblioteca, título, descrição)
  const els = [], cab = [];
  for (const f of sec.js) {
    const L = ler(f), hits = [];
    L.forEach((l, i) => { const m = l.match(/\$\{card\(((?:"(?:[^"\\]|\\.)*",){3,4})/); if (m) { try { hits.push({ i, args: JSON.parse("[" + m[1].slice(0, -1) + "]") }); } catch (e) { console.warn(`catálogo: card ilegível em ${f}:${i + 1}`); } } });
    if (!hits.length) continue;
    let fimV = hits[hits.length - 1].i + 1; while (fimV < L.length && !/<\/section>|^\S/.test(L[fimV])) fimV++;
    const ap = apoios(f, hits[0].i).filter(d => d.nome !== "card"), bl = blocos(f, fimV), usos = new Map();
    hits.forEach((h, k) => {
      const a = h.i, b = aparar(L, a, (hits[k + 1]?.i ?? fimV) - 1), html = L.slice(a, b + 1).join("\n");
      const lab = h.args.length === 4, [id] = h.args, titulo = lab ? h.args[2] : h.args[1], desc = h.args[lab ? 3 : 2];
      const rx = rxIds(idsDe(html, [id])), meus = bl.lista.filter(x => rx.test(x.t));
      meus.forEach(x => usos.set(x, (usos.get(x) || 0) + 1));
      els.push({ id, titulo: lab ? `${titulo} (${h.args[1]})` : titulo, desc, f, a, b, html, blocos: meus, ap });
    });
    // Bloco citado por mais de 3 elementos (ex.: Botões Repetir) é comum: sai das linhas e vai para o cabeçalho
    const comuns = bl.lista.filter(x => (usos.get(x) || 0) > 3 || !usos.has(x));
    els.filter(e => e.f === f).forEach(e => { e.blocos = e.blocos.filter(x => !comuns.includes(x)); });
    const wrap = L.findIndex(l => /^const card=/.test(l));
    if (wrap >= 0) cab.push(`Função \`card()\` que monta a moldura: \`${f}:${wrap + 1}\``);
    if (bl.pre) cab.push(`Começo do comportamento (variáveis locais que os blocos usam): \`${f}:${bl.pre[0] + 1}-${bl.pre[1] + 1}\``);
    if (comuns.length) cab.push(`Blocos comuns de \`${f}\`: ${comuns.map(x => `${x.nome} \`${x.a + 1}-${x.b + 1}\``).join(" · ")}`);
  }
  els.forEach(e => {
    const js = new Refs(), t = e.html + "\n" + e.blocos.map(x => x.t).join("\n"), ap = apoiosUsados(t, e.ap);
    e.blocos.forEach(x => js.add(x.f, x.a, x.b)); ap.forEach(d => js.add(d.f, d.a, d.b));
    e.htmlRef = new Refs().add(e.f, e.a, e.b); e.jsRef = js; e.texto = t + "\n" + ap.map(d => d.t).join("\n");
  });
  return { els, cab, colunas: ["HTML", "JS (blocos e apoio)"] };
}

function lerDef(sec) {   // def({id:"x",titulo:"…",desc:"…",mola:"…",html:…,init(el){…}})
  const els = [], cab = [];
  for (const f of sec.js) {
    const L = ler(f), hits = [];
    L.forEach((l, i) => { const m = l.match(/^def\(\{id:"([^"]+)",titulo:"((?:[^"\\]|\\.)*)",desc:"((?:[^"\\]|\\.)*)",mola:"((?:[^"\\]|\\.)*)"/); if (m) hits.push({ i, m }); });
    if (!hits.length) continue;
    let fim = hits[hits.length - 1].i + 1; while (fim < L.length && !/^(?:const|let|function|V\.|AFTER\.|window\.|\}\)\(\))/.test(L[fim])) fim++;
    const ap = apoios(f, hits[0].i).filter(d => d.nome !== "def" && d.nome !== "ITENS");
    hits.forEach((h, k) => {
      const a = h.i, b = aparar(L, a, (hits[k + 1]?.i ?? fim) - 1), t = L.slice(a, b + 1).join("\n"), usados = apoiosUsados(t, ap);
      const js = new Refs().add(f, a, b); usados.forEach(d => js.add(d.f, d.a, d.b));
      els.push({ id: h.m[1], titulo: h.m[2], desc: h.m[3], extra: h.m[4], htmlRef: null, jsRef: js, texto: t + "\n" + usados.map(d => d.t).join("\n") });
    });
    cab.push(`Montagem da grade e ligação de cada \`init\` em \`${f}\`: \`${f}:${fim + 1}-${L.length}\``);
  }
  cab.unshift("Cada elemento é um objeto `def({id, titulo, desc, mola, dur, html, init(el)})`: o HTML e o comportamento ficam juntos na mesma faixa. `init` devolve `{demo(t), reset()}` (usados só pela gravação de GIF: pode descartar).");
  return { els, cab, colunas: ["Código (HTML + JS + apoio)"], extra: "Mola" };
}

function lerGraficos(sec) {   // uma function por tipo, devolvendo card({tipo, titulo, sub, svg…})
  const f = sec.js[0], L = ler(f), iV = L.findIndex(l => /^V\.graficos/.test(l)), todos = apoios(f, iV);
  const ehEl = d => /^function /.test(L[d.a]) && /card\(\{|gx-kpi/.test(d.t), ap = todos.filter(d => !ehEl(d));
  const els = todos.filter(ehEl).map(d => {
    const tipos = [...d.t.matchAll(/tipo:"([^"]+)",titulo:"([^"]+)"(?:,sub:"([^"]*)")?/g)], usados = apoiosUsados(d.t, ap);
    const js = new Refs().add(f, d.a, d.b); usados.forEach(x => js.add(f, x.a, x.b));
    return { id: d.nome, titulo: tipos.length ? tipos.map(m => m[1]).join(" + ") : "Indicadores (KPIs)", desc: tipos.length ? tipos.map(m => m[2] + (m[3] ? ": " + m[3] : "")).join("; ") : "Fileira de números grandes com variação e minigráfico", htmlRef: null, jsRef: js, texto: d.t + "\n" + usados.map(x => x.t).join("\n") };
  });
  const cab = ["Cada gráfico é uma função que devolve o HTML pronto (SVG montado em texto, dados de exemplo dentro da função). A coluna Código já inclui as funções de apoio que ele chama (`grid`, `mono`, `legend`, `table`…).",
    `Página e comportamento comum (tooltip por \`data-tip\`, animação de entrada): \`${f}:${iV + 1}-${L.length}\``];
  return { els, cab, colunas: ["Código (função + apoio)"] };
}

function lerVitrine(sec) {   // <div class="vt-card …"> dentro de V.vitrine, com <h3> de título
  const f = sec.js[0], L = ler(f), iV = L.findIndex(l => /^V\.vitrine/.test(l)), iA = L.findIndex(l => /^AFTER\.vitrine/.test(l));
  const hits = []; for (let i = iV; i < iA; i++) if (/<div class="vt-card\b/.test(L[i])) hits.push(i);
  const ap = apoios(f, iV), bl = blocos(f, iA), usos = new Map();
  const els = hits.map((a, k) => {
    const b = aparar(L, a, (hits[k + 1] ?? iA) - 1), html = L.slice(a, b + 1).join("\n"), ids = idsDe(html);
    const meus = ids.length ? bl.lista.filter(x => rxIds(ids).test(x.t)) : []; meus.forEach(x => usos.set(x, 1));
    const t = html + "\n" + meus.map(x => x.t).join("\n"), usados = apoiosUsados(t, ap), js = new Refs();
    meus.forEach(x => js.add(f, x.a, x.b)); usados.forEach(d => js.add(f, d.a, d.b));
    const h3 = [...html.matchAll(/<h3>([^<$]+)<\/h3>/g)].map(m => m[1]);
    const titulo = h3.join(" + ") || "Lista de ajustes";
    return { id: titulo.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), titulo, desc: null, htmlCls: classesDe(html), htmlRef: new Refs().add(f, a, b), jsRef: js, texto: t + "\n" + usados.map(d => d.t).join("\n") };
  });
  const comuns = bl.lista.filter(x => !usos.has(x));
  const cab = [`Começo da página (dados de exemplo usados pelos cards): \`${f}:${iV + 1}-${hits[0]}\``];
  if (bl.pre) cab.push(`Começo do comportamento: \`${f}:${bl.pre[0] + 1}-${bl.pre[1] + 1}\``);
  if (comuns.length) cab.push(`Blocos comuns: ${comuns.map(x => `${x.nome} \`${x.a + 1}-${x.b + 1}\``).join(" · ")}`);
  return { els, cab, colunas: ["HTML", "JS (blocos e apoio)"] };
}

/* ---------- Escrita ---------- */
const LEITOR = { cards: lerCards, def: lerDef, graficos: lerGraficos, vitrine: lerVitrine };
const pasta = join(root, "docs", "catalogo");
mkdirSync(pasta, { recursive: true });
for (const f of readdirSync(pasta)) if (f.endsWith(".md")) rmSync(join(pasta, f));
const resumo = [];
for (const sec of SECOES) {
  const { els, cab, colunas, extra } = LEITOR[sec.tipo](sec);
  // Classe usada por muitos elementos (ou a moldura do card) é compartilhada: aparece uma vez, no cabeçalho
  const conta = new Map(); els.forEach(e => { e.cls = classesDe(e.texto); e.cls.forEach(c => conta.set(c, (conta.get(c) || 0) + 1)); });
  const limite = Math.max(3, els.length * .15), comp = new Set([...CASCA.filter(c => sec.css.includes("animacoes.css")), ...[...conta].filter(([, n]) => n > limite).map(([c]) => c)]);
  const base = cssDe(sec, comp);
  let md = `# Catálogo: ${sec.titulo}\n\n${els.length} elementos · rota \`#${sec.nome}\` · gerado por \`scripts/catalogo.mjs\` em cada build (não edite à mão).\n`;
  md += `Caminhos relativos a \`src/secoes/\`. Abra só as faixas indicadas (\`arquivo:início-fim\`, linhas contadas a partir de 1).\n\n## Vale para todos\n\n`;
  md += [...cab, base.vazio ? null : `CSS compartilhado (moldura do card e classes usadas por vários elementos: ${[...comp].sort().map(c => "`." + c + "`").join(" ")}): ${base}`,
    "Tokens de cor e de movimento, `Mola` e `$`: seção \"Kit compartilhado\" do `README.md`."].filter(Boolean).map(l => `- ${l}`).join("\n");
  md += `\n\n## Elementos\n\n| id | Elemento | O que é |${extra ? ` ${extra} |` : ""} ${colunas.join(" | ")} | CSS |\n|---|---|---|${extra ? "---|" : ""}${colunas.map(() => "---|").join("")}---|\n`;
  for (const e of els) {
    const css = cssDe(sec, new Set([...e.cls].filter(c => !comp.has(c))));
    const desc = e.desc === null ? "Classes: " + [...e.htmlCls].filter(c => !comp.has(c)).slice(0, 8).map(c => "`." + c + "`").join(" ") : frase(e.desc);
    md += `| \`${e.id}\` | ${e.titulo} | ${desc} |${extra ? ` ${e.extra} |` : ""} ${[e.htmlRef, e.jsRef].filter(r => r !== null).map(String).join(" | ")} | ${css} |\n`;
  }
  writeFileSync(join(pasta, `${sec.nome}.md`), md);
  const fontes = [...new Set([...sec.js, ...sec.css.filter(c => c.startsWith(sec.nome))])];
  resumo.push({ sec, n: els.length, cat: md.length, fonte: fontes.reduce((s, f) => s + txt(SEC + f).length, 0), arquivos: fontes.length });
}

/* ---------- Bloco gerado do README: tamanhos em tokens (estimativa: 1 token a cada 3,3 caracteres) ---------- */
const tok = n => { const t = n / 3.3; return t < 950 ? String(Math.max(50, Math.round(t / 50) * 50)) : (t / 1000).toFixed(t < 9500 ? 1 : 0).replace(".", ",") + " mil"; };
const tam = f => tok(txt(f).length);
const linhasCom = (f, rx) => { const L = txt(f).split(/\r?\n/), ns = L.map((l, i) => rx.test(l) ? i + 1 : 0).filter(Boolean); return `${ns[0]}-${ns[ns.length - 1]}`; };
const DADOS = [
  ["sistemas.json", "Sistemas", "`empresa` `nome` `cat` `br` `plataformas`"], ["diretorios.json", "Diretórios e Motion", "`nome` `tipo` `desc`"],
  ["componentes.json", "Componentes", "`nome` `aka` `desc`"], ["portais.json", "Portais dev", "`nome` `grupo`"], ["checklist.json", "Checklist", "`titulo`"],
  ["pecas.json", "Peças de filme", "`nome` `cat` `funcao` `tom`"], ["momentos.json", "Peças de filme (fim)", "`nome` `grupo`"], ["estilos.json", "Estilos", "`nome` `fonte` `grupo`"],
  ["tempos.json", "Motion (tabela de tempos)", "`movimento` `token`"], ["videos.json", "Launch videos", "`empresa` `titulo` `cats`"],
  ["sons.json", "Áudio (receitas)", "`id` `uso`"], ["audio.json", "Áudio e Trilha (referências)", "`nome` `tipo`"],
  ["trilha-elementos.json", "Trilha sonora", "`id` `uso`"], ["trilha-cues.json", "Trilha sonora", "`id` `desc`"],
];
let g = `Tamanhos em tokens são estimativas (1 token a cada 3,3 caracteres), recalculadas em cada build.\n\n`;
g += `| Seção | Elementos | Catálogo (leia este) | Custo do catálogo | Código inteiro (não leia) |\n|---|---|---|---|---|\n`;
g += resumo.map(r => `| ${r.sec.titulo} | ${r.n} | \`docs/catalogo/${r.sec.nome}.md\` | ~${tok(r.cat)} | ~${tok(r.fonte)} em ${r.arquivos} arquivos |`).join("\n");
g += `\n\n| Dados (um item por linha) | Itens | Página | Inteiro (não leia) | Campos bons para o Grep |\n|---|---|---|---|---|\n`;
g += DADOS.map(([f, pag, campos]) => `| \`data/${f}\` | ${JSON.parse(txt("data/" + f)).length} | ${pag} | ~${tam("data/" + f)} | ${campos} |`).join("\n");
g += `\n\n| Kit compartilhado | Faixa | Custo |\n|---|---|---|\n`;
g += `| Tokens de cor \`--vt-*\` (claro e escuro) | \`src/secoes/vitrine.css:${linhasCom(SEC + "vitrine.css", /--vt-[\w-]+:/)}\` | ~${tok(txt(SEC + "vitrine.css").split(/\r?\n/).filter(l => /--vt-[\w-]+:/.test(l)).join("\n").length)} |\n`;
g += `| Tokens de movimento e molas em CSS | \`src/secoes/mola.css\` (inteiro) | ~${tam(SEC + "mola.css")} |\n`;
g += `| \`Mola\` (física de mola em JS) | \`src/secoes/mola.js\` (inteiro) | ~${tam(SEC + "mola.js")} |\n`;
g += `| Tokens do site (\`--bg --fg --accent\`…) | \`src/base.css:${linhasCom("src/base.css", /--(?:bg|accent|mono):/)}\` | ~300 |\n`;
g += `\nPara comparar: \`dist/index.html\` ~${tam("dist/index.html")} · \`docs/MAPA.md\` ~${tam("docs/MAPA.md")} · \`CLAUDE.md\` ~${tam("CLAUDE.md")}.`;
const readme = txt("README.md"), rxBloco = /(<!-- gerado:inicio -->)[\s\S]*?(<!-- gerado:fim -->)/;
if (rxBloco.test(readme)) { const novo = readme.replace(rxBloco, (_, a, b) => `${a}\n${g}\n${b}`); if (novo !== readme) writeFileSync(join(root, "README.md"), novo); }
console.log(`docs/catalogo/ · ${resumo.map(r => `${r.sec.nome} ${r.n}`).join(" · ")}`);
