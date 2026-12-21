/* ---------- Página inicial: vida dos cartões, da régua e do rodapé (o HTML vem de estudio.js) ----------
   Cada bloco aplica uma referência do próprio acervo:
   - Cascata: os cartões entram em sequência quando aparecem (Transições, grade em cascata) e os números rolam como odômetro (Interações 8).
   - Inclinação 3D do cartão com paralaxe da prévia (Interações 22) e "Abrir" magnético (Interações 1), só com mouse.
   - Prévia de Animações com física: bola em parábola, chave e barras com Mola.criar (nada de curva solta no CSS).
   - Régua: traços crescem perto do ponteiro (Interações 18, dock com lupa); no celular, pontos marcam o cartão da vez.
   - Costura: a borda de baixo do palco se desfaz em blocos na ordem de Bayer (a mesma matriz de passagem.js).
   API: window.acervoInicio.ligar() -> parar(). Prefixo st- (estilos em estudio-pagina.css) */
(()=>{
const B8=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
const q=(s,p=document)=>p.querySelector(s),qa=(s,p=document)=>[...p.querySelectorAll(s)];

function ligar(){
  const fins=[],reduz=Mola.reduzir(),fino=matchMedia("(hover:hover) and (pointer:fine)").matches;
  const box=q("#stCards"),cards=qa(".st-card");if(!box)return()=>{};

  /* Cascata e odômetro: a classe .viu entra quando o cartão (ou a linha do índice) aparece; --k é a ordem dentro do mesmo lote */
  if(!reduz)document.body.classList.add("st-vivo");
  const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;e.target.style.setProperty("--k",k++);e.target.classList.add("viu");io.unobserve(e.target)})},{threshold:.15});
  cards.concat(qa(".st-indice li,.st-copia li")).forEach(c=>io.observe(c));
  fins.push(()=>{io.disconnect();document.body.classList.remove("st-vivo")});

  /* Inclinação 3D e "Abrir" magnético */
  if(fino&&!reduz)cards.forEach(c=>{
    const rx=Mola.criar(0,"soft"),ry=Mola.criar(0,"soft"),mx=Mola.criar(0,"follow"),my=Mola.criar(0,"follow"),vis=q(".st-vis",c),ab=q(".st-abrir",c);
    const an=Mola.animar([rx,ry,mx,my],()=>{c.style.transform=`perspective(1400px) rotateX(${rx.x.toFixed(3)}deg) rotateY(${ry.x.toFixed(3)}deg)`;
      vis.style.translate=`${(ry.x*2).toFixed(2)}px ${(-rx.x*2).toFixed(2)}px`;ab.style.translate=`${mx.x.toFixed(2)}px ${my.x.toFixed(2)}px`});
    c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();ry.alvo=((e.clientX-r.left)/r.width-.5)*3;rx.alvo=-((e.clientY-r.top)/r.height-.5)*3;
      const a=ab.getBoundingClientRect(),dx=e.clientX-(a.left+a.width/2-mx.x),dy=e.clientY-(a.top+a.height/2-my.x),perto=Math.hypot(dx,dy)<100;
      mx.alvo=perto?dx*.32:0;my.alvo=perto?dy*.32:0;an.iniciar()});
    c.addEventListener("pointerleave",()=>{[rx,ry,mx,my].forEach(m=>m.alvo=0);an.iniciar()});
    fins.push(()=>an.parar())});

  /* Prévia de Animações: roda só enquanto o cartão aparece na tela */
  const anim=q(".st-v-anim");
  if(anim&&!reduz){
    const bola=q(".bola",anim),chave=q(".chave",anim),pino=q("i",chave),barras=qa(".barras i",anim),mc=Mola.criar(0,"pop"),mb=barras.map(()=>Mola.criar(.3,"settle"));
    let raf=0,vis=false,t0=performance.now(),ult=t0,troca=0,bat=0;
    const passo=agora=>{const dt=Math.min(.05,(agora-ult)/1000),t=(agora-t0)/1000;ult=agora;
      /* Bola: parábola (gravidade) com esticamento no ar e achatamento no chão */
      const p=(t*1.1)%1,h=4*p*(1-p),ch=p<.07||p>.93;bola.style.translate=`0 ${(46-h*106).toFixed(1)}px`;bola.style.scale=ch?"1.25 .72":`${(1-h*.1).toFixed(3)} ${(1+h*.14).toFixed(3)}`;
      if(t-troca>1.2){troca=t;mc.alvo=mc.alvo?0:1;chave.classList.toggle("on",!!mc.alvo)}mc.passo(dt);pino.style.translate=`${(mc.x*28).toFixed(2)}px`;
      if(t-bat>.42){bat=t;mb.forEach(m=>m.alvo=.2+Math.random()*.8)}mb.forEach((m,i)=>{m.passo(dt);barras[i].style.height=Math.max(6,m.x*58).toFixed(1)+"px"});
      raf=vis?requestAnimationFrame(passo):0};
    const io2=new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!raf){ult=performance.now();raf=requestAnimationFrame(passo)}});io2.observe(anim);
    fins.push(()=>{vis=false;cancelAnimationFrame(raf);io2.disconnect()})}

  /* Régua com lupa e pontos do celular */
  const regua=q("#stRegua");
  if(regua&&fino&&!reduz){const tr=qa("i",regua);
    regua.addEventListener("pointermove",e=>tr.forEach(i=>{const d=Math.abs(e.clientX-i.getBoundingClientRect().left)/30;i.style.setProperty("--s",(1+.9*Math.exp(-d*d)).toFixed(3))}));
    regua.addEventListener("pointerleave",()=>tr.forEach(i=>i.style.setProperty("--s",1)))}
  const pts=qa(".st-pontos i");
  if(pts.length){const marca=()=>{const max=box.scrollWidth-box.clientWidth,k=Math.round((max>0?box.scrollLeft/max:0)*(pts.length-1));pts.forEach((p,i)=>p.classList.toggle("on",i===k))};
    box.addEventListener("scroll",marca,{passive:true});marca()}

  /* Costura: máscara de 8×8 blocos; cada linha de cima para baixo acende mais blocos, na ordem de Bayer */
  const cos=q(".st-costura");
  if(cos){const c=document.createElement("canvas"),u=16;c.width=c.height=8*u;const g=c.getContext("2d");g.fillStyle="#000";
    for(let r=0;r<8;r++)for(let k=0;k<8;k++)if(r===7||B8[r*8+k]/64<(r+1)/8.5)g.fillRect(k*u,r*u,u,u);
    cos.style.setProperty("--st-bayer",`url(${c.toDataURL()})`)}
  const role=q(".st-role");
  role&&role.addEventListener("click",()=>q(".st-faixa").scrollIntoView({behavior:reduz?"auto":"smooth",block:"start"}));

  /* Índice do rodapé e "Pronto para copiar": abrem a seção com a passagem em pixels, levando o número */
  qa(".st-indice a,.st-cp").forEach(a=>a.addEventListener("click",e=>{if(!window.acervoPassagem||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
    acervoPassagem.ir(a.getAttribute("href"),q("b",a).textContent,q("small",a).textContent)}));
  return()=>fins.forEach(f=>f());
}
window.acervoInicio={ligar};
})();
