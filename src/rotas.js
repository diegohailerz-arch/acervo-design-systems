/* Roteamento por hash, tema e busca geral (Ctrl+K). Roda depois das seções extras. */

function route(){
  let r=location.hash.replace("#","");
  if(!V[r]) r="inicio";
  const view=$("#view"); const fresh=view.cloneNode(false); view.replaceWith(fresh);
  fresh.innerHTML=V[r]();
  AFTER[r]&&AFTER[r]();
  pausarFora(fresh);
  navTopo(r);contar();fecharMenu();
  document.querySelectorAll("#nav a, #menu a").forEach(a=>a.classList.toggle("on",a.dataset.r===r));
  window.scrollTo(0,0);
}
/* Fluidez: as animações em CSS de um card só rodam enquanto ele aparece na tela (com uma folga de 200 px). Páginas como
   Animações têm dezenas de cards animando em laço; sem isso todos repintam o tempo todo, mesmo fora da vista. */
let ioFora=null;
function pausarFora(view){
  ioFora&&ioFora.disconnect();ioFora=null;if(!("IntersectionObserver" in window))return;
  const cards=view.querySelectorAll(".an-card,.vt-card,.gx-card,.ix-card,.ts-card,.lab-card,.st-card,.st-mural,.st-palco");if(!cards.length)return;
  ioFora=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("fora-da-tela",!e.isIntersecting)),{rootMargin:"200px"});
  cards.forEach(c=>ioFora.observe(c));
}
/* Contagem das seções de demonstração na sidebar: cards contados no HTML da própria view (sem montá-la na página) */
const CONTA={};ROUTES.forEach(([id,,c])=>{if(c||typeof V[id]!=="function")return;let n=0;
  try{n=(V[id]().match(/class="(vt-card|gx-card|gx-kpi|an-card)[ "]/g)||[]).length}catch(e){}if(n)CONTA[id]=n});
function contar(){Object.entries(CONTA).forEach(([id,n])=>document.querySelectorAll(`#nav a[data-r="${id}"], #menu a[data-r="${id}"]`).forEach(a=>{if(!a.querySelector("small"))a.insertAdjacentHTML("beforeend",`<small>${n}</small>`)}))}
/* Menu ·····: abre embaixo da barra; fecha com Esc, clique fora ou troca de página */
function fecharMenu(){$("#menu").hidden=true;$("#maisBtn").setAttribute("aria-expanded","false")}
$("#maisBtn").addEventListener("click",e=>{e.stopPropagation();const abrir=$("#menu").hidden;$("#menu").hidden=!abrir;$("#maisBtn").setAttribute("aria-expanded",String(abrir));if(abrir)$("#menu a.on, #menu a").focus()});
addEventListener("click",e=>{if(!$("#menu").hidden&&!e.target.closest("#menu"))fecharMenu()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#menu").hidden){fecharMenu();$("#maisBtn").focus()}});

addEventListener("hashchange",route); route();

/* Data da última atualização: absoluta em pt-BR e relativa ("há 2 h"), atualizada a cada minuto */
(()=>{const t=document.querySelector("#atualizado time");if(!t)return;const d=new Date(t.dateTime);if(isNaN(d))return;
  const abs=d.toLocaleString("pt-BR",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}).replace(/\.,? /g," ").replaceAll(" de "," ");
  const rel=()=>{const s=(Date.now()-d)/1000,f=new Intl.RelativeTimeFormat("pt-BR",{numeric:"auto"});
    return s<60?"agora":s<3600?f.format(-Math.round(s/60),"minute"):s<86400?f.format(-Math.round(s/3600),"hour"):s<2592000?f.format(-Math.round(s/86400),"day"):abs};
  const pinta=()=>{t.textContent=rel();t.parentElement.title=`Atualizado em ${abs}. Abrir o histórico no GitHub.`};pinta();setInterval(pinta,60000)})();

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

/* Ícone da guia girando: o Chrome não anima GIF no favicon, então os 16 quadros da tira da .mark viram 16 PNGs de 64 px
   (fundo em degradê com as cores do favicon parado) e o href do <link rel="icon"> troca a cada 100 ms, no passo da marca da barra.
   Com a guia em segundo plano o navegador segura o temporizador em 1 troca por segundo; com movimento reduzido fica parado.
   Na página inicial com a guia à vista o ícone não troca, para não disputar quadro com o estúdio 3D; volta a girar ao sair da guia. */
(function(){
  const link=document.querySelector('link[rel="icon"]'),mark=document.querySelector(".mark");
  if(!link||!mark||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const m=/url\(["']?(data:[^"')]+)/.exec(getComputedStyle(mark).backgroundImage);if(!m)return;
  const carrega=src=>new Promise((ok,erro)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=erro;i.src=src});
  Promise.all([carrega(m[1]),carrega(link.href)]).then(([tira,parado])=>{
    const L=tira.height,N=Math.round(tira.width/L),c=document.createElement("canvas");c.width=c.height=64;
    const x=c.getContext("2d");x.imageSmoothingEnabled=false;
    x.drawImage(parado,0,0,64,64);const cor=(px,py)=>{const d=x.getImageData(px,py,1,1).data;return `rgb(${d[0]},${d[1]},${d[2]})`};
    const fundo=x.createRadialGradient(32,32,0,32,32,45);fundo.addColorStop(0,cor(3,32));fundo.addColorStop(1,cor(1,1));const quadros=[];
    for(let i=0;i<N;i++){x.fillStyle=fundo;x.fillRect(0,0,64,64);x.drawImage(tira,i*L,0,L,L,4,4,56,56);quadros.push(c.toDataURL("image/png"))}
    const naInicial=()=>{const h=location.hash.slice(1);return h==="inicio"||!V[h]};
    let i=0;setInterval(()=>{if(naInicial()&&!document.hidden)return;link.href=quadros[i=(i+1)%N]},100);
  }).catch(()=>{});
})();
