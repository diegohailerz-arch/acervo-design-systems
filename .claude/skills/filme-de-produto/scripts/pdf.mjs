// Páginas de 1920 x 1080 em PDF: node pdf.mjs <deck.html> <saida.pdf>
// Acusa texto que estoura a própria caixa (marque as caixas com data-caixa).
import { abrir } from './comum.mjs';
const [, , html, saida] = process.argv, { nav, pag } = await abrir(html);
const e = await pag.evaluate(() => [...document.querySelectorAll('[data-caixa]')].filter(c => c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1).map(c => c.innerText.slice(0, 50)));
if (e.length) { console.error('Texto estourando a caixa:\n- ' + e.join('\n- ')); process.exitCode = 1; }
await pag.pdf({ path: saida, width: '1920px', height: '1080px', printBackground: true, tagged: true, outline: true }); await nav.close();
