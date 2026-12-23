// Folha de contato: node folha.mjs <previa.html> <saida.jpg> <colunas> <segundo | de:até:passo>...
import { abrir } from './comum.mjs';
const [, , html, saida, cols, ...ts] = process.argv;
const T = ts.flatMap(x => { if (!x.includes(':')) return [+x]; const [a, b, s] = x.split(':').map(Number), r = []; for (let t = a; t < b - 1e-6; t += s) r.push(+t.toFixed(3)); return r; });
const { nav, pag } = await abrir(html), im = [];
for (const t of T) { await pag.evaluate(t => { go(t); return window.espera && window.espera(); }, t); im.push([t, (await pag.screenshot({ type: 'jpeg', quality: 88 })).toString('base64')]); }
const c = +cols, w = Math.floor(2000 / c), h = Math.ceil(w * 9 / 16), f = await nav.newPage({ viewport: { width: w * c, height: h * Math.ceil(T.length / c) } });
await f.setContent('<body style="margin:0;display:flex;flex-wrap:wrap;background:#333">' + im.map(([t, d]) => `<div style="position:relative;width:${w}px;height:${h}px"><img style="width:${w - 3}px" src="data:image/jpeg;base64,${d}"><b style="position:absolute;left:5px;top:3px;color:#c0f;font:700 14px sans-serif">${t}</b></div>`).join(''));
await f.screenshot({ path: saida, type: 'jpeg', quality: 85 }); await nav.close();
