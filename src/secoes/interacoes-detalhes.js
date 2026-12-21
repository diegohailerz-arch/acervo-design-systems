/* ---------- Interações, parte 3 (29 a 38): detalhes de acabamento ----------
   Releituras sem framework das regras de Jakub Krehel (Make Interfaces Feel Better), Emil Kowalski (skills),
   Vercel (Web Interface Guidelines), transitions.dev e Responsive Strategy (Batuhan Karasakal); a origem
   está na descrição de cada card. Mesmo formato de interacoes.js: html, init(el) devolve demo(t) e reset().
   A lista sai em window.acervoIxDetalhes; interacoes.js junta as três partes na mesma grade. */
(function(){
const T=Mola.t,{mix,seg,clamp,spring,soft,kf}=T;
const tween=(ms,fn,fim)=>{const t0=performance.now();let id;const tk=now=>{const p=Math.min(1,(now-t0)/ms);fn(p);if(p<1)id=requestAnimationFrame(tk);else fim&&fim()};id=requestAnimationFrame(tk);return()=>cancelAnimationFrame(id)};
const ico=d=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const COPIA=`<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>`,OK=`<path d="M5 12.5l4.5 4.5L19 7.5"/>`;
const ITENS=[];
const def=(o)=>ITENS.push(Object.assign(o,{fonte:"interacoes-detalhes"}));
/* Troca suave de um item que some (p=0 visível, p=1 escondido): opacidade, escala e desfoque juntos */
const sumir=(n,p,esc=.25,blur=4)=>{n.style.opacity=1-p;n.style.scale=mix(1,esc,p);n.style.filter=`blur(${blur*p}px)`};

/* 29. Troca de ícone com desfoque */
def({id:"dt-icone",titulo:"Troca de ícone com desfoque",desc:"Copiar vira check: os dois ícones ocupam a mesma célula e trocam com opacidade, escala 0,25 e desfoque de 4 px, e o rótulo troca junto. Volta sozinho em 1,5 s. Jakub Krehel e transitions.dev.",mola:"350ms · ease-smooth-out",dur:4,
 html:`<button class="ix-dt-copia" aria-live="polite"><span class="gl">${ico(COPIA).replace("<svg",'<svg data-atual="true"')}${ico(OK).replace("<svg",'<svg data-atual="false"')}</span><span class="tx"><span data-atual="true">Copiar link</span><span data-atual="false">Copiado</span></span></button>`,
 init(el){const b=el.querySelector(".ix-dt-copia"),par=[...b.querySelectorAll("[data-atual]")];let tm=0;
  const por=ok=>par.forEach((n,i)=>n.dataset.atual=String((i%2===1)===ok));
  b.addEventListener("click",()=>{clearTimeout(tm);por(true);tm=setTimeout(()=>por(false),1500)});
  return{demo(t){const p=soft(seg(t,.5,.85))-soft(seg(t,2.6,2.95));par.forEach((n,i)=>sumir(n,i%2?1-p:p,i<2?.25:.9,i<2?4:2))},
   reset(){clearTimeout(tm);por(false);par.forEach(n=>{n.style.opacity=n.style.scale=n.style.filter=""})}}}
});

/* 30. Entrada em cascata dividida */
const FRASE="Energia que você acompanha de perto";
def({id:"dt-cascata",titulo:"Entrada em cascata dividida",desc:"Em vez de um bloco inteiro surgindo, o título entra palavra por palavra e depois o texto e os botões, cada um subindo 8 px e saindo de um desfoque de 8 px. Jakub Krehel; Emil sugere passos de 30 a 80 ms.",mola:"900ms · passo 60ms",dur:4,
 html:`<div class="ix-dt-casc"><h4>${FRASE.split(" ").map(p=>`<span class="pc">${p}</span>`).join(" ")}</h4><p class="pc">Geração, alertas e relatórios de todas as usinas num só lugar.</p><div class="bt pc"><span class="vt-btn">Começar</span><span class="vt-btn tinted">Ver planos</span></div><button class="ix-dt-rep" aria-label="Repetir a entrada">↻</button></div>`,
 init(el){const w=el.querySelector(".ix-dt-casc"),pcs=[...w.querySelectorAll(".pc")],np=FRASE.split(" ").length;pcs.forEach((n,i)=>n.style.setProperty("--i",i<np?i:i===np?np+1:np+3));
  const tocar=()=>{w.classList.remove("on");void w.offsetWidth;w.classList.add("on")};
  el.querySelector(".ix-dt-rep").addEventListener("click",tocar);tocar();
  return{demo(t){pcs.forEach(n=>{const i=+n.style.getPropertyValue("--i"),t0=.3+i*.06,p=t<3.4?soft(seg(t,t0,t0+.9)):1-soft(seg(t,3.4,3.7));
    n.style.opacity=p;n.style.transform=`translateY(${(1-p)*8}px)`;n.style.filter=`blur(${(1-p)*8}px)`})},
   reset(){pcs.forEach(n=>{n.style.opacity=n.style.transform=n.style.filter=""});tocar()}}}
});

/* 31. Raio concêntrico */
def({id:"dt-raio",titulo:"Raio concêntrico",desc:"Caixa dentro de caixa com o mesmo raio parece apertada nos cantos. O raio de fora é o de dentro mais o espaçamento (12 + 8 = 20 px). Mude o espaçamento e compare. A borda é uma sombra de 1 px, que se adapta a qualquer fundo. Jakub Krehel.",mola:"settle 280/22",dur:4,
 html:`<div class="ix-dt-raio"><div class="fora"><div class="dentro"><b>Usina Araucária</b><span>4,2 MWh hoje</span></div></div><div class="ctl"><div class="vt-seg"><button aria-pressed="false" data-m="igual">Mesmo raio</button><button aria-pressed="true" data-m="conc">Concêntrico</button></div><label>Espaço <input type="range" min="4" max="24" value="8" aria-label="Espaçamento"></label></div><code class="fx"></code></div>`,
 init(el){const fora=el.querySelector(".fora"),rg=el.querySelector("input"),fx=el.querySelector(".fx"),bs=[...el.querySelectorAll(".vt-seg button")];let conc=true;
  const draw=(pad,c)=>{const r=c?12+pad:12;fora.style.padding=pad+"px";fora.style.borderRadius=r+"px";fx.textContent=c?`externo = 12 + ${Math.round(pad)} = ${Math.round(r)} px`:`externo = 12 px (igual ao de dentro)`};
  const m=Mola.criar(8,"settle"),an=Mola.animar([m],()=>draw(m.x,conc));draw(8,true);
  rg.addEventListener("input",()=>{m.alvo=+rg.value;an.iniciar()});
  bs.forEach(b=>b.addEventListener("click",()=>{conc=b.dataset.m==="conc";bs.forEach(x=>x.setAttribute("aria-pressed",x===b));draw(m.x,conc)}));
  return{demo(t){const c=t<1.9,sg=el.querySelector(".vt-seg");sg.__pilula&&sg.__pilula(1,c?1:0,c?1:seg(t,1.9,2.3));
    const pad=kf(t,[[0,8],[.3,8],[1.1,22],[1.7,22],[2.4,22],[3.2,8]],spring);rg.value=Math.round(pad);draw(pad,c)},
   reset(){conc=true;bs.forEach(x=>x.setAttribute("aria-pressed",x.dataset.m==="conc"));rg.value=8;m.fixar(8);draw(8,true)}}}
});

/* 32. Números tabulares */
const relogio=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
def({id:"dt-tabular",titulo:"Números tabulares",desc:"Na esquerda os dígitos têm larguras diferentes e o texto treme a cada segundo. Na direita, tabular-nums mais uma cópia invisível de \"00:00\" na mesma célula reserva a largura, e nem a virada de 10:00 para 9:59 mexe. Jakub Krehel e Emil Kowalski.",mola:"nenhuma, a largura é reservada",dur:4,
 html:`<div class="ix-dt-tab"><div class="col"><small>Proporcional</small><span class="rl prop">10:08</span></div><div class="col"><small>Tabular e reservado</small><span class="rl tab"><span aria-hidden="true">00:00</span><span class="v">10:08</span></span></div><button class="vt-btn tinted">Contar</button></div>`,
 init(el){const a=el.querySelector(".prop"),b=el.querySelector(".tab .v"),btn=el.querySelector("button");let parar=null;
  const pos=s=>{a.textContent=b.textContent=relogio(s)};
  btn.addEventListener("click",()=>{parar&&parar();parar=tween(2400,p=>pos(608-Math.round(p*20)))});
  return{demo(t){pos(608-Math.round(clamp((t-.3)/3.2)*20))},reset(){parar&&parar();pos(608)}}}
});

/* 33. Menu que nasce do botão */
def({id:"dt-menu",titulo:"Menu que nasce do botão",desc:"O menu cresce de 0,97 a partir do canto que encosta no botão: para baixo no de cima, para cima no de baixo. Abre em 250 ms e fecha em 150 ms; fechado fica inerte, e Esc fecha. Emil Kowalski e transitions.dev.",mola:"250ms abre · 150ms fecha",dur:4,
 html:`<div class="ix-dt-menu">${["baixo","cima"].map((l,k)=>`<div class="ancora ${l}"><button class="vt-btn tinted" aria-expanded="false" aria-controls="ix-dt-m${k}">${k?"Mais ações":"Usina"}</button><div class="mn" id="ix-dt-m${k}" role="menu" inert>${(k?["Duplicar","Arquivar","Excluir"]:["Abrir painel","Ver alertas","Exportar"]).map(x=>`<button role="menuitem">${x}</button>`).join("")}</div></div>`).join("")}</div>`,
 init(el){const as=[...el.querySelectorAll(".ancora")];
  const abrir=(a,on)=>{const b=a.querySelector(":scope > button"),mn=a.querySelector(".mn");a.classList.toggle("aberto",on);b.setAttribute("aria-expanded",on);mn.inert=!on;if(on)mn.querySelector("button").focus({preventScroll:true})};
  as.forEach(a=>{a.querySelector(":scope > button").addEventListener("click",()=>{const on=!a.classList.contains("aberto");as.forEach(x=>abrir(x,false));abrir(a,on)});
    a.querySelectorAll(".mn button").forEach(x=>x.addEventListener("click",()=>{abrir(a,false);a.querySelector(":scope > button").focus()}));
    a.addEventListener("keydown",e=>{if(e.key==="Escape"&&a.classList.contains("aberto")){abrir(a,false);a.querySelector(":scope > button").focus()}})});
  return{demo(t){as.forEach((a,k)=>{const t0=k?2.1:.3,p=soft(seg(t,t0,t0+.25))-soft(seg(t,t0+1.3,t0+1.45)),mn=a.querySelector(".mn");
    mn.style.opacity=p;mn.style.scale=mix(.97,1,p);a.classList.toggle("aberto",p>.01)})},
   reset(){as.forEach(a=>{const mn=a.querySelector(".mn");mn.style.opacity=mn.style.scale="";abrir(a,false)})}}}
});

/* 34. Dicas agrupadas */
const FERR=[["Negrito",`<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>`],["Link",`<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>`],["Lista",`<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>`],["Imagem",`<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-9 9"/>`]];
def({id:"dt-dica",titulo:"Dicas agrupadas",desc:"A primeira dica espera meio segundo; enquanto uma está aberta, as vizinhas aparecem na hora e a caixa desliza até o próximo botão. Saindo da barra, some sem animação. Foco pelo teclado mostra a dica também. Vercel, Jakub Krehel e transitions.dev.",mola:"atraso 500ms · desliza 160ms",dur:4,
 html:`<div class="ix-dt-dica"><div class="barra" role="toolbar" aria-label="Formatação">${FERR.map(([n,d])=>`<button aria-label="${n}">${ico(d)}</button>`).join("")}</div><div class="tip" role="tooltip" aria-hidden="true"></div></div><i class="ix-cursor"></i>`,
 init(el){const w=el.querySelector(".ix-dt-dica"),bar=w.querySelector(".barra"),bs=[...bar.children],tip=w.querySelector(".tip");let tm=0,graca=0,aberta=false;
  const cx=b=>b.offsetLeft+bar.offsetLeft+b.offsetWidth/2;
  const por=(b,anima)=>{tip.textContent=b.getAttribute("aria-label");tip.classList.toggle("move",anima);tip.style.transform=`translateX(${cx(b)}px) translateX(-50%)`;tip.classList.add("on");aberta=true};
  const entra=b=>{clearTimeout(tm);clearTimeout(graca);if(aberta)por(b,true);else tm=setTimeout(()=>por(b,false),500)};
  const sai=()=>{clearTimeout(tm);tip.classList.remove("on");graca=setTimeout(()=>aberta=false,300)};
  bs.forEach(b=>{b.addEventListener("pointerenter",()=>entra(b));b.addEventListener("focus",()=>{clearTimeout(tm);por(b,aberta)});b.addEventListener("blur",sai)});
  bar.addEventListener("pointerleave",sai);
  return{demo(t){const st=el.querySelector(".an-stage").getBoundingClientRect(),br=bar.getBoundingClientRect(),cs=bs.map(cx);
    const x=kf(t,[[0,cs[0]-70],[.3,cs[0]-70],[.6,cs[0]],[1.4,cs[0]],[1.6,cs[1]],[2.1,cs[1]],[2.3,cs[2]],[2.8,cs[2]],[3,cs[3]],[3.4,cs[3]],[3.7,cs[3]+80]]);
    const visivel=t>=1.1&&t<3.45,i=cs.reduce((k,c,j)=>Math.abs(c-x)<Math.abs(cs[k]-x)?j:k,0);tip.classList.remove("move");
    tip.textContent=FERR[i][0];tip.style.transform=`translateX(${t<1.1?cs[0]:x}px) translateX(-50%)`;tip.style.opacity=visivel?soft(seg(t,1.1,1.25)):0;
    el.querySelector(".ix-cursor").style.transform=`translate(${br.left-st.left-bar.offsetLeft+x}px,${br.top-st.top+br.height*.6}px)`},
   reset(){clearTimeout(tm);clearTimeout(graca);aberta=false;tip.classList.remove("on","move");tip.style.opacity="";tip.style.transform=""}}}
});

/* 35. Erro com tremida */
const tremor=p=>p<=0||p>=1?0:Math.sin(p*Math.PI*5)*6*(1-p);
def({id:"dt-tremer",titulo:"Erro com tremida",desc:"Mande sem um e-mail válido: o campo treme 6 px de um lado para o outro, a borda fica vermelha e a mensagem diz o que corrigir, ligada ao campo por aria-describedby. Depois de 3 s volta ao normal. transitions.dev e Vercel.",mola:"tremida 320ms · volta em 3s",dur:4,
 html:`<form class="ix-dt-erro" novalidate><label for="ix-dt-mail">E-mail</label><div class="lin"><input id="ix-dt-mail" type="email" placeholder="voce@empresa.com…" aria-describedby="ix-dt-msg" autocomplete="off"><button class="vt-btn">Entrar</button></div><p id="ix-dt-msg" aria-live="polite"></p></form>`,
 init(el){const f=el.querySelector("form"),inp=f.querySelector("input"),msg=f.querySelector("p");let tm=0,parar=null;
  const estado=(err,ok)=>{f.classList.toggle("err",!!err);f.classList.toggle("ok",!!ok);inp.setAttribute("aria-invalid",!!err);msg.textContent=err||ok||""};
  f.addEventListener("submit",e=>{e.preventDefault();clearTimeout(tm);parar&&parar();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value)){estado(inp.value?"Falta o domínio: algo como @empresa.com.":"Digite o e-mail para entrar.");
      if(!Mola.reduzir())parar=tween(320,p=>inp.style.transform=`translateX(${tremor(p)}px)`);tm=setTimeout(()=>estado(),3000)}else estado(null,"Link de acesso enviado.")});
  return{demo(t){inp.value=t<.2?"":"diego@solan".slice(0,Math.round(clamp((t-.2)/.4)*11));const e=t>=.8&&t<3.4;
    inp.style.transform=`translateX(${tremor(seg(t,.8,1.12))}px)`;f.classList.toggle("err",e);msg.textContent=e?"Falta o domínio: algo como @empresa.com.":"";msg.style.opacity=e?soft(seg(t,.8,1)):0},
   reset(){clearTimeout(tm);parar&&parar();inp.value="";inp.style.transform="";msg.style.opacity="";estado()}}}
});

