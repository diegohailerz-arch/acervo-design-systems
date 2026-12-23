window.W ||= {};
W.P ||= {};
// Uma peça por cena de 3 s: leia só o trecho da peça que você vai usar.
W.P.filme = {
  build(root, kit) {
    const X = W.tx, L = x => x, cenas = ['a', 'b', 'c', 'd', 'e', 'f'];
    const D = 'M200 760C520 760 560 420 860 420S1180 800 1420 720S1640 420 1740 400';
    const SOL = [.05, .2, .42, .64, .84, 1, .87, .7, .47, .24, .07];   // peso de cada hora: a largura da barra usa isto
    root.insertAdjacentHTML('beforeend', '<div class="abs ceu" style="inset:0"></div>' + cenas.map(k => '<div class="words leg"><h2 class="line t' + k + '">' + X[k] + '</h2></div>').join('')
      + '<div class="abs shell" style="overflow:hidden;box-shadow:0 24px 60px rgba(16,21,12,.2)"><div class="abs s1" style="left:60px;top:50px;color:#fff;font-size:64px;font-weight:700;white-space:nowrap">' + X.ticket + '</div><div class="abs s2" style="inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 48px;font-size:46px;font-weight:600;white-space:nowrap"><span>' + X.ticket + '</span><span class="bt" style="background:#7BE500;border-radius:20px;padding:22px 36px">' + X.botao + '</span></div></div>'
      + '<svg class="abs rota" style="left:0;top:0" width="1920" height="1080" fill="none"><path d="' + D + '" stroke="#DDE6D3" stroke-width="22" stroke-linecap="round"/><path class="lin" d="' + D + '" stroke="#5DB800" stroke-width="22" stroke-linecap="round"/><g class="carro"><rect x="-60" y="-29" width="120" height="58" rx="17" fill="#fff" stroke="#8A9A80" stroke-width="4"/><rect x="14" y="-22" width="20" height="44" rx="8" fill="#2B333B"/></g></svg>'
      + '<canvas class="abs cv" width="1920" height="1080" style="inset:0"></canvas><div class="abs rel" style="left:134px;top:200px;font-family:var(--display);font-size:92px;font-weight:700;font-variant-numeric:tabular-nums"></div><p class="abs nota">' + X.nota + '</p>');
    const q = c => root.querySelector(c), g = q('.cv').getContext('2d'), sh = q('.shell'), seta = W.seta(root), carro = W.trilho(q('.lin')); cenas.forEach(k => W.split(q('.t' + k)));
    const blocos = []; for (let c = 0; c < 12; c++) { const n = Math.round(1 + 5 * Math.sin(Math.PI * (c + .5) / 12)); for (let r = 0; r < n; r++) blocos.push([500 + c * 34, 520 - r * 34]); }
    const rr = (x, y, w, h, r, cor) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = cor; g.fill(); };
    return T => {
      const n = Math.min(5, Math.floor(T / 3)), t = T - n * 3, on = i => n === i; g.clearRect(0, 0, 1920, 1080); g.globalAlpha = 1;
      cenas.forEach((k, i) => W.wordsIn(q('.t' + k), on(i) ? t : -1, .1, 2.65)); q('.ceu').style.background = '#F7FAF3'; q('.te').style.color = '';
      sh.style.display = on(0) ? '' : 'none'; q('.rota').style.display = on(1) ? '' : 'none'; q('.rel').style.display = on(4) ? '' : 'none'; if (!on(0)) seta(0, [0, 0], [0, 0], 9, 10, 11);
      if (on(0)) {
        W.forma(sh, t, [[.8, [960, 600, 980, 420, 56], '#10150C'], [1.3, [960, 600, 1500, 190, 28], '#FFFFFF']]);
        W.vis(q('.s1'), t, -1, -.5, .8, 1.05, { z: 0 }); W.vis(q('.s2'), t, .92, 1.2, 1e9, 1e9, { z: 0 });
        seta(t, [1700, 960], [1590, 610], 1.3, 1.85, 2.5); W.clique(q('.bt'), t, 1.95);
      }
      if (on(1)) { const k = W.eIO(W.sg(t, .1, 1)); W.riscar(q('.lin'), k); const [x, y, a] = carro(W.tr(t, [[.7, 0], [2.7, 1]])); q('.carro').setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + a + ')'); q('.carro').style.opacity = W.sg(t, .6, .8); }
      if (on(2)) {   // grade → barra: a largura é proporcional ao valor, não à quantidade
        const h = W.tr(t, [[.2, 0], [1.4, 55, x => x ** 2]]), k = i => W.eIO(W.sg(t, 1.65 + (i % 11) * .02, 2.3 + (i % 11) * .02)), tot = SOL.reduce((a, b) => a + b) * 5, U = 1500 / tot; let ac = 0;
        for (let i = 0; i < 55; i++) { const p = SOL[i % 11], m = k(i), x0 = 620 + Math.floor(i / 11) * 140, y0 = 230 + (i % 11) * 66, x1 = 210 + ac * U, w1 = Math.max(1, p * U - 2); ac += p; rr(x0 + (x1 - x0) * m, y0 + (560 - y0) * m, 128 + (w1 - 128) * m, 56 + (120 - 56) * m, 10 * (1 - m) + 2, i < h ? W.blend('#F6C6C0', '#D91F11', .25 + .75 * p) : W.blend('#E3EBDA', '#5DB800', p)); }
      }
      if (on(3)) {   // a soma é a mesma antes e depois
        g.strokeStyle = '#8A9A80'; g.lineWidth = 6; g.beginPath(); g.roundRect(1200, 560, 420, 250, 24); g.stroke();
        blocos.forEach((b, i) => { const [x, y] = W.voa(b, [1218 + (i % 11) * 35, 772 - Math.floor(i / 11) * 35], t, .5 + i / blocos.length * 1.2, .7); rr(x, y, 30, 30, 6, '#5DB800'); });
      }
      if (on(4)) {
        const h = W.tr(t, [[0, 5.5, L], [2.9, 18.6]]), d = W.dia(h), hx = v => 260 + (v - 6) * 118, hy = v => 860 - 430 * Math.max(0, Math.sin(Math.PI * (v - 6) / 12)), ate = Math.max(6, Math.min(18, h));
        q('.ceu').style.background = 'linear-gradient(' + d.alto + ',' + d.baixo + ' 80%)'; q('.rel').textContent = W.relogio(h); q('.rel').style.color = q('.te').style.color = d.claro ? '#FFFFFF' : '#10150C';
        g.beginPath(); for (let v = 6; v < ate; v += .05) g.lineTo(hx(v), hy(v)); g.lineTo(hx(ate), hy(ate)); g.strokeStyle = '#5DB800'; g.lineWidth = 9; g.lineCap = 'round'; g.stroke();
        g.beginPath(); g.arc(hx(h), 860 - 430 * d.sol, 46, 0, 7); g.fillStyle = '#FFCB45'; g.fill(); g.fillStyle = W.blend('#0E1C12', '#DCEBCB', d.dia); g.fillRect(0, 868, 1920, 212);
      }
      if (on(5)) {   // o painel visto de cima (alt 90) deita; só depois as peças ganham altura
        const cam = W.camera(g, { cx: 960, cy: 600, alt: W.tr(t, [[.6, 90], [1.5, 48]]), giro: W.tr(t, [[.6, 0], [1.8, -.55], [3, -.45]]), zoom: W.zoom(t, [[.6, 1], [1.6, 1.15]]) }), q4 = (w, h) => [[-w, -h], [w, -h], [w, h], [-w, h]];
        cam.prisma(0, 0, q4(560, 290), 10, W.tr(t, [[.6, '#10150C'], [1.3, '#DCEBCB']]), -10);
        Array.from({ length: 12 }, (_, i) => [((i % 4) - 1.5) * 250, (Math.floor(i / 4) - 1) * 170, i]).sort((a, b) => cam.fundo(a[0], a[1]) - cam.fundo(b[0], b[1])).forEach(([x, y, i]) => cam.prisma(x, y, q4(95, 58), 70 * W.pop(W.sg(t, 1.2 + i * .04, 1.7 + i * .04)) + .1, i === 6 ? '#D91F11' : '#5DB800'));
      }
      q('.nota').style.color = on(4) ? '#7E9583' : '';
    };
  },
};
