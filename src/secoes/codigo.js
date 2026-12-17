/* ---------- Código: botão em cada card da Vitrine, Gráficos, Animações, Interações e Laboratório.
   Entrega o HTML do card, o CSS que ele usa (recortado das folhas da página, com os tokens de tema)
   e o JS do comportamento (recortado do código-fonte da seção, lido do GitHub). Baixa tudo num .html que roda sozinho. ---------- */
(function(){
const REPO="https://github.com/diegohailerz-arch/acervo-design-systems/blob/main/src/secoes/";
const RAW="https://raw.githubusercontent.com/diegohailerz-arch/acervo-design-systems/main/src/secoes/";
const SECOES={vitrine:".vt-card",graficos:".gx-card,.gx-kpi",animacoes:".an-card",transicoes:".an-card",interacoes:".an-card",laboratorio:".an-card"};
const TAG="scr"+"ipt";   /* a tag montada em partes: o nome inteiro fecharia o <script> da própria página */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slugDe=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"componente";
let dlNs=null;try{window.claude?.use?.("downloads").then(n=>{dlNs=n}).catch(()=>{})}catch(e){}
const cacheSrc={};const fonte=n=>cacheSrc[n]||(cacheSrc[n]=fetch(RAW+n+".js").then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.text()}).catch(e=>{delete cacheSrc[n];throw e}));