/* 36. Botão que espera do jeito certo */
def({id:"dt-espera",titulo:"Botão que espera do jeito certo",desc:"Resposta rápida não mostra carregando nenhum: o botão vai direto para Salvo. Se passar de 200 ms, entra o indicador, que fica pelo menos 400 ms para não piscar. A largura não muda entre os rótulos. Vercel Web Interface Guidelines.",mola:"atraso 200ms · mínimo 400ms",dur:4,
 html:`<div class="ix-dt-esp"><div class="vt-seg"><button aria-pressed="true" data-ms="120">Rede rápida</button><button aria-pressed="false" data-ms="1500">Rede lenta</button></div><button class="ix-dt-salvar"><span class="ro" data-e="0">Salvar</span><span class="ro" data-e="1"><i class="sp"></i>Salvando…</span><span class="ro" data-e="2">${ico(OK)} Salvo</span></button></div>`,
 init(el){const b=el.querySelector(".ix-dt-salvar"),bs=[...el.querySelectorAll(".vt-seg button")],ro=[...b.querySelectorAll(".ro")];let ms=120,tms=[];
  const ir=e=>{b.dataset.e=e;b.setAttribute("aria-busy",e===1)};ir(0);
  bs.forEach(x=>x.addEventListener("click",()=>{ms=+x.dataset.ms;bs.forEach(y=>y.setAttribute("aria-pressed",y===x))}));
  /* Indicador só depois de 200 ms; uma vez à vista, fica pelo menos 400 ms */
  b.addEventListener("click",()=>{if(+b.dataset.e)return;let visto=0;
    tms=[setTimeout(()=>{ir(1);visto=performance.now()},200),setTimeout(()=>{clearTimeout(tms[0]);const resta=visto?Math.max(0,visto+400-performance.now()):0;
      tms.push(setTimeout(()=>{ir(2);tms.push(setTimeout(()=>ir(0),1400))},resta))},ms)]});
  const vis=(t,a,z)=>soft(seg(t,a,a+.15))-soft(seg(t,z,z+.15));
  return{demo(t){const sg=el.querySelector(".vt-seg");sg.__pilula&&sg.__pilula(1,1,1);
    [1-vis(t,.7,3.4),vis(t,.7,2.2),vis(t,2.2,3.4)].forEach((p,i)=>{const n=ro[i];sumir(n,1-p,1,2);n.style.translate=`0 ${(1-p)*4}px`});b.dataset.e=t<.7||t>=3.4?0:t<2.2?1:2},
   reset(){tms.forEach(clearTimeout);ro.forEach(n=>{n.style.opacity=n.style.scale=n.style.filter=n.style.translate=""});ir(0)}}}
});

