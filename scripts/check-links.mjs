// Verifica todos os links dos arquivos em data/. Uso: node scripts/check-links.mjs [--json]
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "data");
const LINK_KEYS = ["site", "repo", "storybook", "figma", "docs", "url"];
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const links = [];
for (const f of readdirSync(dataDir).filter(f => f.endsWith(".json"))) {
  const rows = JSON.parse(readFileSync(join(dataDir, f), "utf8"));
  for (const r of rows) {
    for (const k of LINK_KEYS) if (r[k]) links.push({ file: f, item: r.nome || r.empresa, key: k, url: r[k] });
    if (r.slug) links.push({ file: f, item: r.nome, key: "component.gallery", url: `https://component.gallery/components/${r.slug}/` });
  }
}

async function check(l) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(l.url, { method, redirect: "follow", headers: { "user-agent": UA, accept: "text/html,*/*" }, signal: AbortSignal.timeout(20000) });
      if (res.ok || method === "GET") return { ...l, status: res.status, final: res.url };
    } catch (e) {
      if (method === "GET") return { ...l, status: 0, error: e.cause?.code || e.name };
    }
  }
}

const results = [];
const queue = [...links];
await Promise.all(Array.from({ length: 16 }, async () => { while (queue.length) results.push(await check(queue.shift())); }));

const bad = results.filter(r => r.status === 0 || r.status === 404 || r.status === 410 || r.status >= 500);
const blocked = results.filter(r => [401, 403, 429].includes(r.status));
if (process.argv.includes("--json")) console.log(JSON.stringify({ total: results.length, bad, blocked }, null, 2));
else {
  console.log(`${results.length} links verificados · ${bad.length} quebrados · ${blocked.length} bloqueados para robôs`);
  for (const r of bad) console.log(`QUEBRADO  ${r.status || r.error}  ${r.file}  ${r.item} [${r.key}]  ${r.url}`);
  for (const r of blocked) console.log(`BLOQUEADO ${r.status}  ${r.file}  ${r.item} [${r.key}]  ${r.url}`);
}
process.exitCode = bad.length ? 1 : 0;
