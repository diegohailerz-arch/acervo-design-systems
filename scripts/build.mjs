// Gera dist/index.html juntando src/index.html com os dados de data/*.json. Uso: node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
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
  videos: read("videos.json"),
  pecas: read("pecas.json"),
  tempos: read("tempos.json"),
  momentos: read("momentos.json"),
  estilos: read("estilos.json"),
  audio: read("audio.json"),
  sons: read("sons.json"),
  trilhaElementos: read("trilha-elementos.json"),
  trilhaCues: read("trilha-cues.json"),
};

// Validação mínima: campos obrigatórios e URLs absolutas
const req = { sistemas: ["empresa", "nome", "cat", "cor", "site", "plataformas"], diretorios: ["nome", "url", "tipo", "desc"], componentes: ["nome", "aka", "desc", "glifo"], portais: ["nome", "url", "grupo", "desc"], checklist: ["titulo", "itens"], pecas: ["nome", "cat", "funcao", "tom", "quadros", "resumo", "usar", "arq"], tempos: ["movimento", "duracao", "curva", "token", "nota", "fonte"], momentos: ["nome", "grupo", "desc"], estilos: ["nome", "fonte", "grupo", "desc", "url"], audio: ["nome", "url", "tipo", "desc"], sons: ["id", "nome", "uso", "notas"], trilhaElementos: ["id", "nome", "uso", "sala", "camadas"], trilhaCues: ["id", "nome", "dur", "desc", "eventos"], videos: ["id", "titulo", "empresa", "data", "dur", "formato", "mux", "post", "views", "curtidas", "cats", "creditos", "caps", "brief"] };
const cats = new Set(["big", "saas", "fin", "cons", "midia", "gov", "oss"]);
const errors = [];
for (const [k, rows] of Object.entries(data)) rows.forEach((r, i) => {
  for (const f of req[k]) if (r[f] === undefined || r[f] === "") errors.push(`${k}[${i}] sem "${f}"`);
  for (const f of ["site", "repo", "storybook", "figma", "docs", "url", "post", "web"]) if (r[f] && !/^https:\/\//.test(r[f])) errors.push(`${k}[${i}].${f} não é https`);
  if (k === "sistemas" && !cats.has(r.cat)) errors.push(`sistemas[${i}] cat inválida: ${r.cat}`);
  if (k === "componentes" && !r.slug && !(r.url && r.fonte)) errors.push(`componentes[${i}] precisa de "slug" (component.gallery) ou "url" + "fonte"`);
});
{ const ids = new Set(data.trilhaElementos.map(e => e.id));
  for (const c of data.trilhaCues) for (const ev of c.eventos) if (!ids.has(ev[1])) errors.push(`trilhaCues "${c.id}": elemento desconhecido "${ev[1]}"`); }
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

data.sistemas.sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) || a.empresa.localeCompare(b.empresa, "pt-BR"));
data.diretorios.sort((a, b) => a.tipo.localeCompare(b.tipo, "pt-BR") || a.nome.localeCompare(b.nome, "pt-BR"));
data.videos.sort((a, b) => b.data.localeCompare(a.data));
data.componentes.sort((a, b) => a.nome.localeCompare(b.nome, "en"));

// Montagem: src/index.html (casca) + src/base.css + secoes/*.css  |  src/app.js + secoes/*.js + src/rotas.js
const src = f => readFileSync(join(root, "src", f), "utf8");
const json = JSON.stringify(data).replace(/</g, "\\u003c");
mkdirSync(join(root, "dist"), { recursive: true });
// Seções extras: cada par src/secoes/<nome>.css + <nome>.js entra na página nesta ordem
const ORDEM = ["mola", "campo-atos", "carregando", "passagem", "estudio-objetos", "estudio-ps2", "estudio-pos", "estudio-diego", "estudio-gente", "estudio-moveis", "estudio-cenario", "estudio-modelos", "estudio-3d", "estudio", "estudio-pagina", "vitrine", "graficos", "animacoes", "animacoes-mais", "animacoes-bits", "animacoes-ponteiro", "transicoes", "interacoes", "interacoes-mais", "interacoes-detalhes", "laboratorio", "motion", "pecas", "estilos", "audio", "trilha", "videos", "gif", "codigo"];
const sec = ext => ORDEM.filter(n => existsSync(join(root, "src", "secoes", `${n}.${ext}`))).map(n => src(`secoes/${n}.${ext}`)).join("\n");
const css = src("base.css") + "\n" + sec("css");
const js = (src("app.js") + "\n" + sec("js") + "\n" + src("rotas.js")).replace("/*__DATA__*/null", () => json);
const out = src("index.html").replace("/*__CSS__*/", () => css).replace("/*__JS__*/", () => js);
// Data da última atualização: só muda quando o conteúdo do site muda (hash do HTML sem a data)
const { createHash } = await import("node:crypto");
const hash = createHash("sha256").update(out).digest("hex").slice(0, 16);
const anterior = existsSync(join(root, "dist", "index.html")) ? readFileSync(join(root, "dist", "index.html"), "utf8") : "";
const velho = /<!--acervo:([0-9a-f]{16}) ([0-9T:.\-Z]+)-->/.exec(anterior);
const quando = velho && velho[1] === hash ? velho[2] : new Date().toISOString();
writeFileSync(join(root, "dist", "index.html"), out.replaceAll("__ATUALIZADO_ISO__", quando) + `
<!--acervo:${hash} ${quando}-->
`);
console.log(`dist/index.html · ${data.sistemas.length} sistemas · ${data.diretorios.length} diretórios · ${data.componentes.length} componentes · ${data.portais.length} portais · ${data.videos.length} launch videos · ${data.pecas.length} peças de filme · ${data.estilos.length} estilos · ${data.sons.length} sons · ${data.audio.length} referências de áudio · ${data.trilhaElementos.length} elementos e ${data.trilhaCues.length} cues de trilha`);
await import("./mapa.mjs");
await import("./catalogo.mjs");
