/* ---------- Animações, parte 3 (cards 39 a 46). Entram na mesma página: os cards vão para o fim da grade de animacoes.js.
   MAIS_V e MAIS_AFTER têm a mesma forma de V.animacoes e AFTER.animacoes; o botão Código lê este arquivo pelos cards com data-fonte. ---------- */
(function(){
const card=(id,t,d,stage,again=true)=>`<div class="an-card" id="an-${id}" data-fonte="animacoes-mais"><div class="an-stage">${stage}</div><div class="an-meta"><div><h3>${t}</h3><p>${d}</p></div>${again?`<button class="an-again" data-again="${id}">Repetir</button>`:""}</div></div>`;
const FRASES=["Lendo os alarmes de hoje…","Comparando com ontem…","Escrevendo o resumo…"];
const FLAP=["GERANDO","EM ALERTA","OFFLINE","TUDO OK"];
const STORIES=[["412 kW","gerando agora","s1","s3"],["58 MWh","neste mês","s2","red"],["3 alertas","um deles crítico","s3","s1"],["99,6%","de disponibilidade","s4","s1"]];
const BLOCOS=[["s1","Geração","58,4 MWh"],["s2","Alertas","3 abertos"],["s3","Chamados","12 concluídos"],["s4","Disponibilidade","99,6%"],["s1","Limpeza","2 usinas"],["s2","Meta","106%"]];
const lupa=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`;

const MAIS_V=()=>`
 ${card("amShim","Texto com brilho","Um brilho atravessa o texto enquanto algo é processado, e a frase troca com desfoque. É o padrão de espera dos assistentes de IA.",`<div class="an-shim"><span class="sp"></span><b class="tx" id="amShim">${FRASES[0]}</b></div>`,false)}
 ${card("amFlap","Painel de embarque","Cada letra passa pelo alfabeto até chegar no lugar, com a aba girando a cada troca, como nos painéis de aeroporto.",`<div class="an-flap" id="amFlap" role="img" aria-label="Painel de status"></div>`)}
 ${card("amVira","Cartão que vira","Clique: o cartão gira em 3D com mola e mostra o verso. Bom para trocar entre o agora e o resumo do período.",`<button class="an-vira" id="amVira" aria-pressed="false" aria-label="Virar o cartão"><span class="in"><span class="f"><small>Usina Araucária</small><b>412 kW</b><em>Toque para ver o mês</em></span><span class="f vs"><small>Julho</small><b>58,4 MWh</b><em>6% acima da meta</em></span></span></button>`,false)}
 ${card("amIcs","Ícone que se transforma","Menu vira fechar, mais vira menos e a seta de enviar vira um check: o mesmo ícone muda de sentido sem trocar de lugar.",`<div class="an-ics" id="amIcs"><button class="an-ic m" aria-pressed="false" aria-label="Menu"><i></i><i></i><i></i></button><button class="an-ic p" aria-pressed="false" aria-label="Expandir"><i></i><i></i></button><button class="an-ic s" aria-pressed="false" aria-label="Enviar"><svg viewBox="0 0 24 24"><path class="a" pathLength="1" d="M12 19V5M6 11l6-6 6 6"/><path class="c" pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg></button></div>`)}
 ${card("amSt","Barras de stories","A barra do topo enche e passa sozinha para o próximo quadro. Clique à direita para avançar, à esquerda para voltar; segure para pausar.",`<div class="an-st" id="amSt" role="button" tabindex="0" aria-label="Próximo quadro"><div class="bars">${STORIES.map(()=>"<i><b></b></i>").join("")}</div><div class="pg"></div></div>`,false)}
 ${card("amRol","Revelação ao rolar","Role a lista: a barra do topo mostra o progresso, o título encolhe e cada bloco entra com mola quando aparece.",`<div class="an-rol" id="amRol"><i class="pb"></i><div class="sc" tabindex="0"><div class="hd"><b>Relatório de julho</b></div>${BLOCOS.map(([c,a,b])=>`<div class="bk"><i style="background:var(--vt-${c})"></i><span><b>${a}</b><small>${b}</small></span></div>`).join("")}</div></div>`)}
 ${card("amBusca","Busca que expande","O botão de lupa estica com mola até virar o campo, e as sugestões entram em cascata. Esc fecha.",`<div class="an-busca" id="amBusca"><div class="cp"><button aria-label="Buscar" aria-expanded="false">${lupa}</button><input placeholder="Buscar usina" tabindex="-1" aria-label="Buscar usina"></div><ul>${[["Araucária","s1"],["Toledo","s2"],["Cascavel","s3"]].map(([n,c],i)=>`<li style="--i:${i}"><i style="background:var(--vt-${c})"></i>${n}</li>`).join("")}</ul></div>`)}
 ${card("amAur","Aurora","Três manchas de cor desfocadas se movem devagar atrás do conteúdo. Fundo vivo para destaque de lançamento, feito só com CSS.",`<div class="an-aur"><i></i><i></i><i></i><div class="in"><span class="vt-eyebrow">Novo</span><b>Relatórios com IA</b></div></div>`,false)}
`;

const MAIS_AFTER=()=>{
  const alive=()=>!!document.getElementById("an-amShim");
  const later=(f,t)=>setTimeout(()=>{if(alive())f()},t);
  const virar=b=>b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");

  /* Texto com brilho */
  const shim=$("#amShim");let shimI=0;
  const shimLoop=()=>later(()=>{shimI=(shimI+1)%FRASES.length;shim.classList.add("sai");later(()=>{shim.textContent=FRASES[shimI];shim.classList.remove("sai")},Mola.reduzir()?0:170);shimLoop()},2600);
  shimLoop();

  /* Painel de embarque */
  const ABC=" ABCDEFGHIJKLMNOPQRSTUVWXYZ",flap=$("#amFlap");let flapI=0,flapR=0;
  flap.innerHTML=Array.from({length:9},()=>"<i> </i>").join("");
  const runFlap=()=>{const alvo=FLAP[flapI++%FLAP.length].padEnd(9),r=++flapR;
    [...flap.children].forEach((c,i)=>{const fim=ABC.indexOf(alvo[i]);let k=Math.max(0,ABC.indexOf(c.textContent));
      if(Mola.reduzir()){c.textContent=alvo[i];return}
      const giro=()=>{if(r!==flapR||k===fim)return;k=(k+1)%ABC.length;c.textContent=ABC[k];c.classList.remove("v");void c.offsetWidth;c.classList.add("v");later(giro,42)};later(giro,i*70)})};
  runFlap();

  /* Cartão que vira */
  $("#amVira").addEventListener("click",e=>virar(e.currentTarget));

  /* Ícone que se transforma */
  const ics=[...$("#amIcs").children];ics.forEach(b=>b.addEventListener("click",()=>virar(b)));
  const runIcs=()=>ics.forEach((b,i)=>later(()=>virar(b),i*180));

  /* Barras de stories */
  const st=$("#amSt"),stB=[...st.querySelectorAll(".bars i")],stP=st.querySelector(".pg");let stI=0;
  const irSt=i=>{stI=(i+STORIES.length)%STORIES.length;const[a,b,c1,c2]=STORIES[stI];
    stB.forEach((x,k)=>{x.className="";void x.offsetWidth;x.className=k<stI?"feita":k===stI?(Mola.reduzir()?"feita":"on"):""});
    stP.style.background=`linear-gradient(135deg,var(--vt-${c1}),var(--vt-${c2}))`;stP.innerHTML=`<b>${a}</b><span>${b}</span>`;stP.classList.remove("in");void stP.offsetWidth;stP.classList.add("in")};
  st.addEventListener("animationend",e=>{if(e.animationName==="an-st-enche")irSt(stI+1)});
  st.addEventListener("click",e=>{const r=st.getBoundingClientRect();irSt(stI+(e.clientX&&e.clientX-r.left<r.width/3?-1:1))});
  st.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "||e.key==="ArrowRight"){e.preventDefault();irSt(stI+1)}if(e.key==="ArrowLeft")irSt(stI-1)});
  irSt(0);

  /* Revelação ao rolar */
  const rol=$("#amRol"),rolS=rol.querySelector(".sc");
  if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(en=>en.target.classList.toggle("vis",en.isIntersecting)),{root:rolS,threshold:.3});rolS.querySelectorAll(".bk").forEach(b=>io.observe(b))}
  else rolS.querySelectorAll(".bk").forEach(b=>b.classList.add("vis"));
  rolS.addEventListener("scroll",()=>{const m=rolS.scrollHeight-rolS.clientHeight;rol.style.setProperty("--p",m>0?(rolS.scrollTop/m).toFixed(4):0);rol.style.setProperty("--s",Math.min(1,rolS.scrollTop/50).toFixed(3))},{passive:true});
  const runRol=()=>{rolS.scrollTo({top:0});later(()=>rolS.scrollTo({top:rolS.scrollHeight,behavior:Mola.reduzir()?"auto":"smooth"}),350)};

  /* Busca que expande */
  const bus=$("#amBusca"),busB=bus.querySelector("button"),busI=bus.querySelector("input");
  const abreBus=(v,foco)=>{bus.classList.toggle("aberta",v);busB.setAttribute("aria-expanded",v);busI.tabIndex=v?0:-1;if(v&&foco)busI.focus({preventScroll:true});if(!v)busI.value=""};
  busB.addEventListener("click",()=>abreBus(!bus.classList.contains("aberta"),true));
  busI.addEventListener("keydown",e=>{if(e.key==="Escape"){abreBus(false);busB.focus()}});
  const runBus=()=>{abreBus(false);later(()=>abreBus(true),250);later(()=>abreBus(false),2700)};

  /* Botões Repetir */
  document.querySelector(".an-grid").addEventListener("click",e=>{const a=e.target.closest("[data-again]");if(!a)return;const k=a.dataset.again;
    if(k==="amFlap")runFlap();if(k==="amIcs")runIcs();if(k==="amRol")runRol();if(k==="amBusca")runBus()});
};

/* Liga os cards novos à página de Animações */
V.animacoes=(antes=>()=>antes().replace(/\s*<\/div><\/div><\/section>\s*$/,MAIS_V()+" </div></div></section>"))(V.animacoes);
AFTER.animacoes=(antes=>()=>{antes&&antes();MAIS_AFTER()})(AFTER.animacoes);
})();
