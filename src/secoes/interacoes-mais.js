/* ---------- Interações, parte 2 (19 a 28): mesmo formato de interacoes.js ----------
   Cada item tem html, init(el) que liga a versão interativa e devolve demo(t) e reset().
   A lista sai em window.acervoIxMais; interacoes.js junta as duas partes na mesma grade. */
(function(){
const T=Mola.t,{mix,seg,clamp,spring,soft,io,kf}=T;
const tween=(ms,fn,fim)=>{const t0=performance.now();let id;const tk=now=>{const p=Math.min(1,(now-t0)/ms);fn(p);if(p<1)id=requestAnimationFrame(tk);else fim&&fim()};id=requestAnimationFrame(tk);return()=>cancelAnimationFrame(id)};
const CHECK=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const ITENS=[];
const def=(o)=>ITENS.push(Object.assign(o,{fonte:"interacoes-mais"}));
/* Centro de um elemento em coordenadas de outro */
const centro=(a,ref)=>{const r=a.getBoundingClientRect(),b=ref.getBoundingClientRect();return{x:r.left-b.left+r.width/2,y:r.top-b.top+r.height/2}};
/* Odômetro: colunas de 0 a 9 que rolam de a para b */
function odoSet(box,from,to,p){
  const a=String(from),b=String(to),n=Math.max(a.length,b.length);
  if(box.dataset.n!==String(n)){box.innerHTML=Array.from({length:n},()=>`<span class="c"><span>${Array.from({length:10},(_,i)=>`<b>${i}</b>`).join("")}</span></span>`).join("");box.dataset.n=n}
  const A=a.padStart(n,"0"),B=b.padStart(n,"0");
  [...box.children].forEach((c,i)=>{c.firstChild.style.transform=`translateY(${-mix(+A[i],+B[i],spring(clamp((p-i*.06)/.9)))*1.2}em)`});
}

/* 19. Curtir */
const FAISCAS=Array.from({length:8},(_,i)=>i*Math.PI/4);
const CORACAO="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z";
def({id:"like",titulo:"Curtir",desc:"O coração encolhe, volta cheio e solta faíscas em anel, e o contador rola. Clicar de novo descurte, sem festa.",mola:"pop 520/16 · faíscas 650ms",dur:4,
 html:`<div class="ix-like-row"><button class="ix-like" aria-pressed="false" aria-label="Curtir"><span class="ring"></span>${FAISCAS.map(()=>"<i></i>").join("")}<svg viewBox="0 0 24 24" width="30" height="30"><path class="o" d="${CORACAO}"/><path class="f" d="${CORACAO}"/></svg></button><div class="ix-odo ix-likec" aria-live="polite"></div></div>`,
 init(el){const b=el.querySelector(".ix-like"),sv=b.querySelector("svg"),fp=b.querySelector(".f"),ring=b.querySelector(".ring"),pts=[...b.querySelectorAll("i")],box=el.querySelector(".ix-likec");
  let f=0,q=0,n=41,stopB=null,stopN=null;odoSet(box,n,n,1);
  const draw=sc=>{sv.style.transform=`scale(${sc})`;fp.style.opacity=f;const vivo=q>0&&q<1;
    ring.style.transform=`scale(${.3+q*1.1})`;ring.style.opacity=vivo?(1-q)*.9:0;
    pts.forEach((p,i)=>{const d=16+26*soft(q);p.style.transform=`translate(${Math.cos(FAISCAS[i])*d}px,${Math.sin(FAISCAS[i])*d}px) scale(${1-q})`;p.style.opacity=vivo?1:0})};
  const ms=Mola.criar(1,"pop"),an=Mola.animar([ms],()=>draw(ms.x));draw(1);
  b.addEventListener("click",()=>{const lig=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",lig);f=lig?1:0;
    ms.fixar(lig?.55:.85);ms.alvo=1;an.iniciar();stopB&&stopB();q=0;if(lig)stopB=tween(650,p=>{q=p;draw(ms.x)});
    const de=n;n+=lig?1:-1;stopN&&stopN();stopN=tween(600,p=>odoSet(box,de,n,p))});
  return{demo(t){f=t>=.5&&t<2.8?1:0;q=t>=.5&&t<1.3?seg(t,.5,1.15):0;
    draw(t<.5?1-.2*soft(seg(t,.3,.5)):t<2.8?mix(.55,1,spring(seg(t,.5,1.05))):mix(.85,1,spring(seg(t,2.8,3.2))));
    t<2.8?odoSet(box,41,42,clamp((t-.5)/.6)):odoSet(box,42,41,clamp((t-2.8)/.6))},
    reset(){stopB&&stopB();stopN&&stopN();b.setAttribute("aria-pressed",false);f=0;q=0;n=41;odoSet(box,41,41,1);ms.fixar(1);draw(1)}}}
});

/* 20. Deslizar para arquivar */
const LINHAS=[["Relatório mensal","Usina Araucária · 09:12"],["Chamado #482","Inversor 3 sem comunicação"],["Contrato renovado","Solar Sul · ontem"]];
def({id:"swipe",titulo:"Deslizar para arquivar",desc:"Arraste uma linha para a direita: o ícone cresce e fica verde ao passar do ponto. Soltando ali, a linha sai e a lista fecha o espaço. Enter também arquiva.",mola:"settle 280/22 · soft 260/24",dur:4,
 html:`<div class="ix-swipe">${LINHAS.map(([a,b])=>`<div class="ix-sw-row"><div class="bg"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/></svg></div><div class="fg" tabindex="0"><b>${a}</b><span>${b}</span></div></div>`).join("")}</div>`,
 init(el){const LIM=110,rows=[...el.querySelectorAll(".ix-sw-row")];
  const drawRow=(r,x,h)=>{const fg=r.querySelector(".fg"),ic=r.querySelector("svg"),bg=r.querySelector(".bg"),passou=x>=LIM;
    fg.style.transform=`translateX(${x}px)`;ic.style.transform=`scale(${passou?1.15:.6+.4*clamp(x/LIM)})`;ic.style.opacity=clamp(x/40);
    bg.classList.toggle("ok",passou);r.style.height=52*h+"px";r.style.marginBottom=6*h+"px";r.style.opacity=clamp(h*1.5)};
  const api=rows.map(r=>{const mx=Mola.criar(0,"settle"),mh=Mola.criar(1,"soft"),an=Mola.animar([mx,mh],()=>drawRow(r,mx.x,clamp(mh.x)));let x0=0,drag=false,tms=[];
    const arquivar=()=>{mx.preset("soft");mx.alvo=r.clientWidth+20;an.iniciar();tms.push(setTimeout(()=>{mh.alvo=0;an.iniciar()},220),setTimeout(()=>{mx.fixar(0);mh.alvo=1;an.iniciar()},2000))};
    const fg=r.querySelector(".fg");
    fg.addEventListener("pointerdown",e=>{drag=true;fg.setPointerCapture(e.pointerId);an.parar();x0=e.clientX-mx.x});
    fg.addEventListener("pointermove",e=>{if(!drag)return;mx.fixar(Math.max(0,e.clientX-x0));drawRow(r,mx.x,clamp(mh.x))});
    const up=()=>{if(!drag)return;drag=false;if(mx.x>=LIM)arquivar();else{mx.preset("settle");mx.alvo=0;an.iniciar()}};
    fg.addEventListener("pointerup",up);fg.addEventListener("pointercancel",up);
    fg.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();arquivar()}});
    return{reset(){tms.forEach(clearTimeout);an.parar();mx.fixar(0);mh.fixar(1);drawRow(r,0,1)}}});
  return{demo(t){const W=rows[1].clientWidth;
    drawRow(rows[0],t<2.4?kf(t,[[0,0],[2,0],[2.4,70]]):70*(1-spring(seg(t,2.4,2.9))),1);
    const x1=t<1.25?kf(t,[[0,0],[.4,0],[1.2,150]]):t<3?mix(150,W+20,soft(seg(t,1.25,1.6))):0;
    drawRow(rows[1],x1,t<3?1-soft(seg(t,1.5,1.9)):soft(seg(t,3,3.5)));drawRow(rows[2],0,1)},
    reset(){api.forEach(a=>a.reset())}}}
});

