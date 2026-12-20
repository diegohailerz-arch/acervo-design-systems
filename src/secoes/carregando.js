/* ---------- Tela de início no estilo de console dos anos 2000 (navegador de cartão de memória + "aperte Start") ----------
   Um cartão de memória cinza, com a etiqueta ACERVO, gira num palco verde enquanto os dados carregam. Quando tudo está pronto,
   a barra dá lugar a "APERTE START" piscando: a tela só sai com um clique, toque, tecla ou botão de controle (Gamepad API);
   na saída o cartão sobe girando e o fundo se desfaz em blocos, do centro para as bordas, mostrando o estúdio.
   O cartão é desenhado por um rasterizador próprio, em 224 x 168 pixels, sem Three.js (que ainda está chegando nessa hora):
   caixa de 6 faces, vértices presos à grade de pixels, textura afim, luz por face e cor em 15 bits com pontilhado de Bayer.
   As texturas são desenhadas em canvas (mesmo desenho do objeto `cartao` do kit de objetos).
   Em navegador automatizado (navigator.webdriver, caso do scripts/fluidez.cjs) o Start é apertado sozinho.
   API: window.acervoCarregando.abrir(), .progresso(0..1, texto), .fechar() -> Promise (resolve depois do Start). Prefixo ld- */
(()=>{
let el=null,raf=0,mostra=0,alvo=0,t0=0,estado=0,apertar=null; /* estado: 0 lendo, 1 esperando o Start, 2 saindo */
const W=224,H=168,MINIMO=1600,BLOCOS=16;
const CZ="#b4b7c2",ES="#7d808c",P2="#15151c",PAPEL="#f4f1e6",ROSA="#ff3d9a";
/* Pontilhado de Bayer 4x4: leva um canal de 8 bits para 5 bits (15 bits de cor, como nos consoles da época) */
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const q5=(v,x,y)=>{const q=Math.floor(v*31/255+B4[(y&3)<<2|x&3]/16);return(q>31?31:q<0?0:q)*255/31|0};
const rgb=(r,g,b,x,y)=>(255<<24|q5(b,x,y)<<16|q5(g,x,y)<<8|q5(r,x,y))>>>0;

/* Textura: desenha num canvas e guarda os pixels */
function tex(w,h,fn){const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d",{willReadFrequently:true});fn(g,w,h);return{w,h,d:g.getImageData(0,0,w,h).data}}
const texto=(g,s,x,y,px,peso="900")=>{g.fillStyle=P2;g.font=`${peso} ${px}px 'Arial Black',Impact,sans-serif`;g.textAlign="center";g.fillText(s,x,y)};
function texturas(){
  const frente=tex(64,96,(g,w,h)=>{g.fillStyle=CZ;g.fillRect(0,0,w,h);g.fillStyle=ES;g.fillRect(0,0,w,14);g.fillStyle=P2;for(let x=6;x<w-4;x+=7)g.fillRect(x,3,4,8);
    g.fillStyle=PAPEL;g.fillRect(6,22,w-12,44);g.fillStyle=ROSA;g.fillRect(6,22,w-12,6);texto(g,"ACERVO",w/2,44,13);texto(g,"1373 BLOCOS",w/2,57,8,"bold");
    g.fillStyle=ES;for(let y=74;y<92;y+=4)g.fillRect(10,y,w-20,2)});
  const verso=tex(64,96,(g,w,h)=>{g.fillStyle=CZ;g.fillRect(0,0,w,h);g.fillStyle=ES;g.fillRect(0,0,w,14);g.fillRect(8,30,w-16,2);g.fillRect(8,36,w-16,2);
    g.fillRect(8,76,20,12);g.fillStyle=CZ;g.fillRect(10,78,16,8);g.fillStyle=P2;g.fillRect(48,80,6,6);g.fillStyle=CZ;g.fillRect(50,82,2,2)});
  const lado=tex(4,4,(g,w,h)=>{g.fillStyle=ES;g.fillRect(0,0,w,h)});
  const topo=tex(32,4,(g,w,h)=>{g.fillStyle=ES;g.fillRect(0,0,w,h);g.fillStyle=P2;for(let x=3;x<w-2;x+=4)g.fillRect(x,1,2,2)});
  const base=tex(4,4,(g,w,h)=>{g.fillStyle=ES;g.fillRect(0,0,w,h)});
  return{frente,verso,lado,topo,base};
}
/* Caixa do cartão: cada face tem 4 cantos (em cima à esquerda, em cima à direita, embaixo à direita, embaixo à esquerda,
   vistos de fora), a normal e a textura */
function faces(T){const x=.475,y=.71,z=.1;return[
  {c:[[-x,y,z],[x,y,z],[x,-y,z],[-x,-y,z]],n:[0,0,1],t:T.frente},
  {c:[[x,y,-z],[-x,y,-z],[-x,-y,-z],[x,-y,-z]],n:[0,0,-1],t:T.verso},
  {c:[[x,y,z],[x,y,-z],[x,-y,-z],[x,-y,z]],n:[1,0,0],t:T.lado},
  {c:[[-x,y,-z],[-x,y,z],[-x,-y,z],[-x,-y,-z]],n:[-1,0,0],t:T.lado},
  {c:[[-x,y,-z],[x,y,-z],[x,y,z],[-x,y,z]],n:[0,1,0],t:T.topo},
  {c:[[-x,-y,z],[x,-y,z],[x,-y,-z],[-x,-y,-z]],n:[0,-1,0],t:T.base}]}

function palco(g){
  const im=g.createImageData(W,H),px=new Uint32Array(im.data.buffer),fundo=new Uint32Array(W*H),F=faces(texturas());
  const CX=W/2,CY=H*.46,FOCO=352,DIST=4.2,LUZ=[.42,.74,.52],SOMBRA=rgb(4,40,12,0,0);
  /* Fundo: verde que cai para as bordas, com uma grade fina; já sai pontilhado */
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x-CX)/(W/2),dy=(y-CY)/(H/2),k=Math.max(0,1-Math.hypot(dx,dy*1.05)/1.28),k2=k*k,
    linha=(x%14===6||y%14===0)?6+26*k:0;fundo[y*W+x]=rgb(6+84*k2*k+linha*.5,22+226*Math.pow(k,1.25)+linha,8+52*k2+linha*.4,x,y)}
  const P=[[0,0],[0,0],[0,0],[0,0]];
  /* Triângulo com textura afim (sem correção de perspectiva, de propósito) */
  const tri=(x0,y0,u0,v0,x1,y1,u1,v1,x2,y2,u2,v2,t,l)=>{
    let A=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(!A)return;
    const xa=Math.max(0,Math.min(x0,x1,x2)),xb=Math.min(W-1,Math.max(x0,x1,x2)),ya=Math.max(0,Math.min(y0,y1,y2)),yb=Math.min(H-1,Math.max(y0,y1,y2)),d=t.d,tw=t.w,th=t.h;
    for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){const fx=x+.5,fy=y+.5,
      w0=((x1-fx)*(y2-fy)-(x2-fx)*(y1-fy))/A,w1=((x2-fx)*(y0-fy)-(x0-fx)*(y2-fy))/A,w2=1-w0-w1;if(w0<0||w1<0||w2<0)continue;
      const tu=Math.min(tw-1,Math.max(0,(w0*u0+w1*u1+w2*u2)*tw|0)),tv=Math.min(th-1,Math.max(0,(w0*v0+w1*v1+w2*v2)*th|0)),i=(tv*tw+tu)*4;
      px[y*W+x]=rgb(Math.min(255,d[i]*l),Math.min(255,d[i+1]*l),Math.min(255,d[i+2]*l),x,y)}};
  /* ang = giro em torno do eixo vertical; sobe e brilho só mexem na saída */
  return(ang,t,sobe,brilho)=>{
    px.set(fundo);
    const ca=Math.cos(ang),sa=Math.sin(ang),INC=-.1,ci=Math.cos(INC),si=Math.sin(INC),VISTA=.3,cv=Math.cos(VISTA),sv=Math.sin(VISTA),
      alto=Math.sin(t*1.7)*.035+sobe*sobe*2.6,escala=1+sobe*.5;
    /* inclina o cartão, gira e olha um pouco de cima */
    const gira=(p,o)=>{const x1=p[0]*ci-p[1]*si,y1=p[0]*si+p[1]*ci,x2=x1*ca+p[2]*sa,z2=-x1*sa+p[2]*ca;o[0]=x2;o[1]=y1*cv-z2*sv;o[2]=y1*sv+z2*cv;return o};
    /* sombra pontilhada no chão: estreita quando o cartão fica de lado e some conforme ele sobe */
    const rx=(.475*Math.abs(ca)+.1*Math.abs(sa)+.2)*FOCO/DIST*(1-sobe*.6),ry=7*(1-sobe*.6),sy=Math.round(CY+74);
    if(rx>2)for(let y=Math.max(0,Math.ceil(sy-ry));y<=Math.min(H-1,sy+ry);y++){const m=rx*Math.sqrt(Math.max(0,1-(y-sy)*(y-sy)/(ry*ry)));
      for(let x=Math.max(0,Math.ceil(CX-m));x<=Math.min(W-1,CX+m);x++)if((x+y)&1)px[y*W+x]=SOMBRA}
    const n=[0,0,0],v=[0,0,0];
    for(const f of F){gira(f.n,n);gira(f.c[0],v);
      /* só as faces viradas para a câmera (em 0, 0, DIST) */
      if(n[0]*v[0]+n[1]*(v[1]+alto)+n[2]*(v[2]-DIST)>=0)continue;
      for(let i=0;i<4;i++){gira(f.c[i],v);const z=DIST-v[2]*escala;P[i][0]=Math.round(CX+v[0]*escala*FOCO/z);P[i][1]=Math.round(CY-(v[1]*escala+alto)*FOCO/z)}
      const l=.42+.78*Math.max(0,n[0]*LUZ[0]+n[1]*LUZ[1]+n[2]*LUZ[2])+brilho;
      tri(P[0][0],P[0][1],0,0,P[1][0],P[1][1],1,0,P[2][0],P[2][1],1,1,f.t,l);tri(P[0][0],P[0][1],0,0,P[2][0],P[2][1],1,1,P[3][0],P[3][1],0,1,f.t,l)}
    g.putImageData(im,0,0)};
}

