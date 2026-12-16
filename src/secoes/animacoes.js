/* ---------- Animações: 20 elementos de UI com movimento ---------- */
(function(){
const ico={
 chev:`<svg width="8" height="13" viewBox="0 0 8 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5 6.5 6.5l-5 5"/></svg>`,
 home:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/></svg>`,
 chart:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="12" width="4" height="9" rx="1.5"/><rect x="10" y="7" width="4" height="14" rx="1.5"/><rect x="17" y="3" width="4" height="18" rx="1.5"/></svg>`,
 bolt:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>`,
 user:`<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.5"/><path d="M3 21a9 9 0 0 1 18 0z"/></svg>`,
 heart:`<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 4.5 6.8 4.5c2.2 0 3.9 1.2 5.2 3 1.3-1.8 3-3 5.2-3 3.8 0 5.8 3.9 4.4 7.2C19.5 16.4 12 21 12 21z" stroke-linejoin="round"/></svg>`,
 play:`<svg class="pl" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>`,
 pause:`<svg class="pa" viewBox="0 0 24 24" fill="currentColor"><rect x="5.5" y="4" width="4.5" height="16" rx="1.5"/><rect x="14" y="4" width="4.5" height="16" rx="1.5"/></svg>`,
 check:`<svg class="an-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`
};
const card=(id,t,d,stage,again=true,wide=false)=>`<div class="an-card${wide?" wide":""}" id="an-${id}"><div class="an-stage">${stage}</div><div class="an-meta"><div><h3>${t}</h3><p>${d}</p></div>${again?`<button class="an-again" data-again="${id}">Repetir</button>`:""}</div></div>`;

const NOTIFS=[["Hub","#007AFF","Novo chamado aberto","Usina Cascavel · inversor 3 offline"],["Agenda","#FF3B30","Visita técnica em 30 min","Usina Araucária"],["Mensagens","#34C759","Ana","A proposta foi aprovada!"],["Solan IoT","#FF9500","Geração abaixo do esperado","Usina Toledo · −18%"]];
let nIdx=0;

V.animacoes=()=>`<section class="sec"><div class="vt">
 <div class="vt-intro"><div><h2>Animações</h2><p>Elementos de interface com movimento: molas, transições de estado, gestos de arrastar e microinterações. Clique, arraste e passe o mouse. Quem ativou a redução de movimento no sistema vê as versões estáticas.</p></div><span class="vt-tag">Interativo</span></div>
 <div class="an-grid">
 ${card("island","Ilha dinâmica","Pílula que cresce com mola para mostrar atividade em andamento. Clique para trocar o estado.",`<div class="an-island" id="island" data-s="0" role="button" tabindex="0" aria-label="Trocar estado da ilha"><div class="c c0"><span class="an-dot"></span><span style="margin-left:auto;font-variant-numeric:tabular-nums">0:42</span></div><div class="c c1"><span class="an-dot"></span>Gravando visita<span style="margin-left:auto;color:#FF453A;font-variant-numeric:tabular-nums">02:15</span></div><div class="c c2"><span class="art"></span><span style="display:flex;flex-direction:column;gap:2px"><b>Relatório pronto</b><span style="opacity:.6;font-size:12px">Usina Araucária · PDF</span></span><span class="wave"><i></i><i></i><i></i><i></i></span></div></div>`,false)}
 ${card("notif","Notificações empilhadas","Banners que descem com mola e somem sozinhos depois de alguns segundos.",`<div class="an-notifs" id="notifs"></div><button class="vt-btn" id="notifBtn" style="margin-top:110px">Enviar notificação</button>`,false)}
 ${card("sbtn","Botão com estados","Do texto para o carregando e para o concluído, com a largura mudando suavemente.",`<button class="an-sbtn" id="sbtn" data-s="idle">Salvar alterações</button>`,false)}
 ${card("like","Curtir","Coração com pulso e partículas, e o contador sobe junto.",`<div style="display:flex;align-items:center;gap:10px"><button class="an-like" id="like" aria-pressed="false" aria-label="Curtir">${ico.heart}<span class="burst">${Array.from({length:8},(_,i)=>`<i style="--a:${i*45}deg;background:${["#FF2D55","#FF9500","#AF52DE","#007AFF"][i%4]}"></i>`).join("")}</span></button><span class="an-count" id="likeN">128</span></div>`,false)}
 ${card("loaders","Indicadores de carregamento","Indicador de atividade de 8 traços, arco giratório, três pontos e barra indeterminada.",`<div class="an-loaders"><div class="an-activity">${Array.from({length:8},(_,i)=>`<i style="transform:rotate(${i*45}deg);animation-delay:${-1+i/8}s"></i>`).join("")}</div><svg class="an-ringload" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14" stroke="var(--vt-fill2)"/><circle class="arc" cx="17" cy="17" r="14"/></svg><div class="an-dots3"><i></i><i></i><i></i></div><div class="an-indet"><i></i></div></div>`,false)}
 ${card("dl","Download com anel","Clique para baixar; o anel enche e o ícone vira um quadrado de parar.",`<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><button class="an-dl" id="dl" data-s="idle" aria-label="Baixar"><svg viewBox="0 0 64 64"><circle class="tr" cx="32" cy="32" r="28"/><circle class="pr" cx="32" cy="32" r="28"/></svg><span class="ic"></span></button><span class="an-pct" id="dlPct">Baixar</span></div>`)}
 ${card("sk","Skeleton para conteúdo","Silhueta com brilho enquanto carrega, depois o conteúdo entra em cascata.",`<div class="an-sk loading" id="sk"><div class="row"><span class="av" id="skAv"></span><div style="flex:1;display:flex;flex-direction:column;gap:7px"><span class="ln" style="width:70%" id="skT"></span><span class="ln" style="width:45%" id="skS"></span></div></div><div class="blk" id="skB"></div><span class="ln" style="width:85%" id="skL"></span></div>`)}
 ${card("odo","Contador rolante","Cada dígito rola como um odômetro até o novo valor.",`<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><span class="vt-eyebrow">Geração acumulada</span><div class="an-odo" id="odo"></div></div>`)}
 ${card("tabs","Tab bar","A pílula desliza com mola até a aba escolhida e o ícone dá um pulo.",`<div class="an-tabbar" id="tabbar"><span class="pill"></span>${[["home","Início"],["chart","Gráficos"],["bolt","Usinas"],["user","Perfil"]].map(([k,l],i)=>`<button class="${i?"":"on"}">${ico[k]}${l}</button>`).join("")}</div>`,false)}
 ${card("acc","Accordion","Abre e fecha com altura animada, sem saltos.",`<div class="an-acc" id="acc">${[["O que é um design token?","Uma variável com nome que guarda uma decisão de design, como uma cor ou um espaçamento."],["Quando usar um modal?","Quando a tarefa precisa de atenção total e é curta. Para o resto, prefira uma página ou um painel."],["Como testar contraste?","Use um verificador como o da WebAIM. Texto normal precisa de 4,5:1."]].map(([q,a],i)=>`<div class="it${i?"":" open"}"><button aria-expanded="${!i}">${q}${ico.chev}</button><div class="bd"><div>${a}</div></div></div>`).join("")}</div>`,false)}
 ${card("sheet","Folha arrastável","Arraste a alça para cima ou para baixo; a folha encaixa em três alturas.",`<div class="an-phone"><div class="notch"></div><div class="an-mapbg"></div><span class="an-pin"></span><div class="an-sheet" id="sheet"><div class="grab"></div><h4>Usina Araucária</h4><div class="vt-sub" style="margin-bottom:8px">Gerando 412 kW agora</div>${[["#007AFF","Ver geração"],["#34C759","Abrir chamado"],["#FF9500","Agendar visita"],["#AF52DE","Compartilhar"]].map(([c,t])=>`<div class="opt"><i style="background:${c}"></i>${t}</div>`).join("")}</div></div>`,false)}
 ${card("swipe","Deslizar para excluir","Arraste uma linha para a esquerda. Passando da metade, ela é removida.",`<div class="an-phone"><div class="notch"></div><div class="scr"><b style="font-size:20px">Alertas</b><div class="an-swipe" id="swipe"></div></div></div>`)}
 ${card("tilt","Cartão 3D","Inclina acompanhando o ponteiro, com reflexo de luz.",`<div class="an-tilt" id="tilt"><div style="display:flex;justify-content:space-between"><span class="chip"></span><b style="font-size:14px">Solan</b></div><div class="num">5021 •••• •••• 2026</div><div class="row"><span>DIEGO H.</span><span>12/29</span></div></div>`,false)}
 ${card("car","Carrossel","Rolagem com encaixe; o ponto ativo se alonga.",`<div class="an-car" id="car"><div class="tr">${[["#007AFF","#5AC8FA","Tokens"],["#FF9500","#FF2D55","Componentes"],["#AF52DE","#5856D6","Padrões"],["#34C759","#30B0C7","Acessibilidade"]].map(([a,b,t])=>`<div class="sl" style="background:linear-gradient(135deg,${a},${b})">${t}</div>`).join("")}</div><div class="dots">${[0,1,2,3].map(i=>`<i class="${i?"":"on"}"></i>`).join("")}</div></div>`,false)}
 ${card("chat","Conversa","Bolhas que surgem com mola e indicador de digitação.",`<div class="an-chat" id="chat"></div>`)}
 ${card("play","Play e pausa","Os ícones giram e trocam; o equalizador acompanha.",`<div style="display:flex;align-items:center;gap:18px"><button class="an-play" id="play" aria-pressed="false" aria-label="Tocar">${ico.play}${ico.pause}</button><div class="an-eq">${Array.from({length:7},()=>"<i></i>").join("")}</div></div>`,false)}
 ${card("conf","Comemoração","Confete em canvas quando uma meta é batida.",`<canvas class="an-confetti" id="confCv"></canvas><div class="an-goal">Meta do mês batida<small>412 de 400 MWh</small><button class="vt-btn" id="confBtn" style="margin-top:14px;display:inline-block">Comemorar</button></div>`,false)}
 ${card("ctx","Menu de contexto","Clique no cartão: ele cresce, o fundo desfoca e o menu abre com zoom.",`<button class="an-ctx-target" id="ctxT"><b>Relatório.pdf</b><div class="vt-sub">2,4 MB · ontem</div></button><div class="an-ctx-back" id="ctxB"></div><div class="an-ctx" id="ctxM"><button>Compartilhar <span>↗</span></button><button>Duplicar <span>⧉</span></button><button>Renomear <span>✎</span></button><button class="red">Apagar <span>⌫</span></button></div>`,false)}
 ${card("todo","Lista de tarefas","O círculo enche com mola e o texto é riscado da esquerda para a direita.",`<div class="an-todo">${["Revisar paleta de cores","Documentar o botão","Publicar versão 2.4","Avisar o time"].map((t,i)=>`<label><input type="checkbox" ${i===0?"checked":""}><span>${t}</span></label>`).join("")}</div>`,false)}
 ${card("type","Título que aparece","Palavras entram uma a uma, saindo do desfoque.",`<div class="an-type" id="typeT"></div>`)}
 </div></div></section>`;

AFTER.animacoes=()=>{
  const timers=[];const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
  const alive=()=>!!document.getElementById("an-island");

  /* Ilha */
  const isl=$("#island");const step=()=>{isl.dataset.s=(+isl.dataset.s+1)%3};
  isl.addEventListener("click",step);isl.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();step()}});

  /* Notificações */
  const box=$("#notifs");
  const push=()=>{const [ap,c,t,s]=NOTIFS[nIdx++%NOTIFS.length];const el=document.createElement("div");el.className="an-notif";
    el.innerHTML=`<span class="ap" style="background:${c}">${ap[0]}</span><div style="min-width:0"><b>${t}</b><span>${s}</span></div><small>agora</small>`;
    box.prepend(el);while(box.children.length>3)box.lastChild.remove();later(()=>{el.classList.add("out");later(()=>el.remove(),400)},4200)};
  $("#notifBtn").addEventListener("click",push);push();

  /* Botão com estados */
  const sb=$("#sbtn");sb.addEventListener("click",()=>{if(sb.dataset.s!=="idle")return;sb.dataset.s="loading";sb.innerHTML=`<span class="sp"></span>`;sb.setAttribute("aria-label","Salvando");
    later(()=>{sb.dataset.s="done";sb.innerHTML=ico.check;sb.setAttribute("aria-label","Salvo");later(()=>{sb.dataset.s="idle";sb.textContent="Salvar alterações";sb.removeAttribute("aria-label")},1800)},1600)});

  /* Curtir */
  const lk=$("#like"),ln=$("#likeN");lk.addEventListener("click",()=>{const on=!lk.classList.contains("on");lk.classList.toggle("on",on);lk.setAttribute("aria-pressed",on);ln.textContent=128+(on?1:0)});

  /* Download */
  const dl=$("#dl"),pr=dl.querySelector(".pr"),pc=$("#dlPct");let dlT=null;
  const runDl=()=>{clearInterval(dlT);let p=0;dl.dataset.s="run";dlT=setInterval(()=>{if(!alive())return clearInterval(dlT);p=Math.min(100,p+2+Math.random()*5);pr.style.strokeDashoffset=176*(1-p/100);pc.textContent=Math.round(p)+"%";
    if(p>=100){clearInterval(dlT);pc.textContent="Concluído";dl.dataset.s="idle"}},90)};
  const resetDl=()=>{clearInterval(dlT);dl.dataset.s="idle";pr.style.strokeDashoffset=176;pc.textContent="Baixar"};
  dl.addEventListener("click",()=>dl.dataset.s==="run"?resetDl():runDl());

  /* Skeleton */
  const sk=$("#sk"),skHTML=sk.innerHTML;const fill=()=>{sk.innerHTML=skHTML;sk.classList.add("loading");
    later(()=>{if(!alive())return;sk.classList.remove("loading");$("#skAv").style.background="linear-gradient(135deg,#FF9500,#FF2D55)";$("#skT").outerHTML=`<b id="skT" style="font-size:15px">Ana Ribeiro</b>`;$("#skS").outerHTML=`<span id="skS" class="vt-sub">Engenharia · há 5 min</span>`;
      $("#skB").style.background="linear-gradient(135deg,var(--vt-blue-soft),var(--vt-fill))";$("#skL").outerHTML=`<span id="skL" style="font-size:13px">Termografia da Usina Araucária anexada ao chamado.</span>`},1800)};
  fill();

  /* Odômetro */
  const odo=$("#odo");const setOdo=v=>{const s=v.toLocaleString("pt-BR");odo.innerHTML=s.split("").map(ch=>/\d/.test(ch)?`<span class="d" data-v="${ch}">${Array.from({length:10},(_,i)=>`<span class="s">${i}</span>`).join("")}</span>`:`<span>${ch}</span>`).join("")+"<small>kWh</small>";
    requestAnimationFrame(()=>requestAnimationFrame(()=>odo.querySelectorAll(".d").forEach((d,i)=>{d.style.transitionDelay=i*.06+"s";d.style.transform=`translateY(${-d.dataset.v*1.1}em)`})))};
  let odoV=184213;setOdo(odoV);

  /* Tab bar */
  /* Duas molas, uma por borda: a borda que vai na frente usa "lead" e a de trás "trail", e a pílula estica como borracha */
  const tb=$("#tabbar"),pill=tb.querySelector(".pill");
  const eL=Mola.criar(0,"lead"),eR=Mola.criar(0,"trail");
  const drawPill=()=>{pill.style.left=eL.x+"px";pill.style.width=Math.max(10,eR.x-eL.x)+"px"};
  const anPill=Mola.animar([eL,eR],drawPill);
  const place=(b,now)=>{const l=b.offsetLeft,r=l+b.offsetWidth;
    if(now||Mola.reduzir()){eL.fixar(l);eR.fixar(r);drawPill();return}
    const indoDireita=l>eL.x;eL.preset(indoDireita?"trail":"lead");eR.preset(indoDireita?"lead":"trail");eL.alvo=l;eR.alvo=r;anPill.iniciar()};
  later(()=>place(tb.querySelector(".on"),true),30);
  tb.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;tb.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));place(b)});

  /* Accordion */
  $("#acc").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const it=b.parentElement;const open=!it.classList.contains("open");it.classList.toggle("open",open);b.setAttribute("aria-expanded",open)});

  /* Folha arrastável */
  /* Ao soltar, a mola "settle" leva a folha ao encaixe mais próximo, herdando a velocidade do arraste */
  const sh=$("#sheet"),SNAP=[200,110,20];let y0=0,s0=0,lastY=0,lastT=0,vel=0;
  const my=Mola.criar(200,"settle");const setY=y=>{sh.style.transform=`translateY(${y}px)`};
  const anSh=Mola.animar([my],()=>setY(my.x));
  sh.addEventListener("pointerdown",e=>{sh.setPointerCapture(e.pointerId);sh.classList.add("drag");anSh.parar();y0=e.clientY;s0=my.x;lastY=e.clientY;lastT=performance.now();vel=0});
  sh.addEventListener("pointermove",e=>{if(!sh.classList.contains("drag"))return;let y=s0+e.clientY-y0;if(y<20)y=20-(20-y)*.3;if(y>200)y=200+(y-200)*.3;
    const now=performance.now();if(now>lastT)vel=(e.clientY-lastY)/((now-lastT)/1000);lastY=e.clientY;lastT=now;my.fixar(y);setY(y)});
  const end=()=>{if(!sh.classList.contains("drag"))return;sh.classList.remove("drag");const y=my.x,moved=Math.abs(y-s0)<4;
    const proj=y+vel*.12;let t=SNAP.reduce((a,b)=>Math.abs(b-proj)<Math.abs(a-proj)?b:a);if(moved)t=s0===200?110:s0===110?20:200;
    my.empurrar(moved?0:vel);my.alvo=t;if(Mola.reduzir()){my.fixar(t);setY(t)}else anSh.iniciar()};
  sh.addEventListener("pointerup",end);sh.addEventListener("pointercancel",end);setY(200);

  /* Deslizar para excluir */
  const sw=$("#swipe");const fillSwipe=()=>{sw.innerHTML=[["Inversor offline","Usina Cascavel · 09:12"],["Geração baixa","Usina Toledo · 08:40"],["Porta aberta","Usina Londrina · ontem"],["Fatura vencendo","Cliente Itaipu Agro"]].map(([t,s])=>`<div class="an-srow"><div class="del">Apagar</div><div class="fg"><b>${t}</b><span>${s}</span></div></div>`).join("")};
  fillSwipe();
  sw.addEventListener("pointerdown",e=>{const fg=e.target.closest(".fg");if(!fg)return;fg.setPointerCapture(e.pointerId);fg.classList.add("drag");const x0=e.clientX,W=fg.offsetWidth;let dx=0;
    const mv=ev=>{dx=Math.min(0,ev.clientX-x0);fg.style.transform=`translateX(${dx}px)`};
    const up=()=>{fg.classList.remove("drag");fg.removeEventListener("pointermove",mv);fg.removeEventListener("pointerup",up);fg.removeEventListener("pointercancel",up);
      if(dx<-W*.5){fg.style.transform=`translateX(${-W}px)`;later(()=>fg.parentElement.classList.add("gone"),200)}else if(dx<-60){fg.style.transform="translateX(-90px)"}else fg.style.transform=""};
    fg.addEventListener("pointermove",mv);fg.addEventListener("pointerup",up);fg.addEventListener("pointercancel",up)});
  sw.addEventListener("click",e=>{if(e.target.closest(".del")){const row=e.target.closest(".an-srow");row.querySelector(".fg").style.transform="translateX(-100%)";later(()=>row.classList.add("gone"),200)}});

  /* Cartão 3D */
  const tl=$("#tilt"),st=tl.parentElement;
  st.addEventListener("pointermove",e=>{const r=tl.getBoundingClientRect();const px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;tl.classList.add("live");
    tl.style.setProperty("--ry",(px-.5)*24+"deg");tl.style.setProperty("--rx",(.5-py)*20+"deg");tl.style.setProperty("--gx",px*100+"%");tl.style.setProperty("--gy",py*100+"%");tl.style.setProperty("--go",1)});
  st.addEventListener("pointerleave",()=>{tl.classList.remove("live");tl.style.setProperty("--rx","0deg");tl.style.setProperty("--ry","0deg");tl.style.setProperty("--go",0)});

  /* Carrossel */
  const car=$("#car"),tr=car.querySelector(".tr"),dots=[...car.querySelectorAll(".dots i")];
  tr.addEventListener("scroll",()=>{const sl=[...tr.children];const c=tr.scrollLeft+tr.clientWidth/2;let best=0;sl.forEach((s,i)=>{if(Math.abs(s.offsetLeft+s.offsetWidth/2-c)<Math.abs(sl[best].offsetLeft+sl[best].offsetWidth/2-c))best=i});dots.forEach((d,i)=>d.classList.toggle("on",i===best))},{passive:true});

  /* Conversa */
  const chat=$("#chat");const runChat=()=>{chat.innerHTML="";const M=[["them","A vistoria de amanhã está confirmada?"],["me","Sim, às 9h na Araucária."],["them","Perfeito. Leva o drone de termografia 🙌"]];
    M.forEach(([w,t],i)=>{if(w==="them"&&i){later(()=>{chat.insertAdjacentHTML("beforeend",`<div class="an-bub them typing"><i></i><i></i><i></i></div>`)},i*1300-900)}
      later(()=>{chat.querySelector(".typing")?.remove();chat.insertAdjacentHTML("beforeend",`<div class="an-bub ${w}">${t}</div>`)},i*1300+200)})};
  runChat();

  /* Play */
  const pl=$("#play");pl.addEventListener("click",()=>{const on=!pl.classList.contains("on");pl.classList.toggle("on",on);pl.setAttribute("aria-pressed",on);pl.setAttribute("aria-label",on?"Pausar":"Tocar")});

  /* Confete */
  const cv=$("#confCv");let raf=0;
  const boom=()=>{const W=cv.width=cv.offsetWidth*devicePixelRatio,H=cv.height=cv.offsetHeight*devicePixelRatio,ctx=cv.getContext("2d");
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const cols=["#007AFF","#FF9500","#AF52DE","#34C759","#FF2D55","#FFCC00"];
    const P=Array.from({length:140},()=>({x:W/2,y:H*.55,vx:(Math.random()-.5)*16*devicePixelRatio,vy:(-Math.random()*16-6)*devicePixelRatio,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3,w:(5+Math.random()*5)*devicePixelRatio,h:(8+Math.random()*6)*devicePixelRatio,c:cols[Math.random()*6|0],life:1}));
    cancelAnimationFrame(raf);const tick=()=>{if(!alive())return;ctx.clearRect(0,0,W,H);let any=false;
      P.forEach(p=>{p.vy+=.45*devicePixelRatio;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life-=.006;if(p.y<H+20&&p.life>0){any=true;ctx.save();ctx.globalAlpha=Math.max(0,p.life);ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,Math.abs(Math.cos(p.r))*p.h+1);ctx.restore()}});
      if(any)raf=requestAnimationFrame(tick)};tick()};
  $("#confBtn").addEventListener("click",boom);

  /* Menu de contexto */
  const ct=$("#ctxT"),cb=$("#ctxB"),cm=$("#ctxM");
  const openCtx=()=>{const st=ct.parentElement.getBoundingClientRect(),r=ct.getBoundingClientRect();cm.style.left=(r.left-st.left+r.width/2-95)+"px";cm.style.top=(r.bottom-st.top+8)+"px";ct.classList.add("held");cb.classList.add("on");cm.classList.add("on");ct.style.zIndex=4;ct.style.position="relative"};
  const closeCtx=()=>{ct.classList.remove("held");cb.classList.remove("on");cm.classList.remove("on")};
  ct.addEventListener("click",()=>cm.classList.contains("on")?closeCtx():openCtx());cb.addEventListener("click",closeCtx);cm.addEventListener("click",closeCtx);

  /* Título */
  const ty=$("#typeT");const runType=()=>{ty.innerHTML=["Design","que","se","move","<span class='grad'>com","propósito.</span>"].join(" ").replace(/<span class='grad'>(.*?)<\/span>/,(m,g)=>g.split(" ").map(w=>`§${w}`).join(" ")).split(" ").map((w,i)=>`<span class="${w[0]==="§"?"grad":""}" style="animation-delay:${i*.12}s">${w.replace("§","")}</span>`).join(" ")};
  runType();

  /* Botões Repetir */
  document.querySelector(".an-grid").addEventListener("click",e=>{const a=e.target.closest("[data-again]");if(!a)return;const k=a.dataset.again;
    if(k==="dl")runDl();if(k==="sk")fill();if(k==="odo"){odoV+=Math.floor(Math.random()*9000)+800;setOdo(odoV)}if(k==="swipe")fillSwipe();if(k==="chat")runChat();if(k==="type")runType()});
};
})();