/* 21. Puxar para atualizar */
def({id:"pull",titulo:"Puxar para atualizar",desc:"Arraste a lista para baixo: ela resiste como elástico e o indicador se desenha com o puxão. Passou do ponto, gira, atualiza e um item novo entra no topo.",mola:"settle 280/22 · elástico exponencial",dur:4,
 html:`<div class="ix-pull"><div class="spin"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" pathLength="1"/></svg></div><div class="lst"><div class="it novo"><i style="background:var(--vt-green)"></i><b>Nova leitura: 4,2 MWh</b></div>${["Usina Araucária","Usina Solar Sul","Usina Campo Alto","Usina Serra Azul"].map(n=>`<div class="it"><i></i><b>${n}</b></div>`).join("")}</div></div>`,
 init(el){const fr=el.querySelector(".ix-pull"),lst=fr.querySelector(".lst"),sp=fr.querySelector(".spin"),sv=sp.querySelector("svg"),circ=sv.querySelector("circle"),novo=lst.querySelector(".novo");
  const elast=d=>110*(1-Math.exp(-d/140));let rot=0,stopR=null,drag=false,y0=0,ocupado=false;
  const draw=(y,nv,cheio)=>{lst.style.transform=`translateY(${y}px)`;sp.style.opacity=clamp(y/40);sp.style.transform=`translateY(${y/2-20}px)`;
    circ.style.strokeDashoffset=1-(cheio?.75:clamp(y/70)*.75);sv.style.transform=`rotate(${cheio?rot:y*4}deg)`;novo.style.height=44*nv+"px";novo.style.opacity=nv};
  const my=Mola.criar(0,"settle"),mn=Mola.criar(0,"soft");let girando=false;const an=Mola.animar([my,mn],()=>draw(my.x,clamp(mn.x),girando));draw(0,0,false);
  fr.addEventListener("pointerdown",e=>{if(ocupado)return;drag=true;fr.setPointerCapture(e.pointerId);an.parar();y0=e.clientY});
  fr.addEventListener("pointermove",e=>{if(!drag)return;my.fixar(elast(Math.max(0,e.clientY-y0)));draw(my.x,clamp(mn.x),false)});
  const up=()=>{if(!drag)return;drag=false;if(my.x<60){my.alvo=0;an.iniciar();return}
    ocupado=true;girando=true;my.alvo=56;an.iniciar();const r0=my.x*4;stopR=tween(1300,p=>{rot=r0+p*720;draw(my.x,clamp(mn.x),true)},()=>{girando=false;ocupado=false;my.alvo=0;mn.fixar(0);mn.alvo=1;an.iniciar()})};
  fr.addEventListener("pointerup",up);fr.addEventListener("pointercancel",up);
  return{demo(t){const yr=elast(160);let y,ch=false;
    if(t<1)y=elast(kf(t,[[0,0],[.3,0],[1,160]]));else if(t<2.3){y=mix(yr,56,spring(seg(t,1,1.4)));ch=true;rot=yr*4+(t-1)*540}else y=56*(1-soft(seg(t,2.3,2.8)));
    draw(y,spring(seg(t,2.35,2.9)),ch)},reset(){stopR&&stopR();girando=false;ocupado=false;my.fixar(0);mn.fixar(0);draw(0,0,false)}}}
});

