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
  const rt=()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});
  const A=rt(),B=rt();
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:POS_V,fragmentShader:POS_F,depthTest:false,depthWrite:false,
    uniforms:{tA:{value:A.texture},tB:{value:B.texture},res:{value:new T.Vector2(1,1)},t:{value:0},pix:{value:26},frente:{value:-.1},de:{value:1},para:{value:1},expo:{value:1.45},po:{value:.8},corFaixa:{value:new T.Color("#F5C518")}}}));
  const cenaPos=new T.Scene();cenaPos.add(quad);const camPos=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const oclusor=new T.MeshBasicMaterial({color:"#000000",polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
  const U=quad.material.uniforms;

  /* Tamanho: acompanha o painel; pixel ratio limitado para manter 60 quadros */
  let W=1,H=1;const base=new T.Vector3(),olhar=new T.Vector3();
  const medir=()=>{W=el.clientWidth;H=el.clientHeight;const pr=Math.min(1.5,devicePixelRatio||1);ren.setPixelRatio(pr);ren.setSize(W,H,false);
    cv.style.width=W+"px";cv.style.height=H+"px";A.setSize(W*pr,H*pr);B.setSize(W*pr,H*pr);U.res.value.set(W*pr,H*pr);
    const asp=W/H;cam.aspect=asp;cam.fov=asp<.9?62:asp<1.3?50:44;cam.updateProjectionMatrix();
    /* Tela em pé: a câmera procura o Diego e a Amora */
    if(asp<.9){base.set(.2,2.3,7.4);olhar.set(-2.7,1.2,-.2)}else{base.set(3.6,2.35,8.4);olhar.set(.1,1.65,-1.6)}};
  const ro=new ResizeObserver(medir);ro.observe(el);medir();

  /* Câmera: entra de longe e encosta; o ponteiro dá paralaxe com mola */
  // base e olhar são definidos em medir()
  const px=Mola.criar(0,"soft"),py=Mola.criar(0,"soft"),dolly=Mola.criar(1,[40,14]);dolly.alvo=0;
  /* Estado das transições entre Humano e Máquina */
  let modoAtual="maquina",tTroca=1.3,de=1,para=0,pixel=Mola.criar(26,[70,16]);pixel.alvo=1;
  function modo(m){if(m===modoAtual&&tTroca<0)return;de=modoAtual==="maquina"?1:0;para=m==="maquina"?1:0;modoAtual=m;tTroca=t}
  modoAtual="humano";de=1;para=0;tTroca=1.3;

  /* Hover e clique */
  const ray=new T.Raycaster(),ptr=new T.Vector2(),sel=el.querySelector(".st-sel"),tag=el.querySelector(".st-tag");
  let foco=null,mouse=null,dentro=false;const caixas=new Map();
  const sx=Mola.criar(0,"settle"),sy=Mola.criar(0,"settle"),sw=Mola.criar(0,"settle"),sh=Mola.criar(0,"settle");
  const achar=o=>{while(o&&!alvos.includes(o))o=o.parent;return o};
  const projetar=g=>{let b=caixas.get(g);if(!b||g.userData.nome==="Amora"||g.userData.nome==="Diego"){b=new T.Box3().setFromObject(g);caixas.set(g,b)}
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const v=new T.Vector3();
    for(let i=0;i<8;i++){v.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).project(cam);const X=(v.x+1)/2*W,Y=(1-v.y)/2*H;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
    return[Math.max(6,x0),Math.max(28,y0),Math.min(W-6,x1),Math.min(H-6,y1)]};
  const mv=e=>{const r=el.getBoundingClientRect();mouse={x:(e.clientX-r.left)/r.width*2-1,y:-((e.clientY-r.top)/r.height*2-1)};dentro=true};
  const sai=()=>{mouse=null;dentro=false};
  /* O clique procura o objeto no ponto clicado (não depende do último hover) */
  const clique=e=>{if(e.target.closest("button,a"))return;mv(e);ptr.set(mouse.x,mouse.y);ray.setFromCamera(ptr,cam);
    const hit=ray.intersectObjects(alvos,true)[0],g=hit?achar(hit.object):null;if(!g)return;
    if(g.userData.nome==="Amora"){Mo.afagar(t);try{window.acervoSom&&acervoSom.tocar("sucesso")}catch(err){}return}
    if(g.userData.rota)location.hash=g.userData.rota};
  el.addEventListener("pointermove",mv);el.addEventListener("pointerleave",sai);el.addEventListener("click",clique);

  /* Laço */
  let t=0,ultimo=performance.now(),raf=0,vivo=true,naTela=true,q=0;
  function quadro(agora){
    const dt=Math.max(0,Math.min(.05,(agora-ultimo)/1000));ultimo=agora;t+=dt;q++;
    [px,py,dolly,pixel,sx,sy,sw,sh].forEach(m=>m.passo(dt));
    px.alvo=mouse?mouse.x:0;py.alvo=mouse?mouse.y:0;
    cam.position.set(base.x+px.x*.55+dolly.x*2.2,base.y+py.x*.3+dolly.x*1.1,base.z+dolly.x*3.4);cam.lookAt(olhar.x+px.x*.25,olhar.y+py.x*.12,olhar.z);
    /* Hover a cada 2 quadros */
    if(q%2===0){let novo=null;if(mouse){ptr.set(mouse.x,mouse.y);ray.setFromCamera(ptr,cam);const hit=ray.intersectObjects(alvos,true)[0];novo=hit?achar(hit.object):null}
      if(novo!==foco){foco=novo;el.classList.toggle("aponta",!!foco);
        if(foco){const[x0,y0,x1,y1]=projetar(foco);if(sel.hidden){sx.fixar(x0);sy.fixar(y0);sw.fixar(x1-x0);sh.fixar(y1-y0)}sel.hidden=false;
          tag.innerHTML=`<b>${foco.userData.nome}</b> ${foco.userData.desc}`}else sel.hidden=true}}
    if(foco){const[x0,y0,x1,y1]=projetar(foco);sx.alvo=x0;sy.alvo=y0;sw.alvo=x1-x0;sh.alvo=y1-y0;
      sel.style.transform=`translate(${sx.x}px,${sy.x}px)`;sel.style.width=Math.max(10,sw.x)+"px";sel.style.height=Math.max(10,sh.x)+"px"}
    const pAmora=alvos.find(a=>a.userData.nome==="Amora");
    Mo.anima(t,dt,{mx:mouse?mouse.x:null,perto:foco===pAmora,quadro:q});
    /* Varredura entre os modos */
    const pt=Mola.t.clamp((t-tTroca)/1.5),varrendo=pt>0&&pt<1;
    U.frente.value=pt<=0?-.1:Mola.t.io(pt)*1.2-.08;U.de.value=de;U.para.value=para;U.t.value=t;U.pix.value=pixel.x;
    const precisaA=varrendo||para===0||pt<=0&&de===0,precisaB=varrendo||para===1||pt<=0&&de===1;
    if(precisaA){cam.layers.set(0);ren.setRenderTarget(A);ren.render(cena,cam)}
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