/* ---------- CSS: só as regras que alcançam o card (e seus ancestrais até a seção), os tokens que elas usam e os keyframes ---------- */
const PSEUDO=/::?[a-z-]+(\([^)]*\))?/g;
function cssDoCard(el,anc){
  const els=[...anc,el,...el.querySelectorAll("*")],classes=new Set();els.forEach(e=>e.classList&&e.classList.forEach(c=>classes.add(c)));
  const pref=/^(vt|gx|an|ts|ix|lab)-/;
  const casa=sel=>{const s=sel.replace(/^:root(\[[^\]]*\]|:not\([^)]*\))?\s*/,"").replace(/\[[^\]]*\]/g,"").replace(PSEUDO,"").trim();
    if(s){try{if(els.some(e=>e.matches(s)))return true}catch(e){}}
    /* Sem casar (ex.: classe de estado ausente agora, como .ix-hold.ok): vale se todas as classes com prefixo de seção existem no card */
    const pc=(sel.match(/\.[A-Za-z_-][\w-]*/g)||[]).map(c=>c.slice(1)).filter(c=>pref.test(c));
    return pc.length>0&&pc.every(c=>classes.has(c))};
  const kept=[],kf={},tok={l:{},da:{},df:{}};
  const walk=(rules,media)=>{for(const r of rules){
    if(r.type===1){const sel=r.selectorText;
      if(/^(:root|html)\b/.test(sel)&&!/ /.test(sel)){const dst=/^:root\[data-theme="dark"\]/.test(sel)?tok.df:(/dark/.test(media)||/not\(\[data-theme="light"\]\)/.test(sel))?tok.da:tok.l;
        for(const p of r.style)if(p.startsWith("--"))dst[p]=r.style.getPropertyValue(p);continue}
      const sels=sel.split(/,(?![^(]*\))/).map(s=>s.trim()).filter(casa);
      if(sels.length)kept.push({media,css:`${sels.join(",")}{${r.style.cssText}}`})}
    else if(r.type===7)kf[r.name]=r.cssText;
    else if(r.type===4)walk(r.cssRules,r.conditionText||r.media.mediaText);
    else if(r.type===12)walk(r.cssRules,media)}};
  for(const s of document.styleSheets){try{walk(s.cssRules,"")}catch(e){}}
  const usados=new Set(),varsEm=s=>{for(const m of s.matchAll(/var\(\s*(--[\w-]+)/g))usados.add(m[1])};
  kept.forEach(k=>varsEm(k.css));els.forEach(e=>{if(e.attributes)for(const a of e.attributes)varsEm(a.value)});   /* style, stroke, fill… */
  const anims=new Set();kept.forEach(k=>{for(const m of k.css.matchAll(/animation(?:-name)?\s*:\s*([^;]+)/g))m[1].split(",").forEach(a=>{const n=a.trim().split(/\s+/).find(w=>kf[w]);if(n)anims.add(n)})});
  anims.forEach(n=>varsEm(kf[n]));
  const inline=document.documentElement.style;for(const p of inline)if(p.startsWith("--"))tok.l[p]=inline.getPropertyValue(p);
  let mais=true;while(mais){mais=false;for(const v of [...usados])for(const b of [tok.l,tok.da,tok.df])if(b[v])for(const m of b[v].matchAll(/var\(\s*(--[\w-]+)/g))if(!usados.has(m[1])){usados.add(m[1]);mais=true}}
  const bloco=b=>[...usados].filter(v=>b[v]!==undefined).map(v=>`  ${v}:${b[v].trim()};`).join("\n");
  const partes=[],l=bloco(tok.l),da=bloco(tok.da),df=bloco(tok.df);
  if(l)partes.push(`:root{\n${l}\n}`);
  if(da)partes.push(`@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){\n${da}\n}}`);
  if(df)partes.push(`:root[data-theme="dark"]{\n${df}\n}`);
  partes.push(`*,*::before,*::after{box-sizing:border-box}\n[hidden]{display:none!important}`);
  let cur=null,buf=[];const flush=()=>{if(buf.length)partes.push(cur?`@media ${cur}{\n${buf.join("\n")}\n}`:buf.join("\n"));buf=[]};
  kept.forEach(k=>{if(k.media!==cur){flush();cur=k.media}buf.push((cur?"  ":"")+k.css)});flush();
  anims.forEach(n=>partes.push(kf[n]));
  return partes.join("\n\n");
}

/* ---------- JS: recorte do código-fonte da seção ---------- */
function recortar(src,sec,el){
  const ids=[el.id,...[...el.querySelectorAll("[id]")].map(n=>n.id),...[...el.querySelectorAll("[data-again],[data-lab-again]")].map(n=>n.dataset.again||n.dataset.labAgain)].filter(Boolean);
  /* O id precisa aparecer inteiro e como seletor ou texto (depois de #, entre aspas ou em [atributo=id]): "dots" não pode puxar blocos que só usam ".dots" ou "dots3" */
  const alt=ids.map(i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),re=ids.length?new RegExp("[#\"'`](?:"+alt+")(?![\\w-])|=(?:"+alt+")\\]"):null;
  const corpo=src.replace(/^[\s\S]*?\(function\(\)\{\r?\n/,"").replace(/\r?\n\}\)\(\);\s*$/,"");
  if(sec==="interacoes"){
    const id=el.id.replace(/^ix-/,""),i=corpo.indexOf(`def({id:"${id}"`);if(i<0)return null;
    const ini=corpo.lastIndexOf("\n/*",i),fim=corpo.indexOf("\n});",i);
    return{cabecalho:corpo.slice(0,corpo.search(/\n\/\* \d+\./)).trim(),bloco:corpo.slice(ini,fim+4).trim(),
      liga:`/* Montagem: liga a interação ao card */\nconst card=document.getElementById(${JSON.stringify(el.id)});\ncard.querySelectorAll(".vt-seg").forEach(Mola.segmentado);ITENS[0].init(card);`,
      nota:`Interação completa (init e demo), com os helpers do topo de ${el.dataset.fonte||"interacoes"}.js.`+" Precisa do mola.js, incluído no .html baixado."};
  }
  /* Arquivo "-mais" (card com data-fonte): MAIS_V e MAIS_AFTER fazem o papel de V.<seção> e AFTER.<seção> */
  const mais=!!el.dataset.fonte,arq=el.dataset.fonte||sec;
  const iV=corpo.indexOf(mais?"const MAIS_V=":`V.${sec}=`),iA=corpo.indexOf(mais?"const MAIS_AFTER=":`AFTER.${sec}=`);if(iA<0)return null;
  const cabecalho=corpo.slice(0,iV<0?iA:iV).trim();
  let after=corpo.slice(iA);after=after.slice(after.indexOf("{")+1);const fimA=after.search(/\r?\n\};/);after=fimA<0?after:after.slice(0,fimA);
  const blocos=after.split(/\n(?=  \/\* )/);let pre=blocos[0].trim().startsWith("/*")?"":blocos.shift();
  pre=pre.replace(/(alive=\(\)=>!!document\.getElementById\()"[^"]+"/,`$1"${el.id}"`);
  const temAgain=!!el.querySelector("[data-again],[data-lab-again]");
  const escolhidos=sec==="graficos"?blocos:blocos.filter(b=>(re&&re.test(b))||(temAgain&&/Repetir/.test(b)));
  if(sec==="graficos")escolhidos.unshift(pre),pre="";
  if(!escolhidos.length)return{cabecalho:"",bloco:"",liga:"",nota:"Este card é só HTML + CSS: a animação é feita em CSS (keyframes na aba CSS). Não precisa de JS."};
  return{cabecalho,bloco:(pre?pre.trim()+"\n":"")+escolhidos.join("\n").trim(),liga:"",
    nota:`Trecho de ${arq}.js escolhido pelos ids do card, mais os helpers do topo do arquivo.${/Mola\./.test(cabecalho+escolhidos.join(""))?" Precisa do mola.js, incluído no .html baixado.":""}`};
}
const SHIM=`/* $ devolve um nó solto quando o elemento não existe: o bloco original também cuida de cards vizinhos que não vieram no recorte */
const $=(s,r=document)=>r.querySelector(s)||document.createElement("div");
window.acervoLoad=window.acervoLoad||((url,g)=>new Promise((ok,err)=>{if(g&&window[g]&&!(window[g] instanceof Element))return ok(window[g]);const s=document.createElement("script");s.src=url;s.onload=()=>ok(g?window[g]:true);s.onerror=()=>err(new Error("Não carregou "+url));document.head.appendChild(s)}));`;
function jsFinal(sec,rec,mola){
  if(!rec||!rec.bloco)return "";
  const usaMola=mola&&/Mola\./.test(rec.cabecalho+rec.bloco+rec.liga);
  const bloco=rec.bloco.replace(/document\.querySelector\(/g,"$(");
  return (usaMola?`/* ===== mola.js: motor de molas do acervo ===== */\n${mola}\n\n`:"")+
    `/* ===== ${sec}.js: recorte deste card ===== */\n(function(){\n${SHIM}\n${rec.cabecalho}\n\n${bloco}\n\n${rec.liga}\n})();`;
}

/* ---------- HTML do card com a cadeia de ancestrais (seção, grade) para o CSS alcançar ---------- */
function htmlDoCard(el,anc){
  const c=el.cloneNode(true);c.querySelectorAll(".gif-btn,.codigo-btn").forEach(n=>n.remove());c.classList.remove("gif-host","gif-rec");
  let html=c.outerHTML;
  anc.forEach((a,i)=>{const w=a.cloneNode(false);w.removeAttribute("style");if(i===0)w.style.cssText=`display:block;width:min(100%,${el.offsetWidth}px)`;w.innerHTML="\n"+html+"\n";html=w.outerHTML});
  return html;
}
function pagina(nome,html,css,js,bg){
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(nome)} · Didi's Design Systems Archive</title>
${/Geist|Silkscreen/.test(css)?`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=Silkscreen&display=swap">\n`:""}<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:${bg}}
${css}
</style>
</head>
<body>
${html}
${js?`<${TAG}>\n${js.replace(/<\/script/gi,"<\\/script")}\n</${TAG}>`:""}
</body>
</html>
`;
}

/* ---------- Janela ---------- */
function abrir(el,sec){
  const nome=el.querySelector("h3")?.textContent||el.querySelector(".vt-eyebrow")?.textContent||"componente",slug=slugDe(nome);
  const anc=[];let a=el.parentElement;while(a&&a.id!=="view"&&a!==document.body){anc.push(a);a=a.parentElement}
  const bg=getComputedStyle(el.closest(".vt")||document.body).backgroundColor;
  const abas={html:htmlDoCard(el,anc),css:cssDoCard(el,anc),js:"Carregando o código-fonte no GitHub…"};
  const m=document.createElement("div");m.className="gif-modal";
  m.innerHTML=`<div class="gif-box codigo" role="dialog" aria-label="Código de ${esc(nome)}"><h3>Código de ${esc(nome)}</h3>
   <p>HTML do card, o CSS que ele usa (com os tokens de tema) e o JS do comportamento. O arquivo .html baixado roda sozinho, sem depender deste site.</p>
   <div class="codigo-tabs" role="tablist"><button class="on" data-t="html">HTML</button><button data-t="css">CSS</button><button data-t="js">JS</button></div>
   <pre class="codigo-pre"><code></code></pre><p class="codigo-nota"></p>
   <div class="gif-actions"><a class="vt-btn plain" href="${REPO}${el.dataset.fonte||sec}.js" target="_blank" rel="noopener">Ver a seção no GitHub</a><button class="vt-btn plain" data-close>Fechar</button><button class="vt-btn tinted" data-copiar>Copiar aba</button><a class="vt-btn" data-baixar download="${slug}.html">Baixar .html</a></div></div>`;
  m.addEventListener("click",e=>{if(e.target===m||e.target.closest("[data-close]")){URL.revokeObjectURL(m.dataset.url||"");m.remove()}});
  document.body.appendChild(m);
  const code=m.querySelector("code"),nota=m.querySelector(".codigo-nota"),tabs=m.querySelectorAll(".codigo-tabs button"),baixar=m.querySelector("[data-baixar]");
  let aba="html",notas={html:"",css:"Regras que alcançam o card, tokens usados (claro e escuro) e keyframes. Tema escuro: ponha data-theme=\"dark\" no <html>.",js:""};
  const mostrar=()=>{code.textContent=abas[aba];nota.textContent=notas[aba];nota.hidden=!notas[aba];tabs.forEach(b=>b.classList.toggle("on",b.dataset.t===aba))};
  tabs.forEach(b=>b.addEventListener("click",()=>{aba=b.dataset.t;mostrar()}));
  const kb=s=>`${(new Blob([s]).size/1024).toFixed(1)} KB`;
  const arquivo=js=>{const txt=pagina(nome,abas.html,abas.css,js,bg),blob=new Blob([txt],{type:"text/html"});URL.revokeObjectURL(m.dataset.url||"");m.dataset.url=URL.createObjectURL(blob);baixar.href=m.dataset.url;baixar.textContent=`Baixar .html (${kb(txt)})`;return blob};
  let blob=arquivo("");
  m.querySelector("[data-copiar]").addEventListener("click",e=>{navigator.clipboard.writeText(abas[aba]).then(()=>{e.target.textContent="Copiado";setTimeout(()=>e.target.textContent="Copiar aba",1500)}).catch(()=>{nota.hidden=false;nota.textContent="Não deu para copiar: selecione o texto e use Ctrl+C."})});
  baixar.addEventListener("click",e=>{if(!dlNs)return;e.preventDefault();dlNs.save({filename:`${slug}.html`,data:blob}).then(()=>{nota.hidden=false;nota.textContent="Arquivo salvo."})
    .catch(err=>{nota.hidden=false;nota.textContent=err&&err.code==="declined"?"Download cancelado.":"Não deu para baixar aqui. Use Copiar aba em cada aba."})});
  mostrar();
  Promise.all([fonte(el.dataset.fonte||sec),fonte("mola").catch(()=>"")]).then(([src,mola])=>{
    const rec=recortar(src,sec,el);
    abas.js=rec&&rec.bloco?[rec.cabecalho,rec.bloco,rec.liga].filter(Boolean).join("\n\n"):"";
    notas.js=rec?rec.nota:"Não achei o trecho deste card no código-fonte. Veja a seção inteira no GitHub.";
    if(!abas.js)abas.js="/* "+notas.js+" */";
    blob=arquivo(jsFinal(sec,rec,mola));
  }).catch(e=>{abas.js="/* Não foi possível ler o código-fonte no GitHub ("+(e.message||e)+"). Verifique a conexão ou abra a seção pelo link abaixo. */";notas.js=""}).finally(()=>{if(m.isConnected)mostrar()});
}

function decorar(sec){
  document.querySelectorAll(SECOES[sec]).forEach(el=>{if(el.querySelector(":scope > .codigo-btn"))return;el.classList.add("gif-host");
    const b=document.createElement("button");b.className="codigo-btn";b.type="button";b.title="Ver e baixar o código deste componente";b.innerHTML="<i>&lt;/&gt;</i> Código";
    b.addEventListener("click",e=>{e.stopPropagation();abrir(el,sec)});el.appendChild(b)});
}
Object.keys(SECOES).forEach(sec=>{const orig=AFTER[sec];AFTER[sec]=(...a)=>{orig&&orig(...a);decorar(sec)}});
})();