/* 22. Cartão com inclinação 3D */
def({id:"tilt",titulo:"Cartão com inclinação 3D",desc:"Mova o ponteiro sobre o cartão: ele inclina em perspectiva e um brilho acompanha. Ao sair, volta reto com mola.",mola:"follow 900/50 · settle 280/22",dur:4,
 html:`<div class="ix-tilt-area"><div class="ix-tilt"><span class="glare"></span><small>Solan Hub</small><b>Plano Pro</b><span class="num">•••• 2026</span></div></div><i class="ix-cursor"></i>`,
 init(el){const area=el.querySelector(".ix-tilt-area"),c=area.querySelector(".ix-tilt"),cur=el.querySelector(".ix-cursor");
  const draw=(rx,ry,gx,gy,go)=>{c.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;c.style.setProperty("--gx",gx+"%");c.style.setProperty("--gy",gy+"%");c.style.setProperty("--go",go)};
  const m=[0,0,50,50,0].map(v=>Mola.criar(v,"follow")),an=Mola.animar(m,()=>draw(...m.map(x=>x.x)));draw(0,0,50,50,0);
  const mira=(px,py,f)=>[-(py-.5)*24*f,(px-.5)*24*f,px*100,py*100,f];
  area.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,dentro=px>-.15&&px<1.15&&py>-.15&&py<1.15;
    mira(clamp(px,-.15,1.15),clamp(py,-.15,1.15),dentro?1:0).forEach((v,i)=>{m[i].preset(dentro?"follow":"settle");m[i].alvo=v});an.iniciar()});
  area.addEventListener("pointerleave",()=>{[0,0,50,50,0].forEach((v,i)=>{m[i].preset("settle");m[i].alvo=v});an.iniciar()});
  return{demo(t){const f=soft(seg(t,.3,.8))-soft(seg(t,3.3,3.8)),a=t/4*Math.PI*2.5,px=.5+.42*Math.cos(a),py=.5+.38*Math.sin(a);draw(...mira(px,py,f));
    const st=el.querySelector(".an-stage").getBoundingClientRect(),r=c.getBoundingClientRect(),fx=mix(1.35,px,f),fy=mix(1.2,py,f);
    cur.style.transform=`translate(${r.left-st.left+fx*r.width}px,${r.top-st.top+fy*r.height}px)`},reset(){m.forEach((x,i)=>x.fixar([0,0,50,50,0][i]));draw(0,0,50,50,0)}}}
});