function abrir(){
  if(el)return;
  el=document.createElement("div");el.className="ld-fundo";
  el.innerHTML=`<div class="ld-tela">
    <div class="ld-topo"><span>Didi's archive &rsaquo; Cartão de memória</span><span>Entrada 1</span></div>
    <canvas class="ld-palco" width="${W}" height="${H}" role="img" aria-label="Cartão de memória cinza, com a etiqueta ACERVO, girando sobre um fundo verde"></canvas>
    <p class="ld-aviso">Lendo o cartão de memória</p>
    <p class="ld-nome">Didi&#39;s Design<br>Systems Archive</p>
    <div class="ld-vez">
      <div class="ld-carga"><div class="ld-status" role="status" aria-live="polite"><span class="ld-txt">Carregando sistemas.json</span><span class="ld-pct">0%</span></div>
        <div class="ld-barra" aria-hidden="true">${"<i></i>".repeat(BLOCOS)}</div></div>
      <div class="ld-inicio"><button class="ld-start" type="button" tabindex="-1">Aperte Start</button><small class="ld-dica">clique, toque ou aperte qualquer tecla</small></div>
    </div>
    <div class="ld-pe"><span>Não retire o cartão de memória nem desligue o console durante o carregamento.</span><span>Diego Hailer</span></div>
  </div>`;
  document.body.appendChild(el);t0=performance.now();mostra=0;alvo=0;estado=0;apertar=null;
  const desenha=palco(el.querySelector(".ld-palco").getContext("2d")),blocos=[...el.querySelectorAll(".ld-barra i")],pct=el.querySelector(".ld-pct");
  const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;let ang=.55,vel=1.5,sobe=0,ant=t0,feitos=-1;
  const passo=agora=>{const dt=Math.min(.05,(agora-ant)/1000);ant=agora;mostra+=(alvo-mostra)*.12;
    /* Depois do Start o cartão gira rápido, sobe e clareia */
    if(estado===2){vel+=(17-vel)*Math.min(1,dt*7);sobe=Math.min(1,sobe+dt*1.5)}
    if(!calmo||estado===2)ang+=vel*dt;
    desenha(ang,calmo?0:agora/1000,sobe,sobe*1.1);
    const n=Math.round(mostra*BLOCOS);if(n!==feitos){feitos=n;blocos.forEach((b,i)=>b.classList.toggle("on",i<n))}pct.textContent=Math.round(mostra*100)+"%";
    /* Botão de controle: qualquer um vale como Start */
    if(estado===1&&apertar&&navigator.getGamepads)for(const c of navigator.getGamepads())if(c&&c.buttons.some(b=>b.pressed)){apertar();break}
    raf=requestAnimationFrame(passo)};
  raf=requestAnimationFrame(passo);
}
function progresso(p,txt){if(!el)return;alvo=Math.max(alvo,Math.min(1,p));if(txt)el.querySelector(".ld-txt").textContent=txt}
/* Saída: o azul da tela se desfaz em blocos, do centro (onde o cartão estava) para as bordas, na ordem de Bayer, com uma
   borda amarela na frente; o estúdio aparece por trás. A Promise resolve no meio do caminho, para o título da página inicial
   começar a entrar enquanto os últimos blocos somem. */
