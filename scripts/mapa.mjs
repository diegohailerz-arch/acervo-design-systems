// Gera docs/MAPA.md: índice do repositório com arquivo:linha de cada função, seção e bloco,
// e o resumo dos dados. Serve para a IA (ou você) achar algo sem ler os arquivos inteiros.
// Uso: node scripts/mapa.mjs  (o build já chama)
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const rel = p => p.replace(root + "\\", "").replace(root + "/", "").replace(/\\/g, "/");
const files = [
  "src/index.html", "src/base.css", "src/app.js", "src/rotas.js",
  ...readdirSync(join(root, "src/secoes")).sort().map(f => "src/secoes/" + f),
  ...readdirSync(join(root, "scripts")).sort().map(f => "scripts/" + f),
];

// O que vira entrada do mapa: comentários de bloco no começo da linha, funções nomeadas,
// views/comportamentos (V.x / AFTER.x / x(){ dentro de V e AFTER) e grupos de CSS.
const RX = [
  [/^\s*\/\*\s*-*\s*(.{3,90}?)\s*-*\s*\*\/\s*$/, m => m[1]],
  [/^\s*function\s+([A-Za-z_$][\w$]*)\s*\(/, m => `função ${m[1]}()`],
  [/^\s*(V|AFTER)\.([a-z]\w*)\s*=/, m => `${m[1] === "V" ? "página" : "comportamento"} #${m[2]}`],
  [/^\s(inicio|sistemas|diretorios|componentes|portais|checklist|sobre)\(\)\{/, m => `bloco ${m[1]}()`],
  [/^const ([A-Z][A-Z0-9_]+)\s*=/, m => `constante ${m[1]}`],
];

let out = `# Mapa do repositório\n\nGerado por \`scripts/mapa.mjs\` em cada build. Não edite à mão.\nUse \`arquivo:linha\` para abrir só o trecho que importa.\n`;

for (const f of files) {
  const lines = readFileSync(join(root, f), "utf8").split("\n");
  const hits = [];
  lines.forEach((l, i) => { for (const [rx, fmt] of RX) { const m = l.match(rx); if (m) { hits.push(`- \`${f}:${i + 1}\` ${fmt(m)}`); break; } } });
  out += `\n## ${f} (${lines.length} linhas)\n\n${hits.length ? hits.join("\n") : "- (sem marcadores)"}\n`;
}

// Dados: contagem por categoria e onde fica cada item
const D = n => JSON.parse(readFileSync(join(root, "data", n), "utf8"));
const count = (arr, k) => Object.entries(arr.reduce((a, x) => (a[x[k]] = (a[x[k]] || 0) + 1, a), {})).map(([c, n]) => `${c} ${n}`).join(" · ");
const sis = D("sistemas.json"), dir = D("diretorios.json"), comp = D("componentes.json"), por = D("portais.json"), pec = D("pecas.json"), est = D("estilos.json");
out += `\n## Dados (data/*.json)\n
| Arquivo | Itens | Por categoria |
|---|---|---|
| sistemas.json | ${sis.length} | ${count(sis, "cat")} · Brasil ${sis.filter(s => s.br).length} |
| diretorios.json | ${dir.length} | ${count(dir, "tipo")} |
| componentes.json | ${comp.length} | — |
| portais.json | ${por.length} | ${count(por, "grupo")} |
| pecas.json | ${pec.length} | ${count(pec, "cat")} |
| estilos.json | ${est.length} | ${count(est, "fonte")} |

Para achar um item: \`node scripts/buscar.mjs <termo>\` (mostra arquivo:linha).
`;
mkdirSync(join(root, "docs"), { recursive: true });
writeFileSync(join(root, "docs", "MAPA.md"), out);
console.log(`docs/MAPA.md · ${files.length} arquivos indexados`);