/* 23. Avaliação por estrelas */
const NOTAS=["Ruim","Regular","Bom","Muito bom","Excelente"];
def({id:"stars",titulo:"Avaliação por estrelas",desc:"Passe por cima para pré-visualizar e clique para dar a nota: as estrelas acendem em cascata e a nota aparece escrita.",mola:"pop 520/16 · cascata 45ms",dur:4,
 html:`<div class="ix-stars"><div class="row" role="radiogroup" aria-label="Avaliação">${NOTAS.map((n,i)=>`<button role="radio" aria-checked="false" aria-label="${i+1} de 5: ${n}"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg></button>`).join("")}</div><div class="lbl" aria-live="polite">Toque para avaliar</div></div>`,
 init(el){const row=el.querySelector(".row"),bs=[...row.children],lbl=el.querySelector(".lbl");let nota=0,prev=0,tms=[];
  const draw=sc=>{bs.forEach((b,i)=>{b.dataset.s=i<nota?"on":i<prev?"pre":"";b.style.transform=`scale(${sc[i]})`});lbl.textContent=prev?NOTAS[prev-1]:nota?NOTAS[nota-1]:"Toque para avaliar";lbl.classList.toggle("on",!!(nota||prev))};
  const m=bs.map(()=>Mola.criar(1,"pop")),an=Mola.animar(m,()=>draw(m.map(x=>x.x)));draw(m.map(()=>1));
  bs.forEach((b,i)=>{b.addEventListener("pointerenter",()=>{prev=i+1;m.forEach((x,k)=>x.alvo=k===i?1.15:1);an.iniciar();draw(m.map(x=>x.x))});
    b.addEventListener("click",()=>{nota=i+1;prev=0;bs.forEach((x,k)=>x.setAttribute("aria-checked",k===i));tms.forEach(clearTimeout);
      m.forEach((x,k)=>{x.alvo=1;if(k<=i)tms.push(setTimeout(()=>{x.fixar(.6);x.alvo=1;an.iniciar()},k*45))});draw(m.map(x=>x.x))})});
  row.addEventListener("pointerleave",()=>{prev=0;m.forEach(x=>x.alvo=1);an.iniciar();draw(m.map(x=>x.x))});
  return{demo(t){prev=t>=.3&&t<1.6?Math.min(4,1+Math.floor((t-.3)/.3)):t>=2.2&&t<2.6?5:0;nota=t<1.6?0:t<2.6?4:5;const t0=nota===4?1.6:2.6;
    draw(bs.map((_,i)=>i<nota&&t>=t0+i*.045?mix(.6,1,spring(seg(t,t0+i*.045,t0+i*.045+.45))):i===prev-1?1.15:1))},
    reset(){tms.forEach(clearTimeout);nota=0;prev=0;bs.forEach(b=>b.setAttribute("aria-checked",false));m.forEach(x=>x.fixar(1));draw(m.map(()=>1))}}}
});

