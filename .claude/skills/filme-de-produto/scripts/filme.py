#!/usr/bin/env python3
"""Filme de produto: novo, montar, folha, exportar.

  filme.py novo <pasta> [--pecas]               copia o filme-modelo (ou a demonstração das peças de movimento)
  filme.py montar <pasta> [--idioma en]         gera .saida/<idioma>/previa.html e os documentos do artifact
  filme.py folha <pasta> [--idioma en] [--em 0:12:1 5.2 ...] [--colunas 4]
  filme.py exportar <pasta> [--idioma en] [--trilha som.wav]   som + vídeo + medição, num MP4 dentro da pasta
"""
import argparse, base64, glob, json, os, re, shutil, subprocess, sys
from datetime import datetime, timezone
AQUI = os.path.dirname(os.path.abspath(__file__)); SKILL = os.path.dirname(AQUI)
le = lambda p: json.load(open(p, encoding='utf-8'))
def grava(p, t):
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(t)
def roda(*c, **k): subprocess.run([str(x) for x in c], check=True, **k)
def b64(p): return base64.b64encode(open(p, 'rb').read()).decode()

# Os módulos do Node ficam fora da skill, para a pasta dela não ser alterada.
def ferramentas():
    d = os.environ.get('FILME_CACHE') or os.path.join(os.path.expanduser('~'), '.cache', 'filme-de-produto')
    os.makedirs(d, exist_ok=True)
    for f in os.listdir(AQUI):
        if f.endswith('.mjs') or f == 'package.json': shutil.copy(os.path.join(AQUI, f), d)
    if not os.path.isdir(d + '/node_modules/playwright-core'):
        roda(shutil.which('npm') or 'npm', 'install', '--silent', '--no-audit', '--no-fund', cwd=d)
    return d

def acervo(cache):
    for p in (os.environ.get('ACERVO'), os.path.abspath(SKILL + '/../../..'), cache + '/acervo'):
        if p and os.path.isfile(p + '/dist/index.html') and os.path.isfile(p + '/data/trilha-elementos.json'): return p + '/dist/index.html'
    roda('git', 'clone', '--depth', '1', '-q', 'https://github.com/diegohailerz-arch/acervo-design-systems', cache + '/acervo')
    return cache + '/acervo/dist/index.html'

FALSO_KIT = '''const kit={W:1920,H:1080,h(s){const d=document.createElement('div');d.innerHTML=s;return d.firstElementChild},assets:{url:n=>ASSETS[n]||''},scenes:{},scene(i,o){this.scenes[i]=o},mk(stage){const K=Object.create(kit);K.stage=stage;return K}};'''

