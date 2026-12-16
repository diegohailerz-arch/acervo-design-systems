// Gera dist/index.html juntando src/index.html com os dados de data/*.json. Uso: node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = f => JSON.parse(readFileSync(join(root, "data", f), "utf8"));

const data = {
  sistemas: read("sistemas.json"),
  diretorios: read("diretorios.json"),
  componentes: read("componentes.json"),
  portais: read("portais.json"),
  checklist: read("checklist.json"),
};

// Validação mínima: campos obrigatórios e URLs absolutas
const req = { sistemas: ["empresa", "nome", "cat", "cor", "site", "plataformas"], diretorios: ["nome", "url", "tipo", "desc"], componentes: ["nome", "slug", "aka", "desc"], portais: ["nome", "url", "grupo", "desc"], checklist: ["titulo", "itens"] };
const cats = new Set(["big", "saas", "fin", "cons", "midia", "gov", "oss"]);
const errors = [];
for (const [k, rows] of Object.entries(data)) rows.forEach((r, i) => {
  for (const f of req[k]) if (r[f] === undefined || r[f] === "") errors.push(`${k}[${i}] sem "${f}"`);
  for (const f of ["site", "repo", "storybook", "figma", "docs", "url"]) if (r[f] && !/^https:\/\//.test(r[f])) errors.push(`${k}[${i}].${f} não é https`);
  if (k === "sistemas" && !cats.has(r.cat)) errors.push(`sistemas[${i}] cat inválida: ${r.cat}`);
});
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

data.sistemas.sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) || a.empresa.localeCompare(b.empresa, "pt-BR"));
data.diretorios.sort((a, b) => a.tipo.localeCompare(b.tipo, "pt-BR") || a.nome.localeCompare(b.nome, "pt-BR"));
data.componentes.sort((a, b) => a.nome.localeCompare(b.nome, "en"));

const tpl = readFileSync(join(root, "src", "index.html"), "utf8");
const json = JSON.stringify(data).replace(/</g, "\\u003c");
mkdirSync(join(root, "dist"), { recursive: true });
const vcss = readFileSync(join(root, "src", "vitrine.css"), "utf8");
const vjs = readFileSync(join(root, "src", "vitrine.js"), "utf8");
const out = tpl.replace("/*__DATA__*/null", () => json).replace("/*__VITRINE_CSS__*/", () => vcss).replace("/*__VITRINE_JS__*/", () => vjs);
writeFileSync(join(root, "dist", "index.html"), out);
console.log(`dist/index.html · ${data.sistemas.length} sistemas · ${data.diretorios.length} diretórios · ${data.componentes.length} componentes · ${data.portais.length} portais`);