/* 24. Acordeão */
const FAQ=[["Como funciona o monitoramento?","Os inversores enviam a geração a cada 15 minutos e o painel compara com a previsão do dia."],["Posso exportar relatórios?","Sim, em PDF ou planilha, por usina ou pela carteira inteira."],["Quem recebe os alertas?","O responsável pela usina e quem você adicionar como contato."]];
def({id:"acc",titulo:"Acordeão",desc:"Um item aberto por vez: a altura abre com mola, a seta gira e o texto entra logo depois. Fechar é mais rápido que abrir.",mola:"soft 260/24 abre · lead 620/36 fecha",dur:4,
 html:`<div class="ix-acc">${FAQ.map(([q,a])=>`<div class="it"><button aria-expanded="false">${q}<svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 9l6 6 6-6"/></svg></button><div class="bd"><p>${a}</p></div></div>`).join("")}</div>`,
 init(el){const its=[...el.querySelectorAll(".ix-acc .it")];let aberto=-1;
  const draw=ps=>its.forEach((it,i)=>{const p=ps[i],bd=it.querySelector(".bd"),tx=bd.firstChild,q=clamp((p-.35)/.65);bd.style.height=Math.max(0,p)*tx.offsetHeight+"px";
    tx.style.opacity=q;tx.style.transform=`translateY(${(1-q)*-6}px)`;it.querySelector("svg").style.transform=`rotate(${clamp(p)*180}deg)`});
  const m=its.map(()=>Mola.criar(0,"soft")),an=Mola.animar(m,()=>draw(m.map(x=>x.x)));draw(m.map(()=>0));
  its.forEach((it,i)=>it.querySelector("button").addEventListener("click",()=>{aberto=aberto===i?-1:i;
    its.forEach((x,k)=>{x.querySelector("button").setAttribute("aria-expanded",k===aberto);m[k].preset(k===aberto?"soft":"lead");m[k].alvo=k===aberto?1:0});an.iniciar()}));
  return{demo(t){draw([spring(seg(t,.3,.95))-soft(seg(t,1.6,1.9)),spring(seg(t,1.6,2.25))-soft(seg(t,3,3.3)),0])},
    reset(){aberto=-1;its.forEach(x=>x.querySelector("button").setAttribute("aria-expanded",false));m.forEach(x=>{x.preset("soft");x.fixar(0)});draw(m.map(()=>0))}}}
});

/* 25. Avisos empilhados */
const AVISOS=[["Relatório enviado","para 3 pessoas"],["Usina sincronizada","Araucária · agora"],["Lembrete criado","amanhã às 9h"],["Backup concluído","2,1 GB"]];
def({id:"toast",titulo:"Avisos empilhados",desc:"Cada aviso novo entra por baixo e empurra os antigos para trás, menores. Passe o ponteiro na pilha para abrir; cada um some sozinho depois de 5 s.",mola:"settle 280/22",dur:4,
 html:`<div class="ix-toast"><div class="pilha" aria-live="polite"></div><button class="vt-btn tinted">Mostrar aviso</button></div>`,
 init(el){const pilha=el.querySelector(".pilha"),btn=el.querySelector("button");let lista=[],aberto=false,i=0;
  const pos=(k,e)=>`translateY(${-mix(10*k,58*k,e)}px) scale(${mix(1-.06*k,1,e)})`;
  const novo=(a,b)=>{const d=document.createElement("div");d.className="t";d.innerHTML=`<i>✓</i><div><b>${a}</b><span>${b}</span></div>`;pilha.appendChild(d);return d};
  const arrumar=()=>lista.forEach((d,j)=>{const k=lista.length-1-j;d.style.transform=pos(k,aberto?1:0);d.style.opacity=clamp(3-k);d.style.zIndex=j});
  const tirar=d=>{lista=lista.filter(x=>x!==d);d.style.opacity=0;d.style.transform+=" translateY(16px)";setTimeout(()=>d.remove(),300);arrumar()};
  btn.addEventListener("click",()=>{const[a,b]=AVISOS[i++%AVISOS.length],d=novo(a,b);d.style.transform="translateY(22px) scale(.92)";d.style.opacity=0;void d.offsetWidth;
    lista.push(d);if(lista.length>4)tirar(lista[0]);arrumar();setTimeout(()=>lista.includes(d)&&tirar(d),5000)});
  pilha.addEventListener("pointerenter",()=>{aberto=true;arrumar()});pilha.addEventListener("pointerleave",()=>{aberto=false;arrumar()});
  const TS=[.3,.9,1.5];
  return{demo(t){pilha.innerHTML="";const e=soft(seg(t,2.2,2.6))-soft(seg(t,3.2,3.6));TS.forEach((t0,j)=>{if(t<t0)return;const d=novo(...AVISOS[j]);
    const k=TS.slice(j+1).reduce((s,tj)=>s+soft(seg(t,tj,tj+.4)),0),p=spring(seg(t,t0,t0+.5));
    d.style.transform=`translateY(${(1-p)*22}px) `+pos(k,e);d.style.opacity=clamp(3-k)*soft(seg(t,t0,t0+.2));d.style.zIndex=j})},
    reset(){pilha.innerHTML="";lista=[];aberto=false;i=0}}}
});

