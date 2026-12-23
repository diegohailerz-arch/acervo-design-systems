window.W ||= {};
// Movimentos que saíram dos filmes. Todos são função pura do tempo; demonstração em assets/pecas.
{
  const c01 = x => Math.max(0, Math.min(1, x));
  // 1. UM SÓ OBJETO: o mesmo elemento muda de caixa, cor e papel. ks = [[segundo, [x, y, largura, altura, raio], cor], ...]
  // O desfoque sobe só durante a troca, e esconde o conteúdo trocando.
  W.forma = (el, t, ks, borrao = 9) => {
    W.box(el, W.tr(t, ks.map(k => [k[0], k[1]]))); el.style.background = W.tr(t, ks.map(k => [k[0], k[2]]));
    let b = 0; for (let i = 1; i < ks.length; i++) if (String(ks[i][1]) !== String(ks[i - 1][1])) b = Math.max(b, W.hump(t, ks[i - 1][0], ks[i][0]));
    el.style.filter = b * borrao > .15 ? 'blur(' + (b * borrao).toFixed(1) + 'px)' : 'none';
  };
  // 2. LINHA QUE SE DESENHA e veículo que a segue. path: elemento <path>
  W.riscar = (path, k) => { const L = path._L ||= path.getTotalLength(); path.style.strokeDasharray = L + ' ' + L * 2; path.style.strokeDashoffset = L * (1 - k); path.style.opacity = k > 0 ? 1 : 0; };
  W.trilho = (path, n = 260) => { const L = path.getTotalLength(), T = Array.from({ length: n + 1 }, (_, i) => { const p = path.getPointAtLength(L * i / n); return [p.x, p.y]; }), at = k => { const x = Math.min(n - 1e-6, c01(k) * n), i = Math.floor(x), f = x - i; return [T[i][0] + (T[i + 1][0] - T[i][0]) * f, T[i][1] + (T[i + 1][1] - T[i][1]) * f]; }; return k => { const p = at(k), a = at(k - .012), b = at(k + .012); return [p[0], p[1], Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI]; }; };
  // 3. CLIQUE: botão afunda e solta um anel; o cursor chega antes. at() devolve o ponto na hora, para seguir o botão
  W.clique = (btn, t, em, cor = '123,229,0') => { const pr = W.hump(t, em - .06, em + .24), an = W.sg(t, em, em + .5); btn.style.transform = 'scale(' + (1 - pr * .08).toFixed(3) + ')'; btn.style.boxShadow = '0 0 0 ' + (W.eOut(an) * 26).toFixed(1) + 'px rgba(' + cor + ',' + (t >= em ? .45 * (1 - an) : 0).toFixed(3) + ')'; };
  W.seta = root => { const c = document.createElement('div'); c.style.cssText = 'position:absolute;left:0;top:0;z-index:9;filter:drop-shadow(0 3px 5px rgba(0,0,0,.3))'; c.innerHTML = '<svg width="34" height="44" viewBox="0 0 34 44"><path d="M3 2L3 33L10.5 26.5L15.5 39L22 36.2L17 24.5L27 24Z" fill="#111" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg>'; root.append(c); return (t, de, ate, t0, t1, some) => { const k = W.eIO(W.sg(t, t0, t1)), v = W.sg(t, t0, t0 + .2) * (1 - W.sg(t, some, some + .2)); c.style.opacity = v; c.style.display = v ? '' : 'none'; c.style.transform = 'translate(' + (de[0] + (ate[0] - de[0]) * k).toFixed(1) + 'px,' + (de[1] + (ate[1] - de[1]) * k).toFixed(1) + 'px)'; }; };
  // 4. CÉU DO DIA: hora (0 a 24) → cores do céu, altura do sol (-1 a 1), quanto é dia e quanto é noite
  W.dia = h => { const L = x => x, c = k => W.tr(h, k.map(x => [x[0], x[1], L])); return {
    alto: c([[5.35, '#22384A'], [6.1, '#9FC3DC'], [7.4, '#CFE7F6'], [12, '#BFE0F7'], [16, '#CBE4F3'], [17.6, '#C7CFDD'], [18.5, '#39405A'], [19.4, '#0B1512']]),
    baixo: c([[5.35, '#D98E67'], [6.1, '#FFD3A0'], [7.4, '#FBF3DF'], [12, '#F4FAF0'], [16, '#FBF4E2'], [17.6, '#FFC48A'], [18.5, '#DB7E55'], [19.4, '#1F3A24']]),
    sol: Math.sin(Math.PI * (h - 6) / 12), dia: W.sg(h, 5.6, 7) * (1 - W.sg(h, 17.6, 19)), noite: W.sg(h, 18.3, 19.3), claro: h < 5.95 || h > 17.9 }; };
  W.relogio = h => String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor((h % 1) * 60 + .01)).padStart(2, '0');
  // 5. NÚMEROS no formato do idioma do filme (W.lang vem de scenes.json)
  W.num = (v, casas = 0) => new Intl.NumberFormat(W.lang || 'pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }).format(v);
  // 6. O QUE SOBRA NÃO SOME: cada bloco tem origem e destino; a soma na tela é sempre a mesma.
  // Devolve [x, y, k] do bloco i em arco; o atraso i / n espalha a partida
  W.voa = (a, b, t, t0, dur, arco = 120) => { const k = W.eIO(W.sg(t, t0, t0 + dur)); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(Math.PI * k) * arco, k]; };
}
