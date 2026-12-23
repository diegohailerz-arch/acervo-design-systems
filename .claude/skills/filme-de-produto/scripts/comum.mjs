// Abre o navegador da máquina numa página de 1920 x 1080. NAVEGADOR aponta outro executável.
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
export async function abrir(html) {
  const exe = [process.env.NAVEGADOR, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p => p && existsSync(p));
  if (!exe) throw new Error('Não achei Chrome nem Edge. Aponte o executável em NAVEGADOR.');
  const nav = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
  const pag = await nav.newPage({ viewport: { width: 1920, height: 1080 } });
  pag.on('pageerror', e => { console.error('ERRO NA PÁGINA:', e.message); process.exitCode = 1; });
  if (html) { await pag.goto(pathToFileURL(resolve(html)).href); await pag.evaluate(() => document.fonts.ready); }
  return { nav, pag };
}