def montar(pasta, idioma=None):
    F, S = le(pasta + '/filme.json'), le(pasta + '/scenes.json')
    base = S['lang']; idioma = idioma or base
    tb, tx = le(f'{pasta}/textos.{base}.json'), le(f'{pasta}/textos.{idioma}.json')
    kb, kx = ({k for k in d if not k.startswith('_')} for d in (tb, tx))   # _titulo e _cenas são opcionais
    if kb != kx: sys.exit(f'textos.{idioma}.json não bate com textos.{base}.json: faltam {sorted(kb - kx)}, sobram {sorted(kx - kb)}')
    if idioma != base:
        S['lang'] = idioma
        for c in S['scenes']: c.update(tx.get('_cenas', {}).get(c['id'], {}))
    t = 0; inicio = {}
    for c in S['scenes']: inicio[c['id']] = round(t, 4); t += c['dur']
    dur = round(t, 4)
    mod = {os.path.basename(p): open(p, encoding='utf-8').read() for p in sorted(glob.glob(pasta + '/shared*.js')) + [pasta + '/base.css']}
    mod['shared-0-dados.js'] = 'window.W ||= {};\nW.from = ' + json.dumps(inicio) + ';\nW.lang = ' + json.dumps(idioma) + ';\nW.tx = ' + json.dumps({k: v for k, v in tx.items() if not k.startswith('_')}, ensure_ascii=False, indent=1) + ';\n'
    for c in S['scenes']:
        # uma cena só é um trecho do mesmo tempo contínuo; scene-<id>.js próprio na pasta tem prioridade
        p = f"{pasta}/scene-{c['id']}.js"
        mod[f"scene-{c['id']}.js"] = open(p, encoding='utf-8').read() if os.path.isfile(p) else "kit.scene('%s', {\n  init(kit) {\n    const g = kit.h('<div class=\"ground\"></div>');\n    kit.stage.append(g);\n    this.f = W.P.%s.build(g, kit);\n  },\n  render(t) { this.f(W.from['%s'] + Math.max(0, t)); },\n});\n" % (c['id'], F['parte'], c['id'])
    if os.path.isfile(pasta + '/score.js'): mod['score.js'] = open(pasta + '/score.js', encoding='utf-8').read()
    mod['scenes.json'] = json.dumps(S, ensure_ascii=False)
    for n, s in mod.items():
        if n.endswith('.js'):
            r = subprocess.run(['node', '--check', '-'], input=s, text=True, encoding='utf-8', capture_output=True)
            if r.returncode: sys.exit(f'{n}: ' + r.stderr)
    sai = f'{pasta}/.saida/{idioma}'; shutil.rmtree(sai + '/docs', ignore_errors=True)
    for n, s in mod.items(): grava(f'{sai}/docs/modules/{n}.json', json.dumps({'kind': n.rsplit('.', 1)[1], 'text': s}, ensure_ascii=False))
    titulo = tx.get('_titulo', F['titulo'])
    grava(sai + '/docs/film/meta.json', json.dumps({'v': 1, 'title': titulo, 'updatedAt': datetime.now(timezone.utc).isoformat()}, ensure_ascii=False))
    grava(sai + '/docs/film/script.json', json.dumps({'code': 'window.CUT = kit.scenes();'}))
    c = ferramentas(); ff = ''
    for fam, pac, pesos in (('Inter', 'inter', (400, 500, 600, 700)), ('Space Grotesk', 'space-grotesk', (400, 500, 700))):
        for w in pesos: ff += "@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s)}" % (fam, w, b64(f'{c}/node_modules/@fontsource/{pac}/files/{pac}-latin-{w}-normal.woff2'))
    tipo = {'svg': 'image/svg+xml', 'png': 'image/png', 'jpg': 'image/jpeg', 'webp': 'image/webp'}
    ass = {n: f"data:{tipo[n.rsplit('.', 1)[1].lower()]};base64," + b64(f'{pasta}/{n}') for n in [F['logo'], *F.get('imagens', [])]}
    fonte = lambda k: S.get('fonts', {}).get(k, {}).get('family', 'Inter')
    h = '<!doctype html><meta charset=utf-8><style>' + ff + 'body{margin:0;overflow:hidden}#stage{position:relative;width:1920px;height:1080px;overflow:hidden;--sans:"%s";--display:"%s"}.sc{position:absolute;inset:0}' % (fonte('sans'), fonte('display')) + mod['base.css'] + '</style><div id=stage></div><script>const ASSETS=' + json.dumps(ass) + ';' + FALSO_KIT + '</script>'
    ordem = sorted((n for n in mod if n.startswith('shared')), key=lambda n: (n != 'shared.js', n)) + [f"scene-{x['id']}.js" for x in S['scenes']]
    for n in ordem: h += '<script>{' + mod[n].replace('</script', '<\\/script') + '}</script>'
    h += '''<script>const C=%s;let a=0;const R=C.map(([i,d])=>{const e=document.createElement('div');e.className='sc';stage.append(e);const o=kit.scenes[i];o.init(kit.mk(e));const r={a,o,e};a+=d;return r});window.go=T=>{const r=R.findLast(r=>T>=r.a);R.forEach(x=>x.e.style.display=x==r?'block':'none');r.o.render(T-r.a)};go(0)</script>''' % json.dumps([[x['id'], x['dur']] for x in S['scenes']])
    grava(sai + '/previa.html', h)
    curtas = [x['id'] for x in S['scenes'] if x['dur'] < 1]
    if curtas: print('Aviso: cena com menos de 1 s:', curtas)
    print(f'montado: {sai} · {dur} s · {len(mod)} módulos')
    return dict(sai=sai, dur=dur, fps=S.get('fps', 60), F=F, base=base, idioma=idioma, cache=c)

