/* ---------- Estúdio 3D: renderização e interação ----------
   - Renderiza a cena (estudio-modelos.js) em HDR e 448 linhas, sem suavização (a cara de PS2 vem de estudio-ps2.js).
   - O quadro final (brilho, cor em 15 bits com pontilhado, grão, pixelização da entrada) é montado em estudio-pos.js.
   - Hover: seleção hachurada em volta do objeto com o destino; clique voa até ele e abre a seção (a Amora ganha carinho).
   API: window.acervoEstudio3D.iniciar(el, THREE) -> {parar(), pronto} */
(()=>{

function iniciar(el,T){
  const Mo=window.acervoEstudioModelos.montar(T),{cena,alvos}=Mo;
  const ren=new T.WebGLRenderer({antialias:false,powerPreference:"high-performance"});
  const PS=window.acervoPS2.P;
  ren.shadowMap.enabled=true;ren.shadowMap.type=T.BasicShadowMap;ren.setClearColor("#060608");
  ren.info.autoReset=false;const cv=ren.domElement;cv.className="st-tela";el.prepend(cv);
  const cam=new T.PerspectiveCamera(38,1,.1,60);
  const Pos=window.acervoEstudioPos.criar(T,ren,PS),{A,U}=Pos;

  /* Tamanho: acompanha o painel; pixel ratio limitado para manter 60 quadros */
  let W=1,H=1,nivel=0;const base=new T.Vector3(),olhar=new T.Vector3(),NIVEIS=[1,.84,.7,.58];
  const medir=()=>{W=el.clientWidth;H=el.clientHeight;const pr=Math.min(1.25,devicePixelRatio||1)*NIVEIS[nivel];ren.setPixelRatio(pr);ren.setSize(W,H,false);
    cv.style.width=W+"px";cv.style.height=H+"px";/* A cena é desenhada em 448 linhas e esticada; só o quadro final sai na resolução da tela */
    const hi=Math.min(Math.round(H*pr),PS.linhas);Pos.medir(Math.max(2,Math.round(hi*W/H)),hi,Math.round(W*pr),Math.round(H*pr));
    const asp=W/H;cam.aspect=asp;cam.fov=asp<.9?62:asp<1.3?54:50;cam.updateProjectionMatrix();
    /* Tela em pé: a câmera procura o Diego e a Amora */
    if(asp<.9){base.set(-.9,1.7,6.9);olhar.set(-3.1,1.6,-.6)}else{base.set(2.2,1.45,6.3);olhar.set(-1.2,2.05,-2.2)}};
  const ro=new ResizeObserver(medir);ro.observe(el);medir();

  /* Câmera: entra de longe e encosta; o ponteiro dá paralaxe com mola */
  // base e olhar são definidos em medir()
  const px=Mola.criar(0,"soft"),py=Mola.criar(0,"soft"),dolly=Mola.criar(1,[40,14]);dolly.alvo=0;
  /* Entrada: a imagem chega em blocos grandes e afina até o pixel */
  const pixel=Mola.criar(26,[70,16]);pixel.alvo=1;

  /* Hover, etiquetas e clique */
  const ray=new T.Raycaster(),ptr=new T.Vector2(),sel=el.querySelector(".st-sel"),tag=el.querySelector(".st-tag");
  let foco=null,fixo=null,mouse=null,indo=null;const caixas=new Map();
  const sx=Mola.criar(0,"settle"),sy=Mola.criar(0,"settle"),sw=Mola.criar(0,"settle"),sh=Mola.criar(0,"settle");
  const achar=o=>{while(o&&!alvos.includes(o))o=o.parent;return o};
  /* Caixa de cada alvo: calculada uma vez; a do Diego e a da Amora (que se mexem) é refeita a cada 12 quadros */
  const caixa=g=>{let c=caixas.get(g);if(!c){c={b:new T.Box3(),q:-99};caixas.set(g,c)}if(c.q<0||(g.userData.rota===null||g.userData.nome==="Diego")&&q-c.q>12){c.b.setFromObject(g);c.q=q}return c.b};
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
  const rotulo=g=>g.userData.nome==="Amora"?"[Brincar com a Amora]":g.userData.nome==="Diego"?"[Interagir com Diego]":`[Abrir ${g.userData.rota==="#sobre"?"Sobre":g.userData.nome}]`;
  /* O rótulo não pode cair atrás do título: mede o bloco de texto (direita e pé) a cada troca de foco e o rótulo desce para baixo dele */
  let zona={r:0,b:0};
  const medirTitulo=()=>{const o=el.getBoundingClientRect();let r=0,b=0;el.querySelectorAll(".st-titulo b,.st-titulo i,.st-lede").forEach(n=>{const c=n.getBoundingClientRect();r=Math.max(r,c.right-o.left);b=Math.max(b,c.bottom-o.top)});zona={r,b}};
  /* Número de cada seção na mesma ordem do trilho e da barra lateral */
  const NUM={};ROUTES.filter(([id])=>!["inicio","sobre"].includes(id)).forEach(([id],i)=>NUM["#"+id]=String(i+1).padStart(2,"0"));
  const caixaPinos=document.createElement("div");caixaPinos.className="st-pinos";el.appendChild(caixaPinos);
  const pinos=alvos.filter(g=>NUM[g.userData.rota]).map(g=>{const b=document.createElement("button");b.type="button";b.className="st-pino";const n=NUM[g.userData.rota];
    b.innerHTML=`<i></i><span>${n} ${g.userData.nome}</span>`;b.setAttribute("aria-label",g.userData.rota?`Abrir ${g.userData.nome}`:g.userData.desc);
    b.addEventListener("pointerenter",()=>{fixo=g;px.fixar(px.x);py.fixar(py.x)});b.addEventListener("pointerleave",()=>{fixo=null});b.addEventListener("focus",()=>{fixo=g});b.addEventListener("blur",()=>{fixo=null});
    b.addEventListener("click",e=>{e.stopPropagation();acionar(g)});caixaPinos.appendChild(b);return{g,b}});
  const v3=new T.Vector3();
  const posPinos=()=>pinos.forEach(({g,b})=>{if(g===fixo){b.classList.add("on");return}const bx=caixa(g);v3.set((bx.min.x+bx.max.x)/2,bx.max.y-bx.min.y>2.5?(bx.min.y+bx.max.y)/2:bx.max.y+.08,(bx.min.z+bx.max.z)/2).project(cam);
    const X=(v3.x+1)/2*W,Y=(1-v3.y)/2*H,ok=v3.z<1&&X>14&&X<W-14&&Y>70&&Y<H-60,tr=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;
    if(b._tr!==tr){b._tr=tr;b.style.transform=tr;b.classList.toggle("esq",X>W*.6)}if(b.hidden===ok)b.hidden=!ok;const on=foco===g;if(b._on!==on){b._on=on;b.classList.toggle("on",on)}});
  /* Clique: voo da câmera até o objeto e passagem em pixels para a seção */
  function acionar(g){if(indo)return;
    if(g.userData.nome==="Amora"){const tr=Mo.afagar(t);if(tr)festa(g,tr);return}
    if(g.userData.nome==="Diego"){Mo.bolinhas(t);return}
    const rota=g.userData.rota;if(!rota)return;
    if(Mola.reduzir()||!window.acervoPassagem){location.hash=rota;return}
    const b=caixa(g),c=b.getCenter(new T.Vector3()),tam=b.getSize(new T.Vector3()).length(),dir=cam.position.clone().sub(c).normalize();
    indo={t0:t,de:cam.position.clone(),para:c.clone().add(dir.multiplyScalar(Math.max(1.3,tam*1.05))),olhar0:olharAtual.clone(),c};
    el.classList.add("indo");setTimeout(()=>acervoPassagem.ir(rota,g.userData.nome,NUM[rota]||""),380)}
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
  let mexeu=false;const mv=e=>{const r=el.getBoundingClientRect();mouse={x:(e.clientX-r.left)/r.width*2-1,y:-((e.clientY-r.top)/r.height*2-1)};mexeu=true};
  /* Raio: primeiro contra as caixas dos alvos (barato), depois só contra a geometria dos que a caixa acertou */
  const mirar=()=>{ptr.set(mouse.x,mouse.y);ray.setFromCamera(ptr,cam);const cand=alvos.filter(g=>ray.ray.intersectsBox(caixa(g)));const hit=cand.length?ray.intersectObjects(cand,true)[0]:null;return hit?achar(hit.object):null};
  const sai=()=>{mouse=null};
  const clique=e=>{if(e.target.closest("button,a"))return;mv(e);const g=mirar();if(g)acionar(g)};
  el.addEventListener("pointermove",mv);el.addEventListener("pointerleave",sai);el.addEventListener("click",clique);
  const olharAtual=new T.Vector3();

  /* Celular: inclinar o aparelho mexe a câmera, como o papel de parede com perspectiva do iPhone. A inclinação conta a partir de
     uma posição de repouso que acompanha devagar o jeito de segurar (uns 4 s), então a cena sempre volta ao centro.
     No iPhone o navegador só entrega o sensor depois de um toque e de o usuário aceitar o aviso do sistema. */
  const toque=matchMedia("(pointer:coarse)").matches,AMP=toque?1.9:1;let giro=null,rep=null;
  const orient=e=>{if(e.gamma==null||e.beta==null)return;const a=(screen.orientation&&screen.orientation.angle)||0;let x=e.gamma,y=e.beta;
    if(a===90){x=e.beta;y=-e.gamma}else if(a===270||a===-90){x=-e.beta;y=e.gamma}
    if(!rep)rep={x,y};rep.x+=(x-rep.x)*.004;rep.y+=(y-rep.y)*.004;
    giro={x:Math.max(-1,Math.min(1,(x-rep.x)/16)),y:Math.max(-1,Math.min(1,(rep.y-y)/16))}};
  const ligarGiro=()=>addEventListener("deviceorientation",orient);
  const pedirGiro=()=>{DeviceOrientationEvent.requestPermission().then(r=>{if(r==="granted")ligarGiro()}).catch(()=>{})};
  if(toque&&window.DeviceOrientationEvent&&!Mola.reduzir()){
    if(typeof DeviceOrientationEvent.requestPermission==="function")document.addEventListener("click",pedirGiro,{once:true,capture:true});else ligarGiro()}

  /* Regulador de qualidade: mede o tempo real dos quadros em janelas de 30; se a máquina não dá conta (média acima de 21 ms,
     menos de 48 quadros por segundo), desce um degrau de resolução interna do 3D. O degrau fica guardado por um dia, para a
     próxima visita já abrir fluida; no dia seguinte tenta um degrau acima de novo. */
  const CHAVE="st-nivel";let guardado=null;try{guardado=JSON.parse(localStorage.getItem(CHAVE)||"null")}catch(e){}
  if(guardado&&guardado.n>=0)nivel=Math.min(NIVEIS.length-1,Date.now()-guardado.q<864e5?guardado.n:Math.max(0,guardado.n-1));
  else{/* Primeira visita: placa de vídeo integrada (Intel, e as de celular mais simples) já começa um degrau abaixo */
    try{const gl=ren.getContext(),ex=gl.getExtension("WEBGL_debug_renderer_info"),nome=ex?gl.getParameter(ex.UNMASKED_RENDERER_WEBGL):"";if(/Intel|Mali|PowerVR|SwiftShader|llvmpipe/i.test(nome)&&!/Arc/i.test(nome))nivel=1}catch(e){}}
  if(nivel)medir();
  let jan=0,soma=0,folga=0;
  const regular=bruto=>{if(t<2.5||indo||bruto>250||folga-->0)return;soma+=bruto;if(++jan<30)return;const media=soma/jan;jan=soma=0;
    if(media>21&&nivel<NIVEIS.length-1){/* Pula direto para o degrau que caberia em ~17 ms (o custo cai mais ou menos com o número de pixels): uma troca só, sem escadinha */
      const de=NIVEIS[nivel];do nivel++;while(nivel<NIVEIS.length-1&&(NIVEIS[nivel]/de)**2>17/media);folga=20;medir();try{localStorage.setItem(CHAVE,JSON.stringify({n:nivel,q:Date.now()}))}catch(e){}}};

  /* Laço */
  let t=0,ultimo=performance.now(),raf=0,vivo=true,naTela=true,q=0;
  Mo.sombras.forEach(({luz})=>{luz.shadow.autoUpdate=false});
  let aquecendo=false;
  function quadro(agora){
    const bruto=agora-ultimo,dt=Math.max(0,Math.min(.05,bruto/1000));ultimo=agora;t+=dt;q++;regular(bruto);
    ren.info.reset();[px,py,dolly,pixel].forEach(m=>m.passo(dt));
    if(!fixo){const m=indo?null:toque&&giro?giro:mouse;px.alvo=m?m.x:0;py.alvo=m?m.y:0}
    if(indo){const p=Mola.t.clamp((t-indo.t0)/.85),e=Mola.t.io(p);cam.position.lerpVectors(indo.de,indo.para,e);olharAtual.lerpVectors(indo.olhar0,indo.c,Math.min(1,e*1.4));pixel.alvo=p>.5?18:1}
    else{/* Parada: a câmera respira devagar, como na mão */
      cam.position.set(base.x+px.x*.55*AMP+dolly.x*2.2+Math.sin(t*.21)*.09,base.y+py.x*.3*AMP+dolly.x*1.1+Math.sin(t*.17+1)*.04,base.z+dolly.x*3.4);olharAtual.set(olhar.x+px.x*.25*AMP,olhar.y+py.x*.12*AMP,olhar.z)}
    cam.lookAt(olharAtual);
    /* Hover: só quando o ponteiro se mexe (e uma conferida a cada 10 quadros); a etiqueta sob o ponteiro tem prioridade */
    if((mexeu&&q%2===0||q%10===0)&&!indo){mexeu=false;let novo=fixo;if(!novo&&mouse)novo=mirar();
      if(novo!==foco){foco=novo;el.classList.toggle("aponta",!!foco);sel.classList.toggle("vis",!!foco);tag.classList.toggle("vis",!!foco);if(foco){tag.textContent=rotulo(foco);medirTitulo()}}}
    if(foco){const h=casco(foco),pts=h.map(q=>q.map(n=>n.toFixed(1)).join(",")).join(" ");if(pts!==poli._p){poli._p=pts;poli.setAttribute("points",pts)}
      let cx=0,cy=0;h.forEach(q=>{cx+=q[0];cy+=q[1]});cx/=h.length;cy/=h.length;const tx=Math.max(70,Math.min(W-70,cx));let ty=Math.max(90,Math.min(H-70,cy));if(tx-95<zona.r&&ty-18<zona.b)ty=Math.min(H-70,zona.b+26);
      tag.style.transform=`translate(${tx}px,${ty}px)`}
    posPinos();
    Mo.anima(t,dt,{mx:mouse?mouse.x:null,foco:foco?foco.userData.nome:null,quadro:q});
    U.t.value=t;U.pix.value=pixel.x;
    /* Sombras: a luz principal (a única que faz sombra) refaz a sombra a cada 3 quadros; o que se mexe na cena é lento, não dá para notar */
    Mo.sombras.forEach(({luz,cada},i)=>{luz.shadow.needsUpdate=q<12||(q+i*7)%(cada*(nivel>1?2:1))===0});
    cam.layers.set(0);cam.layers.enable(2);ren.setRenderTarget(A);ren.render(cena,cam);
    Pos.brilho();Pos.final();
    if(!aquecendo)raf=requestAnimationFrame(quadro);
  }
  const ligar=()=>{if(!raf&&vivo&&naTela&&!document.hidden){ultimo=performance.now();raf=requestAnimationFrame(quadro)}};
  const desligar=()=>{cancelAnimationFrame(raf);raf=0};
  const vis=()=>document.hidden?desligar():ligar();
  const io=new IntersectionObserver(([e])=>{naTela=e.intersectionRatio>.12;naTela?ligar():desligar()},{threshold:[0,.12,.2]});io.observe(el);
  document.addEventListener("visibilitychange",vis);
  let pronto=Promise.resolve();
  /* Movimento reduzido: um quadro parado */
  if(Mola.reduzir()){pixel.fixar(1);dolly.fixar(0);t=4;quadro(performance.now());desligar();naTela=false}
  else{
    /* Preparo: os programas de luz e sombra levam segundos para compilar em placas integradas. Compilam fora da thread principal
       (a janela de carregamento continua animando) e um quadro de aquecimento desenha tudo uma vez, sem recorte de câmera,
       para nada compilar no meio do uso. Só depois o laço começa. */
    const tudo=o=>{o.frustumCulled=false},recorte=o=>{o.frustumCulled=true};
    cam.layers.enableAll();cam.position.copy(base);cam.lookAt(olhar);
    ren.setRenderTarget(A);/* compila já na variante usada de verdade (desenho no alvo HDR), senão tudo compilaria duas vezes */
    pronto=ren.compileAsync(cena,cam).catch(()=>{}).then(()=>{if(!vivo)return;aquecendo=true;cena.traverse(tudo);quadro(performance.now());cena.traverse(recorte);aquecendo=false;t=0;q=0;ligar()});
  }
  function parar(){vivo=false;desligar();io.disconnect();ro.disconnect();document.removeEventListener("visibilitychange",vis);removeEventListener("deviceorientation",orient);document.removeEventListener("click",pedirGiro,{capture:true});
    cena.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{x.map&&x.map.dispose();x.dispose()})});
    Pos.descartar();ren.dispose();cv.remove()}
  iniciar.info=()=>({chamadas:ren.info.render.calls,triangulos:ren.info.render.triangles,geometrias:ren.info.memory.geometries,nivel,programas:ren.info.programs.length,larg:cv.width,alt:cv.height});
  iniciar.dep={ren,cena,A,Mo,Pos,medir,nivel:n=>{if(n!=null){nivel=n;folga=1e9;medir()}return nivel}};
  return{parar,pronto};
}
window.acervoEstudio3D={iniciar,dep:()=>iniciar.dep,info:()=>iniciar.info&&iniciar.info()};
})();
