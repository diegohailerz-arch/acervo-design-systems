/* ---------- Vitrine: componentes no estilo Apple (dados de exemplo) ---------- */
(function(){
const MESES=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const MES3=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const DIAS=["D","S","T","Q","Q","S","S"];
const DIAS3=["dom","seg","ter","qua","qui","sex","sáb"];
const nf=(v,d=0)=>v.toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d});
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const same=(a,b)=>a&&b&&key(a)===key(b);
const chev=(dir)=>`<svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${dir==="l"?"M9 3 2 10l7 7":"M3 3l7 7-7 7"}"/></svg>`;
const chevS=`<svg width="8" height="13" viewBox="0 0 8 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5 6.5 6.5l-5 5"/></svg>`;

/* Gerador determinístico para os dados de exemplo */
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}

/* Eventos de exemplo, relativos a hoje */
const HOJE=new Date(); HOJE.setHours(0,0,0,0);
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const EVENTOS={};
[[0,"Visita técnica","Usina Araucária","09:00","s1"],[0,"Revisão do design system","Sala 2 · 45 min","14:30","s3"],
 [2,"Entrega de relatório","Inversores Sungrow","10:00","s2"],[3,"Limpeza de módulos","Usina Ponta Grossa","08:00","s4"],
 [6,"Planejamento do trimestre","Diretoria","15:00","s1"],[9,"Treinamento Hub","Time comercial","10:30","s3"],
 [9,"Vistoria","Usina Cascavel","13:00","s4"],[13,"Renovação de contrato","Cliente Itaipu Agro","11:00","s2"],
 [-3,"Reunião semanal","Operação","09:30","s1"],[-6,"Inspeção termográfica","Usina Londrina","07:30","s2"]
].forEach(([o,t,s,h,c])=>{const k=key(addD(HOJE,o));(EVENTOS[k]=EVENTOS[k]||[]).push({t,s,h,c})});

let cal={y:HOJE.getFullYear(),m:HOJE.getMonth(),mode:"dia",a:new Date(HOJE),b:null};

function calHTML(){
  const first=new Date(cal.y,cal.m,1), start=addD(first,-first.getDay());
  let cells="";
  for(let i=0;i<42;i++){
    const d=addD(start,i); const out=d.getMonth()!==cal.m;
    if(i>=35&&out&&d.getDate()<=7&&addD(start,35).getMonth()!==cal.m) break;
    const lo=cal.a, hi=cal.b||cal.a;
    const isStart=same(d,lo), isEnd=same(d,hi), inR=cal.mode==="intervalo"&&cal.b&&d>=lo&&d<=hi;
    const cls=["vt-day",out?"out":"",same(d,HOJE)?"today":"",(isStart||isEnd)?"sel":"",inR?"inrange":"",inR&&isStart?"start":"",inR&&isEnd?"end":""].join(" ");
    const ev=EVENTOS[key(d)]||[];
    cells+=`<button class="${cls}" data-d="${key(d)}" aria-label="${d.getDate()} de ${MESES[d.getMonth()]}${ev.length?`, ${ev.length} evento(s)`:""}" aria-pressed="${isStart||isEnd}"><span class="n">${d.getDate()}</span>${ev.length&&!(isStart||isEnd)?`<span class="dots">${ev.slice(0,3).map(e=>`<i style="background:var(--vt-${e.c})"></i>`).join("")}</span>`:""}</button>`;
  }
  return `<div class="vt-cal-head"><div class="vt-cal-title">${MESES[cal.m]} <span>${cal.y}</span></div>
    <div><button class="vt-icon-btn" data-nav="-1" aria-label="Mês anterior">${chev("l")}</button><button class="vt-icon-btn" data-nav="1" aria-label="Próximo mês">${chev("r")}</button></div></div>
    <div class="vt-cal">${DIAS.map(d=>`<span class="wd">${d}</span>`).join("")}${cells}</div>`;
}
function eventsHTML(){
  const lo=cal.a, hi=cal.b||cal.a; const list=[];
  for(let d=new Date(lo);d<=hi;d=addD(d,1)) (EVENTOS[key(d)]||[]).forEach(e=>list.push({...e,d:new Date(d)}));
  const title=cal.b&&!same(lo,hi)?`${lo.getDate()} ${MES3[lo.getMonth()]} – ${hi.getDate()} ${MES3[hi.getMonth()]}`:same(lo,HOJE)?"Hoje":`${DIAS3[lo.getDay()]}, ${lo.getDate()} de ${MES3[lo.getMonth()]}`;
  return `<div class="vt-h"><span class="vt-eyebrow">${title}</span><span class="vt-sub">${list.length?`${list.length} evento${list.length>1?"s":""}`:""}</span></div>
   ${list.length?list.map(e=>`<div class="vt-ev"><b style="background:var(--vt-${e.c})"></b><div style="min-width:0"><div class="t">${e.t}</div><div class="s">${e.s}</div></div><div class="h">${cal.b&&!same(lo,hi)?`${e.d.getDate()} ${MES3[e.d.getMonth()]}<br>`:""}${e.h}</div></div>`).join("")
   :`<div class="vt-sub" style="padding:10px 0">Nenhum evento. Toque em um dia com pontos para ver a agenda.</div>`}`;
}

