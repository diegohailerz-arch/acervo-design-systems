/* ---------- Kit de objetos de poucos polígonos (estilo PS1/PS2) para o estúdio ----------
   Só primitivas do Three.js e texturas desenhadas em canvas (NearestFilter); nenhum modelo para baixar, nenhuma luz.
   API: window.acervoObjetos.criarKit(THREE, { low, mat }) devolve { mat, tex, peca, placa, caixaTex, objetos, METROS }.
   objetos.<nome>() devolve um THREE.Group em metros, com a base em y = 0: caixa, d (a marca), cartao, amora, bola, fliperama, tv,
   boombox, skate, spray, cone, fichario, orelhao, estante, computador, outdoor, bancada, rampa, banco, poste, tambor, mesaBar.
   Materiais e texturas ficam em cache: um por combinação de opções. Passe { mat: (o) => material } para usar o material da cena;
   o traz { map } ou { tinta }, e às vezes cores:true (cor por vértice, só no d), luz:false (peça acesa) e dupla:true (concha do orelhão). */
(()=>{
function criarKit(T, opt = {}) {
  const low = opt.low || 300;
  const COMUM = `float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float b4(vec2 a){return b2(.5*a)*.25+b2(a);} vec3 quant(vec3 c){float d=b4(gl_FragCoord.xy)-.5;return floor(c*31.+.5+d)/31.;}`;
  const matBase = opt.mat || ((o = {}) => new T.ShaderMaterial({ vertexColors: !!o.cores, side: o.dupla ? T.DoubleSide : T.FrontSide,
    uniforms: { map: { value: o.map || null }, uTex: { value: o.map ? 1 : 0 }, uTinta: { value: new T.Color(o.tinta || "#ffffff") }, uRes: { value: new T.Vector2(low / 2, low / 2) }, uLuz: { value: new T.Vector3(.5, .9, .7) }, uSomb: { value: o.luz === false ? 0 : 1 } },
    vertexShader: `uniform vec2 uRes;uniform vec3 uLuz;uniform float uSomb;varying vec3 vAf;varying vec3 vCor;void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);p.xy=floor(p.xy/p.w*uRes+.5)/uRes*p.w;gl_Position=p;vAf=vec3(uv*p.w,p.w);vec3 n=normalize(mat3(modelMatrix)*normal);float d=max(dot(n,normalize(uLuz)),0.);vCor=mix(vec3(1.),vec3(.42+.78*d),uSomb);
    #ifdef USE_COLOR
    vCor*=color;
    #endif
    }`,
    fragmentShader: `uniform sampler2D map;uniform float uTex;uniform vec3 uTinta;varying vec3 vAf;varying vec3 vCor;${COMUM}void main(){vec2 uv=vAf.xy/vAf.z;vec3 b=uTex>.5?texture2D(map,uv).rgb:uTinta;gl_FragColor=vec4(quant(b*vCor),1.);}` }));
  // um material por combinação de opções e uma textura por desenho: nada é criado duas vezes (a cena funde as peças por material)
  const cacheM = new Map(), cacheT = new Map();
  const mat = (o = {}) => { const ch = [o.map ? o.map.uuid : o.tinta || "#ffffff", o.luz === false ? 0 : 1, o.dupla ? 1 : 0, o.cores ? 1 : 0].join("|"); if (!cacheM.has(ch)) cacheM.set(ch, matBase(o)); return cacheM.get(ch); };
  const tex = (w, h, fn, chave) => { const kk = (chave || fn.toString()) + "|" + w + "x" + h; if (cacheT.has(kk)) return cacheT.get(kk); const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; fn(g, w, h); const t = new T.CanvasTexture(c); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.colorSpace = T.NoColorSpace; cacheT.set(kk, t); return t; };
  const facetas = g => { const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return n; };
  const peca = (geo, tinta, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, extra = {}) => { const m = new T.Mesh(facetas(geo), mat({ tinta, ...extra })); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
  const placa = (t, w, h, x, y, z, rx = 0, luz = true, ry = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), mat({ map: t, luz })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); return m; };
  // caixa com uma textura por face: [direita, esquerda, cima, baixo, frente, trás]
  const caixaTex = (w, h, d, ts, luz) => new T.Mesh(new T.BoxGeometry(w, h, d), ts.map(t => typeof t === "string" ? mat({ tinta: t }) : mat({ map: t, luz })));
  const texto = (g, s, x, y, px, cor = "#17140c", peso = "900", al = "center") => { g.fillStyle = cor; g.font = `${peso} ${px}px 'Arial Black',Impact,sans-serif`; g.textAlign = al; g.fillText(s, x, y); };
  const PR = "#17140c", D = [[4,0],[4,1],[4,2],[4,3],[4,4],[4,5],[4,6],[3,6],[2,6],[1,6],[0,5],[0,4],[0,3],[1,2],[2,2],[3,2]];
  const canelado = (cor, esc) => (g, w, h) => { g.fillStyle = cor; g.fillRect(0, 0, w, h); g.fillStyle = esc; for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h); };
  const caixaArquivo = (cor = "#f2c40f", esc = "#c99a00", rotulo = "ACERVO") => {
    const cn = canelado(cor, esc); let nt = 0; const texc = (w, h, fn) => tex(w, h, fn, "cx|" + cor + rotulo + "|" + nt++);
    const frente = texc(128, 96, (g, w, h) => { cn(g, w, h); g.strokeStyle = PR; g.lineWidth = 2; g.strokeRect(7, 7, w - 14, h - 14); texto(g, rotulo, w / 2, 40, 30); g.fillRect(14, 46, w - 28, 2); texto(g, "DIDI'S ARCHIVE", 15, 58, 9, PR, "bold", "left"); texto(g, "ASSUNTO: DESIGN SYSTEMS", 15, 69, 9, PR, "bold", "left"); texto(g, "N. 1373      ANO 2026", 15, 80, 9, PR, "bold", "left"); });
    const lado = texc(48, 96, (g, w, h) => { cn(g, w, h); g.fillStyle = PR; g.beginPath(); g.arc(w / 2, 30, 8, 0, 7); g.fill(); g.fillRect(8, 60, w - 16, 2); g.fillRect(8, 66, w - 16, 2); });
    const tampa = texc(128, 48, (g, w, h) => { cn(g, w, h); g.fillStyle = esc; g.fillRect(0, h / 2 - 1, w, 2); g.fillStyle = PR; g.fillRect(w / 2 - 10, h / 2 - 3, 20, 6); });
    const liso = texc(64, 64, cn); const m = caixaTex(1.5, 1.05, .56, [lado, lado, tampa, liso, frente, liso]); m.position.y = .525; const g = new T.Group(); g.add(m); return g;
  };
  const objetos = {
    caixa: () => caixaArquivo(),
    d: () => { const g = new T.Group(); const pinta = (geo) => { const n = geo.toNonIndexed(); const p = n.attributes.position, c = new Float32Array(p.count * 3), col = new T.Color(); for (let i = 0; i < p.count; i++) { col.setHSL(((p.getX(i) * .22 + (p.getY(i) - .85) * .2 + .05) % 1 + 1) % 1, 1, .56); c.set([col.r, col.g, col.b], i * 3); } n.setAttribute("color", new T.BufferAttribute(c, 3)); n.computeVertexNormals(); return n; };
      const oct = R => Array.from({ length: 8 }, (_, i) => new T.Vector2(Math.cos(i * Math.PI / 4 + Math.PI / 8) * R, Math.sin(i * Math.PI / 4 + Math.PI / 8) * R)); const sh = new T.Shape(oct(.62)); sh.holes.push(new T.Path(oct(.3).reverse()));
      g.add(new T.Mesh(pinta(new T.BoxGeometry(.34, 1.9, .42).translate(.42, .95, 0)), mat({ cores: true })), new T.Mesh(pinta(new T.ExtrudeGeometry(sh, { depth: .42, bevelEnabled: false, curveSegments: 1 }).translate(-.12, .62, -.21)), mat({ cores: true })), peca(new T.BoxGeometry(.34, .34, .42), "#ffd21a", 1.0, .17, 0)); return g; },
    cartao: () => { const CZ = "#b4b7c2", ES = "#7d808c", P2 = "#15151c";
      const frente = tex(64, 96, (g, w, h) => { g.fillStyle = CZ; g.fillRect(0, 0, w, h); g.fillStyle = ES; g.fillRect(0, 0, w, 14); g.fillStyle = P2; for (let x = 6; x < w - 4; x += 7) g.fillRect(x, 3, 4, 8); g.fillStyle = "#f4f1e6"; g.fillRect(6, 22, w - 12, 44); g.fillStyle = "#ff3d9a"; g.fillRect(6, 22, w - 12, 6); texto(g, "ACERVO", w / 2, 44, 13, P2); texto(g, "1373 BLOCOS", w / 2, 57, 8, P2, "bold"); g.fillStyle = ES; for (let y = 74; y < 92; y += 4) g.fillRect(10, y, w - 20, 2); });
      const verso = tex(64, 96, (g, w, h) => { g.fillStyle = CZ; g.fillRect(0, 0, w, h); g.fillStyle = ES; g.fillRect(0, 0, w, 14); g.fillRect(8, 30, w - 16, 2); g.fillRect(8, 36, w - 16, 2); });
      const m = caixaTex(.95, 1.42, .2, [ES, ES, ES, ES, frente, verso]); m.position.y = .74; m.rotation.z = -.12; const g = new T.Group(); g.add(m); return g; },
    amora: () => { const PE = "#4a4a58", ES = "#2a2a34", PRATA = "#e3e6ee", a = new T.Group();
      a.add(peca(new T.CylinderGeometry(.27, .25, .82, 7), PE, 0, .5, 0, 0, 0, -Math.PI / 2), peca(new T.CylinderGeometry(.17, .25, .34, 6), PE, .4, .72, 0, 0, 0, -.75), peca(new T.IcosahedronGeometry(.3, 1), PE, .6, .98, 0), peca(new T.BoxGeometry(.27, .17, .21), PE, .86, .9, 0), peca(new T.BoxGeometry(.07, .07, .11), ES, .995, .95, 0), peca(new T.BoxGeometry(.09, .02, .08), "#ff5a8a", .9, .805, 0, 0, 0, -.15, { luz: false }));
      for (const s of [1, -1]) { a.add(peca(new T.BoxGeometry(.17, .3, .06), ES, .55, .97, s * .3, s * -.32, 0, .1), peca(new T.BoxGeometry(.03, .06, .06), "#f4f4f2", .845, 1.06, s * .13, 0, 0, 0, { luz: false })); for (const x of [.27, -.3]) a.add(peca(new T.CylinderGeometry(.085, .065, .42, 5), PE, x, .21, s * .15), peca(new T.BoxGeometry(.17, .07, .13), ES, x + .03, .035, s * .15)); }
      a.add(peca(new T.ConeGeometry(.065, .42, 5), PE, -.5, .78, 0, 0, 0, .75)); const co = peca(new T.TorusGeometry(.265, .04, 4, 10), PRATA, .37, .7, 0); co.rotation.set(0, Math.PI / 2, 0); co.rotateX(.75); a.add(co, peca(new T.BoxGeometry(.07, .09, .04), PRATA, .56, .5, 0)); return a; },
    bola: () => { const t = tex(64, 32, (g, w, h) => { g.fillStyle = "#ffd21a"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0b000"; for (let i = 0; i < 90; i++) g.fillRect((i * 37) % w, (i * 53) % h, 1, 1); g.strokeStyle = "#fffbe6"; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= w; x++) { const y = h / 2 + Math.sin(x / w * Math.PI * 4) * h * .24; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); });
      const b = new T.Mesh(new T.SphereGeometry(.68, 10, 7), mat({ map: t })); b.position.y = .68; b.rotation.z = .35; const g = new T.Group(); g.add(b); return g; },
    fliperama: () => { const f = new T.Group();
      const perfil = new T.Shape([[-.45, 0], [.35, 0], [.35, .85], [.55, .95], [.55, 1.02], [.2, 1.12], [.12, 1.72], [.38, 1.8], [.38, 2], [-.45, 2]].map(([x, y]) => new T.Vector2(x, y)));
      const corpo = peca(new T.ExtrudeGeometry(perfil, { depth: .9, bevelEnabled: false }), "#3a1fb8"); corpo.rotation.y = -Math.PI / 2; corpo.position.x = .45; f.add(corpo);
      const letreiro = tex(96, 24, (g, w, h) => { g.fillStyle = "#ff3d9a"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffd21a"; g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4); texto(g, "ACERVO", w / 2, 17, 15); });
      const tela = tex(64, 64, (g, w, h) => { g.fillStyle = "#070a2a"; g.fillRect(0, 0, w, h); g.fillStyle = "#f4f4f2"; for (const [c, l] of D) g.fillRect(16 + c * 5, 12 + l * 5, 5, 5); g.fillStyle = "#ffd21a"; g.fillRect(46, 42, 5, 5); texto(g, "1373 PTS", w / 2, 58, 8, "#7cffb0", "bold"); g.fillStyle = "rgba(0,0,0,.28)"; for (let y = 0; y < h; y += 2) g.fillRect(0, y, w, 1); });
      const painel = tex(64, 24, (g, w, h) => { g.fillStyle = PR; g.fillRect(0, 0, w, h); [["#ff3d2e", 34], ["#ffd21a", 44], ["#35d04a", 54]].forEach(([c, x]) => { g.fillStyle = c; g.beginPath(); g.arc(x, 12, 4, 0, 7); g.fill(); }); });
      const porta = tex(32, 36, (g, w, h) => { g.fillStyle = "#8d90a0"; g.fillRect(0, 0, w, h); g.fillStyle = "#4a4c58"; g.fillRect(3, 3, w - 6, h - 6); g.fillStyle = "#ff3d2e"; g.fillRect(12, 9, 8, 8); g.fillStyle = PR; g.fillRect(14, 22, 4, 8); });
      f.add(placa(letreiro, .86, .2, 0, 1.9, .382, 0, false), placa(tela, .74, .56, 0, 1.42, .172, -.133, false), placa(painel, .86, .34, 0, 1.075, .38, -1.293), placa(porta, .36, .42, 0, .42, .352), peca(new T.CylinderGeometry(.018, .018, .16, 4), "#d5d8de", -.2, 1.19, .36), peca(new T.IcosahedronGeometry(.055, 0), "#ff3d2e", -.2, 1.29, .36)); return f; },
    // ---- objetos novos para o cenário ----
    tv: () => { const g = new T.Group(), CZ = "#4a4a55";
      const frente = tex(64, 56, (c, w, h) => { c.fillStyle = CZ; c.fillRect(0, 0, w, h); c.fillStyle = "#0a0c20"; c.fillRect(5, 5, 44, 40); ["#f4f4f2", "#ffd21a", "#2fd6e6", "#35d04a", "#ff3d9a", "#ff3d2e", "#1e6bff"].forEach((k, i) => { c.fillStyle = k; c.fillRect(7 + i * 5.7, 7, 6, 26); }); c.fillStyle = "#0a0c20"; c.fillRect(7, 33, 40, 10); texto(c, "MOTION", 27, 41, 7, "#f4f4f2", "bold"); c.fillStyle = "rgba(0,0,0,.25)"; for (let y = 5; y < 45; y += 2) c.fillRect(5, y, 44, 1); c.fillStyle = PR; c.fillRect(53, 8, 7, 7); c.fillRect(53, 20, 7, 7); c.fillStyle = "#8d90a0"; for (let y = 34; y < 46; y += 3) c.fillRect(53, y, 7, 1); c.fillStyle = "#ff3d2e"; c.fillRect(8, 49, 3, 3); });
      const corpo = caixaTex(.9, .74, .5, [CZ, CZ, CZ, CZ, frente, CZ], false); corpo.position.set(0, .45, .12); g.add(corpo, peca(new T.BoxGeometry(.66, .54, .36), "#3a3a44", 0, .43, -.3), peca(new T.BoxGeometry(.5, .08, .4), "#2a2a34", 0, .04, 0));
      for (const s of [1, -1]) g.add(peca(new T.CylinderGeometry(.008, .008, .55, 3), "#d5d8de", s * .16, 1.05, -.1, 0, 0, s * -.45)); return g; },
    boombox: () => { const g = new T.Group(), PT = "#c9ccd6";
      const frente = tex(96, 48, (c, w, h) => { c.fillStyle = PT; c.fillRect(0, 0, w, h); for (const x of [20, 76]) { c.fillStyle = PR; c.beginPath(); c.arc(x, 28, 15, 0, 7); c.fill(); c.fillStyle = "#4a4a55"; c.beginPath(); c.arc(x, 28, 9, 0, 7); c.fill(); c.fillStyle = PR; c.beginPath(); c.arc(x, 28, 3, 0, 7); c.fill(); } c.fillStyle = "#2a2a34"; c.fillRect(38, 18, 20, 14); c.fillStyle = "#f4f1e6"; c.fillRect(40, 20, 16, 6); c.fillStyle = "#ff3d9a"; c.fillRect(38, 36, 20, 4); c.fillStyle = PR; for (let x = 8; x < 90; x += 7) c.fillRect(x, 4, 5, 4); });
      const corpo = caixaTex(1.3, .62, .3, [PT, PT, "#8d90a0", "#8d90a0", frente, "#8d90a0"]); corpo.position.y = .31; g.add(corpo, peca(new T.BoxGeometry(1.0, .04, .05), "#2a2a34", 0, .8, 0));
      for (const s of [1, -1]) g.add(peca(new T.BoxGeometry(.04, .2, .05), "#2a2a34", s * .5, .7, 0)); g.add(peca(new T.CylinderGeometry(.008, .008, .7, 3), "#d5d8de", .5, .9, -.1, 0, 0, -.5)); return g; },
    skate: () => { const g = new T.Group();
      const cima = tex(64, 16, (c, w, h) => { c.fillStyle = "#1c1c22"; c.fillRect(0, 0, w, h); c.fillStyle = "#2c2c36"; for (let i = 0; i < 80; i++) c.fillRect((i * 29) % w, (i * 13) % h, 1, 1); });
      const baixo = tex(64, 16, (c, w, h) => { c.fillStyle = "#ff3d9a"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffd21a"; c.fillRect(0, 5, w, 2); c.fillRect(0, 10, w, 1); texto(c, "ACERVO", w / 2, 12, 9); });
      const MAD = "#c9a26b"; const deck = caixaTex(1.3, .035, .36, [MAD, MAD, cima, baixo, MAD, MAD]); deck.position.y = .2; g.add(deck);
      for (const s of [1, -1]) { const bico = caixaTex(.26, .035, .36, [MAD, MAD, cima, baixo, MAD, MAD]); bico.position.set(s * .76, .245, 0); bico.rotation.z = s * .38; g.add(bico, peca(new T.BoxGeometry(.1, .08, .26), "#8d90a0", s * .42, .14, 0)); for (const z of [1, -1]) g.add(peca(new T.CylinderGeometry(.075, .075, .07, 7), "#f4f1e6", s * .42, .075, z * .17, Math.PI / 2, 0, 0)); } return g; },
    spray: () => { const g = new T.Group();
      const rot = tex(64, 32, (c, w, h) => { c.fillStyle = "#ff3d9a"; c.fillRect(0, 0, w, h); c.fillStyle = "#f4f1e6"; c.fillRect(0, 9, w, 14); texto(c, "TINTA", 20, 20, 10); texto(c, "400ML", 50, 20, 6, PR, "bold"); c.fillStyle = "#ffd21a"; c.fillRect(0, 26, w, 3); });
      g.add(new T.Mesh(new T.CylinderGeometry(.14, .14, .5, 8), mat({ map: rot })), peca(new T.CylinderGeometry(.09, .14, .06, 8), "#c9ccd6", 0, .28, 0), peca(new T.CylinderGeometry(.1, .1, .1, 8), "#ffd21a", 0, .36, 0), peca(new T.BoxGeometry(.04, .03, .05), "#f4f1e6", 0, .425, .06)); g.children[0].position.y = 0; g.children.forEach(m => m.position.y += .25); return g; },
    cone: () => { const g = new T.Group();
      const t = tex(32, 32, (c, w, h) => { c.fillStyle = "#ff6a1a"; c.fillRect(0, 0, w, h); c.fillStyle = "#f4f1e6"; c.fillRect(0, 8, w, 6); c.fillRect(0, 18, w, 4); });
      const corpo = new T.Mesh(new T.CylinderGeometry(.035, .17, .62, 8), mat({ map: t })); corpo.position.y = .35; g.add(corpo, peca(new T.BoxGeometry(.46, .04, .46), "#d9520f", 0, .02, 0)); return g; },
    fichario: () => { const g = new T.Group(), VD = "#7d8f86", ES = "#566a60";
      const frente = tex(48, 128, (c, w, h) => { c.fillStyle = VD; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const y = 3 + i * 31; c.fillStyle = ES; c.fillRect(3, y, w - 6, 29); c.fillStyle = VD; c.fillRect(4, y + 1, w - 8, 27); c.fillStyle = "#f4f1e6"; c.fillRect(15, y + 5, 18, 7); texto(c, ["A-F", "G-M", "N-S", "T-Z"][i], 24, y + 11, 6, PR, "bold"); c.fillStyle = "#d5d8de"; c.fillRect(17, y + 18, 14, 3); } });
      const lado = tex(32, 64, (c, w, h) => { c.fillStyle = VD; c.fillRect(0, 0, w, h); c.fillStyle = ES; c.fillRect(0, 0, 1, h); c.fillRect(w - 1, 0, 1, h); c.fillRect(6, 50, 3, 6); });
      const m = caixaTex(.56, 1.5, .7, [lado, lado, ES, ES, frente, lado]); m.position.y = .75; g.add(m); return g; },
    orelhao: () => { const g = new T.Group();
      g.add(peca(new T.CylinderGeometry(.045, .055, 1.5, 6), "#8d90a0", 0, .75, -.12), peca(new T.BoxGeometry(.3, .04, .3), "#6a6d78", 0, .02, -.12));
      const concha = new T.Mesh(facetas(new T.SphereGeometry(.56, 8, 6, 0, Math.PI * 2, 0, Math.PI * .62)), mat({ tinta: "#ff7a1a", dupla: true })); concha.scale.set(.95, 1.15, .9); concha.position.set(0, 1.62, .02); concha.rotation.x = -.62; g.add(concha);
      const fone = tex(24, 32, (c, w, h) => { c.fillStyle = "#3a55c8"; c.fillRect(0, 0, w, h); c.fillStyle = PR; c.fillRect(3, 3, 6, 20); c.fillStyle = "#d5d8de"; for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) c.fillRect(12 + x * 4, 5 + y * 5, 3, 3); c.fillStyle = "#ffd21a"; c.fillRect(12, 27, 10, 2); });
      const ap = caixaTex(.24, .34, .12, ["#2a3e9a", "#2a3e9a", "#2a3e9a", "#2a3e9a", fone, "#2a3e9a"]); ap.position.set(0, 1.42, 0); g.add(ap); return g; },
    estante: () => { const g = new T.Group(), AC = "#6a6d78";
      const tabua = tex(64, 16, (c, w, h) => { c.fillStyle = "#c9a26b"; c.fillRect(0, 0, w, h); c.fillStyle = "#a9824d"; for (let y = 2; y < h; y += 5) c.fillRect(0, y, w, 1); });
      for (const x of [-.78, .78]) for (const z of [-.2, .2]) g.add(peca(new T.BoxGeometry(.05, 1.9, .05), AC, x, .95, z));
      [.08, .68, 1.28, 1.86].forEach(y => { const t = caixaTex(1.62, .04, .46, ["#a9824d", "#a9824d", tabua, tabua, "#a9824d", "#a9824d"]); t.position.y = y; g.add(t); });
      const cores = [["#f2c40f", "#c99a00"], ["#2f7fe0", "#1b55a8"], ["#35b060", "#1f7a3f"], ["#f2c40f", "#c99a00"], ["#ff5a4a", "#b83224"], ["#2f7fe0", "#1b55a8"]];
      [[-.5, .1], [.02, .1], [.52, .1], [-.5, .7], [.02, .7], [.5, 1.3]].forEach(([x, y], i) => { const cx = caixaArquivo(cores[i][0], cores[i][1], ["SISTEMAS", "TOKENS", "ICONES", "CORES", "TIPOS", "GRADES"][i]); cx.scale.setScalar(.31); cx.rotation.y = Math.PI / 2 * 0; cx.position.set(x, y, 0); g.add(cx); }); return g; },
    // ---- segunda leva para a página inicial ----
    computador: () => { const g = new T.Group(), BG = "#d8cfb4", BE = "#b3a98c";
      const tela = tex(64, 52, (c, w, h) => { c.fillStyle = BG; c.fillRect(0, 0, w, h); c.fillStyle = "#0a1a6a"; c.fillRect(6, 5, 52, 36); c.fillStyle = "#c9ccd6"; c.fillRect(10, 9, 30, 22); c.fillStyle = "#1e3ad0"; c.fillRect(10, 9, 30, 4); c.fillStyle = PR; for (const [x, l] of D) c.fillRect(17 + x * 2, 15 + l * 2, 2, 2); c.fillStyle = "#ffd21a"; c.fillRect(29, 27, 2, 2); c.fillStyle = "#35d04a"; c.fillRect(44, 12, 10, 8); c.fillStyle = "rgba(0,0,0,.2)"; for (let y = 5; y < 41; y += 2) c.fillRect(6, y, 52, 1); c.fillStyle = BE; c.fillRect(26, 45, 12, 3); c.fillStyle = "#35d04a"; c.fillRect(54, 45, 3, 3); });
      const gab = tex(64, 16, (c, w, h) => { c.fillStyle = BG; c.fillRect(0, 0, w, h); c.fillStyle = BE; c.fillRect(34, 3, 24, 4); c.fillRect(34, 9, 24, 3); c.fillStyle = PR; c.fillRect(38, 4, 16, 1); c.fillStyle = "#35d04a"; c.fillRect(6, 6, 3, 3); c.fillStyle = BE; c.fillRect(12, 5, 6, 5); });
      const tec = tex(48, 16, (c, w, h) => { c.fillStyle = BG; c.fillRect(0, 0, w, h); c.fillStyle = BE; for (let y = 2; y < 14; y += 3) for (let x = 2; x < 46; x += 3) c.fillRect(x, y, 2, 2); });
      const cx = caixaTex(.84, .18, .7, [BG, BG, BG, BG, gab, BE]); cx.position.y = .09; const mon = caixaTex(.66, .54, .2, [BG, BG, BG, BG, tela, BE], false); mon.position.set(0, .5, .2);
      const tk = caixaTex(.62, .035, .22, [BE, BE, tec, BE, BE, BE]); tk.position.set(-.06, .02, .58);
      g.add(cx, mon, peca(new T.BoxGeometry(.5, .44, .34), BE, 0, .49, -.06), tk, peca(new T.BoxGeometry(.09, .04, .13), BG, .42, .02, .58)); return g; },
    outdoor: () => { const g = new T.Group(), AC = "#4a4c58";
      const cartaz = tex(128, 64, (c, w, h) => { c.fillStyle = "#ff3d9a"; c.fillRect(0, 0, w, h); c.fillStyle = "#1e2bd0"; c.fillRect(0, 44, w, 20); c.fillStyle = "#ffd21a"; c.beginPath(); c.moveTo(18, 10); c.lineTo(46, 24); c.lineTo(18, 38); c.fill(); texto(c, "LAUNCH", 86, 22, 15); texto(c, "VIDEOS", 86, 38, 15); texto(c, "124 FILMES DE LANCAMENTO", w / 2, 57, 8, "#f4f4f2", "bold"); });
      const pl = caixaTex(2.2, 1.1, .08, [AC, AC, AC, AC, cartaz, AC], false); pl.position.y = 1.75; g.add(pl);
      for (const x of [-.7, .7]) g.add(peca(new T.BoxGeometry(.09, 1.2, .09), AC, x, .6, -.02)); for (const x of [-.6, 0, .6]) g.add(peca(new T.BoxGeometry(.16, .05, .2), "#fff3b0", x, 2.36, .12, 0, 0, 0, { luz: false })); return g; },
    bancada: () => { const g = new T.Group(), MAD = "#c9a26b", ME = "#a9824d";
      const tampo = tex(64, 32, (c, w, h) => { c.fillStyle = MAD; c.fillRect(0, 0, w, h); c.fillStyle = ME; for (let y = 3; y < h; y += 7) c.fillRect(0, y, w, 1); });
      const comps = tex(64, 32, (c, w, h) => { c.fillStyle = "#1c1c26"; c.fillRect(0, 0, w, h); c.fillStyle = "#1e6bff"; c.fillRect(4, 4, 24, 9); texto(c, "OK", 16, 12, 7, "#f4f4f2", "bold"); c.fillStyle = "#35d04a"; c.fillRect(34, 5, 16, 7); c.fillStyle = "#f4f4f2"; c.fillRect(43, 6, 6, 5); c.fillStyle = "#4a4c58"; c.fillRect(4, 22, 40, 2); c.fillStyle = "#ffd21a"; c.fillRect(22, 19, 5, 8); c.strokeStyle = "#f4f4f2"; c.strokeRect(50.5, 18.5, 8, 8); c.fillStyle = "#ff3d9a"; c.fillRect(52, 20, 5, 5); });
      const painel = tex(64, 32, (c, w, h) => { c.fillStyle = "#8a6a3a"; c.fillRect(0, 0, w, h); c.fillStyle = "#5a4320"; for (let y = 3; y < h; y += 4) for (let x = 3; x < w; x += 4) c.fillRect(x, y, 1, 1); c.fillStyle = "#c9ccd6"; c.fillRect(8, 6, 3, 18); c.fillRect(5, 6, 9, 4); c.fillStyle = "#ff3d2e"; c.fillRect(22, 8, 4, 16); c.fillStyle = "#c9ccd6"; c.fillRect(22, 4, 4, 5); c.fillStyle = "#1e6bff"; c.fillRect(36, 10, 14, 3); c.fillRect(41, 10, 3, 14); });
      const t = caixaTex(1.7, .07, .75, [ME, ME, tampo, ME, ME, ME]); t.position.y = .85; g.add(t);
      for (const x of [-.78, .78]) for (const z of [-.3, .3]) g.add(peca(new T.BoxGeometry(.07, .82, .07), ME, x, .41, z));
      const pr = caixaTex(1.6, .04, .6, [ME, ME, tampo, ME, ME, ME]); pr.position.y = .25; g.add(pr, placa(painel, 1.7, .8, 0, 1.3, -.36), peca(new T.BoxGeometry(1.7, .8, .03), ME, 0, 1.3, -.38), placa(comps, .7, .35, -.3, .888, .1, -Math.PI / 2, false), peca(new T.BoxGeometry(.36, .2, .22), "#ff3d2e", .5, .99, .05), peca(new T.BoxGeometry(.2, .04, .04), "#c9ccd6", .5, 1.11, .05)); return g; },
    rampa: () => { const g = new T.Group(), MAD = "#c9a26b";
      const perfil = new T.Shape([[0, 0], [1.5, 0], [1.5, 1.0], [1.2, 1.0], [1.1, .62], [.9, .34], [.58, .14], [.2, .03]].map(([x, y]) => new T.Vector2(x, y)));
      const corpo = peca(new T.ExtrudeGeometry(perfil, { depth: 1.6, bevelEnabled: false }), MAD); corpo.position.set(-.75, 0, -.8); g.add(corpo, peca(new T.CylinderGeometry(.035, .035, 1.64, 5), "#d5d8de", .45, 1.0, 0, Math.PI / 2, 0, 0));
      const tag = tex(64, 32, (c, w, h) => { c.fillStyle = MAD; c.fillRect(0, 0, w, h); c.fillStyle = "#a9824d"; for (let y = 4; y < h; y += 8) c.fillRect(0, y, w, 1); c.save(); c.translate(32, 22); c.rotate(-.12); texto(c, "DIDI", 0, 0, 20, "#ff3d9a"); texto(c, "DIDI", -1, -1, 20, "#1e2bd0"); c.restore(); });
      g.add(placa(tag, .9, .45, .28, .32, .802)); return g; },
    banco: () => { const g = new T.Group(), MAD = "#b98a4e", FE = "#1f5a3a";
      for (const z of [-.14, 0, .14]) g.add(peca(new T.BoxGeometry(1.5, .04, .11), MAD, 0, .46, z)); for (const y of [.7, .86]) g.add(peca(new T.BoxGeometry(1.5, .11, .04), MAD, 0, y, -.23, -.15));
      for (const x of [-.6, .6]) g.add(peca(new T.BoxGeometry(.07, .44, .44), FE, x, .22, 0), peca(new T.BoxGeometry(.07, .52, .06), FE, x, .7, -.22, -.15)); return g; },
    poste: () => { const g = new T.Group(), AC = "#6a6d78";
      g.add(peca(new T.CylinderGeometry(.045, .07, 2.9, 6), AC, 0, 1.45, 0), peca(new T.CylinderGeometry(.12, .14, .16, 6), "#4a4c58", 0, .08, 0), peca(new T.BoxGeometry(.7, .05, .05), AC, .32, 2.86, 0), peca(new T.BoxGeometry(.3, .08, .16), "#4a4c58", .62, 2.82, 0), peca(new T.BoxGeometry(.24, .04, .12), "#fff3b0", .62, 2.76, 0, 0, 0, 0, { luz: false })); return g; },
    tambor: () => { const g = new T.Group();
      const t = tex(64, 32, (c, w, h) => { c.fillStyle = "#1e6bff"; c.fillRect(0, 0, w, h); c.fillStyle = "#1647b8"; c.fillRect(0, 9, w, 2); c.fillRect(0, 21, w, 2); c.fillStyle = "#b8541a"; for (let i = 0; i < 40; i++) c.fillRect((i * 23) % w, 24 + (i * 7) % 8, 2, 1); c.fillStyle = "#ffd21a"; c.fillRect(8, 13, 20, 6); texto(c, "OLEO", 18, 18, 6, PR, "bold"); });
      const m = new T.Mesh(new T.CylinderGeometry(.34, .34, 1.0, 10), mat({ map: t })); m.position.y = .5; g.add(m, peca(new T.CylinderGeometry(.3, .3, .02, 10), "#12307a", 0, .99, 0)); return g; },
    mesaBar: () => { const g = new T.Group(), AM = "#ffd21a", AE = "#d9ac00";
      const tampo = tex(32, 32, (c, w, h) => { c.fillStyle = AM; c.fillRect(0, 0, w, h); c.fillStyle = "#ff3d2e"; c.beginPath(); c.arc(16, 16, 9, 0, 7); c.fill(); c.fillStyle = "#f4f1e6"; c.beginPath(); c.arc(16, 16, 5, 0, 7); c.fill(); });
      const t = caixaTex(.9, .04, .9, [AE, AE, tampo, AE, AE, AE]); t.position.y = .74; g.add(t);
      for (const x of [-.36, .36]) for (const z of [-.36, .36]) g.add(peca(new T.BoxGeometry(.05, .74, .05), AE, x * 1.08, .37, z * 1.08, z * -.1, 0, x * .1));
      g.add(peca(new T.CylinderGeometry(.045, .05, .26, 6), "#6a3a12", .12, .89, .05), peca(new T.CylinderGeometry(.018, .03, .1, 6), "#6a3a12", .12, 1.07, .05), peca(new T.CylinderGeometry(.035, .03, .1, 6), "#f4f1e6", -.14, .81, -.08));
      const cad = new T.Group(); cad.add(peca(new T.BoxGeometry(.42, .04, .42), AM, 0, .44, 0), peca(new T.BoxGeometry(.42, .44, .04), AM, 0, .7, -.2, -.12)); for (const x of [-.18, .18]) for (const z of [-.18, .18]) cad.add(peca(new T.BoxGeometry(.04, .44, .04), AE, x, .22, z)); cad.position.set(.95, 0, .1); cad.rotation.y = -1.9; g.add(cad); return g; },
  };
  // escala para metros: cada objeto sai no tamanho real aproximado, dentro de um grupo com o nome dele
  const METROS = { caixa: .24, d: .5, cartao: .3, amora: .3, bola: .16, fliperama: .875, tv: .55, boombox: .46, skate: .53, spray: .4, cone: 1.1, fichario: .89, orelhao: 1, estante: 1, computador: .55, outdoor: 1.7, bancada: 1.05, rampa: 1.2, banco: 1, poste: 1.55, tambor: .9, mesaBar: 1 };
  for (const n in objetos) { const f0 = objetos[n]; objetos[n] = () => { const o = f0(); o.scale.setScalar(METROS[n] || 1); const g = new T.Group(); g.name = n; g.add(o); return g; }; }
  return { mat, tex, peca, placa, caixaTex, objetos, METROS };
}
window.acervoObjetos = { criarKit };
})();
