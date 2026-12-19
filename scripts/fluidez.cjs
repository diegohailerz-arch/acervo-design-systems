/* Mede a fluidez da página inicial (estúdio 3D): versão do último commit (antes) x pasta de trabalho (depois), intercaladas.
   Uso:  node scripts/build.mjs && node scripts/fluidez.cjs [rodadas=3]
   Precisa do playwright-core (variável PLAYWRIGHT com o caminho do pacote) e do Chrome instalado (variável CHROME).
   Feche outras abas com 3D e rode com a máquina parada: a placa de vídeo é compartilhada e a medição oscila muito sem isso.
   Meta: 60 quadros por segundo e menos de 5% de quadros lentos nas três telas. */
const fs = require("fs"), os = require("os"), path = require("path"), { execSync } = require("child_process");
const { chromium } = require(process.env.PLAYWRIGHT || "C:/Users/diego/Desktop/cmms-solan-main/node_modules/playwright-core");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const raiz = path.join(__dirname, ".."), antes = path.join(os.tmpdir(), "acervo-fluidez-antes");
const url = p => "file:///" + p.split(path.sep).join("/") + "/dist/index.html#inicio";

fs.rmSync(antes, { recursive: true, force: true }); fs.mkdirSync(antes, { recursive: true });
execSync(`git archive HEAD | tar -x -C "${antes}"`, { cwd: raiz, shell: true });
execSync("node scripts/build.mjs", { cwd: antes });

const quadros = (p, ms) => p.evaluate(ms => new Promise(r => { const ts = []; let u = performance.now(); const t0 = u;
  const f = a => { ts.push(a - u); u = a; a - t0 < ms ? requestAnimationFrame(f) : r(ts.slice(1)) }; requestAnimationFrame(f) }), ms);
const resumo = ts => { const s = [...ts].sort((a, b) => a - b), soma = ts.reduce((a, b) => a + b, 0);
  return { fps: ts.length / soma * 1000, p95: s[Math.floor(s.length * .95)], lentos: ts.filter(x => x > 25).length / ts.length * 100 } };
const mediana = a => [...a].sort((x, y) => x - y)[a.length >> 1];

(async () => {
  const N = +process.argv[2] || 3, out = {};
  const telas = [["Monitor 1500x950", { width: 1500, height: 950 }, 1], ["Notebook 1440x900 @2x", { width: 1440, height: 900 }, 2], ["Celular 390x844 @3x", { width: 390, height: 844 }, 3]];
  const b = await chromium.launch({ executablePath: CHROME, args: ["--use-angle=d3d11", "--ignore-gpu-blocklist"] });
  for (const [nome, vp, dpr] of telas) for (let i = 0; i < N; i++) for (const [v, u] of [["antes", url(antes)], ["depois", url(raiz)]]) {
    const p = await b.newPage({ viewport: vp, colorScheme: "dark", deviceScaleFactor: dpr });
    await p.addInitScript(() => { window.__lt = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__lt.push(Math.round(e.duration)))).observe({ entryTypes: ["longtask"] }) });
    await p.goto(u); await p.waitForTimeout(9000);
    const trava = await p.evaluate(() => window.__lt.reduce((a, b) => a + b, 0));
    const parado = resumo(await quadros(p, 3000));
    const mov = (async () => { for (let k = 0; k < 50; k++) { await p.mouse.move(vp.width * (.15 + .7 * ((k % 20) / 20)), vp.height * (.45 + .3 * Math.sin(k / 4))); await p.waitForTimeout(45) } })();
    const mouse = resumo(await quadros(p, 2300)); await mov;
    const info = await p.evaluate(() => window.acervoEstudio3D && acervoEstudio3D.info ? acervoEstudio3D.info() : null);
    (out[nome + " | " + v] = out[nome + " | " + v] || []).push({ parado, mouse, trava, info }); await p.close();
  }
  await b.close();
  console.log("tela | versão | quadros/s parado | quadros/s com mouse | quadros lentos (>25 ms) | pior 5% (ms) | travada no carregamento (ms) | desenhos por quadro");
  for (const k in out) { const r = out[k];
    console.log(k, "|", mediana(r.map(x => x.parado.fps)).toFixed(1), "|", mediana(r.map(x => x.mouse.fps)).toFixed(1), "|", mediana(r.map(x => x.parado.lentos)).toFixed(0) + "%", "|",
      mediana(r.map(x => x.parado.p95)).toFixed(1), "|", mediana(r.map(x => x.trava)), "|", r[0].info ? r[0].info.chamadas : "?") }
})();
