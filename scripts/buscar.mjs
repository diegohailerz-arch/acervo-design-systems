// Busca um termo em data/, src/ e scripts/ (nunca em dist/) e mostra arquivo:linha com um trecho.
// Uso: node scripts/buscar.mjs <termo> [--dados | --codigo]
// Ignora maiúsculas e acentos: "graficos" acha "Gráficos".
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const termo = args.filter(a => !a.startsWith("--")).join(" ");
if (!termo) { console.log("Uso: node scripts/buscar.mjs <termo> [--dados | --codigo]"); process.exit(1); }
const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const alvo = norm(termo);
const pastas = args.includes("--dados") ? ["data"] : args.includes("--codigo") ? ["src", "scripts"] : ["data", "src", "scripts"];

const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let total = 0;
for (const p of pastas.flatMap(d => walk(join(root, d)))) {
  readFileSync(p, "utf8").split("\n").forEach((l, i) => {
    const n = norm(l), k = n.indexOf(alvo);
    if (k < 0) return;
    total++;
    const ini = Math.max(0, k - 60), trecho = l.slice(ini, k + alvo.length + 80).trim();
    console.log(`${relative(root, p).replace(/\\/g, "/")}:${i + 1}  ${ini ? "…" : ""}${trecho}${l.length > k + alvo.length + 80 ? "…" : ""}`);
  });
}
console.log(total ? `\n${total} ocorrência(s)` : "Nada encontrado.");
