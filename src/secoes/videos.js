/* Launch videos: referências de vídeos de lançamento com brief, capítulos e créditos. Base: lowkey.so */
(()=>{
const VID = DATA.videos;
/* Categorias do Lowkey, agrupadas em três eixos */
const GRUPOS = [
 ["Tipo",[["saas-launch-videos","Lançamento SaaS"],["product-demos","Demo de produto"],["feature-announcements","Anúncio de recurso"],["funding-announcements","Captação"]]],
 ["Estilo",[["motion-graphics","Motion graphics"],["product-ui","UI do produto"],["kinetic-typography","Tipografia cinética"],["cinematic","Cinematográfico"],["live-action","Live action"],["screen-recordings","Gravação de tela"],["mixed-media","Mídia mista"],["3d","3D"],["storytelling","Narrativa"],["founder-led","Com o fundador"],["animation","Animação"]]],
 ["Setor",[["ai","IA"],["developer-tools","Ferramentas dev"],["productivity","Produtividade"],["sales-and-marketing","Vendas e marketing"],["design-tools","Design"],["creative-ai","IA criativa"],["consumer-hardware","Hardware"]]]
];
const ROT = Object.fromEntries(GRUPOS.flatMap(g=>g[1]));
const ORD = [["recentes","Recentes"],["vistos","Mais vistos"],["curtos","Mais curtos"],["longos","Mais longos"]];
const PAPEL = {"In-house":"Time interno","Founder":"Fundador","Creator":"Criador","Agency":"Agência","Designer":"Designer"};
let q="", ord="recentes", sel={Tipo:"",Estilo:"",Setor:""}, atual=[];

const num = s=>{const m=/^([\d.]+)([kMB]?)$/.exec(s||"");return m?parseFloat(m[1])*({k:1e3,M:1e6,B:1e9}[m[2]]||1):0};
const tempo = s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
const dataBR = d=>d.split("-").reverse().join("/");
const thumb = (v,w)=>`https://image.mux.com/${v.mux}/thumbnail.webp?time=${v.thumbT||5}&width=${w}`;
const lowkey = (v,t)=>`https://lowkey.so/${v.id}${t!=null?`?t=${t}`:""}`;
const tweetId = v=>(/status\/(\d+)/.exec(v.post)||[])[1];

function filtrar(){
  const n=q.trim().toLowerCase(), ativos=Object.values(sel).filter(Boolean);
  const r=VID.filter(v=>ativos.every(c=>v.cats.includes(c)) && (!n || `${v.empresa} ${v.titulo} ${v.brief} ${v.cats.map(c=>ROT[c]).join(" ")}`.toLowerCase().includes(n)));
  const por={recentes:(a,b)=>b.data.localeCompare(a.data),vistos:(a,b)=>num(b.views)-num(a.views),curtos:(a,b)=>a.dur-b.dur,longos:(a,b)=>b.dur-a.dur}[ord];
  return r.sort(por);
}
const card = v=>`<button type="button" class="lv-card" data-id="${v.id}">
  <span class="lv-thumb"><b aria-hidden="true">${esc(initials(v.empresa))}</b><img loading="lazy" src="${thumb(v,480)}" alt="" onerror="this.remove()"><i>${tempo(v.dur)}</i></span>
  <span class="lv-emp">${esc(v.empresa)}</span>
  <span class="lv-tit">${esc(v.titulo)}</span>
  <span class="lv-meta">${esc(v.views)} views · ${dataBR(v.data)}</span>
</button>`;

V.videos = ()=>{
  const med=[...VID].map(v=>v.dur).sort((a,b)=>a-b)[VID.length>>1];
  return `<section class="sec lv">
    <div class="sec-h"><h2>Launch videos</h2><a href="https://lowkey.so/" target="_blank" rel="noopener">lowkey.so ↗</a></div>
    <p class="lede">Referências de vídeos de lançamento de produto. Cada um traz brief, capítulos com minutagem, créditos e o post original. Duração mediana: ${tempo(med)}.</p>
    <div class="tools">
      <label class="field"><input id="lvQ" placeholder="Empresa, produto, estilo…" autocomplete="off" value="${esc(q)}"></label>
      <div class="chips" id="lvOrd">${ORD.map(([k,l])=>`<button class="chip ${k===ord?"on":""}" data-o="${k}">${l}</button>`).join("")}</div>
    </div>
    <div class="lv-filtros" id="lvFiltros">${GRUPOS.map(([g,cs])=>`<div class="lv-linha"><span>${g}</span><div class="chips" data-g="${g}">
      <button class="chip ${sel[g]?"":"on"}" data-c="">Todos</button>${cs.map(([c,l])=>`<button class="chip ${sel[g]===c?"on":""}" data-c="${c}">${l}<small>${VID.filter(v=>v.cats.includes(c)).length}</small></button>`).join("")}</div></div>`).join("")}</div>
    <div class="count" id="lvCount"></div>
    <div class="lv-grid" id="lvGrid"></div>
    <p class="lv-fonte">Catálogo, categorias, capítulos e números de visualização vêm do <a href="https://lowkey.so/" target="_blank" rel="noopener">Lowkey</a> (leitura de 16/12/2026). Os briefs em português foram reescritos para este acervo. Os vídeos pertencem às empresas e criadores citados em cada ficha e são vistos no post original.</p>
  </section>`;
};

/* Ficha do vídeo */
function ficha(v){
  const i=atual.indexOf(v), tid=tweetId(v);
  const txt=[`${v.empresa} · ${v.titulo} (${tempo(v.dur)})`,v.brief,v.caps.length?"Capítulos:\n"+v.caps.map(c=>`${tempo(c[0])} ${c[1]}`).join("\n"):"",`Post original: ${v.post}`].filter(Boolean).join("\n\n");
  const m=document.createElement("div"); m.className="lv-modal"; m.setAttribute("role","dialog"); m.setAttribute("aria-label",`${v.empresa}: ${v.titulo}`);
  m.innerHTML=`<div class="lv-box">
    <div class="lv-topo">
      <div><span class="lv-emp">${esc(v.empresa)}</span><h3>${esc(v.titulo)}</h3></div>
      <div class="lv-nav"><button type="button" data-n="-1" ${i>0?"":"disabled"} aria-label="Anterior">←</button><button type="button" data-n="1" ${i<atual.length-1?"":"disabled"} aria-label="Próximo">→</button><button type="button" data-n="0" aria-label="Fechar">Esc</button></div>
    </div>
    <div class="lv-corpo">
      <div class="lv-midia">
        <div class="lv-palco" style="aspect-ratio:${v.formato.replace(":","/")}"><b aria-hidden="true">${esc(initials(v.empresa))}</b><img src="${thumb(v,960)}" alt="" onerror="this.remove()">
          ${tid?`<button type="button" class="lv-play" id="lvPlay" aria-label="Assistir ao post original"><span></span>Assistir</button>`:""}</div>
        <div class="lv-links">${ext(v.post,"Post original no X ↗")}${v.web?ext(v.web,`${esc(host(v.web))} ↗`):""}${ext(lowkey(v),"Ficha no Lowkey ↗")}</div>
        <dl class="lv-dados"><div><dt>Duração</dt><dd>${tempo(v.dur)}</dd></div><div><dt>Publicado</dt><dd>${dataBR(v.data)}</dd></div><div><dt>Views</dt><dd>${esc(v.views)}</dd></div><div><dt>Curtidas</dt><dd>${esc(v.curtidas)}</dd></div><div><dt>Formato</dt><dd>${v.formato}</dd></div></dl>
      </div>
      <div class="lv-texto">
        <div class="lv-h"><h4>Brief</h4><button type="button" class="chip" id="lvCopiar">Copiar brief</button></div>
        <p>${esc(v.brief)}</p>
        ${v.caps.length?`<h4>Capítulos</h4><ol class="lv-caps">${v.caps.map((c,k)=>{const fim=(v.caps[k+1]||[v.dur])[0];return `<li><a href="${lowkey(v,c[0])}" target="_blank" rel="noopener"><time>${tempo(c[0])}</time><span>${esc(c[1])}</span><em>${fim-c[0]} s</em><i style="left:${c[0]/v.dur*100}%;width:${Math.max(1,(fim-c[0])/v.dur*100)}%"></i></a></li>`}).join("")}</ol>`:""}
        ${v.cats.length?`<h4>Categorias</h4><div class="chips">${v.cats.map(c=>`<button type="button" class="chip" data-cat="${c}">${ROT[c]||c}</button>`).join("")}</div>`:""}
        ${v.creditos.length?`<h4>Créditos</h4><ul class="lv-cred">${v.creditos.map(c=>`<li><span>${esc(PAPEL[c.papel]||c.papel||"")}</span>${c.url?ext(c.url,esc(c.nome)):esc(c.nome)}</li>`).join("")}</ul>`:""}
      </div>
    </div>
  </div>`;
  /* O post incorporado avisa a própria altura; o palco acompanha para não sobrar faixa vazia */
  const altura=e=>{if(e.origin!=="https://platform.twitter.com")return;const h=((((e.data||{})["twttr.embed"]||{}).params||[])[0]||{}).height,p=m.querySelector(".lv-palco.tocando");if(h&&p)p.style.height=Math.min(h,innerHeight*.7)+"px"};
  addEventListener("message",altura);
  const fechar=()=>{m.remove();removeEventListener("keydown",tecla,true);removeEventListener("message",altura)};
  const ir=d=>{fechar();ficha(atual[i+d])};
  function tecla(e){
    if(e.key==="Escape"){e.stopPropagation();fechar()}
    else if(e.key==="ArrowLeft"&&i>0)ir(-1);
    else if(e.key==="ArrowRight"&&i<atual.length-1)ir(1);
  }
  m.addEventListener("click",e=>{
    if(e.target===m)return fechar();
    const n=e.target.closest("[data-n]"); if(n){+n.dataset.n?ir(+n.dataset.n):fechar();return}
    const c=e.target.closest("[data-cat]"); if(c){const g=GRUPOS.find(x=>x[1].some(y=>y[0]===c.dataset.cat));sel={Tipo:"",Estilo:"",Setor:"",[g[0]]:c.dataset.cat};q="";fechar();route();return}
    if(e.target.closest("#lvPlay")){
      /* Incorporação oficial do post: o vídeo toca a partir do X, na conta de quem publicou */
      const p=m.querySelector(".lv-palco"),tema=getComputedStyle(document.documentElement).colorScheme.includes("dark")?"dark":"light";
      p.classList.add("tocando");p.style.aspectRatio="";
      p.innerHTML=`<iframe src="https://platform.twitter.com/embed/Tweet.html?id=${tid}&theme=${tema}&dnt=true&lang=pt" title="Post original de ${esc(v.empresa)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
      return;
    }
    if(e.target.closest("#lvCopiar")){
      const b=e.target.closest("#lvCopiar"),ok=()=>{b.textContent="Copiado";setTimeout(()=>b.textContent="Copiar brief",1400)};
      (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(ok,()=>{const t=document.createElement("textarea");t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand("copy");ok()}catch(_){}t.remove()});
    }
  });
  addEventListener("keydown",tecla,true);
  document.body.appendChild(m);
  m.querySelector('[data-n="0"]').focus();
}

AFTER.videos = ()=>{
  const draw=()=>{
    atual=filtrar();
    const seg=atual.reduce((a,v)=>a+v.dur,0);
    $("#lvCount").textContent=`${atual.length} de ${VID.length} vídeos${atual.length?` · ${Math.round(seg/60)} min no total`:""}`;
    $("#lvGrid").innerHTML=atual.map(card).join("")||`<div class="empty">Nenhum vídeo com esses filtros.</div>`;
  };
  $("#lvQ").addEventListener("input",e=>{q=e.target.value;draw()});
  $("#lvOrd").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;ord=b.dataset.o;
    document.querySelectorAll("#lvOrd .chip").forEach(c=>c.classList.toggle("on",c===b));draw()});
  $("#lvFiltros").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;const g=b.parentElement.dataset.g;sel[g]=b.dataset.c;
    b.parentElement.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c===b));draw()});
  $("#lvGrid").addEventListener("click",e=>{const c=e.target.closest(".lv-card");if(c)ficha(VID.find(v=>v.id===c.dataset.id))});
  draw();
};
})();
