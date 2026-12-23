window.W ||= {};
{
  const c01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
  W.sg = (t, a, b) => c01((t - a) / (b - a));
  W.eOut = x => 1 - (1 - x) ** 3;
  W.eIO = x => x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2;
  W.pop = x => { const s = 1.1, y = x - 1; return 1 + (s + 1) * y ** 3 + s * y * y; };   // passa um pouco do ponto e volta
  const mixc = (a, b, k) => { const n = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = n(a), B = n(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  W.blend = mixc;
  // chaves: [[segundo, valor, ease até a próxima], ...]; valor é número, cor ou lista
  const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], k)) : typeof a === 'string' ? mixc(a, b, c01(k)) : a + (b - a) * k;
  W.tr = (t, ks) => {
    if (t <= ks[0][0]) return ks[0][1];
    for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) return mix(ks[i][1], ks[i + 1][1], (ks[i][2] || W.eIO)((t - ks[i][0]) / (ks[i + 1][0] - ks[i][0])));
    return ks[ks.length - 1][1];
  };
  W.hump = (t, a, b) => { const x = W.sg(t, a, b); return x <= 0 || x >= 1 ? 0 : Math.sin(x * Math.PI); };
  // aparece saindo do desfoque entre a e b, some entre c e d
  W.vis = (el, t, a, b, c = 1e9, d = 1e9, o = {}) => {
    const v = W.eOut(W.sg(t, a, b)) * (1 - W.sg(t, c, d));
    if (el.dataset.dp === undefined) el.dataset.dp = el.style.display === 'none' ? '' : el.style.display;
    el.style.display = v < .004 ? 'none' : el.dataset.dp;
    el.style.opacity = v;
    const bl = (1 - v) * (o.blur ?? 12);
    el.style.filter = bl > .15 ? 'blur(' + bl.toFixed(2) + 'px)' : 'none';
    if (o.tf !== false) el.style.transform = (o.base || '') + ' translate(' + ((o.dx || 0) * (1 - v)).toFixed(2) + 'px,' + ((o.dy || 0) * (1 - v)).toFixed(2) + 'px) scale(' + (1 - (1 - v) * (o.z ?? .06)).toFixed(4) + ')';
    return v;
  };
  W.box = (el, [x, y, w, h, r]) => { Object.assign(el.style, { left: (x - w / 2).toFixed(2) + 'px', top: (y - h / 2).toFixed(2) + 'px', width: w.toFixed(2) + 'px', height: h.toFixed(2) + 'px', borderRadius: Math.max(0, r).toFixed(2) + 'px' }); };
  // palavras que sobem do desfoque, uma a uma
  W.wordsIn = (el, t, t0, out = 1e9, step = .09) => {
    const k = 1 - W.sg(t, out, out + .3);
    el.style.display = t < t0 || k <= 0 ? 'none' : '';
    [...el.querySelectorAll('.w')].forEach((w, i) => {
      const v = W.eOut(W.sg(t, t0 + i * step, t0 + i * step + .45)), q = v * k;
      w.style.opacity = q; w.style.filter = q < .985 ? 'blur(' + ((1 - q) * 12).toFixed(2) + 'px)' : 'none';
      w.style.transform = 'translateY(' + ((1 - v) * 34 - (1 - k) * 26).toFixed(2) + 'px)';
    });
  };
  W.split = el => { const p = el.textContent.split(' '); el.textContent = ''; p.forEach((x, i) => { const s = document.createElement('span'); s.className = 'w'; s.style.display = 'inline-block'; s.textContent = x; el.append(s); if (i < p.length - 1) el.append(' '); }); };
}
