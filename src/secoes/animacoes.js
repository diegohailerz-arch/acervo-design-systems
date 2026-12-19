/* ---------- Animações: elementos de UI com movimento (cards 1 a 38; 39 em diante em animacoes-mais.js) ---------- */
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
const MQ=["Material","Carbon","Fluent","Polaris","Primer","Atlassian","Spectrum","Lightning","Base Web","Gov.br"];
/* Formas do morph: raios de 12 pontos em volta do centro (círculo, flor, estrela, gota) */
const FORMAS=[Array(12).fill(70),Array.from({length:12},(_,i)=>i%2?52:84),Array.from({length:12},(_,i)=>i%2?38:88),Array.from({length:12},(_,i)=>58+26*Math.cos(i/12*Math.PI*2))];
const FORMAS_NOME=["Círculo","Flor","Estrela","Gota"];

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
 ${card("scramble","Texto embaralhado","Caracteres aleatórios se resolvem letra a letra, da esquerda para a direita.",`<div class="an-scr" id="scr" aria-live="polite"></div>`)}
 ${card("stream","Texto em streaming","As palavras chegam uma a uma, como a resposta de um assistente, com o cursor piscando.",`<div class="an-stream" id="stream"></div>`)}
 ${card("voice","Visualizador de voz","Doze barras seguem uma voz simulada com molas rápidas. Clique para pausar ou retomar.",`<button class="an-voice on" id="voice" aria-pressed="true" aria-label="Pausar">${Array.from({length:12},()=>"<i></i>").join("")}</button>`,false)}
 ${card("beam","Borda luminosa","Um feixe em gradiente cônico percorre a borda do cartão sem parar.",`<div class="an-beam"><div class="in"><span class="vt-eyebrow">Plano</span><b>Pro</b><span class="vt-sub">Relatórios, alertas e API</span></div></div>`,false)}
 ${card("gooey","Menu gooey","O botão abre quatro bolhas que se fundem como líquido (filtro SVG). Abre com a mola pop e fecha com a fade.",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="an-goo-f"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b"/><feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -7"/></filter></svg><div class="an-goo" id="goo"><div class="liq">${[["-78px","-6px","s1"],["-40px","-58px","s2"],["40px","-58px","s3"],["78px","-6px","s4"]].map(([x,y,c],i)=>`<i style="--tx:${x};--ty:${y};--d:calc(var(--duration-stagger)*${i});background:var(--vt-${c})"></i>`).join("")}<b></b></div><button aria-expanded="false" aria-label="Abrir ações">+</button></div>`,false)}
 ${card("deck","Pilha de cartões","Arraste o cartão da frente para o lado, ou clique nele, e o próximo sobe com mola.",`<div class="an-deck" id="deck">${[["var(--vt-s1)","var(--vt-s3)","Usina Araucária","412 kW agora"],["var(--vt-s2)","var(--vt-red)","Usina Toledo","Geração −18%"],["var(--vt-s4)","var(--vt-s1)","Usina Cascavel","Chamado aberto"]].map(([a,b,t,s])=>`<div class="cd" style="background:linear-gradient(135deg,${a},${b})"><b>${t}</b><span>${s}</span></div>`).join("")}</div>`,false)}
 ${card("radial","Menu radial","Clique ou segure o botão: seis ações surgem em círculo, uma após a outra.",`<div class="an-rad" id="rad">${["home","chart","bolt","user","heart","play"].map((k,i)=>`<i style="--a:${i*60}deg;--d:calc(var(--duration-stagger)*${i})" role="button" tabindex="0">${ico[k]}</i>`).join("")}<button aria-expanded="false" aria-label="Abrir menu">+</button></div>`,false)}
 ${card("stars","Avaliação por estrelas","As estrelas crescem com mola ao passar o mouse e soltam partículas ao escolher.",`<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="an-stars" id="stars">${[1,2,3,4,5].map(n=>`<button aria-label="${n} estrela${n>1?"s":""}"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg><span class="burst">${Array.from({length:6},(_,i)=>`<i style="--a:${i*60}deg"></i>`).join("")}</span></button>`).join("")}</div><span class="vt-sub" id="starsL">Toque para avaliar</span></div>`,false)}
 ${card("clap","Aplausos","Cada clique soma mais um no balão, que sobe com mola e some. A contagem fica.",`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:24px"><div class="an-clap-w"><span class="an-clap-b" id="clapB">+1</span><button class="an-clap" id="clap" aria-label="Aplaudir">👏</button></div><span class="an-count" id="clapN">0</span><span class="vt-sub">aplausos</span></div>`,false)}
 ${card("timeline","Linha do tempo","Quatro etapas se completam em sequência: a linha enche e o check é desenhado.",`<div class="an-tl" id="tl">${["Pedido","Análise","Instalação","Ativa"].map((l,i)=>`${i?'<i class="ln"></i>':""}<div class="st"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4L18 8"/></svg><span>${l}</span></div>`).join("")}</div>`)}
 ${card("marquee","Faixa infinita","Nomes rolam sem fim e as bordas somem em degradê. Pare o ponteiro em cima para pausar.",`<div class="an-mq"><div class="tr">${MQ.concat(MQ).map(n=>`<span>${n}</span>`).join("")}</div></div>`,false)}
 ${card("mask","Revelação por máscara","Cada linha do título sobe de dentro de uma máscara, uma depois da outra.",`<div class="an-mask" id="mask"><span><i>Design que</i></span><span><i>se move com</i></span><span><i>intenção.</i></span></div>`)}
 ${card("morph","Forma que se transforma","Clique: os doze pontos do contorno viajam com mola até a próxima forma, girando junto.",`<button class="an-morph" id="morph" aria-label="Trocar forma"><svg viewBox="0 0 200 200"><defs><linearGradient id="an-morph-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--vt-s1)"/><stop offset="1" style="stop-color:var(--vt-s3)"/></linearGradient></defs><path id="morphP" fill="url(#an-morph-g)"/></svg><span id="morphN">Círculo</span></button>`,false)}
 ${card("dots","Onda na grade","Clique em qualquer ponto: uma onda sai dali e atravessa a grade, com atraso pela distância.",`<div class="an-dots" id="dots">${Array.from({length:13*8},()=>"<i></i>").join("")}</div>`,false)}
 ${card("spot","Holofote nos cartões","Uma luz segue o ponteiro e acende a borda dos cartões mais próximos.",`<div class="an-spot" id="spot">${[["Tokens","142 variáveis"],["Componentes","58 prontos"],["Padrões","21 fluxos"],["Ícones","1.204 SVGs"]].map(([a,b])=>`<div class="c"><b>${a}</b><span>${b}</span></div>`).join("")}</div>`,false)}
 ${card("draw","Traço que se desenha","O contorno do logo é desenhado e depois preenchido, como numa vinheta.",`<svg class="an-draw" id="draw" viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" pathLength="1"/><path d="M66 22 36 66h22l-6 32 32-46H62z" pathLength="1"/></svg>`)}
 ${card("vtx","Elemento compartilhado","Clique numa cor: o quadrado vira o cabeçalho da página de detalhe (View Transitions). Clique de novo para voltar.",`<div class="an-vtx" id="vtx">${[["Azul","var(--vt-s1)"],["Laranja","var(--vt-s2)"],["Roxo","var(--vt-s3)"],["Verde","var(--vt-s4)"]].map(([n,c],i)=>`<button class="t" data-i="${i}" style="--c:${c}"><span>${n}</span></button>`).join("")}<div class="det" hidden><div class="hd"></div><b></b><p>Token de cor usado em gráficos, estados e destaques.</p></div></div>`,false)}
 ${card("flip","Lista que reordena","Ordene a lista: cada linha viaja até o novo lugar com mola (técnica FLIP).",`<div class="an-flip"><div class="vt-seg" id="flipSeg"><button aria-pressed="true" data-o="nome">Nome</button><button aria-pressed="false" data-o="ger">Geração</button><button aria-pressed="false" data-o="mix">Misturar</button></div><ol id="flip">${[["Araucária",412],["Cascavel",298],["Londrina",187],["Maringá",355],["Toledo",241]].map(([n,v])=>`<li data-n="${n}" data-v="${v}"><b>${n}</b><span>${v} kW</span><i style="width:${v/4.12}%"></i></li>`).join("")}</ol></div>`,false)}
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

  /* Texto embaralhado */
  /* Cada letra tem o próprio quadro de resolução, crescente da esquerda para a direita; até lá mostra um glifo aleatório */
  const scr=$("#scr"),SCR="Design systems vivos",GL="#%&*+=?@/|~^-_";let scrI=null;
  const runScr=()=>{clearInterval(scrI);if(Mola.reduzir()){scr.textContent=SCR;return}const ends=[...SCR].map((_,i)=>6+i*2+Math.random()*6|0);let f=0;
    scrI=setInterval(()=>{if(!alive())return clearInterval(scrI);scr.innerHTML=[...SCR].map((ch,i)=>ch===" "||f>=ends[i]?ch:`<i>${GL[Math.random()*GL.length|0]}</i>`).join("");if(++f>Math.max(...ends))clearInterval(scrI)},45)};
  runScr();

  /* Texto em streaming */
  const stm=$("#stream"),STM="Resumo da semana: 14 usinas em operação, geração 6% acima da meta e dois chamados fechados antes do prazo.".split(" ");let stmG=0;
  const runStm=()=>{const g=++stmG;stm.innerHTML=`<i class="cur"></i>`;if(Mola.reduzir()){stm.textContent=STM.join(" ");return}let t=0;
    STM.forEach((w,i)=>{t+=70+Math.random()*110;later(()=>{if(!alive()||g!==stmG)return;stm.querySelector(".cur").insertAdjacentHTML("beforebegin",`<span>${w}</span> `);if(i===STM.length-1)later(()=>{if(g===stmG)stm.querySelector(".cur")?.remove()},1200)},t)})};
  runStm();

  /* Visualizador de voz */
  /* Uma mola "follow" por barra; a cada 85 ms um novo alvo vem de uma "voz" simulada (envelope senoidal com ruído) */
  const vc=$("#voice"),vb=[...vc.children],vm=vb.map(()=>Mola.criar(6,"follow"));let vcI=null;
  const anVc=Mola.animar(vm,()=>vb.forEach((b,i)=>b.style.height=vm[i].x.toFixed(1)+"px"));
  const vcTick=()=>{if(!alive())return clearInterval(vcI);if(vc.closest(".fora-da-tela"))return;/* fora da tela não anima (classe posta por pausarFora, em rotas.js) */const e=.3+.7*Math.abs(Math.sin(performance.now()/430))*(.5+Math.random()*.5);vm.forEach((m,i)=>{m.alvo=6+e*42*(1-Math.abs(i-5.5)/7)*(.55+Math.random()*.45)});anVc.iniciar()};
  const vcStart=()=>{clearInterval(vcI);if(Mola.reduzir()){vm.forEach((m,i)=>m.fixar(6+30*(1-Math.abs(i-5.5)/7)));anVc.iniciar();return}vcI=setInterval(vcTick,85);vcTick()};
  vc.addEventListener("click",()=>{const on=vc.classList.toggle("on");vc.setAttribute("aria-pressed",on);vc.setAttribute("aria-label",on?"Pausar":"Retomar");if(on)vcStart();else{clearInterval(vcI);vm.forEach(m=>m.alvo=6);anVc.iniciar()}});
  vcStart();

  /* Menu gooey */
  const goo=$("#goo"),gooB=goo.querySelector("button");gooB.addEventListener("click",()=>{const on=goo.classList.toggle("open");gooB.setAttribute("aria-expanded",on)});

  /* Pilha de cartões */
  /* Arrastar move o cartão da frente direto; ao soltar, "settle" traz de volta ou "soft" joga para fora e o cartão vai para o fim da pilha */
  const dk=$("#deck");let cds=[...dk.children],fl=0,dg=0;const mx=Mola.criar(0,"settle");
  const lay=()=>cds.forEach((c,i)=>c.dataset.i=i);lay();
  const drawDk=()=>{const f=cds[0];f.style.transform=`translateX(${mx.x}px) rotate(${mx.x*.06}deg)`;
    if(fl&&Math.abs(mx.x)>320){fl=0;f.classList.remove("drag");f.style.transform="";cds.push(cds.shift());mx.fixar(0);lay()}else if(!fl&&!dg&&mx.parada())f.classList.remove("drag")};
  const anDk=Mola.animar([mx],drawDk);
  const fling=d=>{fl=1;if(Mola.reduzir()){mx.fixar(d*400);drawDk();return}mx.preset("soft");mx.alvo=d*440;anDk.iniciar()};
  dk.addEventListener("pointerdown",e=>{const f=cds[0];if(e.target.closest(".cd")!==f||fl)return;f.setPointerCapture(e.pointerId);anDk.parar();f.classList.add("drag");dg=1;const x0=e.clientX;let dx=0;
    const mv=ev=>{dx=ev.clientX-x0;mx.fixar(dx);drawDk()};
    const up=()=>{dg=0;f.removeEventListener("pointermove",mv);f.removeEventListener("pointerup",up);f.removeEventListener("pointercancel",up);
      if(Math.abs(dx)<6)fling(1);else if(Math.abs(dx)>70)fling(Math.sign(dx));else{mx.preset("settle");mx.alvo=0;if(Mola.reduzir()){mx.fixar(0);drawDk()}else anDk.iniciar()}};
    f.addEventListener("pointermove",mv);f.addEventListener("pointerup",up);f.addEventListener("pointercancel",up)});

  /* Menu radial */
  const rad=$("#rad"),radB=rad.querySelector("button");let radT=null,held=false;
  const setRad=on=>{rad.classList.toggle("open",on);radB.setAttribute("aria-expanded",on)};
  radB.addEventListener("pointerdown",()=>{held=false;radT=later(()=>{held=true;setRad(true)},420)});
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>radB.addEventListener(ev,()=>clearTimeout(radT)));
  radB.addEventListener("click",()=>{if(held){held=false;return}setRad(!rad.classList.contains("open"))});
  rad.addEventListener("click",e=>{if(e.target.closest("i"))setRad(false)});

  /* Estrelas */
  const stz=$("#stars"),stL=$("#starsL"),stB=[...stz.children];
  stz.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const n=stB.indexOf(b)+1;stB.forEach((x,i)=>{x.classList.toggle("on",i<n);x.classList.remove("pop")});void b.offsetWidth;b.classList.add("pop");stL.textContent=`${n} de 5`});

  /* Aplausos */
  /* O balão sobe com a mola "pop" e cada clique dá um empurrão a mais; depois de 900 ms parado, some com a "fade" */
  const cp=$("#clap"),cpB=$("#clapB"),cpN=$("#clapN");let claps=0,salva=0,cpT=null;const cy=Mola.criar(0,"pop");
  const anCp=Mola.animar([cy],()=>{cpB.style.transform=`translateY(${cy.x}px)`});
  cp.addEventListener("click",()=>{claps++;salva++;cpN.textContent=claps;cpB.textContent="+"+salva;cpB.classList.add("on");cy.alvo=-52;
    if(Mola.reduzir()){cy.fixar(-52);cpB.style.transform="translateY(-52px)"}else{cy.empurrar(-260);anCp.iniciar()}
    clearTimeout(cpT);cpT=later(()=>{cpB.classList.remove("on");salva=0;later(()=>{if(cpB.classList.contains("on"))return;anCp.parar();cy.fixar(0);cpB.style.transform=""},300)},900)});

  /* Linha do tempo */
  const tln=$("#tl"),tlS=[...tln.querySelectorAll(".st")],tlL=[...tln.querySelectorAll(".ln")];let tlG=0;
  const runTl=()=>{const g=++tlG;tlS.forEach(s=>s.classList.remove("done"));tlL.forEach(l=>l.classList.remove("fill"));
    tlS.forEach((s,i)=>{if(i)later(()=>{if(alive()&&g===tlG)tlL[i-1].classList.add("fill")},i*900-450);later(()=>{if(alive()&&g===tlG)s.classList.add("done")},i*900+150)})};
  runTl();

  /* Revelação por máscara */
  const mask=$("#mask");const runMask=()=>{mask.classList.remove("on");void mask.offsetWidth;mask.classList.add("on")};runMask();

  /* Forma que se transforma */
  const mfP=$("#morphP");let mfI=0,mfDe=FORMAS[0],mfRot=0,mfG=0;
  const mfPath=(rs,rot)=>{const n=rs.length,pts=rs.map((r,i)=>{const a=i/n*Math.PI*2+rot;return[100+r*Math.cos(a),100+r*Math.sin(a)]});
    let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];
      d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}
    return d+"Z"};
  mfP.setAttribute("d",mfPath(mfDe,0));
  $("#morph").addEventListener("click",()=>{const g=++mfG,de=mfDe,r0=mfRot;mfI=(mfI+1)%FORMAS.length;const para=FORMAS[mfI];$("#morphN").textContent=FORMAS_NOME[mfI];
    if(Mola.reduzir()){mfDe=para;mfP.setAttribute("d",mfPath(para,r0));return}
    const t0=performance.now(),dur=900;const tick=now=>{if(g!==mfG||!alive())return;const p=Math.min(1,(now-t0)/dur),k=Mola.t.spring(p);
      mfDe=de.map((r,i)=>r+(para[i]-r)*k);mfRot=r0+Math.PI/6*k;mfP.setAttribute("d",mfPath(mfDe,mfRot));if(p<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick)});

  /* Onda na grade */
  const grade=$("#dots"),gradeI=[...grade.children];
  const onda=(cx,cy)=>{const b=grade.getBoundingClientRect();gradeI.forEach(d=>{const r=d.getBoundingClientRect(),dist=Math.hypot(r.left+r.width/2-b.left-cx,r.top+r.height/2-b.top-cy);
    d.style.setProperty("--d",Math.round(dist*2.2)+"ms");d.classList.remove("on");void d.offsetWidth;d.classList.add("on")})};
  grade.addEventListener("click",e=>{const b=grade.getBoundingClientRect();onda(e.clientX-b.left,e.clientY-b.top)});
  later(()=>{if(alive())onda(grade.offsetWidth/2,grade.offsetHeight/2)},600);

  /* Holofote nos cartões */
  const spot=$("#spot");
  spot.addEventListener("pointermove",e=>{spot.querySelectorAll(".c").forEach(c=>{const b=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-b.left+"px");c.style.setProperty("--y",e.clientY-b.top+"px")})});
  spot.addEventListener("pointerleave",()=>spot.querySelectorAll(".c").forEach(c=>{c.style.removeProperty("--x");c.style.removeProperty("--y")}));

  /* Traço que se desenha */
  const draw=$("#draw");const runDraw=()=>{draw.classList.remove("on");void draw.getBoundingClientRect();draw.classList.add("on")};runDraw();

  /* Elemento compartilhado */
  const vtx=$("#vtx"),vtxD=vtx.querySelector(".det");let vtxSel=null;
  const vtxTroca=fn=>{if(!document.startViewTransition||Mola.reduzir())return fn();document.startViewTransition(fn)};
  vtx.addEventListener("click",e=>{const t=e.target.closest(".t");
    if(t&&!vtxSel){vtxSel=t;t.style.viewTransitionName="an-vtx-cor";
      vtxTroca(()=>{t.style.viewTransitionName="";vtxD.querySelector(".hd").style.cssText=`background:${t.style.getPropertyValue("--c")};view-transition-name:an-vtx-cor`;
        vtxD.querySelector("b").textContent=t.textContent.trim();vtx.classList.add("aberto");vtxD.hidden=false});return}
    if(vtxSel&&e.target.closest(".det")){const t0=vtxSel;vtxSel=null;
      vtxTroca(()=>{vtxD.querySelector(".hd").style.viewTransitionName="";vtxD.hidden=true;vtx.classList.remove("aberto");t0.style.viewTransitionName="an-vtx-cor"});
      setTimeout(()=>{t0.style.viewTransitionName=""},700)}});

  /* Lista que reordena */
  const flip=$("#flip"),flipS=$("#flipSeg");Mola.segmentado(flipS);
  flipS.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;flipS.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
    const its=[...flip.children],antes=new Map(its.map(li=>[li,li.getBoundingClientRect().top]));
    const ord=b.dataset.o==="nome"?its.sort((a,c)=>a.dataset.n.localeCompare(c.dataset.n)):b.dataset.o==="ger"?its.sort((a,c)=>c.dataset.v-a.dataset.v):its.sort(()=>Math.random()-.5);
    ord.forEach(li=>flip.appendChild(li));if(Mola.reduzir())return;
    const molas=ord.map(li=>{const m=Mola.criar(antes.get(li)-li.getBoundingClientRect().top,"settle");m.alvo=0;m.li=li;return m});
    Mola.animar(molas,()=>molas.forEach(m=>{m.li.style.transform=`translateY(${m.x.toFixed(2)}px)`})).iniciar()});

  /* Botões Repetir */
  document.querySelector(".an-grid").addEventListener("click",e=>{const a=e.target.closest("[data-again]");if(!a)return;const k=a.dataset.again;
    if(k==="dl")runDl();if(k==="sk")fill();if(k==="odo"){odoV+=Math.floor(Math.random()*9000)+800;setOdo(odoV)}if(k==="swipe")fillSwipe();if(k==="chat")runChat();if(k==="type")runType();
    if(k==="scramble")runScr();if(k==="mask")runMask();if(k==="draw")runDraw();if(k==="stream")runStm();if(k==="timeline")runTl()});
};
})();
