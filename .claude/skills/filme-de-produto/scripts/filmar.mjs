// Filma um trecho quadro a quadro: node filmar.mjs <previa.html> <quadro inicial> <quadro final> <saida.mp4> [fps]
// Se o filme define window.espera() (imagens de fora por quadro, como uma sequência 3D), espera antes de fotografar.
import { abrir } from './comum.mjs';
import { spawn } from 'node:child_process';
const [, , html, a, z, saida, fps = '60'] = process.argv;
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', fps, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-vf', 'gradfun=3:24', '-x264-params', 'aq-mode=3', '-pix_fmt', 'yuv420p', '-color_range', 'tv', saida], { stdio: ['pipe', 'inherit', 'inherit'] });
const { nav, pag } = await abrir(html);
for (let i = +a; i < +z; i++) { await pag.evaluate(t => { go(t); return window.espera && window.espera(); }, i / +fps); const d = await pag.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(d)) await new Promise(r => ff.stdin.once('drain', r)); }
ff.stdin.end(); const cod = await new Promise(r => ff.on('close', r)); await nav.close(); if (cod) process.exitCode = cod;