const ordem=(x,y)=>{let v=0;for(let b=0;b<3;b++){const xb=x>>b&1,yb=y>>b&1;v=v<<2|(xb^yb)<<1|yb}return v};
function dissolver(e,ok){
  const fim=()=>{cancelAnimationFrame(raf);e.remove();if(el===e)el=null};
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){fim();return ok()}
  const CEL=innerWidth<700?16:24,cols=Math.ceil(innerWidth/CEL),lin=Math.ceil(innerHeight/CEL),DUR=680,BORDA=.035;
  const cs=getComputedStyle(e),noite=cs.getPropertyValue("--ld-noite").trim()||"#04051a",ouro=cs.getPropertyValue("--ld-ouro").trim()||"#ffd21a";
  const c=document.createElement("canvas");c.className="ld-po";c.width=cols;c.height=lin;c.style.width=cols*CEL+"px";c.style.height=lin*CEL+"px";
  const g=c.getContext("2d"),lim=new Float32Array(cols*lin),raio=Math.hypot(cols,lin)/2;
  for(let y=0;y<lin;y++)for(let x=0;x<cols;x++)lim[y*cols+x]=Math.hypot(x+.5-cols/2,y+.5-lin/2)/raio*.68+ordem(x&7,y&7)/64*.32;
  g.fillStyle=noite;g.fillRect(0,0,cols,lin);e.insertBefore(c,e.firstChild);e.classList.add("sai");
  const ini=performance.now();let avisou=false;
  const quadro=agora=>{const p=(agora-ini)/DUR*(1+BORDA);g.clearRect(0,0,cols,lin);
    for(let y=0;y<lin;y++)for(let x=0;x<cols;x++){const l=lim[y*cols+x];if(l>p){g.fillStyle=l<p+BORDA?ouro:noite;g.fillRect(x,y,1,1)}}
    if(!avisou&&p>=.4){avisou=true;ok()}
    if(p<1+BORDA)requestAnimationFrame(quadro);else{fim();if(!avisou)ok()}};
  requestAnimationFrame(quadro);
}
/* Mostra "Aperte Start" e espera a pessoa: clique ou toque em qualquer ponto, qualquer tecla (menos Tab e atalhos) ou botão de controle */
function esperar(e,ok){
  estado=1;e.classList.add("pronto");e.querySelector(".ld-aviso").textContent="Dados carregados";
  const botao=e.querySelector(".ld-start");botao.tabIndex=0;try{botao.focus({preventScroll:true})}catch(x){}
  const vai=ev=>{if(estado!==1)return;
    if(ev&&ev.type==="keydown"){if(ev.ctrlKey||ev.metaKey||ev.altKey||["Tab","Shift","Control","Alt","Meta","CapsLock"].includes(ev.key))return;ev.preventDefault();ev.stopPropagation()}
    estado=2;apertar=null;removeEventListener("keydown",vai,true);e.classList.add("foi");
    setTimeout(()=>dissolver(e,ok),480)};
  apertar=vai;addEventListener("keydown",vai,true);e.addEventListener("pointerdown",vai);botao.addEventListener("click",vai);
  if(navigator.webdriver)setTimeout(vai,500);
}
/* A barra termina de encher (no mínimo MINIMO ms de tela) e só então aparece o Start; a Promise resolve quando a tela sai */
function fechar(){return new Promise(ok=>{if(!el)return ok();const e=el,falta=Math.max(0,MINIMO-(performance.now()-t0));
  setTimeout(()=>{if(el!==e)return ok();progresso(1,"Pronto");setTimeout(()=>{if(el!==e)return ok();esperar(e,ok)},520)},falta)})}
window.acervoCarregando={abrir,progresso,fechar};
})();
