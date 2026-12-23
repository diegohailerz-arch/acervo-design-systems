// Cue em WAV com o motor de trilha do acervo + a biblioteca da skill:
//   node som.mjs <acervo/dist/index.html> <biblioteca.json> <cue.json> <saida.wav> [elementos-do-filme.json]
import { abrir } from './comum.mjs';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [, , acervo, bib, cue, saida, extra] = process.argv, le = p => JSON.parse(readFileSync(p, 'utf8'));
const E = [...le(bib), ...(extra && existsSync(extra) ? le(extra) : [])], C = le(cue);
const { nav, pag } = await abrir(acervo); await pag.waitForFunction('typeof acervoTrilha==="object"');
const falta = await pag.evaluate(([E, C]) => { for (const e of E) { const i = DATA.trilhaElementos.findIndex(x => x.id === e.id); i < 0 ? DATA.trilhaElementos.push(e) : DATA.trilhaElementos[i] = e; } const ids = new Set(DATA.trilhaElementos.map(e => e.id)); return [...new Set(C.eventos.map(e => e[1]).filter(i => !ids.has(i)))]; }, [E, C]);
if (falta.length) { console.error('Elementos que não existem:', falta.join(', ')); await nav.close(); process.exit(1); }
writeFileSync(saida, Buffer.from(await pag.evaluate(c => acervoTrilha.wavBase64(c), C), 'base64')); await nav.close();