/* 26. Painel que sobe com degraus */
const DEGRAUS=[200,125,24];
def({id:"sheet",titulo:"Painel com degraus",desc:"Arraste a alça: o painel para no degrau mais perto, contando com a velocidade do gesto. Um toque na alça sobe um degrau; o fundo escurece conforme ele sobe.",mola:"settle 280/22 · projeção de velocidade",dur:4,
 html:`<div class="ix-sheet"><div class="tela"><b>Usinas</b>${"<i></i>".repeat(4)}</div><div class="veu"></div><div class="pn"><button class="alca" aria-label="Subir o painel"><span></span></button><b>Ajustes da usina</b>${["Alertas por e-mail","Relatório semanal","Modo manutenção"].map(n=>`<div class="ln">${n}<span></span></div>`).join("")}</div></div>`,
 init(el){const fr=el.querySelector(".ix-sheet"),pn=fr.querySelector(".pn"),veu=fr.querySelector(".veu"),alca=pn.querySelector(".alca");
  const draw=y=>{pn.style.transform=`translateY(${y}px)`;veu.style.opacity=clamp((200-y)/176)*.45};
  const m=Mola.criar(200,"settle"),an=Mola.animar([m],()=>draw(m.x));draw(200);let drag=false,y0=0,ys=0,moveu=0,ult=[],naAlca=false;
  const perto=y=>DEGRAUS.reduce((a,b)=>Math.abs(b-y)<Math.abs(a-y)?b:a);
  pn.addEventListener("pointerdown",e=>{drag=true;pn.setPointerCapture(e.pointerId);an.parar();y0=e.clientY-m.x;ys=m.x;moveu=0;naAlca=!!e.target.closest(".alca");ult=[[performance.now(),m.x]]});
  pn.addEventListener("pointermove",e=>{if(!drag)return;let y=e.clientY-y0;if(y<24)y=24-(24-y)*.3;y=Math.min(215,y);moveu=Math.max(moveu,Math.abs(y-ys));m.fixar(y);draw(y);ult.push([performance.now(),y]);if(ult.length>5)ult.shift()});
  const up=()=>{if(!drag)return;drag=false;if(moveu<4){if(naAlca)subir();else{m.alvo=perto(m.x);an.iniciar()}return}const[a,b]=[ult[0],ult[ult.length-1]],v=b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0])*1000:0;
    m.empurrar(v);m.alvo=perto(m.x+v*.15);an.iniciar()};
  pn.addEventListener("pointerup",up);pn.addEventListener("pointercancel",up);
  const subir=()=>{const i=DEGRAUS.indexOf(perto(m.alvo));m.alvo=DEGRAUS[(i+1)%3];alca.setAttribute("aria-label",i===1?"Baixar o painel":"Subir o painel");an.iniciar()};
  alca.addEventListener("click",e=>{if(!e.detail)subir()});
  return{demo(t){draw(kf(t,[[0,200],[.3,200],[.9,125],[1.5,125],[2.1,24],[2.8,24],[3.4,200],[4,200]],spring))},reset(){m.fixar(200);draw(200)}}}
});