/* 37. Tabela que vira cartões */
const USINAS=[["Araucária","Gerando","4,2 MWh"],["Solar Sul","Alerta","3,1 MWh"],["Campo Alto","Gerando","2,7 MWh"]];
def({id:"dt-tabela",titulo:"Tabela que vira cartões",desc:"Arraste a borda direita: quando as colunas deixam de caber (o ponto vem da soma das larguras mínimas, não do aparelho), cada linha vira um cartão com nome, valor e status, na mesma ordem. É uma container query, então funciona em qualquer coluna da página. Responsive Strategy, de Batuhan Karasakal.",mola:"container query a 20rem",dur:4,wide:true,
 html:`<div class="ix-dt-tb"><div class="cx"><table><thead><tr><th>Usina</th><th>Status</th><th>Hoje</th></tr></thead><tbody>${USINAS.map(([a,b,c])=>`<tr><td>${a}</td><td><span class="st${b==="Alerta"?" al":""}">${b}</span></td><td>${c}</td></tr>`).join("")}</tbody></table></div><button class="alca" aria-label="Largura da tabela: use as setas"></button></div>`,
 init(el){const w=el.querySelector(".ix-dt-tb"),cx=w.querySelector(".cx"),h=w.querySelector(".alca");let larg=null,x0=0,l0=0,drag=false;
  const max=()=>w.clientWidth,por=v=>{larg=clamp(v,170,max());cx.style.width=larg+"px";h.style.left=larg+"px"};
  h.addEventListener("pointerdown",e=>{drag=true;h.setPointerCapture(e.pointerId);x0=e.clientX;l0=cx.offsetWidth});
  h.addEventListener("pointermove",e=>{if(drag)por(l0+e.clientX-x0)});h.addEventListener("pointerup",()=>drag=false);
  h.addEventListener("keydown",e=>{const d={ArrowLeft:-20,ArrowRight:20}[e.key];if(d){e.preventDefault();por(cx.offsetWidth+d)}});
  requestAnimationFrame(()=>por(max()));
  return{demo(t){por(kf(t,[[0,max()],[.3,max()],[1.6,190],[2.6,190],[3.6,max()]],T.io))},reset(){por(max())}}}
});