/* ---------- Dados dos gráficos ---------- */
function geracao(per){
  const r=rng(per.length*97+13);
  if(per==="D") return Array.from({length:24},(_,h)=>({l:`${String(h).padStart(2,"0")}h`,v:Math.max(0,Math.sin((h-5.5)/13*Math.PI))*8.6*(0.9+r()*0.15)*(h<6||h>18?0:1)}));
  if(per==="S") return Array.from({length:7},(_,i)=>{const d=addD(HOJE,i-6);return{l:DIAS3[d.getDay()],full:`${DIAS3[d.getDay()]}, ${d.getDate()} ${MES3[d.getMonth()]}`,v:38+r()*24}});
  if(per==="M") return Array.from({length:30},(_,i)=>{const d=addD(HOJE,i-29);return{l:String(d.getDate()),full:`${d.getDate()} ${MES3[d.getMonth()]}`,v:(r()<.12?18:40)+r()*22}});
  return Array.from({length:12},(_,i)=>({l:MES3[i],full:MESES[i],v:1150+Math.cos(i/11*2*Math.PI)*330+r()*90}));
}
const PER={D:{nome:"Hoje",un:"kWh",dec:1},S:{nome:"Últimos 7 dias",un:"kWh",dec:0},M:{nome:"Últimos 30 dias",un:"kWh",dec:0},A:{nome:`${HOJE.getFullYear()}`,un:"kWh",dec:0}};
let per="S";

/* Curva monotônica (Fritsch–Carlson): não passa abaixo de zero entre pontos */
function monotone(pts){
  const n=pts.length; if(n<2) return "";
  const dx=[],dy=[],m=[],t=[];
  for(let i=0;i<n-1;i++){dx[i]=pts[i+1][0]-pts[i][0];dy[i]=pts[i+1][1]-pts[i][1];m[i]=dy[i]/dx[i]}
  t[0]=m[0];t[n-1]=m[n-2];
  for(let i=1;i<n-1;i++) t[i]=m[i-1]*m[i]<=0?0:(m[i-1]+m[i])/2;
  for(let i=0;i<n-1;i++){ if(m[i]===0){t[i]=t[i+1]=0;continue} const a=t[i]/m[i],b=t[i+1]/m[i],s=a*a+b*b; if(s>9){const k=3/Math.sqrt(s);t[i]=k*a*m[i];t[i+1]=k*b*m[i]} }
  let d=`M${pts[0][0]},${pts[0][1]}`;
  for(let i=0;i<n-1;i++){const h=dx[i]/3;d+=`C${pts[i][0]+h},${pts[i][1]+t[i]*h} ${pts[i+1][0]-h},${pts[i+1][1]-t[i+1]*h} ${pts[i+1][0]},${pts[i+1][1]}`}
  return d;
}
function niceMax(v){const p=Math.pow(10,Math.floor(Math.log10(v)));const f=v/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}

