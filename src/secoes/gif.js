/* ---------- Gravar GIF: botão em cada card da Vitrine, Gráficos, Animações, Interações e Laboratório.
   Três modos: renderAt(t) do card (quadro a quadro), animações CSS pausadas (Gráficos) ou ao vivo. ---------- */
(function(){
const SHOT="https://cdn.jsdelivr.net/npm/modern-screenshot@4.7.0/dist/index.js";
const GIFENC="https://cdn.jsdelivr.net/npm/gifenc@1.0.3/dist/gifenc.esm.js";
const SECOES={vitrine:".vt-card",graficos:".gx-card,.gx-kpi",animacoes:".an-card",transicoes:".an-card",interacoes:".an-card",laboratorio:".an-card"};
const DUR={vitrine:2500,graficos:2000,animacoes:4000,transicoes:4000,interacoes:4000,laboratorio:3500};
const QUADRO_A_QUADRO=["graficos"];   /* seções cujas animações são só CSS: gravadas por tempo exato */
const FPS=25,MAXQ=110,MAXW=560;

let gifencP=null;const gifenc=()=>gifencP||(gifencP=import(GIFENC).catch(e=>{gifencP=null;throw e}));
const shot=()=>window.acervoLoad(SHOT,"modernScreenshot");
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let dlNs=null;try{window.claude?.use?.("downloads").then(n=>{dlNs=n}).catch(()=>{})}catch(e){}

/* Recomeça as animações CSS e Web Animations do card, para o GIF pegar do início */
function restart(el){
  const again=el.querySelector("[data-again],[data-lab-again]");if(again)again.click();
  el.querySelectorAll("*").forEach(n=>n.getAnimations?.().forEach(a=>{try{if(a.effect?.getComputedTiming().iterations!==Infinity){a.cancel();a.play()}}catch(e){}}));
}

function modal(html){const m=document.createElement("div");m.className="gif-modal";m.innerHTML=`<div class="gif-box" role="dialog" aria-label="GIF gravado">${html}</div>`;
  m.addEventListener("click",e=>{if(e.target===m||e.target.closest("[data-close]")){URL.revokeObjectURL(m.dataset.url||"");m.remove()}});document.body.appendChild(m);return m}

async function gravar(el,sec,btn){
  const box=modal(`<h3>Gravando o GIF</h3><p id="gifMsg">Preparando…</p><div class="gif-progress"><b id="gifBar"></b></div>`);
  const msg=box.querySelector("#gifMsg"),bar=box.querySelector("#gifBar");
  btn.classList.add("busy");btn.lastChild.textContent=" Gravando";
  try{
    const [MS,G]=await Promise.all([shot(),gifenc()]);
    const bg=getComputedStyle(el.closest(".vt")||document.body).backgroundColor;
    const scale=Math.min(1,MAXW/el.offsetWidth);
    const opts={scale,backgroundColor:bg,font:false,
      filter:n=>!(n.classList&&n.classList.contains("gif-btn")),
      onCloneNode:c=>{if(c.nodeType!==1)return;const all=[c,...c.querySelectorAll("*")];all.forEach(n=>{if(n.style){n.style.setProperty("animation","none","important");n.style.setProperty("transition","none","important")}})}};
    box.style.visibility="hidden";el.classList.add("gif-rec");
    const frames=[],dur=(el.__dur?el.__dur*1000:DUR[sec])||3000;
    const reduz=matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(el.__renderAt){
      /* Quadro a quadro: o card desenha o estado exato do segundo t (Interações) */
      const n=Math.min(MAXQ,Math.round(dur/1000*FPS));
      for(let i=0;i<n;i++){el.__renderAt(i/FPS);frames.push({cv:await MS.domToCanvas(el,opts),t:i*1000/FPS});bar.style.width=(i+1)/n*70+"%";msg.textContent=`Quadro ${i+1} de ${n}`}
      el.__fim&&el.__fim();
    }else if(QUADRO_A_QUADRO.includes(sec)&&!reduz){
      /* Animações CSS pausadas e avançadas por currentTime: tempo exato, sem depender da velocidade da captura */
      restart(el);const anims=el.getAnimations({subtree:true});anims.forEach(a=>a.pause());
      const n=Math.min(MAXQ,Math.round(dur/1000*FPS));
      for(let i=0;i<n;i++){const ms=i*1000/FPS;anims.forEach(a=>{try{a.currentTime=ms}catch(e){}});frames.push({cv:await MS.domToCanvas(el,opts),t:ms});bar.style.width=(i+1)/n*70+"%"}
      anims.forEach(a=>{try{a.finish()}catch(e){try{a.play()}catch(_){}}});
    }else{
      /* Ao vivo: para animações movidas por JS e bibliotecas externas */
      restart(el);await sleep(30);const t0=performance.now();
      while(performance.now()-t0<dur&&frames.length<45){
        const t=performance.now();const cv=await MS.domToCanvas(el,opts);frames.push({cv,t:t-t0});
        bar.style.width=Math.min(100,(t-t0)/dur*70)+"%";
        const wait=Math.max(0,80-(performance.now()-t));if(wait)await sleep(wait);
      }
    }
    el.classList.remove("gif-rec");box.style.visibility="";msg.textContent=`Montando ${frames.length} quadros…`;
    const w=frames[0].cv.width,h=frames[0].cv.height,enc=G.GIFEncoder();
    for(let i=0;i<frames.length;i++){
      const ctx=frames[i].cv.getContext("2d",{willReadFrequently:true});const data=ctx.getImageData(0,0,w,h).data;
      const pal=G.quantize(data,256,{format:"rgb565"});const idx=G.applyPalette(data,pal,"rgb565");
      const delay=i<frames.length-1?Math.max(20,Math.round(frames[i+1].t-frames[i].t)):1200;
      enc.writeFrame(idx,w,h,{palette:pal,delay});
      bar.style.width=70+(i+1)/frames.length*30+"%";if(i%4===3)await sleep(0);
    }
    enc.finish();
    const blob=new Blob([enc.bytes()],{type:"image/gif"}),url=URL.createObjectURL(blob);box.dataset.url=url;
    const nome=(el.querySelector("h3")?.textContent||"componente").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    box.querySelector(".gif-box").innerHTML=`<h3>GIF pronto</h3><img src="${url}" alt="GIF gravado de ${nome}" width="${w}" height="${h}">
      <p>${w} × ${h} px · ${frames.length} quadros · ${(blob.size/1024).toFixed(0)} KB</p><p id="gifSaveMsg" hidden></p>
      <div class="gif-actions"><button class="vt-btn plain" data-close>Fechar</button><a class="vt-btn" id="gifSave" href="${url}" download="${nome||"componente"}.gif">Baixar GIF</a></div>`;
    /* Dentro do Claude o download passa pela permissão "downloads"; fora dele, o link normal baixa */
    const save=box.querySelector("#gifSave"),sm=box.querySelector("#gifSaveMsg");
    save.addEventListener("click",e=>{if(!dlNs)return;e.preventDefault();
      dlNs.save({filename:`${nome||"componente"}.gif`,data:blob}).then(()=>{sm.hidden=false;sm.textContent="GIF salvo."})
        .catch(err=>{sm.hidden=false;sm.textContent=err&&err.code==="declined"?"Download cancelado.":err&&err.code==="rate_limited"?"Já há um download aguardando confirmação.":"Não deu para baixar aqui. Clique com o botão direito na imagem e escolha Salvar imagem como."})});
  }catch(e){
    el.classList.remove("gif-rec");box.style.visibility="";
    box.querySelector(".gif-box").innerHTML=`<h3>Não foi possível gravar</h3><p>${String(e.message||e)}. Verifique a conexão: a gravação baixa duas bibliotecas na primeira vez.</p><div class="gif-actions"><button class="vt-btn" data-close>Fechar</button></div>`;
  }finally{btn.classList.remove("busy");btn.lastChild.textContent=" GIF"}
}

function decorar(sec){
  document.querySelectorAll(SECOES[sec]).forEach(el=>{if(el.querySelector(":scope > .gif-btn"))return;el.classList.add("gif-host");
    const b=document.createElement("button");b.className="gif-btn";b.type="button";b.title="Gravar este componente em GIF";b.innerHTML="<i></i> GIF";
    b.addEventListener("click",e=>{e.stopPropagation();if(!b.classList.contains("busy"))gravar(el,sec,b)});el.appendChild(b)});
}
Object.keys(SECOES).forEach(sec=>{const orig=AFTER[sec];AFTER[sec]=(...a)=>{orig&&orig(...a);decorar(sec)}});
})();