/* 38. Transição x keyframes */
const VAI=[[.3,1],[.6,0],[1.9,1],[2.25,0],[2.5,1]];
const posEm=(t,interrompe)=>{let x=0;for(let i=0;i<VAI.length;i++){const[te,alvo]=VAI[i];if(t<te)break;const fim=i+1<VAI.length?Math.min(t,VAI[i+1][0]):t;
  const de=interrompe?x:1-alvo;x=mix(de,alvo,soft(seg(fim,te,te+.5)))}return x};
def({id:"dt-interromper",titulo:"Transição x keyframes",desc:"Clique várias vezes seguidas. A transição (em cima) volta do ponto onde está; a animação por keyframes (embaixo) pula para a outra ponta e recomeça. Para interação, transição; keyframes só para sequências que tocam uma vez. Jakub Krehel e Emil Kowalski.",mola:"500ms · ease-smooth-out",dur:4,
 html:`<div class="ix-dt-int"><div class="trilho tr"><small>transition</small><i></i></div><div class="trilho kf"><small>@keyframes</small><i></i></div><button class="vt-btn tinted" aria-pressed="false">Alternar</button></div>`,
 init(el){const w=el.querySelector(".ix-dt-int"),b=w.querySelector("button");
  b.addEventListener("click",()=>{const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);w.classList.toggle("on",on);w.classList.add("mexeu")});
  return{demo(t){const[a,k]=w.querySelectorAll(".trilho i"),W=w.querySelector(".trilho").clientWidth-28;a.style.transform=`translateX(${posEm(t,true)*W}px)`;k.style.transform=`translateX(${posEm(t,false)*W}px)`},
   reset(){b.setAttribute("aria-pressed",false);w.classList.remove("on","mexeu");w.querySelectorAll(".trilho i").forEach(n=>n.style.transform="")}}}
});

window.acervoIxDetalhes=ITENS;
})();