function lineChart(host,data,un,dec){
  const W=host.clientWidth||600,H=230,ml=4,mr=44,mt=14,mb=26,iw=W-ml-mr,ih=H-mt-mb;
  const max=niceMax(Math.max(...data.map(d=>d.v))*1.05);
  const x=i=>ml+(data.length===1?iw/2:i*iw/(data.length-1)), y=v=>mt+ih-(v/max)*ih;
  const pts=data.map((d,i)=>[x(i),y(d.v)]);
  const line=monotone(pts);
  const area=`${line}L${x(data.length-1)},${mt+ih}L${x(0)},${mt+ih}Z`;
  const ticks=[0,max/2,max];
  const step=Math.ceil(data.length/(W<480?5:8));
  const gid="g"+Math.random().toString(36).slice(2,7);
  host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Gráfico de linha da geração de energia">
   <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--vt-s1)" stop-opacity=".28"/><stop offset="1" stop-color="var(--vt-s1)" stop-opacity="0"/></linearGradient></defs>
   ${ticks.map(t=>`<line x1="${ml}" x2="${ml+iw}" y1="${y(t)}" y2="${y(t)}" stroke="var(--vt-sep)" stroke-width="1" ${t?'stroke-dasharray="2 3"':""}/><text x="${ml+iw+8}" y="${y(t)+4}">${nf(t)}</text>`).join("")}
   ${data.map((d,i)=>i%step===0?`<text x="${x(i)}" y="${H-6}" text-anchor="${i===0?"start":"middle"}">${d.l}</text>`:"").join("")}
   <path d="${area}" fill="url(#${gid})"/>
   <path d="${line}" fill="none" stroke="var(--vt-s1)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
   <g class="hov" visibility="hidden"><line class="rule" y1="${mt}" y2="${mt+ih}" stroke="var(--vt-ink3)" stroke-width="1"/><circle class="dot" r="5" fill="var(--vt-s1)" stroke="var(--vt-card)" stroke-width="2"/></g>
   <rect x="${ml}" y="${mt}" width="${iw}" height="${ih}" fill="transparent" class="hit"/>
  </svg><div class="vt-tip" hidden></div>`;
  const svg=host.querySelector("svg"),hov=host.querySelector(".hov"),tip=host.querySelector(".vt-tip");
  const show=e=>{
    const r=svg.getBoundingClientRect(); const px=(e.clientX-r.left)*W/r.width;
    const i=Math.max(0,Math.min(data.length-1,Math.round((px-ml)/iw*(data.length-1))));
    hov.setAttribute("visibility","visible");
    hov.querySelector(".rule").setAttribute("x1",x(i));hov.querySelector(".rule").setAttribute("x2",x(i));
    hov.querySelector(".dot").setAttribute("cx",x(i));hov.querySelector(".dot").setAttribute("cy",y(data[i].v));
    tip.hidden=false; tip.innerHTML=`<span>${data[i].full||data[i].l}</span><b>${nf(data[i].v,dec)} <small style="font-size:12px;color:var(--vt-ink2)">${un}</small></b>`;
    const tx=Math.max(60,Math.min(r.width-60,x(i)*r.width/W)); tip.style.left=tx+"px"; tip.style.top=(y(data[i].v)*r.height/H)+"px";
  };
  svg.addEventListener("pointermove",show); svg.addEventListener("pointerdown",show);
  svg.addEventListener("pointerleave",()=>{hov.setAttribute("visibility","hidden");tip.hidden=true});
}

const TELA=[{l:"dom",v:3.2},{l:"seg",v:4.6},{l:"ter",v:5.1},{l:"qua",v:2.8},{l:"qui",v:6.0},{l:"sex",v:4.3},{l:"sáb",v:3.5}];
const hm=v=>`${Math.floor(v)}h ${String(Math.round((v%1)*60)).padStart(2,"0")}min`;
function barChart(host,data){
  const W=host.clientWidth||400,H=200,ml=4,mr=40,mt=14,mb=24,iw=W-ml-mr,ih=H-mt-mb;
  const max=Math.ceil(Math.max(...data.map(d=>d.v))/2)*2, avg=data.reduce((a,d)=>a+d.v,0)/data.length;
  const bw=Math.min(28,iw/data.length*.5), x=i=>ml+(i+.5)*iw/data.length, y=v=>mt+ih-(v/max)*ih;
  const bar=(cx,v)=>{const t=y(v),b=mt+ih,l=cx-bw/2,r=cx+bw/2,rr=Math.min(4,(b-t)/2);return `M${l},${b}V${t+rr}Q${l},${t} ${l+rr},${t}H${r-rr}Q${r},${t} ${r},${t+rr}V${b}Z`};
  host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Gráfico de barras do tempo de tela por dia">
   ${[0,max/2,max].map(t=>`<line x1="${ml}" x2="${ml+iw}" y1="${y(t)}" y2="${y(t)}" stroke="var(--vt-sep)" ${t?'stroke-dasharray="2 3"':""}/><text x="${ml+iw+8}" y="${y(t)+4}">${t}h</text>`).join("")}
   ${data.map((d,i)=>`<path class="b" data-i="${i}" d="${bar(x(i),d.v)}" fill="var(--vt-s1)"/><text x="${x(i)}" y="${H-6}" text-anchor="middle">${d.l}</text>`).join("")}
   <line x1="${ml}" x2="${ml+iw}" y1="${y(avg)}" y2="${y(avg)}" stroke="var(--vt-s4)" stroke-width="1.5" stroke-dasharray="4 3"/>
   <text x="${ml+iw+8}" y="${y(avg)+4}" style="fill:var(--vt-ink);font-weight:600">méd</text>
   ${data.map((d,i)=>`<rect class="hit" data-i="${i}" x="${x(i)-iw/data.length/2}" y="${mt}" width="${iw/data.length}" height="${ih}" fill="transparent"/>`).join("")}
  </svg><div class="vt-tip" hidden></div>`;
  const svg=host.querySelector("svg"),tip=host.querySelector(".vt-tip"),bars=[...host.querySelectorAll(".b")];
  svg.addEventListener("pointermove",e=>{const h=e.target.closest(".hit");if(!h)return;const i=+h.dataset.i;const r=svg.getBoundingClientRect();
    bars.forEach((b,j)=>b.style.opacity=j===i?1:.4);tip.hidden=false;tip.innerHTML=`<span>${data[i].l}</span><b>${hm(data[i].v)}</b>`;
    tip.style.left=Math.max(50,Math.min(r.width-50,x(i)*r.width/W))+"px";tip.style.top=(y(data[i].v)*r.height/H)+"px"});
  svg.addEventListener("pointerleave",()=>{bars.forEach(b=>b.style.opacity=1);tip.hidden=true});
  return avg;
}

