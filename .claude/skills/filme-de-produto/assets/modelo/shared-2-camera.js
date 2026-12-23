window.W ||= {};
// Câmera 3D em canvas 2D: projeta o chão (x, y) e a altura (z) sem biblioteca. Função pura do tempo.
// o = { cx, cy: centro na tela; giro: radianos; alt: inclinação em graus (90 = de cima, 30 = rasante); zoom; foco: [x, y] }
W.camera = (g, o) => {
  const a = o.giro || 0, f = (o.alt ?? 50) * Math.PI / 180, S = o.zoom || 1, [fx, fy] = o.foco || [0, 0];
  const ca = Math.cos(a), sa = Math.sin(a), sf = Math.sin(f), cf = Math.cos(f), D = 4300;
  const p = (x, y, z = 0) => { const X0 = (x - fx) * S, Y0 = (y - fy) * S, X = X0 * ca - Y0 * sa, Y = X0 * sa + Y0 * ca, k = D / Math.max(900, D - Y * cf); return [o.cx + X * k, o.cy + (Y * sf - z * S * cf) * k]; };
  const poli = (pts, cor) => { g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = cor; g.fill(); };
  // distância até a câmera: desenhe do menor para o maior
  const fundo = (x, y) => x * sa + y * ca;
  const fora = (q, m = 200) => q[0] < -m || q[0] > 1920 + m || q[1] < -m || q[1] > 1080 + m;
  // prisma de base poligonal (cantos em volta de x, y) com altura h
  const prisma = (x, y, cantos, h, cor, z = 0) => {
    const T = cantos.map(([u, v]) => p(x + u, y + v, z + h)), B = cantos.map(([u, v]) => p(x + u, y + v, z)), n = cantos.length;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, mx = (cantos[i][0] + cantos[j][0]) / 2, my = (cantos[i][1] + cantos[j][1]) / 2, m = Math.hypot(mx, my) || 1; if ((mx * sa + my * ca) > 0) poli([B[i], B[j], T[j], T[i]], W.blend(cor, '#1C2A12', .2 + .22 * ((mx * ca - my * sa) / m * .5 + .5))); }
    poli(T, cor); return T;
  };
  return { p, poli, fundo, fora, prisma };
};
// zoom contínuo tem de ser exponencial: interpolar o número direto parece acelerar e frear
W.zoom = (t, ks) => Math.exp(W.tr(t, ks.map(([s, v, e]) => [s, Math.log(v), e])));
W.hexa = r => Array.from({ length: 6 }, (_, i) => [r * Math.cos(i * Math.PI / 3 + .5), r * Math.sin(i * Math.PI / 3 + .5)]);
