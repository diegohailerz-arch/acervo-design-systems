/* ---------- Laboratório: demos reais com Motion, Anime.js, Konva, Two.js e Lottie ---------- */
(function(){
const CDN="https://cdn.jsdelivr.net/npm/";
const LIBS={
  motion:{url:CDN+"motion@14.14.0/dist/motion.js",g:"Motion",site:"https://motion.dev"},
  anime:{url:CDN+"animejs@4.5.0/dist/bundles/anime.umd.min.js",g:"anime",site:"https://animejs.com"},
  konva:{url:CDN+"konva@10.11.0/konva.min.js",g:"Konva",site:"https://konvajs.org"},
  two:{url:CDN+"two.js@0.8.24/build/two.min.js",g:"Two",site:"https://two.js.org"},
  lottie:{url:CDN+"lottie-web@5.13.0/build/player/lottie_light.min.js",g:"lottie",site:"https://github.com/airbnb/lottie-web"}
};
/* Carrega um script uma vez só; compartilhado com a gravação de GIF */
const cache={};
window.acervoLoad=(url,g)=>cache[url]||(cache[url]=new Promise((ok,err)=>{if(g&&window[g]&&!(window[g] instanceof Element))return ok(window[g]);const s=document.createElement("script");s.src=url;s.async=true;s.onload=()=>ok(g?window[g]:true);s.onerror=()=>{delete cache[url];err(new Error("Não foi possível carregar "+url))};document.head.appendChild(s)}));
const lib=k=>window.acervoLoad(LIBS[k].url,LIBS[k].g);
const tok=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const reduce=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;

const card=(id,k,t,d,stage,code,again=false)=>`<div class="an-card" id="lab-${id}"><div class="an-stage">${stage}</div>
 <div class="an-meta"><div><span class="lab-lib"><a href="${LIBS[k].site}" target="_blank" rel="noopener">${LIBS[k].g==="anime"?"Anime.js":LIBS[k].g==="lottie"?"Lottie":LIBS[k].g==="Two"?"Two.js":LIBS[k].g}</a></span><h3>${t}</h3><p>${d}</p></div>${again?`<button class="an-again" data-lab-again="${id}">Repetir</button>`:""}</div>
 <pre class="lab-code">${code}</pre></div>`;

/* Animação Lottie feita à mão: anel que pulsa, ponto que quica e quadrado girando */
const ease1={i:{x:[.3],y:[1]},o:{x:[.6],y:[0]}},ease3={i:{x:[.3,.3,.3],y:[1,1,1]},o:{x:[.6,.6,.6],y:[0,0,0]}};
const tr={ty:"tr",p:{a:0,k:[0,0]},a:{a:0,k:[0,0]},s:{a:0,k:[100,100]},r:{a:0,k:0},o:{a:0,k:100}};
const layer=(ind,nm,ks,shapes)=>({ddd:0,ind,ty:4,nm,sr:1,ao:0,ip:0,op:60,st:0,bm:0,ks:Object.assign({o:{a:0,k:100},r:{a:0,k:0},p:{a:0,k:[100,100,0]},a:{a:0,k:[0,0,0]},s:{a:0,k:[100,100,100]}},ks),shapes:[{ty:"gr",it:[...shapes,tr]}]});
const LOTTIE={v:"5.7.4",fr:30,ip:0,op:60,w:200,h:200,nm:"acervo",ddd:0,assets:[],layers:[
  layer(1,"ponto",{s:{a:1,k:[{t:0,s:[70,70,100],...ease3},{t:15,s:[110,110,100],...ease3},{t:30,s:[70,70,100],...ease3},{t:45,s:[110,110,100],...ease3},{t:60,s:[70,70,100]}]}},
    [{ty:"el",d:1,s:{a:0,k:[46,46]},p:{a:0,k:[0,0]}},{ty:"fl",c:{a:0,k:[0,.478,1,1]},o:{a:0,k:100},r:1}]),
  layer(2,"quadrado",{r:{a:1,k:[{t:0,s:[0],...ease1},{t:60,s:[360]}]}},
    [{ty:"rc",d:1,s:{a:0,k:[96,96]},p:{a:0,k:[0,0]},r:{a:0,k:22}},{ty:"st",c:{a:0,k:[.686,.322,.871,1]},o:{a:0,k:100},w:{a:0,k:6},lc:2,lj:2}]),
  layer(3,"anel",{o:{a:1,k:[{t:0,s:[90],...ease1},{t:40,s:[0]}]},s:{a:1,k:[{t:0,s:[40,40,100],...ease3},{t:40,s:[100,100,100]}]}},
    [{ty:"el",d:1,s:{a:0,k:[180,180]},p:{a:0,k:[0,0]}},{ty:"st",c:{a:0,k:[0,.478,1,1]},o:{a:0,k:100},w:{a:0,k:5},lc:2,lj:2}])
]};

const ITENS=[["Tokens","#007AFF"],["Botão","#FF9500"],["Gráficos","#AF52DE"],["Acessibilidade","#34C759"],["Animações","#FF2D55"]];

V.laboratorio=()=>`<section class="sec"><div class="vt">
 <div class="vt-intro"><div><h2>Laboratório</h2><p>Demos funcionando com as bibliotecas de animação mais usadas. Cada card mostra qual biblioteca usa, o trecho de código principal e o link oficial. As bibliotecas só carregam quando você abre esta página.</p></div><span class="vt-tag" id="labStatus">Carregando bibliotecas…</span></div>
 <div class="an-grid">
 ${card("spring","motion","Arraste com mola","Arraste a bola e solte. Ela volta ao centro com física de mola.",`<span class="lab-anchor"></span><div class="lab-ball" id="ball" role="img" aria-label="Bola arrastável"></div>`,
  `<b>animate</b>(bola, { x: 0, y: 0 }, {
  type: <b>"spring"</b>, stiffness: 320, damping: 14
})`)}
 ${card("stagger","motion","Lista em cascata","Os itens entram um depois do outro, com mola.",`<div class="lab-list" id="labList"></div>`,
  `<b>animate</b>(itens, { opacity: [0, 1], y: [24, 0] }, {
  delay: <b>stagger</b>(0.07), type: "spring"
})`,true)}
 ${card("grid","anime","Onda na grade","Clique em qualquer ponto: a onda parte dele.",`<div class="lab-dots" id="labDots">${Array.from({length:98},()=>"<span></span>").join("")}</div>`,
  `<b>animate</b>(pontos, {
  scale: [{ to: 1.7 }, { to: 1 }],
  delay: <b>stagger</b>(45, { grid: [14, 7], from: i })
})`)}
 ${card("draw","anime","Traço desenhado","O contorno de um painel solar se desenha e se apaga em loop.",`<div class="lab-draw"><svg viewBox="0 0 260 150" fill="none" stroke-linecap="round" stroke-linejoin="round"><path id="dr1" d="M40 110 L80 30 H210 L230 110 Z" stroke="var(--vt-s1)" stroke-width="3"/><path id="dr2" d="M60 70 H220 M103 30 L95 110 M135 30 L135 110 M167 30 L175 110" stroke="var(--vt-s1)" stroke-width="2"/><path id="dr3" d="M135 110 V138 M105 138 H165" stroke="var(--vt-ink2)" stroke-width="3"/><circle id="dr4" cx="40" cy="28" r="14" stroke="var(--vt-s2)" stroke-width="3"/></svg></div>`,
  `const traços = <b>svg.createDrawable</b>("path")
<b>animate</b>(traços, {
  draw: ["0 0", "0 1"], loop: true, alternate: true
})`)}
 ${card("konva","konva","Editor de formas","Clique para selecionar, arraste para mover e use as alças para girar e redimensionar.",`<div style="width:100%;display:flex;flex-direction:column;gap:10px"><div class="lab-konva" id="konvaBox"></div><div class="lab-ctrls"><button class="vt-btn tinted" id="kAdd">Adicionar forma</button><button class="vt-btn plain" id="kDel">Apagar seleção</button></div></div>`,
  `const tr = new Konva.<b>Transformer</b>()
forma.on("click", () => tr.<b>nodes</b>([forma]))
camada.add(forma, tr)`)}
 ${card("two","two","Sol generativo","Raios e ondas desenhados a cada quadro em SVG.",`<div class="lab-two" id="twoBox"></div>`,
  `const two = new <b>Two</b>({ fitted: true }).appendTo(el)
two.<b>bind</b>("update", (frame) => {
  sol.rotation = frame / 120
}).play()`)}
 ${card("lottie","lottie","Animação Lottie","Arquivo Lottie em JSON tocado no navegador. Controle a velocidade ou arraste a linha do tempo.",`<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="lab-lottie" id="lotBox"></div><input type="range" class="vt-range lab-range" id="lotFrame" min="0" max="59" value="0" style="--v:0%" aria-label="Linha do tempo"><div class="lab-ctrls"><button class="vt-btn tinted" id="lotPlay">Pausar</button><button class="vt-btn plain" id="lotSpeed">Velocidade 1×</button></div></div>`,
  `const anim = lottie.<b>loadAnimation</b>({
  container: el, renderer: "svg",
  loop: true, animationData: json
})`)}
 </div></div></section>`;

AFTER.laboratorio=()=>{
  const st=$("#labStatus"),alive=()=>!!document.getElementById("lab-spring");
  const fail=(id,e)=>{const s=document.querySelector(`#lab-${id} .an-stage`);if(s)s.innerHTML=`<span class="lab-status">Não carregou: ${e.message}</span>`};
  let ok=0;const done=()=>{if(++ok===5)st.textContent="5 bibliotecas carregadas"};

  /* Motion */
  lib("motion").then(M=>{if(!alive())return;done();
    const ball=$("#ball"),stage=ball.parentElement;let x0=0,y0=0,drag=false,cur=null;
    ball.addEventListener("pointerdown",e=>{drag=true;ball.setPointerCapture(e.pointerId);x0=e.clientX;y0=e.clientY;cur&&cur.stop&&cur.stop()});
    ball.addEventListener("pointermove",e=>{if(!drag)return;ball.style.transform=`translate(${e.clientX-x0}px,${e.clientY-y0}px)`});
    const up=e=>{if(!drag)return;drag=false;const dx=e.clientX-x0,dy=e.clientY-y0;
      cur=M.animate(ball,{x:[dx,0],y:[dy,0]},{type:"spring",stiffness:320,damping:reduce()?60:14})};
    ball.addEventListener("pointerup",up);ball.addEventListener("pointercancel",up);
    const list=$("#labList");const fill=()=>{list.innerHTML=ITENS.map(([t,c])=>`<div><i style="background:${c}"></i>${t}</div>`).join("");
      M.animate(list.children,{opacity:[0,1],y:[24,0]},{delay:M.stagger(.07),type:"spring",stiffness:260,damping:20})};
    fill();document.querySelector("[data-lab-again=stagger]").addEventListener("click",fill);
  }).catch(e=>{fail("spring",e);fail("stagger",e)});

  /* Anime.js */
  lib("anime").then(A=>{if(!alive())return;done();
    const dots=[...$("#labDots").children];
    const wave=i=>A.animate(dots,{scale:[{to:1.7,duration:220,ease:"out(3)"},{to:1,duration:500,ease:"inOut(2)"}],backgroundColor:[{to:tok("--vt-s1"),duration:220},{to:tok("--vt-ink3"),duration:700}],delay:A.stagger(45,{grid:[14,7],from:i})});
    $("#labDots").addEventListener("click",e=>{const i=dots.indexOf(e.target);if(i>=0)wave(i)});
    wave(45);
    const draw=A.svg.createDrawable(["#dr1","#dr2","#dr3","#dr4"]);
    A.animate(draw,{draw:["0 0","0 1"],duration:1800,delay:A.stagger(250),ease:"inOutQuad",loop:true,alternate:true,loopDelay:400});
  }).catch(e=>{fail("grid",e);fail("draw",e)});

  /* Konva */
  lib("konva").then(K=>{if(!alive())return;done();
    const box=$("#konvaBox");const stage=new K.Stage({container:box,width:box.clientWidth,height:240});const layer=new K.Layer();stage.add(layer);
    const tr=new K.Transformer({borderStroke:tok("--vt-blue"),anchorStroke:tok("--vt-blue"),anchorFill:"#fff",anchorSize:9,anchorCornerRadius:5,rotateAnchorOffset:22});
    const cols=["--vt-s1","--vt-s2","--vt-s3","--vt-s4"].map(tok);let n=0;
    const add=(type)=>{const c=cols[n%4],x=40+(n*67)%Math.max(60,stage.width()-120),y=40+(n*41)%140;n++;
      const opt={x,y,fill:c,draggable:true,shadowColor:"black",shadowBlur:12,shadowOpacity:.15,shadowOffsetY:4};
      const s=type===0?new K.Rect({...opt,width:80,height:56,cornerRadius:12}):type===1?new K.Circle({...opt,radius:32}):type===2?new K.Star({...opt,numPoints:5,innerRadius:16,outerRadius:34}):new K.Text({...opt,text:"Solan",fontSize:30,fontStyle:"bold",fontFamily:"Geist, system-ui, sans-serif"});
      layer.add(s);tr.nodes([s]);layer.add(tr);s.on("pointerdown",()=>tr.nodes([s]));};
    [0,1,2,3].forEach(add);
    stage.on("pointerdown",e=>{if(e.target===stage)tr.nodes([])});
    $("#kAdd").addEventListener("click",()=>add(n%4));
    $("#kDel").addEventListener("click",()=>{tr.nodes().forEach(s=>s.destroy());tr.nodes([])});
    new ResizeObserver(()=>{if(box.clientWidth)stage.width(box.clientWidth)}).observe(box);
  }).catch(e=>fail("konva",e));

  /* Two.js */
  lib("two").then(T=>{if(!alive())return;done();
    const el=$("#twoBox");const two=new T({fitted:true,type:T.Types.svg}).appendTo(el);
    const sun=two.makeGroup();const c=two.makeCircle(0,0,30);c.fill=tok("--vt-s2");c.noStroke();
    const rays=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const r=two.makeLine(Math.cos(a)*42,Math.sin(a)*42,Math.cos(a)*62,Math.sin(a)*62);r.stroke=tok("--vt-s2");r.linewidth=4;r.cap="round";rays.push(r)}
    sun.add(c,...rays);
    const waves=[0,1,2].map(k=>{const pts=Array.from({length:40},()=>new T.Anchor());const p=two.makePath(pts,false);p.noFill();p.stroke=["--vt-s1","--vt-s3","--vt-s4"].map(tok)[k];p.linewidth=2.5;p.curved=true;return p});
    two.bind("update",f=>{const W=two.width,H=two.height;sun.translation.set(W/2,H*.38);sun.rotation=f/120;sun.scale=1+Math.sin(f/30)*.05;
      waves.forEach((p,k)=>p.vertices.forEach((v,i)=>{v.x=i/39*W;v.y=H*.8+k*9+Math.sin(i/5+f/(18+k*6))*(10-k*2)}))});
    reduce()?two.update():two.play();
  }).catch(e=>fail("two",e));

  /* Lottie */
  lib("lottie").then(L0=>{if(!alive())return;const L=[L0,L0&&L0.default,window.lottie,window.bodymovin].find(x=>x&&typeof x.loadAnimation==="function");if(!L)throw new Error("biblioteca Lottie sem loadAnimation");done();
    const an=L.loadAnimation({container:$("#lotBox"),renderer:"svg",loop:true,autoplay:!reduce(),animationData:JSON.parse(JSON.stringify(LOTTIE))});
    const fr=$("#lotFrame"),pl=$("#lotPlay"),sp=$("#lotSpeed");let speed=1;
    an.addEventListener("enterFrame",()=>{fr.value=Math.floor(an.currentFrame);fr.style.setProperty("--v",fr.value/59*100+"%")});
    fr.addEventListener("input",()=>{an.goToAndStop(+fr.value,true);pl.textContent="Tocar";fr.style.setProperty("--v",fr.value/59*100+"%")});
    pl.textContent=an.isPaused?"Tocar":"Pausar";
    pl.addEventListener("click",()=>{if(an.isPaused){an.play();pl.textContent="Pausar"}else{an.pause();pl.textContent="Tocar"}});
    sp.addEventListener("click",()=>{speed=speed===1?.5:speed===.5?2:1;an.setSpeed(speed);sp.textContent=`Velocidade ${String(speed).replace(".",",")}×`});
  }).catch(e=>fail("lottie",e));
};
})();
