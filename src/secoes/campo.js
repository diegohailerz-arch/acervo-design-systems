/* ---------- Campo de pixels da página inicial (atrás do hero) ----------
   - Uma grade de quadradinhos em meio-tom que se revezam em atos (campo-atos.js), cada um uma homenagem a uma obra;
     a etiqueta no canto do hero diz o ato e a referência, com setas; clicar num espaço vazio passa para o próximo.
   - Perto do texto a arte se apaga para manter a leitura (máscara calculada a partir dos retângulos do título e do texto).
   - ARCHIVE se monta com pixels que saem da grade (mola soft) e foge do ponteiro de quem visita.
   - Diego e Lais pintam rastros de luz com as cores deles; o ponteiro de quem visita pinta com a cor do texto.
   - Cada clique abre uma onda; Publicar abre uma onda grande, solta confete de pixels e faz o ARCHIVE pular.
   API: window.acervoCampo.onda(elemento|{x,y}, força, cor), .publicar(elemento). Cores: 0 texto, 1 Diego, 2 Lais, 3 ok, 4 âmbar */
(()=>{
const G=14, NIV=8, DUR=9, TRANS=1.2;
let api=null;
window.acervoCampo={onda:(...a)=>api&&api.onda(...a),publicar:(...a)=>api&&api.publicar(...a)};

function campo(hero){
  const cv=document.createElement("canvas");cv.className="cp-tela";cv.setAttribute("aria-hidden","true");hero.prepend(cv);
  const ctx=cv.getContext("2d"), px=hero.querySelector("h1 .px"), [K,C]=Mola.PRESETS.soft;
  let W=0,H=0,dpr=1,cols=0,rows=0,ox=0,oy=0,trilha=new Float32Array(0),dono=new Uint8Array(0);
  let parts=[], palavra=null, cores=[], vivo=true, raf=0, ultimo=0, t=0, quadros=0, naTela=true, mouse=null;
  const ATOS=window.acervoAtos||[], o={i:0,c:0,dx:0,dy:0};
  let mascara=new Float32Array(0), ato=0, antigo=-1, tAto=0, tTroca=-9;
  /* Etiqueta de museu: número, nome e referência do ato, setas e barra de progresso */
  const etq=document.createElement("div");etq.className="cp-ato";
  etq.innerHTML=`<button class="cp-seta" data-d="-1" aria-label="Ato anterior">‹</button><span class="cp-num"></span><span class="cp-txt"></span><button class="cp-seta" data-d="1" aria-label="Próximo ato">›</button><i class="cp-barra"></i>`;
  if(ATOS.length)hero.append(etq);
  const rotular=()=>{const a=ATOS[ato];etq.querySelector(".cp-num").textContent=`${String(ato+1).padStart(2,"0")}/${String(ATOS.length).padStart(2,"0")}`;
    const tx=etq.querySelector(".cp-txt");tx.innerHTML=`<b>${a.nome}</b> · ${a.ref}`;tx.classList.remove("troca");void tx.offsetWidth;tx.classList.add("troca")};
  const ondas=[], confete=[], pintores=[{el:hero.querySelector(".pl-diego svg"),c:1,a:null},{el:hero.querySelector(".pl-lais svg"),c:2,a:null},{c:0,a:null}];

  const lerCores=()=>{const cs=getComputedStyle(hero),l=hero.querySelector(".pl-lais"),v=n=>cs.getPropertyValue(n).trim();
    cores=[v("--fg"),v("--accent"),(l&&getComputedStyle(l).getPropertyValue("--c").trim())||"#D946EF",v("--ok"),"#F59E0B"]};
  const rel=e=>{const h=hero.getBoundingClientRect(),r=e.getBoundingClientRect();return{x:r.left-h.left,y:r.top-h.top,w:r.width,h:r.height}};

  /* Tamanho do canvas e da grade; refaz os alvos do ARCHIVE */
  function medir(){
    W=hero.clientWidth;H=hero.clientHeight;dpr=Math.min(2,devicePixelRatio||1);
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+"px";cv.style.height=H+"px";
    cols=Math.floor(W/G)+1;rows=Math.floor(H/G)+1;ox=(W-(cols-1)*G)/2;oy=(H-(rows-1)*G)/2;
    trilha=new Float32Array(cols*rows);dono=new Uint8Array(cols*rows);mascarar();alvos();
  }
  /* Máscara de leitura: 1 longe do texto, cai até .14 em cima do título, do ARCHIVE, do texto e do Explorar */
  function mascarar(){
    const rs=[...hero.querySelectorAll("h1 .cp-w,h1 .px,.hero>p,.hero>.explore")].map(rel);
    mascara=new Float32Array(cols*rows);
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=ox+c*G,y=oy+r*G;let d=1e9;
      for(const b of rs){const dx=Math.max(b.x-x,0,x-b.x-b.w),dy=Math.max(b.y-y,0,y-b.y-b.h);d=Math.min(d,Math.hypot(dx,dy))}
      const m=Mola.t.clamp((d-4)/46);mascara[r*cols+c]=.14+.86*m*m}
  }
  function trocar(n){if(!ATOS.length)return;antigo=Mola.reduzir()?-1:ato;ato=(n+ATOS.length)%ATOS.length;tTroca=t;tAto=t;rotular();if(!raf)desenhar()}

  /* ARCHIVE: desenha o texto fora da tela com a mesma fonte e amostra os pixels acesos */
  function alvos(){
    if(!px||!document.fonts.check(`16px Silkscreen`))return;
    const rg=document.createRange();rg.selectNodeContents(px);const r=rg.getBoundingClientRect(),h=hero.getBoundingClientRect();
    if(!r.width)return;
    const cs=getComputedStyle(px),fs=parseFloat(cs.fontSize),passo=Math.max(3,fs/16);
    const oc=document.createElement("canvas");oc.width=Math.ceil(r.width)+2;oc.height=Math.ceil(r.height)+2;
    const o=oc.getContext("2d",{willReadFrequently:true});o.font=`${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    if("letterSpacing" in o)o.letterSpacing=cs.letterSpacing;
    const m=o.measureText(px.textContent),asc=m.fontBoundingBoxAscent||fs*.8,desc=m.fontBoundingBoxDescent||fs*.2;
    o.setTransform(r.width/m.width,0,0,1,0,0);o.fillText(px.textContent,0,asc*r.height/(asc+desc));
    const d=o.getImageData(0,0,oc.width,oc.height).data,novos=[];
    for(let y=passo/2;y<oc.height;y+=passo)for(let x=passo/2;x<oc.width;x+=passo)
      if(d[(Math.floor(y)*oc.width+Math.floor(x))*4+3]>128)novos.push([r.left-h.left+x,r.top-h.top+y]);
    if(!novos.length)return;
    palavra={x:r.left-h.left,w:r.width,s:passo*.86};
    if(parts.length===novos.length){parts.forEach((p,i)=>{p.tx=novos[i][0];p.ty=novos[i][1]});return}
    /* Primeira vez: cada pixel sai de um ponto da grade e chega da esquerda para a direita */
    parts=novos.map(([tx,ty])=>{const x=ox+G*Math.floor(Math.random()*cols),y=oy+G*Math.floor(rows*(.45+Math.random()*.55));
      return{x,y,vx:0,vy:0,tx,ty,d:.25+(tx-palavra.x)/palavra.w*.9+Math.random()*.35,d0:Math.hypot(tx-x,ty-y)||1,b:0,c:1,k:0}});
    hero.classList.add("cp-vivo");
  }

  /* Ondas e confete */
  const ponto=a=>{if(a&&a.nodeType){const r=rel(a);return[r.x+r.w/2,r.y+r.h/2]}return a?[a.x,a.y]:[W/2,H/2]};
  function onda(a,forca=1,c=1){const[x,y]=ponto(a);ondas.push({x,y,t0:t,forca,c,vel:420+forca*160,vida:1.1+forca*.45});if(ondas.length>8)ondas.shift()}
  function publicar(a){
    const[x,y]=ponto(a);onda({x,y},2.4,3);setTimeout(()=>onda({x,y},1.4,1),180);
    for(let i=0;i<54;i++){const ang=-Math.PI/2+(Math.random()-.5)*2.4,v=380+Math.random()*520;
      confete.push({x,y,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,c:[1,2,3,4][i%4],s:3+Math.floor(Math.random()*3)*1.5,t0:t,vida:1.3+Math.random()*.8})}
    if(palavra)parts.forEach(p=>{p.k=t+.25+(p.tx-palavra.x)/palavra.w*.55});
  }
  const meu={onda,publicar};api=meu;

  /* Rastros: cada pintor acende os pontos perto do caminho que fez desde o último quadro */
  function pintar(dt){
    const dec=Math.exp(-dt*.8);for(let i=0;i<trilha.length;i++)trilha[i]*=dec;
    for(const p of pintores){
      let pos=null;
      if(p.c===0)pos=mouse;else if(p.el&&p.el.offsetParent){const r=rel(p.el);pos={x:r.x+3,y:r.y+2}}
      if(!pos){p.a=null;continue}
      const a=p.a||pos,dist=Math.hypot(pos.x-a.x,pos.y-a.y),vel=dist/Math.max(dt,.001),forca=Math.min(.95,.3+vel/600)*(p.c===0?.8:1);
      const n=Math.max(1,Math.ceil(dist/(G/2)));
      for(let s=1;s<=n;s++){const x=a.x+(pos.x-a.x)*s/n,y=a.y+(pos.y-a.y)*s/n,R=44;
        const c0=Math.max(0,Math.floor((x-R-ox)/G)),c1=Math.min(cols-1,Math.ceil((x+R-ox)/G)),r0=Math.max(0,Math.floor((y-R-oy)/G)),r1=Math.min(rows-1,Math.ceil((y+R-oy)/G));
        for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const d=Math.hypot(ox+c*G-x,oy+r*G-y);if(d>=R)continue;
          const v=forca*(1-d/R)**1.6,i=r*cols+c;if(v>trilha[i]){trilha[i]=v;dono[i]=p.c}}}
      p.a=pos;
    }
  }

  /* Física dos pixels do ARCHIVE: mola até o alvo, empurrão do ponteiro, pulo quando algo é publicado */
  function mover(dt){
    const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;
    for(const p of parts){
      if(t<p.d)continue;
      if(p.k&&t>=p.k){p.vy-=240+Math.random()*120;p.b=1;p.k=0}
      for(let s=0;s<n;s++){let ax=-K*(p.x-p.tx)-C*p.vx,ay=-K*(p.y-p.ty)-C*p.vy;
        if(mouse){const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<90&&d>.1){const f=(1-d/90)**2*14000;ax+=dx/d*f;ay+=dy/d*f}}
        p.vx+=ax*h;p.vy+=ay*h;p.x+=p.vx*h;p.y+=p.vy*h}
      p.b*=Math.exp(-dt*1.8);
    }
    for(let i=confete.length-1;i>=0;i--){const q=confete[i];q.vy+=1150*dt;q.vx*=Math.exp(-dt*1.2);q.x+=q.vx*dt;q.y+=q.vy*dt;if(t-q.t0>q.vida)confete.splice(i,1)}
    while(ondas.length&&t-ondas[0].t0>ondas[0].vida)ondas.shift();
  }

  /* Desenho em lotes: um caminho por cor e por nível de opacidade */
  const lotes=Array.from({length:5*NIV},()=>[]);
  const poe=(c,a,x,y,s)=>{if(a<.02)return;lotes[c*NIV+Math.min(NIV-1,Math.floor(a*NIV))].push(x-s/2,y-s/2,s)};
  function desenhar(){
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);lotes.forEach(l=>l.length=0);
    /* Ato atual e, durante a troca, o anterior: uma frente diagonal varre da esquerda para a direita com faíscas */
    const env={t,tl:t-tAto,W,H,G,cols,rows,ox,oy,mouse},novo=ATOS[ato],velho=antigo>=0?ATOS[antigo]:null;
    const pt=Mola.t.clamp((t-tTroca)/TRANS),frente=Mola.t.io(pt)*(W+H*.4+240)-120,trocando=velho&&pt<1;
    if(novo)novo.quadro&&novo.quadro(env,dtUlt);
    if(trocando&&velho.quadro)velho.quadro({...env,tl:t-tTroca+DUR},dtUlt);
    for(let r=0;r<rows;r++){const y=oy+r*G,chao=Mola.t.clamp((y/H-.42)/.5),f=.22+.78*chao*chao;
      for(let c=0;c<cols;c++){const x=ox+c*G,i=r*cols+c,u=x+y*.4;
        o.i=0;o.c=0;o.dx=0;o.dy=0;
        const usa=trocando&&u>frente?velho:novo;if(usa)usa.cel(env,x,y,c,r,o);
        let arte=o.i*mascara[i]*.92;const corA=o.c,dx=o.dx,dy=o.dy;
        let I=trilha[i],cor=dono[i],lente=0;
        if(trocando){const b=Math.abs(u-frente);if(b<34&&((i*2654435761)>>>0)%3===0){const w=(1-b/34)*.9;if(w>I){I=w;cor=1}}}
        for(const q of ondas){const age=t-q.t0,d=Math.hypot(x-q.x,y-q.y)-age*q.vel,w=q.forca*.55*Math.exp(-(d*d)/(26*26))*(1-age/q.vida)**2;if(w>.02){if(w>I)cor=q.c;I+=w}}
        if(mouse){const d=Math.hypot(x-mouse.x,y-mouse.y);if(d<120)lente=(1-d/120)**2}
        if(I>.05&&I>=arte){poe(cor,Math.min(1,.25+I*.85),x,y,1.4+Math.min(1,I)*G*.5+lente*2);continue}
        if(arte>.03){poe(corA,Math.min(1,.2+arte*.8),x+dx,y+dy,1.2+arte*G*.6+lente*2);continue}
        /* Fundo: pontos que respiram e cintilam, mais acesos perto do chão do palco */
        const amb=.5+.5*Math.sin(x*.011+y*.006+t*.5)*Math.sin(y*.013-t*.35);
        const brilho=Math.max(0,Math.sin(t*.8+(i*2654435761%1000)))**60*.45*f;
        poe(0,(.07+.1*amb)*f+lente*.35+brilho,x,y,1.3+(lente*.5+brilho)*3.4+amb*chao*.6)}}
    /* Pontos livres do ato (fora da grade), com a mesma máscara de leitura */
    if(novo&&novo.livres)novo.livres(env,(c,a,x,y,s)=>{const cc=Math.round((x-ox)/G),rr=Math.round((y-oy)/G);
      if(cc<0||rr<0||cc>=cols||rr>=rows)return;const u=x+y*.4;if(trocando&&u>frente)return;poe(c,a*mascara[rr*cols+cc],x,y,s)});
    for(const p of parts){const a=t<p.d?.15:Math.min(1,.15+.85*(1-Math.min(1,Math.hypot(p.x-p.tx,p.y-p.ty)/p.d0))**.6);
      poe(0,a,p.x,p.y,palavra.s);if(p.b>.04)poe(p.c,p.b,p.x,p.y,palavra.s)}
    for(const q of confete)poe(q.c,1-((t-q.t0)/q.vida)**2,Math.round(q.x),Math.round(q.y),q.s);
    for(let k=0;k<lotes.length;k++){const l=lotes[k];if(!l.length)continue;
      ctx.fillStyle=cores[Math.floor(k/NIV)];ctx.globalAlpha=(k%NIV+.5)/NIV;ctx.beginPath();
      for(let j=0;j<l.length;j+=3)ctx.rect(l[j],l[j+1],l[j+2],l[j+2]);ctx.fill()}
    ctx.globalAlpha=1;
  }

  /* Um laço só, enquanto a página inicial está aberta, a aba visível e o hero na tela */
  let dtUlt=0;
  const barra=etq.querySelector(".cp-barra");
  const quadro=now=>{const dt=Math.max(0,Math.min(.05,(now-ultimo)/1000||0));ultimo=now;t+=dt;dtUlt=dt;
    if(ATOS.length&&t-tAto>DUR)trocar(ato+1);
    barra.style.setProperty("--p",Mola.t.clamp((t-tAto)/DUR).toFixed(3));
    if(quadros++%30===0)lerCores();pintar(dt);mover(dt);desenhar();raf=requestAnimationFrame(quadro)};
  const ligar=()=>{if(!raf&&vivo&&naTela&&!document.hidden){ultimo=performance.now();raf=requestAnimationFrame(quadro)}};
  const desligar=()=>{cancelAnimationFrame(raf);raf=0};
  const vis=()=>document.hidden?desligar():ligar();
  const io=new IntersectionObserver(([e])=>{naTela=e.isIntersecting;naTela?ligar():desligar()});
  const ro=new ResizeObserver(()=>{medir();if(!raf)desenhar()});
  const mv=e=>{const h=hero.getBoundingClientRect();mouse={x:e.clientX-h.left,y:e.clientY-h.top}};
  const sai=()=>{mouse=null};
  /* Clique num espaço vazio: onda e próximo ato */
  const toque=e=>{if(e.target.closest("a,button,.stage,.cp-ato"))return;mv(e);onda(mouse,1.4,1);trocar(ato+1)};
  etq.addEventListener("click",e=>{const b=e.target.closest(".cp-seta");if(b)trocar(ato+ +b.dataset.d)});

  lerCores();medir();if(ATOS.length)rotular();
  setTimeout(()=>{if(vivo)mascarar()},1400);
  /* Movimento reduzido: um quadro parado do ato (as setas ainda trocam) */
  if(Mola.reduzir()){t=2;tAto=0;desenhar();return}
  document.fonts.ready.then(()=>{if(vivo&&!parts.length)alvos()});
  hero.addEventListener("pointermove",mv);hero.addEventListener("pointerleave",sai);hero.addEventListener("pointerdown",toque);
  document.addEventListener("visibilitychange",vis);io.observe(hero);ro.observe(hero);ligar();
  /* Para tudo quando a página inicial sai de cena */
  const fim=()=>{vivo=false;if(api===meu)api=null;desligar();io.disconnect();ro.disconnect();document.removeEventListener("visibilitychange",vis);removeEventListener("hashchange",fim)};
  addEventListener("hashchange",fim);
}

const antes=AFTER.inicio;
AFTER.inicio=()=>{antes&&antes();const h=document.querySelector(".hero");if(h&&!h.querySelector(".cp-tela"))campo(h)};
})();