const ANEIS=[{n:"Geração",v:420,meta:500,un:"kWh",c:"s1"},{n:"Disponibilidade",v:24,meta:30,un:"usinas",c:"s2"},{n:"Visitas",v:9,meta:12,un:"no mês",c:"s3"}];
function ringsSVG(){
  const cx=75,cy=75,w=16,gap=3;
  return `<svg viewBox="0 0 150 150" role="img" aria-label="Anéis de progresso">${ANEIS.map((a,i)=>{
    const r=67-i*(w+gap),C=2*Math.PI*r,p=Math.min(1,a.v/a.meta);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--vt-${a.c})" stroke-opacity=".2" stroke-width="${w}"/>
     <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--vt-${a.c})" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 ${cx} ${cy})"/>`}).join("")}</svg>`;
}

const ARMAZ=[{n:"Fotos",v:88.4,c:"s1"},{n:"Apps",v:61.2,c:"s2"},{n:"Mensagens",v:14.7,c:"s3"},{n:"Sistema",v:22.1,c:"s4"}];
const TOTAL=256;

const ICON={
 wifi:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1" fill="#fff"/></svg>`,
 bell:`<svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a6 6 0 0 0-6 6v4l-2 3v1h16v-1l-2-3V8a6 6 0 0 0-6-6Zm-2.5 16a2.5 2.5 0 0 0 5 0Z"/></svg>`,
 moon:`<svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>`,
 plane:`<svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><path d="M21 15v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5.5Z"/></svg>`,
 sun:`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="#fff"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
 lock:`<svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v12H5V10Zm3 0h6V8a3 3 0 0 0-6 0Z"/></svg>`
};
const sunS=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.5"/><path d="M12 4v1M12 19v1M4 12h1M19 12h1M6.3 6.3l.7.7M17 17l.7.7M6.3 17.7l.7-.7M17 7l.7-.7"/></svg>`;
const sunL=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>`;

function isDark(){const t=document.documentElement.dataset.theme;return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches}

V.vitrine=()=>{
  const used=ARMAZ.reduce((a,s)=>a+s.v,0);
  return `<section class="sec"><div class="vt">
  <div class="vt-intro"><div><h2>Vitrine</h2><p>Componentes prontos no padrão visual das interfaces da Apple: calendário, gráficos, anéis de progresso, ajustes, seletores e botões. Todos funcionam nos temas claro e escuro.</p></div><span class="vt-tag">Dados de exemplo</span></div>
  <div class="vt-grid">

   <div class="vt-card span-5" id="vtCal">
     <div class="vt-h"><h3>Calendário</h3><div class="vt-seg" id="calMode"><button aria-pressed="true" data-m="dia">Dia</button><button aria-pressed="false" data-m="intervalo">Intervalo</button></div></div>
     <div id="calBody">${calHTML()}</div>
     <div class="vt-events" id="calEvents">${eventsHTML()}</div>
   </div>

   <div class="vt-card span-7">
     <div class="vt-h"><h3>Geração de energia</h3><div class="vt-seg" id="perSeg">${Object.keys(PER).map(k=>`<button aria-pressed="${k===per}" data-p="${k}">${k}</button>`).join("")}</div></div>
     <div><div class="vt-eyebrow">Total</div><div class="vt-big" id="lnTotal"></div><div class="vt-sub" id="lnPer"></div></div>
     <div class="vt-chart" id="lnChart"></div>
     <button class="vt-table-toggle" id="lnTblBtn" aria-expanded="false">Mostrar dados em tabela</button>
     <div class="vt-tablewrap" id="lnTbl" hidden></div>
   </div>

   <div class="vt-card span-6">
     <div class="vt-h"><h3>Tempo de tela</h3><span class="vt-sub">Esta semana</span></div>
     <div><div class="vt-eyebrow">Média diária</div><div class="vt-big" id="barAvg"></div></div>
     <div class="vt-chart" id="barChart"></div>
   </div>

   <div class="vt-card span-6">
     <div class="vt-h"><h3>Metas do mês</h3><span class="vt-sub">Atualizado agora</span></div>
     <div class="vt-rings">${ringsSVG()}
       <div class="vt-ring-legend">${ANEIS.map(a=>`<div><i style="background:var(--vt-${a.c})"></i><span>${a.n}</span><b>${nf(a.v)}<small>/${nf(a.meta)} ${a.un}</small></b></div>`).join("")}</div>
     </div>
   </div>

   <div class="vt-card span-6">
     <div class="vt-h"><h3>Armazenamento</h3><span class="vt-sub">${nf(used,1)} GB de ${TOTAL} GB usados</span></div>
     <div class="vt-stack" role="img" aria-label="Uso do armazenamento por categoria">${ARMAZ.map(s=>`<i style="width:${s.v/TOTAL*100}%;background:var(--vt-${s.c})" title="${s.n}: ${nf(s.v,1)} GB"></i>`).join("")}<i style="flex:1;background:var(--vt-free)" title="Livre: ${nf(TOTAL-used,1)} GB"></i></div>
     <div class="vt-legend">${ARMAZ.map(s=>`<div><i style="background:var(--vt-${s.c})"></i>${s.n}<span>${nf(s.v,1)} GB</span></div>`).join("")}<div><i style="background:var(--vt-free)"></i>Livre<span>${nf(TOTAL-used,1)} GB</span></div></div>
   </div>

   <div class="vt-card span-6">
     <div class="vt-h"><h3>Controles</h3></div>
     <div><div class="vt-eyebrow" style="margin-bottom:10px">Brilho</div>
       <div class="vt-slider">${sunS}<input type="range" class="vt-range" id="vtBright" min="0" max="100" value="64" aria-label="Brilho">${sunL}</div></div>
     <div class="vt-h"><div><div class="vt-eyebrow">Convidados</div><div class="vt-big" id="stepVal" style="font-size:26px">2</div></div>
       <div class="vt-stepper"><button id="stepMinus" aria-label="Diminuir">−</button><i></i><button id="stepPlus" aria-label="Aumentar">+</button></div></div>
     <div class="vt-btns"><button class="vt-btn">Confirmar</button><button class="vt-btn tinted">Adiar</button><button class="vt-btn plain">Cancelar</button></div>
   </div>

   <div class="vt-card flush span-6">
     <div class="vt-eyebrow">Ajustes</div>
     <div class="vt-list">
       <div class="vt-row"><span class="ic" style="background:#FF9500">${ICON.plane}</span><label class="lb" for="sw1">Modo avião</label><input type="checkbox" class="vt-switch" id="sw1"></div>
       <div class="vt-row"><span class="ic" style="background:#007AFF">${ICON.wifi}</span><span class="lb">Wi-Fi</span><span class="val">Solan-Office ${chevS}</span></div>
       <div class="vt-row"><span class="ic" style="background:#FF3B30">${ICON.bell}</span><span class="lb">Notificações</span><span class="val">${chevS}</span></div>
       <div class="vt-row"><span class="ic" style="background:#5856D6">${ICON.moon}</span><label class="lb" for="swDark">Modo escuro</label><input type="checkbox" class="vt-switch" id="swDark" ${isDark()?"checked":""}></div>
       <div class="vt-row"><span class="ic" style="background:#34C759">${ICON.lock}</span><label class="lb" for="sw3">Bloqueio automático</label><input type="checkbox" class="vt-switch" id="sw3" checked></div>
     </div>
     <p class="vt-foot">O botão Modo escuro troca o tema da página inteira.</p>
   </div>

   <div class="vt-card span-6">
     <div class="vt-h"><h3>Alarme</h3><span class="vt-sub" id="wheelVal"></span></div>
     <div class="vt-wheel"><div class="vt-col" id="wh" aria-label="Horas" tabindex="0">${Array.from({length:24},(_,i)=>`<div>${String(i).padStart(2,"0")}</div>`).join("")}</div><span class="vt-colon">:</span><div class="vt-col" id="wm" aria-label="Minutos" tabindex="0">${Array.from({length:12},(_,i)=>`<div>${String(i*5).padStart(2,"0")}</div>`).join("")}</div></div>
   </div>

  </div></div></section>`;
};

AFTER.vitrine=()=>{
  /* Calendário */
  const body=$("#calBody"),evs=$("#calEvents");
  const redraw=()=>{body.innerHTML=calHTML();evs.innerHTML=eventsHTML()};
  $("#vtCal").addEventListener("click",e=>{
    const nav=e.target.closest("[data-nav]");
    if(nav){cal.m+=+nav.dataset.nav;if(cal.m<0){cal.m=11;cal.y--}if(cal.m>11){cal.m=0;cal.y++}body.innerHTML=calHTML();return}
    const m=e.target.closest("[data-m]");
    if(m){cal.mode=m.dataset.m;cal.b=null;$("#calMode").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===m));redraw();return}
    const d=e.target.closest("[data-d]"); if(!d) return;
    const [Y,M,D]=d.dataset.d.split("-").map(Number); const dt=new Date(Y,M-1,D);
    if(cal.mode==="intervalo"&&cal.a&&!cal.b&&dt>cal.a) cal.b=dt; else {cal.a=dt;cal.b=null}
    if(dt.getMonth()!==cal.m){cal.m=dt.getMonth();cal.y=dt.getFullYear()}
    redraw();
  });

  /* Linha */
  const drawLine=()=>{const d=geracao(per),p=PER[per],tot=d.reduce((a,x)=>a+x.v,0);
    $("#lnTotal").innerHTML=`${nf(tot,p.dec)}<small>${p.un}</small>`;$("#lnPer").textContent=`${p.nome} · pico de ${nf(Math.max(...d.map(x=>x.v)),1)} ${p.un}`;
    lineChart($("#lnChart"),d,p.un,1);
    $("#lnTbl").innerHTML=`<table class="vt-dtable"><thead><tr><th>Período</th><th>${p.un}</th></tr></thead><tbody>${d.map(x=>`<tr><td>${x.full||x.l}</td><td>${nf(x.v,1)}</td></tr>`).join("")}</tbody></table>`};
  $("#perSeg").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;per=b.dataset.p;$("#perSeg").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));drawLine()});
  $("#lnTblBtn").addEventListener("click",e=>{const t=$("#lnTbl");t.hidden=!t.hidden;e.target.setAttribute("aria-expanded",!t.hidden);e.target.textContent=t.hidden?"Mostrar dados em tabela":"Ocultar tabela"});
  drawLine();

  /* Barras */
  const drawBar=()=>{const avg=barChart($("#barChart"),TELA);$("#barAvg").innerHTML=`${Math.floor(avg)}<small>h</small> ${Math.round((avg%1)*60)}<small>min</small>`};
  drawBar();

  /* Redesenha ao mudar a largura */
  let w0=$("#lnChart").clientWidth;
  const ro=new ResizeObserver(()=>{const w=$("#lnChart")?.clientWidth;if(!w||w===w0)return;w0=w;drawLine();drawBar()});
  ro.observe($("#lnChart"));

  /* Slider */
  const br=$("#vtBright");const setV=()=>br.style.setProperty("--v",br.value+"%");br.addEventListener("input",setV);setV();

  /* Stepper */
  let n=2;const sv=$("#stepVal"),mi=$("#stepMinus"),pl=$("#stepPlus");
  const st=()=>{sv.textContent=n;mi.disabled=n<=0;pl.disabled=n>=20};
  mi.addEventListener("click",()=>{n--;st()});pl.addEventListener("click",()=>{n++;st()});st();

  /* Modo escuro pelo switch */
  $("#swDark").addEventListener("change",e=>{document.documentElement.dataset.theme=e.target.checked?"dark":"light"});

  /* Roda de horário */
  const wh=$("#wh"),wm=$("#wm"),IH=34;
  wh.scrollTop=7*IH; wm.scrollTop=6*IH;
  const upd=()=>{const h=Math.round(wh.scrollTop/IH),m=Math.round(wm.scrollTop/IH)*5;$("#wheelVal").textContent=`Toca às ${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`};
  [wh,wm].forEach(c=>{c.addEventListener("scroll",upd,{passive:true});
    c.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();c.scrollBy({top:e.key==="ArrowDown"?IH:-IH,behavior:"smooth"})}})});
  upd();

  /* Segmented controls: pílula deslizante com mola (Mola.segmentado, em mola.js) */
  document.querySelectorAll(".vt .vt-seg").forEach(Mola.segmentado);
};
})();
