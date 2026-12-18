/* Roteamento por hash, tema e busca geral (Ctrl+K). Roda depois das seções extras. */

function route(){
  let r=location.hash.replace("#","");
  if(!V[r]) r="inicio";
  const view=$("#view"); const fresh=view.cloneNode(false); view.replaceWith(fresh);
  fresh.innerHTML=V[r]();
  AFTER[r]&&AFTER[r]();
  document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.r===r));
  window.scrollTo(0,0);
}
/* Contagem das seções de demonstração na sidebar: cards contados no HTML da própria view (sem montá-la na página) */
ROUTES.forEach(([id,,c])=>{if(c||typeof V[id]!=="function")return;let n=0;
  try{n=(V[id]().match(/class="(vt-card|gx-card|gx-kpi|an-card)[ "]/g)||[]).length}catch(e){}
  const a=document.querySelector(`#nav a[data-r="${id}"]`);if(n&&a&&!a.querySelector("small"))a.insertAdjacentHTML("beforeend",`<small>${n}</small>`)});

addEventListener("hashchange",route); route();

/* Data da última atualização: absoluta em pt-BR e relativa ("há 2 h"), atualizada a cada minuto */
(()=>{const t=document.querySelector("#atualizado time");if(!t)return;const d=new Date(t.dateTime);if(isNaN(d))return;
  const abs=d.toLocaleString("pt-BR",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}).replace(/\.,? /g," ").replaceAll(" de "," ");
  const rel=()=>{const s=(Date.now()-d)/1000,f=new Intl.RelativeTimeFormat("pt-BR",{numeric:"auto"});
    return s<60?"agora":s<3600?f.format(-Math.round(s/60),"minute"):s<86400?f.format(-Math.round(s/3600),"hour"):s<2592000?f.format(-Math.round(s/86400),"day"):abs};
  const pinta=()=>{t.textContent=rel();t.parentElement.title=`Atualizado em ${abs}. Abrir o histórico no GitHub.`};pinta();setInterval(pinta,60000)})();

/* Barra lateral: degradê nas bordas quando há mais itens e trilho fino que aparece ao rolar */
(()=>{const s=document.querySelector(".side");if(!s)return;
  s.style.position=getComputedStyle(s).position==="static"?"relative":"";
  const t=document.createElement("i");t.className="side-trilho";t.setAttribute("aria-hidden","true");s.appendChild(t);let parado;
  const medir=()=>{const sh=s.scrollHeight,ch=s.clientHeight,st=s.scrollTop,vertical=sh>ch+2&&getComputedStyle(s).flexDirection==="column";
    s.classList.toggle("rolavel",vertical);s.classList.toggle("mais-cima",vertical&&st>2);s.classList.toggle("mais-baixo",vertical&&st+ch<sh-2);
    if(!vertical){t.style.height="0";return}
    const h=Math.max(36,ch*ch/sh),y=st+(st/(sh-ch))*(ch-h-16)+8;t.style.height=h+"px";t.style.transform=`translateY(${y}px)`};
  s.addEventListener("scroll",()=>{medir();s.classList.add("rolando");clearTimeout(parado);parado=setTimeout(()=>s.classList.remove("rolando"),700)},{passive:true});
  addEventListener("resize",medir);new ResizeObserver(medir).observe(s);medir();
  /* Item ativo sempre visível */
  addEventListener("hashchange",()=>{const a=s.querySelector("#nav a.on");if(a)a.scrollIntoView({block:"nearest",behavior:"smooth"})});
})();

/* ---------- Tema ---------- */
$("#themeBtn").addEventListener("click",()=>{
  const cur=document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  document.documentElement.dataset.theme = cur==="dark"?"light":"dark";
});

/* ---------- Busca geral ---------- */
const INDEX=[
 ...SYS.map(s=>({t:`${s.empresa} ${s.nome}`,x:s.plataformas,k:"Sistema",u:s.site})),
 ...COMPS.map(c=>({t:c.nome,x:c.aka.join(" "),k:"Componente",u:`https://component.gallery/components/${c.slug}/`})),
 ...DIRS.map(d=>({t:d.nome,x:d.tipo,k:"Diretório",u:d.url})),
 ...REFS_MOTION.map(d=>({t:d.nome,x:`motion animação ${d.tipo}`,k:"Motion",u:d.url})),
 ...DATA.pecas.map(p=>({t:p.nome,x:`peça de filme ${p.cat} ${p.funcao.join(" ")}`,k:"Peça de filme",u:PECAS_FONTE+p.arq})),
 ...DATA.estilos.map(e=>({t:e.nome,x:`estilo ${e.grupo} ${e.fonte}`,k:"Estilo",u:e.url})),
 ...PORTALS.map(p=>({t:p.nome,x:p.grupo,k:"Portal dev",u:p.url})),
 ...DATA.audio.map(a=>({t:a.nome,x:`áudio som ${a.tipo}`,k:TRILHA_TIPOS.includes(a.tipo)?"Trilha":"Áudio",u:a.url})),
 ...DATA.videos.map(v=>({t:`${v.empresa} · ${v.titulo}`,x:"launch video lançamento",k:"Launch video",u:v.post}))
];
let act=0;
function palDraw(){
  const q=$("#palQ").value.toLowerCase().trim();
  const r=(q?INDEX.filter(i=>`${i.t} ${i.x||""}`.toLowerCase().includes(q)):INDEX.filter(i=>i.k==="Sistema").slice(0,8)).slice(0,40);
  act=Math.min(act,Math.max(0,r.length-1));
  $("#palRes").innerHTML=r.length?r.map((i,n)=>`<a href="${i.u}" target="_blank" rel="noopener" class="${n===act?"act":""}">${esc(i.t)}<small>${i.k}</small></a>`).join(""):`<div class="empty" style="padding:18px 12px">Nada encontrado para "${esc(q)}".</div>`;
}
function palOpen(){$("#pal").hidden=false;$("#palQ").value="";act=0;palDraw();$("#palQ").focus()}
function palClose(){$("#pal").hidden=true}
$("#openPal").addEventListener("click",palOpen);
$("#pal").addEventListener("click",e=>{if(e.target.id==="pal")palClose()});
$("#palQ").addEventListener("input",()=>{act=0;palDraw()});
addEventListener("keydown",e=>{
  const open=!$("#pal").hidden;
  if((e.key==="k"&&(e.ctrlKey||e.metaKey))||(e.key==="/"&&!open&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))){e.preventDefault();palOpen();return}
  if(!open)return;
  const items=[...document.querySelectorAll("#palRes a")];
  if(e.key==="Escape")palClose();
  else if(e.key==="ArrowDown"){e.preventDefault();act=Math.min(act+1,items.length-1);palDraw()}
  else if(e.key==="ArrowUp"){e.preventDefault();act=Math.max(act-1,0);palDraw()}
  else if(e.key==="Enter"&&items[act]){items[act].click()}
});
