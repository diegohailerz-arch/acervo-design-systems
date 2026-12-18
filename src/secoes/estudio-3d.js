/* ---------- Estúdio 3D: renderização, pós-processamento e interação ----------
   - Renderiza a cena (estudio-modelos.js) em duas versões: Humano (materiais e luz) e Máquina (arestas brancas com oclusão).
   - Um shader final mistura as duas com uma varredura diagonal, pixeliza a entrada e espalha pó de pixels nas sombras.
   - Hover: quadro de seleção estilo Figma em volta do objeto com nome e destino; clique abre a seção (a Amora ganha carinho).
   API: window.acervoEstudio3D.iniciar(el, THREE) -> {modo("humano"|"maquina"), parar()} */
(()=>{
const POS_V=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const POS_F=`precision highp float;varying vec2 vUv;
uniform sampler2D tA,tB;uniform vec2 res;uniform float t,pix,frente,de,para,expo,po;uniform vec3 corFaixa;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
  vec2 px=gl_FragCoord.xy,uv=vUv;
  if(pix>1.){uv=(floor(px/pix)*pix+pix*.5)/res;}
  float d=uv.x*.78+(1.-uv.y)*.22,m=smoothstep(frente-.015,frente+.015,d);
  float maq=mix(para,de,m);
  vec3 a=pow(aces(texture2D(tA,uv).rgb*expo),vec3(1./2.2)),w=texture2D(tB,uv).rgb;
  vec3 c=mix(a,w,maq);
  /* Pó de pixels: nuvens em blocos que derivam devagar, mais fortes nas sombras e no modo Máquina */
  vec2 b=floor(px/11.);float n=rn(b*.075+vec2(t*.035,t*.018))*.7+rn(b*.21-vec2(t*.05,0.))*.3;
  float l=dot(c,vec3(.299,.587,.114));float dz=step(.6,n)*floor(h(b+floor(t*5.))*4.)/4.*(.08+.14*maq)*pow(1.-l,3.)*po;
  c+=vec3(dz);
  /* Faixa da varredura: blocos acesos na fronteira entre os dois mundos */
  float f=1.-smoothstep(0.,.03,abs(d-frente));c+=corFaixa*f*step(.45,h(b+floor(t*20.)))*.9;
  float v=length(vUv-.5)*1.25;c*=1.-.38*v*v;
  gl_FragColor=vec4(c,1.);}`;

function iniciar(el,T){
  const Mo=window.acervoEstudioModelos.montar(T),{cena,alvos}=Mo;
  const ren=new T.WebGLRenderer({antialias:false,powerPreference:"high-performance"});
  ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.setClearColor("#060608");
  const cv=ren.domElement;cv.className="st-tela";el.prepend(cv);
  const cam=new T.PerspectiveCamera(38,1,.1,60);
  const rt=()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:2});
  const A=rt(),B=rt();
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:POS_V,fragmentShader:POS_F,depthTest:false,depthWrite:false,
    uniforms:{tA:{value:A.texture},tB:{value:B.texture},res:{value:new T.Vector2(1,1)},t:{value:0},pix:{value:26},frente:{value:-.1},de:{value:1},para:{value:1},expo:{value:1.45},po:{value:.5},corFaixa:{value:new T.Color("#F5C518")}}}));
  const cenaPos=new T.Scene();cenaPos.add(quad);const camPos=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const oclusor=new T.MeshBasicMaterial({color:"#000000",polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
  const U=quad.material.uniforms;

  /* Tamanho: acompanha o painel; pixel ratio limitado para manter 60 quadros */
  let W=1,H=1;const base=new T.Vector3(),olhar=new T.Vector3();
  const medir=()=>{W=el.clientWidth;H=el.clientHeight;const pr=Math.min(1.25,devicePixelRatio||1);ren.setPixelRatio(pr);ren.setSize(W,H,false);
    cv.style.width=W+"px";cv.style.height=H+"px";A.setSize(W*pr,H*pr);B.setSize(W*pr,H*pr);U.res.value.set(W*pr,H*pr);
    const asp=W/H;cam.aspect=asp;cam.fov=asp<.9?62:asp<1.3?54:50;cam.updateProjectionMatrix();
    /* Tela em pé: a câmera procura o Diego e a Amora */
    if(asp<.9){base.set(-.6,1.7,6.6);olhar.set(-2.6,1.6,-.6)}else{base.set(2.2,1.45,6.3);olhar.set(-1.2,2.05,-2.2)}};
  const ro=new ResizeObserver(medir);ro.observe(el);medir();

  /* Câmera: entra de longe e encosta; o ponteiro dá paralaxe com mola */
  // base e olhar são definidos em medir()
  const px=Mola.criar(0,"soft"),py=Mola.criar(0,"soft"),dolly=Mola.criar(1,[40,14]);dolly.alvo=0;
  /* Estado das transições entre Humano e Máquina */
  let modoAtual="maquina",tTroca=1.3,de=1,para=0,pixel=Mola.criar(26,[70,16]);pixel.alvo=1;
  function modo(m){if(m===modoAtual&&tTroca<0)return;de=modoAtual==="maquina"?1:0;para=m==="maquina"?1:0;modoAtual=m;tTroca=t}
  modoAtual="humano";de=1;para=0;tTroca=1.3;

  /* Hover, etiquetas e clique */
  const ray=new T.Raycaster(),ptr=new T.Vector2(),sel=el.querySelector(".st-sel"),tag=el.querySelector(".st-tag");
  let foco=null,fixo=null,mouse=null,indo=null;const caixas=new Map();
  const sx=Mola.criar(0,"settle"),sy=Mola.criar(0,"settle"),sw=Mola.criar(0,"settle"),sh=Mola.criar(0,"settle");
  const achar=o=>{while(o&&!alvos.includes(o))o=o.parent;return o};
  const caixa=g=>{let b=caixas.get(g);if(!b||g.userData.rota===null||g.userData.nome==="Diego"){b=new T.Box3().setFromObject(g);caixas.set(g,b)}return b};
  const projetar=g=>{const b=caixa(g);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const v=new T.Vector3();
    for(let i=0;i<8;i++){v.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).project(cam);const X=(v.x+1)/2*W,Y=(1-v.y)/2*H;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
    return[Math.max(6,x0),Math.max(28,y0),Math.min(W-6,x1),Math.min(H-6,y1)]};
  /* Seleção estilo basement: casco convexo dos 8 cantos da caixa projetados, com hachura e rótulo [Abrir …] no centro */
  const casco=g=>{const b=caixa(g),v=new T.Vector3(),p=[];for(let i=0;i<8;i++){v.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).project(cam);p.push([(v.x+1)/2*W,(1-v.y)/2*H])}
    p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const x=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],hi=[];
    for(const q of p){while(lo.length>1&&x(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}
    for(const q of p.slice().reverse()){while(hi.length>1&&x(hi[hi.length-2],hi[hi.length-1],q)<=0)hi.pop();hi.push(q)}
    return lo.slice(0,-1).concat(hi.slice(0,-1))};
  const poli=sel.querySelector("polygon");
  const rotulo=g=>g.userData.nome==="Amora"?"[Brincar com a Amora]":`[Abrir ${g.userData.rota==="#sobre"?"Sobre":g.userData.nome}]`;
  /* Número de cada seção na mesma ordem do trilho e da barra lateral */
  const NUM={};ROUTES.filter(([id])=>!["inicio","sobre"].includes(id)).forEach(([id],i)=>NUM["#"+id]=String(i+1).padStart(2,"0"));
  const caixaPinos=document.createElement("div");caixaPinos.className="st-pinos";el.appendChild(caixaPinos);
  const pinos=alvos.filter(g=>NUM[g.userData.rota]).map(g=>{const b=document.createElement("button");b.type="button";b.className="st-pino";const n=NUM[g.userData.rota];
    b.innerHTML=`<i></i><span>${n} ${g.userData.nome}</span>`;b.setAttribute("aria-label",g.userData.rota?`Abrir ${g.userData.nome}`:g.userData.desc);
    b.addEventListener("pointerenter",()=>{fixo=g;px.fixar(px.x);py.fixar(py.x)});b.addEventListener("pointerleave",()=>{fixo=null});b.addEventListener("focus",()=>{fixo=g});b.addEventListener("blur",()=>{fixo=null});
    b.addEventListener("click",e=>{e.stopPropagation();acionar(g)});caixaPinos.appendChild(b);return{g,b}});
  const v3=new T.Vector3();
  const posPinos=()=>pinos.forEach(({g,b})=>{if(g===fixo){b.classList.add("on");return}const bx=caixa(g);v3.set((bx.min.x+bx.max.x)/2,bx.max.y-bx.min.y>2.5?(bx.min.y+bx.max.y)/2:bx.max.y+.08,(bx.min.z+bx.max.z)/2).project(cam);
    const X=(v3.x+1)/2*W,Y=(1-v3.y)/2*H,ok=v3.z<1&&X>14&&X<W-14&&Y>70&&Y<H-60;b.style.transform=`translate(${X}px,${Y}px)`;b.hidden=!ok;b.classList.toggle("on",foco===g)});
  /* Clique: voo da câmera até o objeto e passagem em pixels para a seção */
  function acionar(g){if(indo)return;
    if(g.userData.nome==="Amora"){const tr=Mo.afagar(t);if(tr)festa(g,tr);return}
    const rota=g.userData.rota;if(!rota)return;
    if(Mola.reduzir()||!window.acervoPassagem){location.hash=rota;return}
    const b=caixa(g),c=b.getCenter(new T.Vector3()),tam=b.getSize(new T.Vector3()).length(),dir=cam.position.clone().sub(c).normalize();
    indo={t0:t,de:cam.position.clone(),para:c.clone().add(dir.multiplyScalar(Math.max(1.3,tam*1.05))),olhar0:olharAtual.clone(),c};
    el.classList.add("indo");setTimeout(()=>acervoPassagem.ir(rota,g.userData.nome,NUM[rota]||""),480)}
  /* Truques da Amora: corações em pixel ou "AU! AU!" sobem de cima dela; latido sintetizado se o som do site estiver ligado */
  const CORACAO='<svg viewBox="0 0 7 6" width="21" height="18" aria-hidden="true"><path fill="currentColor" d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z"/></svg>';
  function festa(g,tr){el.classList.add("brinca");clearTimeout(festa.t);festa.t=setTimeout(()=>el.classList.remove("brinca"),2700);const b=caixa(g),c=b.getCenter(new T.Vector3());c.y=b.max.y;c.project(cam);const X=(c.x+1)/2*W,Y=(1-c.y)/2*H;
    const n=tr==="latir"?2:6;for(let i=0;i<n;i++){const s=document.createElement("span");s.className="st-festa"+(tr==="latir"?" au":"");s.innerHTML=tr==="latir"?"AU!":CORACAO;
      s.style.left=X+(Math.random()-.5)*(tr==="latir"?50:90)+"px";s.style.top=Y-10+"px";s.style.animationDelay=(tr==="latir"?i*.32:i*.09)+"s";el.appendChild(s);setTimeout(()=>s.remove(),2200)}
    if(tr==="latir"){let somOk=false;try{somOk=JSON.parse(localStorage.getItem("som")||"false")}catch(e){}if(somOk)latido()}}
  let ac=null;
  function latido(){try{ac=ac||new AudioContext();[0,.32].forEach(d=>{const t0=ac.currentTime+d,o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();
    o.type="sawtooth";o.frequency.setValueAtTime(620,t0);o.frequency.exponentialRampToValueAtTime(240,t0+.13);f.type="bandpass";f.frequency.value=900;f.Q.value=1.2;
    g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.35,t0+.012);g.gain.exponentialRampToValueAtTime(.001,t0+.16);o.connect(f).connect(g).connect(ac.destination);o.start(t0);o.stop(t0+.18)})}catch(e){}}
  const mv=e=>{const r=el.getBoundingClientRect();mouse={x:(e.clientX-r.left)/r.width*2-1,y:-((e.clientY-r.top)/r.height*2-1)}};
  const sai=()=>{mouse=null};
  const clique=e=>{if(e.target.closest("button,a"))return;mv(e);ptr.set(mouse.x,mouse.y);ray.setFromCamera(ptr,cam);
    const hit=ray.intersectObjects(alvos,true)[0],g=hit?achar(hit.object):null;if(g)acionar(g)};
  el.addEventListener("pointermove",mv);el.addEventListener("pointerleave",sai);el.addEventListener("click",clique);
  const olharAtual=new T.Vector3();

  /* Laço */
  let t=0,ultimo=performance.now(),raf=0,vivo=true,naTela=true,q=0;
  function quadro(agora){
    const dt=Math.max(0,Math.min(.05,(agora-ultimo)/1000));ultimo=agora;t+=dt;q++;
    [px,py,dolly,pixel].forEach(m=>m.passo(dt));
    if(!fixo){px.alvo=mouse&&!indo?mouse.x:0;py.alvo=mouse&&!indo?mouse.y:0}
    if(indo){const p=Mola.t.clamp((t-indo.t0)/.85),e=Mola.t.io(p);cam.position.lerpVectors(indo.de,indo.para,e);olharAtual.lerpVectors(indo.olhar0,indo.c,Math.min(1,e*1.4));pixel.alvo=p>.5?18:1}
    else{cam.position.set(base.x+px.x*.55+dolly.x*2.2,base.y+py.x*.3+dolly.x*1.1,base.z+dolly.x*3.4);olharAtual.set(olhar.x+px.x*.25,olhar.y+py.x*.12,olhar.z)}
    cam.lookAt(olharAtual);
    /* Hover a cada 2 quadros; a etiqueta sob o ponteiro tem prioridade */
    if(q%2===0&&!indo){let novo=fixo;if(!novo&&mouse){ptr.set(mouse.x,mouse.y);ray.setFromCamera(ptr,cam);const hit=ray.intersectObjects(alvos,true)[0];novo=hit?achar(hit.object):null}
      if(novo!==foco){foco=novo;el.classList.toggle("aponta",!!foco);sel.classList.toggle("vis",!!foco);tag.classList.toggle("vis",!!foco);if(foco)tag.textContent=rotulo(foco)}}
    if(foco){const h=casco(foco);poli.setAttribute("points",h.map(q=>q.map(n=>n.toFixed(1)).join(",")).join(" "));
      let cx=0,cy=0;h.forEach(q=>{cx+=q[0];cy+=q[1]});cx/=h.length;cy/=h.length;tag.style.transform=`translate(${Math.max(70,Math.min(W-70,cx))}px,${Math.max(90,Math.min(H-70,cy))}px)`}
    posPinos();
    Mo.anima(t,dt,{mx:mouse?mouse.x:null,foco:foco?foco.userData.nome:null,quadro:q});
    /* Varredura entre os modos */
    const pt=Mola.t.clamp((t-tTroca)/1.5),varrendo=pt>0&&pt<1;
    U.frente.value=pt<=0?-.1:Mola.t.io(pt)*1.2-.08;U.de.value=de;U.para.value=para;U.t.value=t;U.pix.value=pixel.x;
    const precisaA=varrendo||para===0||pt<=0&&de===0,precisaB=varrendo||para===1||pt<=0&&de===1;
    if(precisaA){cam.layers.set(0);cam.layers.enable(2);ren.setRenderTarget(A);ren.render(cena,cam)}
    if(precisaB){const sa=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;const bg=cena.background,fg=cena.fog;cena.background=null;cena.fog=null;
      ren.setRenderTarget(B);ren.setClearColor("#020203");ren.clear();cam.layers.set(0);cena.overrideMaterial=oclusor;ren.render(cena,cam);
      cena.overrideMaterial=null;ren.autoClear=false;cam.layers.set(1);ren.render(cena,cam);ren.autoClear=true;cena.background=bg;cena.fog=fg;ren.shadowMap.autoUpdate=sa}
    ren.setRenderTarget(null);ren.render(cenaPos,camPos);
    raf=requestAnimationFrame(quadro);
  }
  const ligar=()=>{if(!raf&&vivo&&naTela&&!document.hidden){ultimo=performance.now();raf=requestAnimationFrame(quadro)}};
  const desligar=()=>{cancelAnimationFrame(raf);raf=0};
  const vis=()=>document.hidden?desligar():ligar();
  const io=new IntersectionObserver(([e])=>{naTela=e.isIntersecting;naTela?ligar():desligar()});io.observe(el);
  document.addEventListener("visibilitychange",vis);
  /* Movimento reduzido: um quadro parado já no modo Humano */
  if(Mola.reduzir()){pixel.fixar(1);dolly.fixar(0);tTroca=-9;de=para=0;t=4;quadro(performance.now());desligar();naTela=false}
  else ligar();
  function parar(){vivo=false;desligar();io.disconnect();ro.disconnect();document.removeEventListener("visibilitychange",vis);
    cena.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{x.map&&x.map.dispose();x.dispose()})});
    A.dispose();B.dispose();ren.dispose();cv.remove()}
  return{modo,parar};
}
window.acervoEstudio3D={iniciar};
})();
