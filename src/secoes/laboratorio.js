/* ---------- Laboratório: demos reais com Motion, Anime.js, Konva, Two.js, Lottie, GSAP, Three.js, Matter.js, Zdog e Rough Notation ---------- */
(function(){
const CDN="https://cdn.jsdelivr.net/npm/";
const LIBS={
  motion:{url:CDN+"motion@14.14.0/dist/motion.js",g:"Motion",site:"https://motion.dev"},
  anime:{url:CDN+"animejs@4.5.0/dist/bundles/anime.umd.min.js",g:"anime",site:"https://animejs.com"},
  konva:{url:CDN+"konva@10.11.0/konva.min.js",g:"Konva",site:"https://konvajs.org"},
  two:{url:CDN+"two.js@0.8.24/build/two.min.js",g:"Two",site:"https://two.js.org"},
  lottie:{url:CDN+"lottie-web@5.13.0/build/player/lottie_light.min.js",g:"lottie",site:"https://github.com/airbnb/lottie-web"},
  gsap:{url:CDN+"gsap@3.13.0/dist/gsap.min.js",g:"gsap",n:"GSAP",site:"https://gsap.com"},
  three:{url:CDN+"three@0.180.0/build/three.module.min.js",esm:true,n:"Three.js",site:"https://threejs.org"},
  matter:{url:CDN+"matter-js@0.20.0/build/matter.min.js",g:"Matter",n:"Matter.js",site:"https://brm.io/matter-js/"},
  zdog:{url:CDN+"zdog@1.1.3/dist/zdog.dist.min.js",g:"Zdog",n:"Zdog",site:"https://zzz.dog"},
  rough:{url:CDN+"rough-notation@0.5.1/lib/rough-notation.iife.js",g:"RoughNotation",n:"Rough Notation",site:"https://roughnotation.com"}
};
/* Carrega um script uma vez só; compartilhado com a gravação de GIF */
const cache={};
window.acervoLoad=(url,g)=>cache[url]||(cache[url]=new Promise((ok,err)=>{if(g&&window[g]&&!(window[g] instanceof Element))return ok(window[g]);const s=document.createElement("script");s.src=url;s.async=true;s.onload=()=>ok(g?window[g]:true);s.onerror=()=>{delete cache[url];err(new Error("Não foi possível carregar "+url))};document.head.appendChild(s)}));
/* Bibliotecas publicadas só como módulo (Three.js) entram por import() */
const lib=k=>LIBS[k].esm?(cache[k]||(cache[k]=import(LIBS[k].url).catch(e=>{delete cache[k];throw new Error("Não foi possível carregar "+LIBS[k].url)}))):window.acervoLoad(LIBS[k].url,LIBS[k].g);
const tok=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const reduce=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;

const card=(id,k,t,d,stage,code,again=false)=>`<div class="an-card" id="lab-${id}"><div class="an-stage">${stage}</div>
 <div class="an-meta"><div><span class="lab-lib"><a href="${LIBS[k].site}" target="_blank" rel="noopener">${LIBS[k].n||(LIBS[k].g==="anime"?"Anime.js":LIBS[k].g==="lottie"?"Lottie":LIBS[k].g==="Two"?"Two.js":LIBS[k].g)}</a></span><h3>${t}</h3><p>${d}</p></div>${again?`<button class="an-again" data-lab-again="${id}">Repetir</button>`:""}</div>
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
 <div class="vt-intro"><div><h2>Laboratório</h2><p>Demos funcionando com as bibliotecas de animação, 3D, física e desenho mais usadas. Cada card mostra qual biblioteca usa, o trecho de código principal e o link oficial. As bibliotecas só carregam quando você abre esta página.</p></div><span class="vt-tag" id="labStatus">Carregando bibliotecas…</span></div>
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
 ${card("gsap","gsap","Linha do tempo com controle","As barras sobem em cascata e o total aparece. Arraste o controle para percorrer a animação quadro a quadro.",`<div class="lab-gs" id="gsBox"><div class="tt"><span class="vt-eyebrow">Geração da semana</span><b id="gsNum">58,4 MWh</b></div><div class="bs">${[52,68,44,80,72,96,60].map(h=>`<i style="height:${h}%"></i>`).join("")}</div><input type="range" class="vt-range lab-range" id="gsRange" min="0" max="1000" value="0" style="--v:0%" aria-label="Progresso da animação"></div>`,
  `const tl = gsap.<b>timeline</b>()
tl.<b>from</b>(barras, { scaleY: 0, stagger: 0.08, ease: "back.out(1.6)" })
  .<b>from</b>(total, { y: 12, opacity: 0 }, "-=0.2")
controle.oninput = () => tl.<b>progress</b>(controle.value)`,true)}
 ${card("three","three","Painel solar em 3D","Malhas, luzes e câmera em WebGL. Arraste para girar o painel; solto, ele gira sozinho.",`<div class="lab-three" id="threeBox" role="img" aria-label="Painel solar em 3D"></div>`,
  `const painel = new THREE.<b>Mesh</b>(
  new THREE.<b>BoxGeometry</b>(3.3, 0.1, 2.1), material)
renderer.<b>setAnimationLoop</b>(() => {
  grupo.rotation.y += 0.008; renderer.render(cena, camera)
})`)}
 ${card("matter","matter","Etiquetas com gravidade","Corpos rígidos com gravidade, atrito e colisão. Arraste e arremesse as etiquetas.",`<div style="width:100%;display:flex;flex-direction:column;gap:10px"><div class="lab-fis" id="fisBox"></div><div class="lab-ctrls"><button class="vt-btn tinted" id="fisDe">Soltar de novo</button></div></div>`,
  `const motor = Matter.<b>Engine</b>.create()
Matter.<b>Composite</b>.add(motor.world, [chao, ...etiquetas])
Matter.<b>Engine</b>.update(motor, 1000 / 60) // a cada quadro
etiqueta.style.rotate = corpo.angle + "rad"`)}
 ${card("zdog","zdog","Ícone pseudo-3D","Formas redondas e planas com profundidade, desenhadas em SVG. Arraste para girar.",`<svg class="lab-zdog" id="zdogSvg" width="240" height="220" role="img" aria-label="Sol com órbitas em pseudo-3D"></svg>`,
  `const ilo = new <b>Zdog.Illustration</b>({ element: svg, dragRotate: true })
new <b>Zdog.Ellipse</b>({ addTo: ilo, diameter: 150, stroke: 6, color })
ilo.rotate.y += 0.008; ilo.<b>updateRenderGraph</b>()`)}
 ${card("rough","rough","Anotações à mão","Sublinhado, marca-texto, círculo e caixa desenhados em SVG com traço irregular, um depois do outro.",`<p class="lab-rn" id="rnTxt">Um bom design system é <span data-t="underline">documentado</span>, <span data-t="highlight">acessível</span> e <span data-t="circle">vivo</span>. Sem isso, vira só uma <span data-t="box">biblioteca</span>.</p>`,
  `const marca = RoughNotation.<b>annotate</b>(palavra, {
  type: "highlight", color
})
RoughNotation.<b>annotationGroup</b>([a, marca, c]).show()`,true)}
 </div></div></section>`;

AFTER.laboratorio=()=>{
  const st=$("#labStatus"),alive=()=>!!document.getElementById("lab-spring");
  const fail=(id,e)=>{const s=document.querySelector(`#lab-${id} .an-stage`);if(s)s.innerHTML=`<span class="lab-status">Não carregou: ${e.message}</span>`};
  /* Fluidez: cada demonstração só roda enquanto o card dela aparece na tela (aoVer), e tudo é desligado ao sair da página (fins).
     Antes, os laços de Anime.js, Lottie e Two.js continuavam rodando escondidos em todas as outras páginas. */
  const fins=[],sair=()=>{removeEventListener("hashchange",sair);fins.splice(0).forEach(f=>{try{f()}catch(e){}})};addEventListener("hashchange",sair);
  const aoVer=(el,liga,desliga)=>{const card=el.closest(".an-card")||el;let on=false;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting===on)return;on=e.isIntersecting;on?liga():desliga()},{rootMargin:"120px"});
    io.observe(card);fins.push(()=>{io.disconnect();if(on){on=false;desliga()}})};
  const total=Object.keys(LIBS).length;let ok=0;const done=()=>{if(++ok===total)st.textContent=total+" bibliotecas carregadas"};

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
    const traco=A.animate(draw,{draw:["0 0","0 1"],duration:1800,delay:A.stagger(250),ease:"inOutQuad",loop:true,alternate:true,loopDelay:400,autoplay:false});
    aoVer($("#dr1"),()=>traco.play(),()=>traco.pause());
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
    if(reduce())two.update();else aoVer(el,()=>two.play(),()=>two.pause());
  }).catch(e=>fail("two",e));

  /* Lottie */
  lib("lottie").then(L0=>{if(!alive())return;const L=[L0,L0&&L0.default,window.lottie,window.bodymovin].find(x=>x&&typeof x.loadAnimation==="function");if(!L)throw new Error("biblioteca Lottie sem loadAnimation");done();
    const an=L.loadAnimation({container:$("#lotBox"),renderer:"svg",loop:true,autoplay:!reduce(),animationData:JSON.parse(JSON.stringify(LOTTIE))});
    const fr=$("#lotFrame"),pl=$("#lotPlay"),sp=$("#lotSpeed");let speed=1;
    an.addEventListener("enterFrame",()=>{fr.value=Math.floor(an.currentFrame);fr.style.setProperty("--v",fr.value/59*100+"%")});
    fr.addEventListener("input",()=>{an.goToAndStop(+fr.value,true);pl.textContent="Tocar";fr.style.setProperty("--v",fr.value/59*100+"%")});
    pl.textContent=an.isPaused?"Tocar":"Pausar";
    /* Fora da tela a animação pausa; ao voltar, retoma só se a pessoa não tinha pausado */
    let querTocar=!reduce();aoVer($("#lotBox"),()=>{if(querTocar)an.play()},()=>an.pause());fins.push(()=>an.destroy());
    pl.addEventListener("click",()=>{if(an.isPaused){an.play();querTocar=true;pl.textContent="Pausar"}else{an.pause();querTocar=false;pl.textContent="Tocar"}});
    sp.addEventListener("click",()=>{speed=speed===1?.5:speed===.5?2:1;an.setSpeed(speed);sp.textContent=`Velocidade ${String(speed).replace(".",",")}×`});
  }).catch(e=>fail("lottie",e));

  /* GSAP */
  lib("gsap").then(G=>{if(!alive())return;done();
    const box=$("#gsBox"),rg=$("#gsRange"),pinta=p=>{rg.value=Math.round(p*1000);rg.style.setProperty("--v",p*100+"%")};
    const tl=G.timeline({onUpdate:()=>pinta(tl.progress())});
    tl.from(box.querySelectorAll(".bs i"),{scaleY:0,transformOrigin:"50% 100%",duration:.6,stagger:.08,ease:"back.out(1.6)"}).from("#gsNum",{y:12,opacity:0,duration:.4,ease:"power3.out"},"-=0.2");
    if(reduce())tl.progress(1);
    rg.addEventListener("input",()=>{tl.pause();tl.progress(rg.value/1000);rg.style.setProperty("--v",rg.value/10+"%")});
    document.querySelector("[data-lab-again=gsap]").addEventListener("click",()=>tl.restart());
  }).catch(e=>fail("gsap",e));

  /* Three.js */
  lib("three").then(T=>{if(!alive())return;done();
    const el=$("#threeBox"),W=()=>el.clientWidth||280,H=220;
    const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(Math.min(2,devicePixelRatio));r.setSize(W(),H);el.appendChild(r.domElement);
    const cena=new T.Scene(),cam=new T.PerspectiveCamera(36,W()/H,.1,50);cam.position.set(0,3.4,7.6);cam.lookAt(0,.9,0);
    cena.add(new T.HemisphereLight(0xffffff,0x8899aa,1.6));const luz=new T.DirectionalLight(0xffffff,2.2);luz.position.set(3,5,2);cena.add(luz);
    const g=new T.Group(),mat=c=>new T.MeshStandardMaterial({color:new T.Color(tok(c)),roughness:.45,metalness:.15});
    const painel=new T.Group();painel.add(new T.Mesh(new T.BoxGeometry(3.3,.1,2.1),mat("--vt-ink")));
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){const c=new T.Mesh(new T.BoxGeometry(.72,.06,.6),mat("--vt-s1"));c.position.set(-1.17+i*.78,.05,-.66+j*.66);painel.add(c)}
    painel.rotation.x=-.5;painel.position.y=1.35;
    const poste=new T.Mesh(new T.CylinderGeometry(.08,.08,1.3,16),mat("--vt-ink"));poste.position.y=.66;
    const base=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.08,48),mat("--vt-s4"));
    const astro=new T.Mesh(new T.IcosahedronGeometry(.34,1),new T.MeshBasicMaterial({color:new T.Color(tok("--vt-s2"))}));
    g.add(painel,poste,base,astro);cena.add(g);
    let ang=0,drag=null;
    el.addEventListener("pointerdown",e=>{drag=e.clientX;el.setPointerCapture(e.pointerId)});
    el.addEventListener("pointermove",e=>{if(drag===null)return;g.rotation.y+=(e.clientX-drag)*.012;drag=e.clientX});
    const solta=()=>{drag=null};el.addEventListener("pointerup",solta);el.addEventListener("pointercancel",solta);
    const quadro=()=>{if(!alive()){r.setAnimationLoop(null);r.dispose();return}if(drag===null)g.rotation.y+=.008;ang+=.02;astro.position.set(Math.cos(ang)*2.3,2.7+Math.sin(ang*1.3)*.25,Math.sin(ang)*2.3);r.render(cena,cam)};
    if(reduce())quadro();else aoVer(el,()=>r.setAnimationLoop(quadro),()=>r.setAnimationLoop(null));
    fins.push(()=>{r.setAnimationLoop(null);r.dispose()});
    new ResizeObserver(()=>{if(!el.clientWidth)return;r.setSize(W(),H);cam.aspect=W()/H;cam.updateProjectionMatrix();if(reduce())quadro()}).observe(el);
  }).catch(e=>fail("three",e));

  /* Matter.js */
  lib("matter").then(M=>{if(!alive())return;done();
    const box=$("#fisBox"),W=box.clientWidth||280,H=box.clientHeight||220,motor=M.Engine.create(),mundo=motor.world;
    const parede=(x,y,w,h)=>M.Bodies.rectangle(x,y,w,h,{isStatic:true});
    M.Composite.add(mundo,[parede(W/2,H+25,W+200,50),parede(-25,H/2,50,H*4),parede(W+25,H/2,50,H*4)]);
    let pecas=[];
    const pinta=()=>pecas.forEach(({el,c,w,h})=>{el.style.transform=`translate(${(c.position.x-w/2).toFixed(1)}px,${(c.position.y-h/2).toFixed(1)}px) rotate(${c.angle.toFixed(3)}rad)`});
    const soltar=()=>{pecas.forEach(p=>{M.Composite.remove(mundo,p.c);p.el.remove()});
      pecas=ITENS.concat([["Motion","#5856D6"],["Ícones","#30B0C7"]]).map(([t,cor],i)=>{const el=document.createElement("span");el.textContent=t;el.style.background=cor;box.appendChild(el);
        const w=el.offsetWidth,h=el.offsetHeight,c=M.Bodies.rectangle(50+Math.random()*(W-100),-30-i*46,w,h,{chamfer:{radius:h/2-1},restitution:.35,friction:.4,angle:(Math.random()-.5)*.8});M.Composite.add(mundo,c);return{el,c,w,h}});
      if(reduce()){for(let i=0;i<400;i++)M.Engine.update(motor,1000/60);pinta()}};
    soltar();
    const mouse=M.Mouse.create(box);box.removeEventListener("wheel",mouse.mousewheel);
    M.Composite.add(mundo,M.MouseConstraint.create(motor,{mouse,constraint:{stiffness:.2}}));
    $("#fisDe").addEventListener("click",soltar);
    let rodando=false;const quadro=()=>{if(!alive()||!rodando)return;M.Engine.update(motor,1000/60);pinta();requestAnimationFrame(quadro)};
    aoVer(box,()=>{rodando=true;requestAnimationFrame(quadro)},()=>{rodando=false});
  }).catch(e=>fail("matter",e));

  /* Zdog */
  lib("zdog").then(Z=>{if(!alive())return;done();let solto=true;
    const ilo=new Z.Illustration({element:"#zdogSvg",dragRotate:true,rotate:{x:-.5,y:.4},onDragStart:()=>{solto=false},onDragEnd:()=>{solto=true}});
    new Z.Shape({addTo:ilo,stroke:74,color:tok("--vt-s2")});
    new Z.Ellipse({addTo:ilo,diameter:150,stroke:6,color:tok("--vt-s1"),rotate:{x:Z.TAU/4}});
    new Z.Ellipse({addTo:ilo,diameter:196,stroke:3,color:tok("--vt-ink3"),rotate:{x:Z.TAU/4}});
    const orbita=new Z.Anchor({addTo:ilo});new Z.Shape({addTo:orbita,translate:{x:75},stroke:22,color:tok("--vt-s3")});new Z.Shape({addTo:orbita,translate:{x:-98},stroke:14,color:tok("--vt-s4")});
    let rodando=false;const quadro=()=>{if(!alive()||!rodando)return;if(solto)ilo.rotate.y+=.008;orbita.rotate.y-=.02;ilo.updateRenderGraph();requestAnimationFrame(quadro)};
    if(reduce())ilo.updateRenderGraph();else aoVer($("#zdogSvg"),()=>{rodando=true;quadro()},()=>{rodando=false});
  }).catch(e=>fail("zdog",e));

  /* Rough Notation */
  lib("rough").then(R=>{if(!alive())return;done();
    const cor={underline:"--vt-s1",highlight:"--vt-blue-soft",circle:"--vt-s3",box:"--vt-s4"};
    const marcas=[...$("#rnTxt").querySelectorAll("span")].map(s=>R.annotate(s,{type:s.dataset.t,color:tok(cor[s.dataset.t]),strokeWidth:2,padding:s.dataset.t==="circle"?6:3,animate:!reduce(),multiline:true}));
    const grupo=R.annotationGroup(marcas),mostra=()=>{grupo.hide();setTimeout(()=>{if(alive())grupo.show()},80)};mostra();
    document.querySelector("[data-lab-again=rough]").addEventListener("click",mostra);
  }).catch(e=>fail("rough",e));
};
})();
