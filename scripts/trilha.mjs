// Exporta uma cue ou um elemento de trilha em WAV (48 kHz estéreo), usando o motor da página num navegador headless.
// Uso: node scripts/trilha.mjs <id da cue | id do elemento | arquivo.json com uma cue> [saida.wav]
// Precisa de dist/index.html (node scripts/build.mjs), Node 22+ e Edge ou Chrome instalados (ou o caminho na variável NAVEGADOR).
// Fala com o navegador pelo protocolo DevTools: abre a página, chama acervoTrilha.wavBase64() e grava o resultado.
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [alvo, saida = `trilha-${(process.argv[2] || "").replace(/\.json$/, "").replace(/[^a-z0-9-]/gi, "_")}.wav`] = process.argv.slice(2);
if (!alvo) { console.error("Uso: node scripts/trilha.mjs <cue|elemento|arquivo.json> [saida.wav]"); process.exit(1); }

const navegador = [process.env.NAVEGADOR,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find(p => p && existsSync(p));
if (!navegador) { console.error("Não achei Edge nem Chrome. Aponte o executável na variável NAVEGADOR."); process.exit(1); }

const arg = alvo.endsWith(".json") ? JSON.parse(readFileSync(resolve(alvo), "utf8")) : alvo;
const tmp = mkdtempSync(join(tmpdir(), "trilha-"));
const perfil = join(tmp, "perfil");
const espera = ms => new Promise(r => setTimeout(r, ms));
let proc;
try {
  proc = spawn(navegador, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", `--user-data-dir=${perfil}`,
    "--remote-debugging-port=0", "--autoplay-policy=no-user-gesture-required", "about:blank"], { stdio: "ignore" });
  // O navegador escreve a porta escolhida em DevToolsActivePort
  let porta;
  for (let i = 0; i < 100 && !porta; i++) { await espera(100); try { porta = readFileSync(join(perfil, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {} }
  if (!porta) throw new Error("o navegador não abriu a porta de depuração");
  const alvos = await (await fetch(`http://127.0.0.1:${porta}/json/list`)).json();
  const pagina = alvos.find(t => t.type === "page");
  const ws = new WebSocket(pagina.webSocketDebuggerUrl);
  await new Promise((ok, erro) => { ws.onopen = ok; ws.onerror = () => erro(new Error("sem conexão com o navegador")); });
  let n = 0; const pend = new Map(), eventos = [];
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else eventos.push(m); };
  const cdp = (method, params = {}) => new Promise(ok => { const id = ++n; pend.set(id, ok); ws.send(JSON.stringify({ id, method, params })); });
  await cdp("Page.enable");
  await cdp("Page.navigate", { url: pathToFileURL(join(root, "dist", "index.html")).href });
  // Espera a página nova carregar e o motor existir (até 30 s)
  let pronto = false;
  for (let i = 0; i < 300 && !pronto; i++) {
    await espera(100);
    const r = await cdp("Runtime.evaluate", { expression: "location.protocol==='file:'&&document.readyState==='complete'&&typeof acervoTrilha==='object'", returnByValue: true });
    pronto = r.result?.result?.value === true;
  }
  if (!pronto) throw new Error("a página não carregou o motor da trilha em 30 s");
  const r = await cdp("Runtime.evaluate", { expression: `acervoTrilha.wavBase64(${JSON.stringify(arg)})`, awaitPromise: true, returnByValue: true, timeout: 120000 });
  ws.close();
  if (r.result?.exceptionDetails || typeof r.result?.result?.value !== "string") {
    const ex = r.result?.exceptionDetails;
    throw new Error(ex ? (ex.exception?.description || ex.text) : "o motor não devolveu o áudio");
  }
  const bytes = Buffer.from(r.result.result.value, "base64");
  writeFileSync(resolve(saida), bytes);
  console.log(`${saida} · ${((bytes.length - 44) / (48000 * 4)).toFixed(1)} s · ${(bytes.length / 1048576).toFixed(1)} MB · 48 kHz estéreo 16 bits`);
} catch (e) {
  console.error("Falhou:", e.message); process.exitCode = 1;
} finally {
  try { proc?.kill(); } catch {}
  await espera(300);
  try { rmSync(tmp, { recursive: true, force: true }); } catch {}
}
