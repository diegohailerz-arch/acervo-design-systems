/* ---------- Transições: 12 trocas de tela e de estado (padrões do Material e do iOS, com os tokens de movimento) ---------- */
(function(){
const U=[["Araucária","412 kW","s1"],["Toledo","241 kW","s2"],["Cascavel","298 kW","s3"],["Maringá","355 kW","s4"]];
const TILES=[["Araucária","ok"],["Toledo","al"],["Cascavel","ok"],["Maringá","ok"],["Londrina","al"],["Palotina","ok"]];
const APPS=[["Usinas","s1"],["Alertas","s2"],["Agenda","s3"],["Relatos","s4"],["Time","s3"],["Mapa","s1"],["Estoque","s4"],["Ajustes","s2"]];
const ico={
 home:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/></svg>`,
 sino:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5v4.2L3.6 17a1 1 0 0 0 .9 1.5h15a1 1 0 0 0 .9-1.5l-1.9-3.8V9A6.5 6.5 0 0 0 12 2.5zM9.5 20a2.5 2.5 0 0 0 5 0z"/></svg>`,
 user:`<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.5"/><path d="M3 21a9 9 0 0 1 18 0z"/></svg>`,
 sol:`<svg class="sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`,
 lua:`<svg class="lua" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>`
};
const card=(id,t,d,stage)=>`<div class="an-card" id="c-${id}"><div class="an-stage">${stage}</div><div class="an-meta"><div><h3>${t}</h3><p>${d}</p></div><button class="an-again" data-again="${id}">Repetir</button></div></div>`;
const linha=([n,v,c])=>`<button class="ts-row" data-n="${n}" data-v="${v}" data-c="${c}"><i style="background:var(--vt-${c})"></i><span><b>${n}</b><small>${v} agora</small></span></button>`;
const barra=t=>`<div class="ts-bar"><b>${t}</b></div>`;
const lns=(...w)=>w.map(x=>`<i class="ts-ln" style="width:${x}%"></i>`).join("");
const kpi=(a,b)=>`<div class="ts-kpi"><small>${a}</small><b>${b}</b></div>`;
const vista=(html,on)=>`<div class="ts-v${on?" on":""}">${html}</div>`;
const seg=(id,ops)=>`<div class="vt-seg" id="${id}">${ops.map(([k,l],i)=>`<button aria-pressed="${!i}" data-k="${k}">${l}</button>`).join("")}</div>`;
const tema=`${barra("Aparência")}<button class="ts-sol" aria-label="Trocar tema">${ico.sol}${ico.lua}</button>${linha(U[0])}${linha(U[3])}${kpi("Tema","Automático")}`;

V.transicoes=()=>`<section class="sec"><div class="vt">
 <div class="vt-intro"><div><h2>Transições</h2><p>Como uma tela ou um estado vira o próximo: os padrões do Material e do iOS refeitos com os tokens de movimento do acervo. Clique dentro de cada tela ou use Repetir. Cada card diz quando usar.</p></div><span class="vt-tag">Interativo</span></div>
 <div class="an-grid">
 ${card("tsFt","Fade through","A tela atual some e a nova surge crescendo de 92%. Use entre destinos sem relação entre si, como as abas da barra inferior.",`<div class="ts-tela" id="tsFt"><div class="ts-cx ts-ft">${vista(barra("Início")+kpi("Gerando agora","1.306 kW")+lns(88,64,76),1)}${vista(barra("Alertas")+linha(U[1])+linha(U[2]))}${vista(barra("Perfil")+`<span class="ts-av">DH</span>`+lns(70,50))}</div><nav class="ts-nav">${[["home","Início"],["sino","Alertas"],["user","Perfil"]].map(([k,l],i)=>`<button class="${i?"":"on"}">${ico[k]}${l}</button>`).join("")}</nav></div>`)}
 ${card("tsAx","Eixo compartilhado","As duas telas andam no mesmo eixo: X para passos em sequência, Y para níveis de uma lista, Z para entrar e sair de um nível. Voltar inverte o sentido.",`<div class="ts-col">${seg("tsAxSeg",[["x","Eixo X"],["y","Y"],["z","Z"]])}<div class="ts-tela baixa" id="tsAx"><div class="ts-cx ts-ax" data-e="x">${[["1","Conecte a usina","Informe o portal do inversor."],["2","Convide o time","Cada pessoa com o seu perfil."],["3","Tudo pronto","Os alertas já estão ligados."]].map(([n,t,s],i)=>vista(`<span class="ts-num">${n}</span><b class="ts-t">${t}</b><span class="vt-sub">${s}</span>`,!i)).join("")}</div><div class="ts-pe"><button class="ts-bk" data-d="-1">Voltar</button><span class="ts-dots"><i class="on"></i><i></i><i></i></span><button class="ts-bk" data-d="1">Avançar</button></div></div></div>`)}
 ${card("tsCt","Container transform","A linha da lista cresce até virar a tela de detalhe, e o conteúdo novo aparece dentro dela. Use quando um elemento é a origem do destino.",`<div class="ts-tela" id="tsCt"><div class="ts-lista">${barra("Usinas")}${U.map(linha).join("")}</div><div class="ts-box" hidden><div class="in"><div class="hd"><b></b><button class="ts-x" aria-label="Fechar">×</button></div><div class="bd">${kpi("Gerando agora","412 kW")}${lns(90,72,84)}</div></div></div></div>`)}
 ${card("tsPu","Empurrar (pilha)","O detalhe entra pela direita e a lista recua um pouco e escurece, como na navegação do iOS. Use para descer um nível na hierarquia.",`<div class="ts-tela ts-pu" id="tsPu"><div class="ts-lista">${barra("Usinas")}${U.map(linha).join("")}</div><div class="ts-det"><div class="ts-bar"><button class="ts-bk">‹ Usinas</button></div><i class="ts-faixa"></i><b class="ts-t"></b>${kpi("Gerando agora","412 kW")}${lns(86,62)}</div></div>`)}
 ${card("tsSh","Folha modal","A folha sobe com mola e a tela de trás recua e arredonda os cantos. Use para uma tarefa curta que interrompe o fluxo, como criar algo.",`<div class="ts-tela ts-sh" id="tsSh"><div class="ts-lista">${barra("Chamados")}${linha(U[0])}${linha(U[2])}<button class="vt-btn ts-cta">Novo chamado</button></div><div class="ts-sheet"><div class="ts-bar"><button class="ts-bk">Cancelar</button><b>Chamado</b><button class="ts-bk">Salvar</button></div><i class="ts-campo"></i><i class="ts-campo alto"></i>${lns(60,42)}</div></div>`)}
 ${card("tsZm","Zoom a partir do ícone","O app cresce de dentro do ícone tocado e a grade se afasta e desfoca. Use para abrir e fechar algo que continua visível na origem.",`<div class="ts-tela ts-zm" id="tsZm"><div class="ts-home">${APPS.map(([n,c])=>`<button class="ts-app" data-n="${n}" data-c="${c}"><i style="background:var(--vt-${c})"></i><span>${n}</span></button>`).join("")}</div><div class="ts-box" hidden><div class="in"><div class="hd alto"><b></b></div><div class="bd">${lns(90,72,84,58)}</div></div><button class="ts-hb" aria-label="Voltar para a grade"></button></div></div>`)}
 ${card("tsCi","Revelação circular","O tema novo abre em círculo a partir do botão tocado (clip-path). Use em trocas de tema ou de modo, quando a mudança vale para a tela toda.",`<div class="ts-tela ts-ci" id="tsCi"><div class="cam a ts-claro">${tema}</div><div class="cam b ts-escuro" aria-hidden="true">${tema}</div></div>`)}
 ${card("tsCo","Cortina","Dois panos atravessam a tela e a página troca enquanto ela está coberta. Use em sites de marca e portfólios, não em telas de trabalho do dia a dia.",`<div class="ts-tela ts-co" id="tsCo"><nav class="ts-menu">${["Início","Projetos","Contato"].map((l,i)=>`<button class="${i?"":"on"}">${l}</button>`).join("")}</nav><div class="ts-pg"><b class="ts-h1">Início</b>${lns(90,76,58)}<i class="ts-img"></i></div><div class="ts-pano"><i></i><i></i></div></div>`)}
 ${card("tsBl","Dissolver com desfoque","O texto antigo sobe e desfoca enquanto o novo chega de baixo. Use quando o mesmo lugar muda de estado, como um status ou o rótulo de um botão.",`<div class="ts-stat" id="tsBl" role="button" tabindex="0" aria-label="Próximo estado"><div class="ts-cx ts-bl">${[["var(--vt-s2)","Conectando…","Procurando o inversor"],["var(--vt-s1)","Sincronizando","3 registros na fila"],["var(--vt-green)","Tudo em dia","Atualizado agora"]].map(([c,t,s],i)=>vista(`<i style="background:${c}"></i><span><b>${t}</b><small>${s}</small></span>`,!i)).join("")}</div></div>`)}
 ${card("tsGr","Grade em cascata","Ao filtrar, os cartões saem juntos e os novos entram um depois do outro, com mola. Use em listas e grades que mudam de conteúdo.",`<div class="ts-col">${seg("tsGrSeg",[["todas","Todas"],["ok","Ativas"],["al","Alertas"]])}<div class="ts-grade" id="tsGr"></div></div>`)}
 ${card("tsMo","Botão que vira diálogo","O botão cresce e vira o próprio formulário, sem mudar de cor. Use para ações rápidas que nascem de um botão, como enviar um comentário.",`<div class="ts-tela ts-mo" id="tsMo"><div class="ts-lista">${barra("Relatório")}${lns(92,80,88,64,76,50,84)}</div><button class="ts-fab">Feedback</button><div class="ts-box dlg" hidden><div class="in"><b>Como foi o relatório?</b><i class="ts-campo alto"></i><div class="ts-pe"><button class="ts-bk" data-a="x">Cancelar</button><button class="vt-btn ts-env" data-a="ok">Enviar</button></div></div></div></div>`)}
 ${card("tsAb","Abas com direção e altura","O conteúdo entra pelo lado da aba escolhida, o traço desliza com mola e a altura do cartão acompanha. Use em abas dentro de uma mesma página.",`<div class="ts-abas" id="tsAb"><div class="ts-tabs">${["Resumo","Usinas","Notas"].map((l,i)=>`<button class="${i?"":"on"}">${l}</button>`).join("")}<i class="ul"></i></div><div class="ts-cx ts-ax" data-e="x">${vista(kpi("Gerando agora","1.306 kW"),1)}${vista(U.slice(0,3).map(linha).join(""))}${vista(lns(92,78,60))}</div></div>`)}
 </div></div></section>`;

AFTER.transicoes=()=>{
  const alive=()=>!!document.getElementById("c-tsFt");
  const later=(f,t)=>setTimeout(()=>{if(alive())f()},t);
  const tk=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim(),ms=n=>parseFloat(tk(n))||300;
  const rel=(el,base)=>{const a=el.getBoundingClientRect(),b=base.getBoundingClientRect();return{x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}};
  // Troca de vista: a atual ganha .sai, a nova parte do lado dado por --dir e ganha .on
  const troca=(cx,i,dir=1)=>{const vs=[...cx.children].filter(v=>v.classList.contains("ts-v")),at=vs.findIndex(v=>v.classList.contains("on"));if(i===at)return;
    cx.style.setProperty("--dir",dir);vs.forEach(v=>v.classList.remove("sai"));if(at>=0){vs[at].classList.remove("on");vs[at].classList.add("sai")}
    void vs[i].offsetWidth;vs[i].classList.add("on")};
  // FLIP com Web Animations: leva a caixa do retângulo `de` ao `para` com a mola dos tokens
  const voar=(box,de,para,mola)=>{if(Mola.reduzir())return null;const q=r=>({left:r.x+"px",top:r.y+"px",width:r.w+"px",height:r.h+"px",borderRadius:r.r+"px"});
    return box.animate([q(de),q(para)],{duration:ms(`--mola-${mola}-t`),easing:tk(`--mola-${mola}`)})};
  // Caixa que nasce de um elemento, cresce até o lugar definido no CSS e volta para ele
  const caixa=(tela,box,mola)=>{let or=null;
    const fim=()=>{box.getAnimations().forEach(a=>a.cancel());return{...rel(box,tela),r:parseFloat(getComputedStyle(box).borderTopLeftRadius)||0}};
    return{get aberta(){return !!or},
      abrir(el,r){if(or)return;or=[el,r];box.hidden=false;const para=fim();tela.classList.add("aberto");voar(box,{...rel(el,tela),r},para,mola)},
      fechar(){if(!or)return;const[el,r]=or;or=null;const de=fim();tela.classList.remove("aberto");const a=voar(box,de,{...rel(el,tela),r},"soft");
        if(a)a.onfinish=()=>{if(!or)box.hidden=true};else box.hidden=true}}};
  const marcar=(s,b)=>s.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));

  /* Fade through */
  const ft=$("#tsFt"),ftN=[...ft.querySelectorAll(".ts-nav button")];
  const irFt=i=>{ftN.forEach((b,k)=>b.classList.toggle("on",k===i));troca(ft.querySelector(".ts-cx"),i)};
  ftN.forEach((b,i)=>b.addEventListener("click",()=>irFt(i)));
  const demoFt=()=>[1,2,0].forEach((i,k)=>later(()=>irFt(i),k*850));

  /* Eixo compartilhado */
  const ax=$("#tsAx"),axC=ax.querySelector(".ts-cx"),axS=$("#tsAxSeg");let axI=0;Mola.segmentado(axS);
  axS.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;marcar(axS,b);axC.dataset.e=b.dataset.k});
  const irAx=d=>{const n=Math.max(0,Math.min(2,axI+d));if(n===axI)return;axI=n;troca(axC,n,d);ax.querySelectorAll(".ts-dots i").forEach((p,k)=>p.classList.toggle("on",k===n))};
  ax.querySelectorAll("[data-d]").forEach(b=>b.addEventListener("click",()=>irAx(+b.dataset.d)));
  const demoAx=()=>(axI===0?[1,1,-1,-1]:axI===1?[1,-1,-1]:[-1,-1]).forEach((d,k)=>later(()=>irAx(d),k*800));

  /* Container transform */
  const ct=$("#tsCt"),ctB=ct.querySelector(".ts-box"),ctX=caixa(ct,ctB,"soft");
  const abrirCt=r=>{ctB.style.background=`var(--vt-${r.dataset.c})`;ctB.querySelector(".hd b").textContent=r.dataset.n;ctB.querySelector(".ts-kpi b").textContent=r.dataset.v;ctX.abrir(r,12)};
  ct.addEventListener("click",e=>{const r=e.target.closest(".ts-row");if(r&&!ctX.aberta)abrirCt(r);else if(e.target.closest(".ts-x"))ctX.fechar()});
  const demoCt=()=>{const t0=ctX.aberta?560:60;ctX.fechar();later(()=>abrirCt(ct.querySelectorAll(".ts-row")[1]),t0);later(()=>ctX.fechar(),t0+1800)};

  /* Empurrar (pilha) */
  const pu=$("#tsPu");
  const abrirPu=r=>{pu.querySelector(".ts-t").textContent=r.dataset.n;pu.querySelector(".ts-det .ts-kpi b").textContent=r.dataset.v;pu.querySelector(".ts-faixa").style.background=`var(--vt-${r.dataset.c})`;pu.classList.add("aberto")};
  pu.addEventListener("click",e=>{const r=e.target.closest(".ts-row");if(r)abrirPu(r);else if(e.target.closest(".ts-bk"))pu.classList.remove("aberto")});
  const demoPu=()=>{const t0=pu.classList.contains("aberto")?520:60;pu.classList.remove("aberto");later(()=>abrirPu(pu.querySelector(".ts-row")),t0);later(()=>pu.classList.remove("aberto"),t0+1700)};

  /* Folha modal */
  const sh=$("#tsSh");
  sh.addEventListener("click",e=>{if(e.target.closest(".ts-cta"))sh.classList.add("aberto");else if(e.target.closest(".ts-bk")||!e.target.closest(".ts-sheet"))sh.classList.remove("aberto")});
  const demoSh=()=>{const t0=sh.classList.contains("aberto")?560:60;sh.classList.remove("aberto");later(()=>sh.classList.add("aberto"),t0);later(()=>sh.classList.remove("aberto"),t0+1900)};

  /* Zoom a partir do ícone */
  const zm=$("#tsZm"),zmB=zm.querySelector(".ts-box"),zmX=caixa(zm,zmB,"settle");
  const abrirZm=a=>{zmB.style.background=`var(--vt-${a.dataset.c})`;zmB.querySelector(".hd b").textContent=a.dataset.n;zmX.abrir(a.querySelector("i"),13)};
  zm.addEventListener("click",e=>{const a=e.target.closest(".ts-app");if(a&&!zmX.aberta)abrirZm(a);else if(e.target.closest(".ts-hb"))zmX.fechar()});
  const demoZm=()=>{const t0=zmX.aberta?560:60;zmX.fechar();later(()=>abrirZm(zm.querySelectorAll(".ts-app")[5]),t0);later(()=>zmX.fechar(),t0+1800)};

  /* Revelação circular */
  const ci=$("#tsCi"),ciA=ci.querySelector(".cam.a"),ciB=ci.querySelector(".cam.b");let ciEsc=false,ciOc=false;
  const virar=()=>{if(ciOc)return;ciOc=true;ciEsc=!ciEsc;const r=rel(ciA.querySelector(".ts-sol"),ci),cls=ciEsc?"ts-escuro":"ts-claro";
    ciB.className="cam b "+cls;ciB.style.setProperty("--x",r.x+r.w/2+"px");ciB.style.setProperty("--y",r.y+r.h/2+"px");void ciB.offsetWidth;ciB.classList.add("rev");
    later(()=>{ciA.className="cam a "+cls;ciB.classList.remove("rev");ciOc=false},Mola.reduzir()?0:ms("--duration-very-slow")+40)};
  ci.addEventListener("click",e=>{if(e.target.closest(".ts-sol"))virar()});
  const demoCi=()=>{virar();later(virar,1400)};

  /* Cortina */
  const co=$("#tsCo"),coN=[...co.querySelectorAll(".ts-menu button")],coP=co.querySelector(".ts-pano");let coOc=false;
  const irCo=i=>{if(coOc||coN[i].classList.contains("on"))return;coOc=true;coP.classList.add("vai");const meio=Mola.reduzir()?0:ms("--duration-very-slow");
    later(()=>{coN.forEach((b,k)=>b.classList.toggle("on",k===i));co.querySelector(".ts-h1").textContent=coN[i].textContent},meio);
    later(()=>{coP.classList.remove("vai");coOc=false},meio*2+ms("--duration-micro")+40)};
  coN.forEach((b,i)=>b.addEventListener("click",()=>irCo(i)));
  const demoCo=()=>irCo((coN.findIndex(b=>b.classList.contains("on"))+1)%3);

  /* Dissolver com desfoque */
  const bl=$("#tsBl"),blC=bl.querySelector(".ts-cx");let blI=0;
  const irBl=()=>{blI=(blI+1)%3;troca(blC,blI,1)};
  bl.addEventListener("click",irBl);bl.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();irBl()}});
  const demoBl=()=>[0,1000,2000].forEach(t=>later(irBl,t));

  /* Grade em cascata */
  const gr=$("#tsGr"),grS=$("#tsGrSeg");Mola.segmentado(grS);
  const tile=([n,s],i)=>`<div class="ts-g entra" style="--i:${i}"><i style="background:var(--vt-${s==="ok"?"green":"red"})"></i><b>${n}</b><small>${s==="ok"?"Ativa":"Alerta"}</small></div>`;
  const irGr=f=>{const n=gr.children.length;[...gr.children].forEach((t,i)=>{t.style.setProperty("--i",i);t.classList.remove("entra");t.classList.add("sai")});
    later(()=>{gr.innerHTML=TILES.filter(t=>f==="todas"||t[1]===f).map(tile).join("")},Mola.reduzir()?0:ms("--duration-quick")+n*ms("--duration-stagger")/2)};
  grS.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.getAttribute("aria-pressed")==="true")return;marcar(grS,b);irGr(b.dataset.k)});
  gr.innerHTML=TILES.map(tile).join("");
  const demoGr=()=>{const bs=[...grS.querySelectorAll("button")];bs[(bs.findIndex(b=>b.getAttribute("aria-pressed")==="true")+1)%3].click()};

  /* Botão que vira diálogo */
  const mo=$("#tsMo"),moF=mo.querySelector(".ts-fab"),moX=caixa(mo,mo.querySelector(".ts-box"),"settle");
  mo.addEventListener("click",e=>{const a=e.target.closest("[data-a]");if(e.target.closest(".ts-fab"))moX.abrir(moF,18);
    else if(a){moX.fechar();if(a.dataset.a==="ok"){moF.textContent="Enviado ✓";later(()=>{moF.textContent="Feedback"},1600)}}});
  const demoMo=()=>{const t0=moX.aberta?560:60;moX.fechar();later(()=>moX.abrir(moF,18),t0);later(()=>moX.fechar(),t0+1800)};

  /* Abas com direção e altura */
  const ab=$("#tsAb"),abC=ab.querySelector(".ts-cx"),abN=[...ab.querySelectorAll(".ts-tabs button")],abU=ab.querySelector(".ul");let abI=0;
  const irAb=i=>{if(i!==abI){troca(abC,i,i>abI?1:-1);abI=i}abN.forEach((b,k)=>b.classList.toggle("on",k===i));
    abU.style.transform=`translateX(${abN[i].offsetLeft}px)`;abU.style.width=abN[i].offsetWidth+"px";abC.style.height=abC.children[i].offsetHeight+"px"};
  abN.forEach((b,i)=>b.addEventListener("click",()=>irAb(i)));irAb(0);
  const demoAb=()=>[1,2,0].forEach((i,k)=>later(()=>irAb(i),k*900));

  /* Botões Repetir e primeira exibição: cada card roda sozinho uma vez, quando aparece na tela */
  const demo=k=>{if(k==="tsFt")demoFt();if(k==="tsAx")demoAx();if(k==="tsCt")demoCt();if(k==="tsPu")demoPu();if(k==="tsSh")demoSh();if(k==="tsZm")demoZm();
    if(k==="tsCi")demoCi();if(k==="tsCo")demoCo();if(k==="tsBl")demoBl();if(k==="tsGr")demoGr();if(k==="tsMo")demoMo();if(k==="tsAb")demoAb()};
  const grade=document.querySelector(".an-grid");
  grade.addEventListener("click",e=>{const a=e.target.closest("[data-again]");if(a)demo(a.dataset.again)});
  if(!Mola.reduzir()&&"IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);
    const k=en.target.querySelector("[data-again]");if(k)later(()=>demo(k.dataset.again),500)}),{threshold:.7});grade.querySelectorAll(".an-card").forEach(c=>io.observe(c))}
};
})();
