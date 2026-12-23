window.W ||= {};
W.P ||= {};
// O filme inteiro numa função só: monta uma vez, desenha qualquer segundo. Troque daqui para baixo.
W.P.filme = {
  build(root, kit) {
    const X = W.tx, R = 26, HX = W.hexa(R * .94), itens = [];
    for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) itens.push({ x: (i + (j & 1) / 2) * R * 1.85, y: j * R * 1.62, r: Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43758.5) % 1, alvo: i === 1 && j === 1 });
    const A = itens.find(o => o.alvo);
    root.insertAdjacentHTML('beforeend', '<canvas class="abs cv" width="1920" height="1080" style="inset:0"></canvas><div class="abs veu"></div>'
      + ['l1', 'l2', 'l3'].map(k => '<div class="words leg"><h2 class="line ' + k + '">' + X[k] + '</h2></div>').join('')
      + '<div class="abs cartao"><b>' + X.cartao + '</b><span>' + X.cartao2 + '</span></div>'
      + '<img class="abs logo" alt="" src="' + kit.assets.url('logo.svg') + '"><div class="words fim"><h1 class="line fr">' + X.frase + '</h1></div><p class="abs nota">' + X.nota + '</p>');
    const q = c => root.querySelector(c), g = q('.cv').getContext('2d'); ['.l1', '.l2', '.l3', '.fr'].forEach(c => W.split(q(c)));
    return t => {
      const L = x => x, some = 1 - .85 * W.sg(t, 9.6, 10.2);
      // verde e vermelho não se misturam direto (dá marrom): passa por um tom claro
      const corAlvo = W.tr(t, [[2.55, W.cor.main, L], [2.67, '#FFF3E8', L], [2.8, W.cor.alert, L], [7.35, W.cor.alert, L], [7.5, '#F6FBEF', L], [7.65, W.cor.main]]);
      const cam = W.camera(g, { cx: W.tr(t, [[7.2, 1180], [9.6, 960]]), cy: W.tr(t, [[7.2, 610], [9.6, 580]]), zoom: W.zoom(t, [[0, 1.6, L], [3.4, 1.75], [5.2, 4.2, L], [7.2, 4.6], [9.2, 1.9, L], [12, 1.8]]), giro: W.tr(t, [[0, -.5, L], [3.4, -.35], [5.2, -.6, L], [7.2, -.5], [9.2, -.2, L], [12, -.1]]), alt: W.tr(t, [[0, 52], [5.2, 38], [7.2, 38], [9.2, 54]]), foco: W.tr(t, [[3.2, [0, 0]], [5, [A.x, A.y]], [7.2, [A.x, A.y]], [9.2, [0, 0]]]) });
      g.globalAlpha = 1; g.fillStyle = W.cor.ground; g.fillRect(0, 0, 1920, 1080); g.globalAlpha = some;
      [...itens].sort((a, b) => cam.fundo(a.x, a.y) - cam.fundo(b.x, b.y)).forEach(o => {
        const e = W.pop(W.sg(t, .1 + o.r * .9, .7 + o.r * .9)); if (e <= .01 || cam.fora(cam.p(o.x, o.y), 500)) return;
        cam.prisma(o.x, o.y, HX.map(([u, v]) => [u * Math.min(1, e), v * Math.min(1, e)]), (10 + 26 * o.r + (o.alvo ? 14 : 0)) * e, o.alvo ? corAlvo : W.blend('#CFE3B7', '#A9CF7E', o.r));
      });
      g.globalAlpha = 1;
      [['.l1', .4, 2.4], ['.l2', 2.7, 4.7], ['.l3', 7.5, 9.4]].forEach(([c, a, b]) => W.wordsIn(q(c), t, a, b));
      q('.veu').style.opacity = 1 - W.sg(t, 9.4, 9.9);
      W.vis(q('.cartao'), t, 5.2, 5.6, 7, 7.3, { dy: 40, z: .08 });
      W.vis(q('.logo'), t, 9.9, 10.4, 1e9, 1e9, { z: .05, blur: 16 }); W.wordsIn(q('.fr'), t, 10.3); W.vis(q('.nota'), t, 10.6, 11, 1e9, 1e9, { z: 0 });
    };
  },
};