def folha(M, em, col, nome='folha.jpg'):
    roda('node', M['cache'] + '/folha.mjs', M['sai'] + '/previa.html', f"{M['sai']}/{nome}", col, *(em or [f"0:{M['dur']}:{max(.5, M['dur'] / 20):.3f}"])); print('folha:', f"{M['sai']}/{nome}")

def lufs(p):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])

def exportar(pasta, idioma, trilha=None):
    M = montar(pasta, idioma); sai, dur, fps, F, c = M['sai'], M['dur'], M['fps'], M['F'], M['cache']
    if trilha:   # trilha pronta (música própria, amostras): só o volume é acertado aqui
        roda('ffmpeg', '-y', '-loglevel', 'error', '-i', trilha, '-ar', '48000', '-ac', '2', sai + '/bruto.wav')
    else:
        cue = le(pasta + '/cue.json')
        if cue['dur'] < dur - .01: print(f"Aviso: a cue dura {cue['dur']} s e o filme {dur} s")
        tarde = [e for e in cue['eventos'] if e[0] > dur]
        if tarde: print('Aviso: sons depois do fim do filme:', tarde)
        roda('node', c + '/som.mjs', acervo(c), SKILL + '/assets/som/elementos.json', pasta + '/cue.json', sai + '/bruto.wav', pasta + '/elementos.json')
    alvo = F.get('lufs', -14); g = alvo - lufs(sai + '/bruto.wav')
    for _ in range(3):   # o limitador come um pouco do ganho: mede e corrige
        roda('ffmpeg', '-y', '-loglevel', 'error', '-i', sai + '/bruto.wav', '-af', f'volume={g:.2f}dB,alimiter=limit=0.82:attack=2:release=80:level=false,apad,atrim=0:{dur},afade=t=out:st={dur - .8:.3f}:d=0.8', '-ar', '48000', sai + '/trilha.wav')
        d = alvo - lufs(sai + '/trilha.wav')
        if abs(d) < .3: break
        g += d
    n = round(dur * fps); k = max(1, min(2, os.cpu_count() or 1)); cor = [round(n * i / k) for i in range(k + 1)]
    ps = [subprocess.Popen(['node', c + '/filmar.mjs', sai + '/previa.html', str(cor[i]), str(cor[i + 1]), f'{sai}/v{i}.mp4', str(fps)]) for i in range(k)]
    if any([p.wait() for p in ps]): sys.exit('a filmagem falhou')
    grava(sai + '/lista.txt', ''.join(f"file 'v{i}.mp4'\n" for i in range(k)))
    nome = F['arquivo'] + ('' if idioma in (None, M['base']) else '-' + idioma.upper()); mp4 = f'{pasta}/{nome}.mp4'
    roda('ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', sai + '/lista.txt', '-i', sai + '/trilha.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', mp4)
    real = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]))
    print(f'{mp4} · {real:.2f} s (esperado {dur}) · {lufs(mp4):.1f} LUFS · {os.path.getsize(mp4) / 1e6:.1f} MB')
    # confere o arquivo final, não a prévia
    roda('ffmpeg', '-y', '-loglevel', 'error', '-i', mp4, '-vf', f'fps={20 / dur:.4f},scale=400:-1,tile=5x4', '-frames:v', '1', sai + '/final.jpg'); print('confira:', sai + '/final.jpg')

if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('acao', choices=['novo', 'montar', 'folha', 'exportar']); p.add_argument('pasta')
    p.add_argument('--idioma'); p.add_argument('--pecas', action='store_true'); p.add_argument('--em', nargs='+'); p.add_argument('--colunas', default='4'); p.add_argument('--trilha', help='WAV pronto no lugar da cue.json')
    a = p.parse_args(); a.pasta = a.pasta.rstrip('/')
    if a.acao == 'novo':
        if os.path.exists(a.pasta): sys.exit(a.pasta + ' já existe')
        shutil.copytree(SKILL + '/assets/modelo', a.pasta)
        if a.pecas:
            os.remove(a.pasta + '/score.js'); shutil.copytree(SKILL + '/assets/pecas', a.pasta, dirs_exist_ok=True)
        print('criado:', a.pasta)
    elif a.acao == 'montar': montar(a.pasta, a.idioma)
    elif a.acao == 'folha': folha(montar(a.pasta, a.idioma), a.em, a.colunas)
    else: exportar(a.pasta, a.idioma, a.trilha)
