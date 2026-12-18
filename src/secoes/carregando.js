/* ---------- Janela de carregamento no estilo de instalador antigo (referência: Poolsuite) ----------
   Foto: o toro pontilhado do ato 1 do campo (campo-atos.js) girando em 1 bit. Barra em blocos e o nome do arquivo da vez.
   API: window.acervoCarregando.abrir(), .progresso(0..1, texto), .fechar() -> Promise. Prefixo ld- */
(()=>{
let el=null,raf=0,mostra=0,alvo=0,t0=0;
function abrir(){
  if(el)return;
  el=document.createElement("div");el.className="ld-fundo";el.setAttribute("role","status");el.setAttribute("aria-live","polite");
  el.innerHTML=`<div class="ld-janela">
    <canvas class="ld-foto" width="168" height="168" aria-hidden="true"></canvas>
    <div class="ld-info">
      <div class="ld-titulo"><span>ARCHIVE</span><svg viewBox="0 0 64 30" aria-hidden="true"><g fill="currentColor">${[0,5,10,15,20,25].map((y,i)=>`<rect x="${Math.max(0,32-Math.sqrt(Math.max(0,30*30-(30-y)*(30-y))))}" y="${y+1}" width="${2*Math.sqrt(Math.max(0,30*30-(30-y)*(30-y)))}" height="${2.4+i*.35}"/>`).join("")}</g></svg></div>
      <b class="ld-versao">Didi's Design Systems Archive · Versão 2026.12</b>
      <i class="ld-creditos">Diego Hailer, Lais e Amora, com ${typeof SYS!=="undefined"?SYS.length:138} design systems públicos e as fontes citadas em cada página</i>
      <small class="ld-copy">© 2026 Didi's Design Systems Archive</small>
      <div class="ld-status"><span class="ld-txt">Carregando sistemas.json</span><span class="ld-pct">0%</span></div>
      <div class="ld-barra" aria-hidden="true">${"<i></i>".repeat(34)}</div>
    </div></div>`;
  document.body.appendChild(el);t0=performance.now();mostra=0;alvo=0;
  const foto=el.querySelector(".ld-foto").getContext("2d"),toro=(window.acervoAtos||[])[0],blocos=[...el.querySelectorAll(".ld-barra i")],pct=el.querySelector(".ld-pct");
  const cs=getComputedStyle(el),tinta=cs.getPropertyValue("--ld-tinta").trim()||"#111",papel=cs.getPropertyValue("--ld-papel").trim()||"#fff";
  const passo=agora=>{const t=(agora-t0)/1000;mostra+=(alvo-mostra)*.12;
    foto.fillStyle=papel;foto.fillRect(0,0,168,168);
    if(toro&&toro.livres){const e={t:t+2,tl:t,W:168,H:168,G:8,mouse:null};toro.quadro(e);foto.fillStyle=tinta;toro.livres(e,(c,a,x,y,s)=>{if(a>.5)foto.fillRect(x-3,y-3,6,6);else foto.fillRect(x-.8,y-.8,1.6,1.6)})}
    const n=Math.round(mostra*blocos.length);blocos.forEach((b,i)=>b.classList.toggle("on",i<n));pct.textContent=Math.round(mostra*100)+"%";
    raf=requestAnimationFrame(passo)};
  raf=requestAnimationFrame(passo);
}
function progresso(p,txt){if(!el)return;alvo=Math.max(alvo,Math.min(1,p));if(txt)el.querySelector(".ld-txt").textContent=txt}
function fechar(){return new Promise(ok=>{if(!el)return ok();const e=el;progresso(1,"Pronto");
  setTimeout(()=>{e.classList.add("sai");setTimeout(()=>{cancelAnimationFrame(raf);e.remove();if(el===e)el=null;ok()},420)},380)})}
window.acervoCarregando={abrir,progresso,fechar};
})();