/* 27. Botão com estados */
def({id:"send",titulo:"Botão com estados",desc:"Clique em Enviar: o botão encolhe num círculo que carrega e depois abre verde com um check. Volta sozinho.",mola:"lead 620/36 · pop 520/16",dur:4,
 html:`<button class="ix-send"><span class="s0">Enviar proposta</span><span class="s1"><svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="9" pathLength="1"/></svg></span><span class="s2">${CHECK} Enviada</span></button>`,
 init(el){const b=el.querySelector(".ix-send"),S=[...b.children],sv=S[1].querySelector("svg"),ck=S[2].querySelector("path");
  const W=[S[0].offsetWidth+48,48,S[2].offsetWidth+44];let est=0,tms=[];
  const draw=(w,a,verde,rot)=>{b.style.width=w+"px";S.forEach((s,i)=>{s.style.opacity=a[i];s.style.filter=`blur(${(1-a[i])*3}px)`});ck.style.strokeDashoffset=1-a[2];
    b.classList.toggle("ok",verde);if(rot!=null)sv.style.transform=`rotate(${rot}deg)`};
  const mw=Mola.criar(W[0],"lead"),ma=[1,0,0].map(v=>Mola.criar(v,"soft")),an=Mola.animar([mw,...ma],()=>draw(mw.x,ma.map(x=>clamp(x.x)),est===2));draw(W[0],[1,0,0],false);
  const ir=(e,preset)=>{est=e;mw.preset(preset);mw.alvo=W[e];ma.forEach((x,i)=>x.alvo=i===e?1:0);b.setAttribute("aria-busy",e===1);an.iniciar()};
  b.addEventListener("click",()=>{if(est)return;ir(1,"lead");tms=[setTimeout(()=>ir(2,"pop"),1400),setTimeout(()=>ir(0,"lead"),3200)]});
  return{demo(t){const w=t<.4?W[0]:t<1.8?mix(W[0],W[1],soft(seg(t,.4,.75))):t<3.2?mix(W[1],W[2],spring(seg(t,1.8,2.3))):mix(W[2],W[0],soft(seg(t,3.2,3.6)));
    draw(w,[1-soft(seg(t,.4,.6))+soft(seg(t,3.3,3.6)),soft(seg(t,.5,.7))-soft(seg(t,1.8,1.95)),soft(seg(t,1.9,2.2))-soft(seg(t,3.2,3.4))],t>=1.8&&t<3.3,t*400)},
    reset(){tms.forEach(clearTimeout);est=0;b.removeAttribute("aria-busy");mw.fixar(W[0]);ma.forEach((x,i)=>x.fixar(i?0:1));draw(W[0],[1,0,0],false);sv.style.transform=""}}}
});

/* 28. Adicionar ao carrinho */
def({id:"cart",titulo:"Adicionar ao carrinho",desc:"O produto voa em arco até o carrinho, que balança ao receber; o número no selo pula a cada item.",mola:"voo 600ms · carrinho 300/8 · pop 520/16",dur:4,
 html:`<div class="ix-cart"><div class="topo"><span>Loja</span><span class="cesta" aria-label="Carrinho"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg><b class="badge" aria-live="polite">0</b></span></div><div class="prod"><i class="img"></i><div><b>Módulo 550 W</b><span>R$ 890</span></div><button class="vt-btn tinted">Adicionar</button></div><i class="voo"></i></div>`,
 init(el){const w=el.querySelector(".ix-cart"),cesta=w.querySelector(".cesta"),badge=w.querySelector(".badge"),img=w.querySelector(".img"),voo=w.querySelector(".voo"),btn=w.querySelector("button");let n=0;
  const voar=p=>{const a=centro(img,w),b=centro(cesta,w),x=mix(a.x,b.x,p),y=mix(a.y,b.y,p)-70*Math.sin(Math.PI*p);
    voo.style.transform=`translate(${x-11}px,${y-11}px) scale(${mix(1,.45,p)}) rotate(${p*200}deg)`;voo.style.opacity=p>0&&p<1?1:0};
  const draw=(rot,sb,num)=>{cesta.style.transform=`rotate(${rot}deg)`;badge.style.transform=`scale(${Math.max(0,sb)})`;badge.textContent=num};
  const mr=Mola.criar(0,[300,8]),mb=Mola.criar(0,"pop"),an=Mola.animar([mr,mb],()=>draw(mr.x,mb.x,n));draw(0,0,0);voar(0);
  btn.addEventListener("click",()=>tween(600,p=>voar(io(p)),()=>{n++;mr.empurrar(-260);mb.fixar(n===1?0:1.5);mb.alvo=1;an.iniciar();voar(1)}));
  return{demo(t){const V=[.4,1.6];const ativo=V.find(v=>t>=v&&t<v+.6);voar(ativo!=null?io(seg(t,ativo,ativo+.6)):0);
    const pous=V.map(v=>v+.6).filter(v=>t>=v),q=pous.length?t-pous[pous.length-1]:9;
    draw(-14*Math.exp(-5*q)*Math.sin(18*q),pous.length?(pous.length===1?spring(seg(q,0,.45)):1+.5*Math.exp(-6*q)*Math.cos(12*q)):0,pous.length)},
    reset(){n=0;mr.fixar(0);mb.fixar(0);draw(0,0,0);voar(0)}}}
});

window.acervoIxMais=ITENS;
})();
