/* ---------- Gráficos: 22 tipos com tooltip, animação de entrada e tabela (dados de exemplo) ---------- */
(function(){
const C=["var(--vt-s1)","var(--vt-s2)","var(--vt-s3)","var(--vt-s4)"], GRAY="var(--vt-free)";
const SEQ=[12,30,50,72,100].map(p=>`color-mix(in oklab, var(--vt-s1) ${p}%, var(--vt-card))`);
const nf=(v,d=0)=>v.toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d});
const at=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
const tip=(t,lines)=>`data-tip="${at(`<span>${t}</span>`+lines.map(([c,l,v])=>`<div style="display:flex;gap:8px;align-items:center;margin-top:3px">${c?`<i style="width:8px;height:8px;border-radius:2px;background:${c}"></i>`:""}${l?`<span style="flex:1">${l}</span>`:""}<b style="font-size:14px;display:inline">${v}</b></div>`).join(""))}"`;
function rng(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
const r=rng(20261215);
const MES3=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
function nice(v){const p=Math.pow(10,Math.floor(Math.log10(v)));const f=v/p;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
function grid(W,ml,mr,y,ticks,fmt){return ticks.map(t=>`<line x1="${ml}" x2="${W-mr}" y1="${y(t)}" y2="${y(t)}" stroke="var(--vt-sep)" ${t?'stroke-dasharray="2 3"':""}/><text x="${W-mr+8}" y="${y(t)+4}">${fmt(t)}</text>`).join("")}
function topBar(cx,w,t,b,rr=4){rr=Math.min(rr,(b-t)/2,w/2);if(b-t<=0)return"";const l=cx-w/2,R=cx+w/2;return`M${l},${b}V${t+rr}Q${l},${t} ${l+rr},${t}H${R-rr}Q${R},${t} ${R},${t+rr}V${b}Z`}
function rightBar(x0,yc,h,x1,rr=4){rr=Math.min(rr,(x1-x0)/2,h/2);const t=yc-h/2,b=yc+h/2;return`M${x0},${t}H${x1-rr}Q${x1},${t} ${x1},${t+rr}V${b-rr}Q${x1},${b} ${x1-rr},${b}H${x0}Z`}
function mono(pts){const n=pts.length,dx=[],m=[],t=[];for(let i=0;i<n-1;i++){dx[i]=pts[i+1][0]-pts[i][0];m[i]=(pts[i+1][1]-pts[i][1])/dx[i]}
  t[0]=m[0];t[n-1]=m[n-2];for(let i=1;i<n-1;i++)t[i]=m[i-1]*m[i]<=0?0:(m[i-1]+m[i])/2;
  let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=0;i<n-1;i++){const h=dx[i]/3;d+=`C${pts[i][0]+h},${pts[i][1]+t[i]*h} ${pts[i+1][0]-h},${pts[i+1][1]-t[i+1]*h} ${pts[i+1][0]},${pts[i+1][1]}`}return d}
const legend=items=>`<div class="gx-legend">${items.map(([n,c,ln])=>`<span><i class="${ln?"ln":""}" style="background:${c}"></i>${n}</span>`).join("")}</div>`;
const table=(cols,rows)=>`<details><summary>Ver dados em tabela</summary><div class="vt-tablewrap"><table class="vt-dtable"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`;
const card=(o)=>`<div class="gx-card ${o.span||"s6"}"><div><div class="gx-type">${o.tipo}</div><h3>${o.titulo}</h3></div>${o.sub?`<div class="vt-sub">${o.sub}</div>`:""}${o.top||""}<div class="gx-chart">${o.svg}<div class="vt-tip" hidden></div></div>${o.legend||""}${o.table||""}</div>`;
const svg=(W,H,label,body)=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${at(label)}">${body}</svg>`;

/* 1. Linhas múltiplas */
function multiLine(){
  const S=[["Usina Araucária",620],["Usina Cascavel",480],["Usina Londrina",350]].map(([n,b],k)=>({n,c:C[k],v:MES3.map((_,i)=>b*(1+.3*Math.cos(i/11*2*Math.PI))+r()*40)}));
  const W=560,H=250,ml=4,mr=120,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,max=nice(Math.max(...S.flatMap(s=>s.v))*1.05);
  const x=i=>ml+i*iw/11,y=v=>mt+ih-v/max*ih;
  const cols=MES3.map((m,i)=>`<g class="col" ${tip(m,S.map(s=>[s.c,s.n,nf(s.v[i])+" MWh"]))}><rect x="${x(i)-iw/22}" y="${mt}" width="${iw/11}" height="${ih}" fill="transparent"/><line class="rule" x1="${x(i)}" x2="${x(i)}" y1="${mt}" y2="${mt+ih}" stroke="var(--vt-ink3)"/>${S.map(s=>`<circle class="pt" cx="${x(i)}" cy="${y(s.v[i])}" r="4.5" fill="${s.c}" stroke="var(--vt-card)" stroke-width="2"/>`).join("")}</g>`).join("");
  // rótulos diretos no fim, sem sobreposição
  const ends=S.map(s=>({s,y:y(s.v[11])})).sort((a,b)=>a.y-b.y);for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<15)ends[i].y=ends[i-1].y+15;
  const body=grid(W,ml,mr-70,y,[0,max/2,max],t=>nf(t))+MES3.map((m,i)=>i%2===0?`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${m}</text>`:"").join("")
   +S.map((s,k)=>`<path class="a-draw" pathLength="1" style="animation-delay:${k*.15}s" d="${mono(s.v.map((v,i)=>[x(i),y(v)]))}" fill="none" stroke="${s.c}" stroke-width="2" stroke-linecap="round"/>`).join("")
   +ends.map(e=>`<circle cx="${x(11)}" cy="${y(e.s.v[11])}" r="3.5" fill="${e.s.c}"/><text class="ink a-fade" x="${x(11)+10}" y="${e.y+4}" style="animation-delay:1s">${e.s.n.replace("Usina ","")}</text>`).join("")+cols;
  return card({tipo:"Linhas múltiplas",titulo:"Geração mensal por usina",sub:"MWh por mês, 3 usinas",span:"s8",svg:svg(W,H,"Linhas da geração mensal de três usinas",body),legend:legend(S.map(s=>[s.n,s.c,1])),table:table(["Mês",...S.map(s=>s.n)],MES3.map((m,i)=>[m,...S.map(s=>nf(s.v[i]))]))});
}

/* 2. Rosca */
function donut(){
  const D=[["Residencial",42],["Comercial",27],["Industrial",18],["Rural",9],["Outros",4]];const tot=D.reduce((a,d)=>a+d[1],0);
  const R=78,cx=110,cy=110,Cc=2*Math.PI*R;let acc=0;
  const segs=D.map(([n,v],i)=>{const len=v/tot*Cc,off=acc;acc+=len;const c=i<4?C[i]:GRAY;
    return `<circle class="mk" ${tip(n,[[c,"",`${nf(v)}%`]])} cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${c}" stroke-width="30" stroke-dasharray="${Math.max(0,len-2)} ${Cc}" stroke-dashoffset="${-off}" transform="rotate(-90 ${cx} ${cy})"/>`}).join("");
  const body=`<g class="a-spin">${segs}</g><text class="big" x="${cx}" y="${cy+4}" text-anchor="middle">${nf(tot*12)}</text><text x="${cx}" y="${cy+22}" text-anchor="middle">clientes</text>`;
  return card({tipo:"Rosca",titulo:"Carteira por segmento",sub:"Participação no total de clientes",span:"s4",svg:svg(220,220,"Rosca da carteira por segmento",body),legend:legend(D.map(([n,v],i)=>[`${n} ${v}%`,i<4?C[i]:GRAY])),table:table(["Segmento","%"],D.map(d=>[d[0],d[1]]))});
}

/* 3. Área empilhada */
function stackedArea(){
  const H24=Array.from({length:25},(_,h)=>h);const S=[["Solar",h=>Math.max(0,Math.sin((h-6)/12*Math.PI))*42],["Rede",h=>h<6||h>18?30+r()*4:Math.max(4,30-Math.max(0,Math.sin((h-6)/12*Math.PI))*26)],["Bateria",h=>h>=18&&h<=23?10+r()*4:2]];
  const vals=S.map(([n,f])=>H24.map(f));const W=560,H=230,ml=4,mr=44,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb;
  const tops=H24.map((_,i)=>vals.reduce((a,v)=>a+v[i],0));const max=nice(Math.max(...tops)*1.05);const x=i=>ml+i*iw/24,y=v=>mt+ih-v/max*ih;
  let base=H24.map(()=>0);const paths=vals.map((v,k)=>{const lo=base.slice(),hi=base.map((b,i)=>b+v[i]);base=hi;
    const top=hi.map((h,i)=>[x(i),y(h)]),bot=lo.map((l,i)=>[x(i),y(l)]).reverse();
    return `<path class="a-fade" style="animation-delay:${k*.15}s" d="${mono(top)}L${bot.map(p=>p.join(",")).join("L")}Z" fill="${C[k]}" fill-opacity=".85" stroke="var(--vt-card)" stroke-width="1.5"/>`}).join("");
  const cols=H24.map((h,i)=>`<g class="col" ${tip(`${String(h).padStart(2,"0")}:00`,S.map(([n],k)=>[C[k],n,nf(vals[k][i],1)+" kW"]))}><rect x="${x(i)-iw/48}" y="${mt}" width="${iw/24}" height="${ih}" fill="transparent"/><line class="rule" x1="${x(i)}" x2="${x(i)}" y1="${mt}" y2="${mt+ih}" stroke="var(--vt-ink)"/></g>`).join("");
  const body=grid(W,ml,mr,y,[0,max/2,max],t=>nf(t))+paths+H24.map((h,i)=>i%4===0?`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${String(h).padStart(2,"0")}h</text>`:"").join("")+cols;
  return card({tipo:"Área empilhada",titulo:"Consumo por fonte",sub:"kW ao longo do dia",span:"s8",svg:svg(W,H,"Área empilhada do consumo por fonte",body),legend:legend(S.map(([n],k)=>[n,C[k]])),table:table(["Hora",...S.map(s=>s[0])],H24.map((h,i)=>[`${h}h`,...vals.map(v=>nf(v[i],1))]))});
}

/* 4. Medidor */
function gauge(){
  const v=82,R=80,cx=110,cy=104,Cc=Math.PI*R;
  const arc=`M${cx-R},${cy}A${R},${R} 0 0 1 ${cx+R},${cy}`;
  const ticks=[0,25,50,75,100].map(t=>{const a=Math.PI*(1-t/100);return `<text x="${cx+Math.cos(a)*(R+22)}" y="${cy-Math.sin(a)*(R+22)+4}" text-anchor="middle">${t}</text>`}).join("");
  const body=`<path d="${arc}" fill="none" stroke="var(--vt-fill2)" stroke-width="18" stroke-linecap="round"/><path class="a-draw" pathLength="1" d="${arc}" fill="none" stroke="${C[0]}" stroke-width="18" stroke-linecap="round" style="stroke-dasharray:${v/100} 1"/>${ticks}<text class="big" x="${cx}" y="${cy-8}" text-anchor="middle">${v}%</text><text x="${cx}" y="${cy+12}" text-anchor="middle">meta 80%</text>`;
  return card({tipo:"Medidor",titulo:"Performance ratio",sub:"Média da carteira no mês",span:"s4",svg:svg(220,130,`Medidor de performance ratio em ${v}%`,body)});
}

/* 5. Barras agrupadas */
function grouped(){
  const M=MES3.slice(6),A=M.map(()=>40+r()*30),B=A.map(a=>a*(1.05+r()*.25));
  const W=420,H=230,ml=4,mr=40,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,max=nice(Math.max(...B)*1.05),gw=iw/M.length,bw=Math.min(18,gw*.28);
  const y=v=>mt+ih-v/max*ih;
  const body=grid(W,ml,mr,y,[0,max/2,max],t=>nf(t))+M.map((m,i)=>{const cx=ml+(i+.5)*gw;return `<path class="mk a-y" style="animation-delay:${i*.05}s" ${tip(m,[[C[0],"2025",nf(A[i])+" mil"]])} d="${topBar(cx-bw/2-1,bw,y(A[i]),mt+ih)}" fill="${C[0]}"/><path class="mk a-y" style="animation-delay:${i*.05+.05}s" ${tip(m,[[C[1],"2026",nf(B[i])+" mil"]])} d="${topBar(cx+bw/2+1,bw,y(B[i]),mt+ih)}" fill="${C[1]}"/><text x="${cx}" y="${H-6}" text-anchor="middle">${m}</text>`}).join("");
  return card({tipo:"Barras agrupadas",titulo:"Receita: 2025 x 2026",sub:"R$ mil, segundo semestre",svg:svg(W,H,"Barras agrupadas de receita por mês em dois anos",body),legend:legend([["2025",C[0]],["2026",C[1]]]),table:table(["Mês","2025","2026"],M.map((m,i)=>[m,nf(A[i]),nf(B[i])]))});
}

/* 6. Barras empilhadas */
function stacked(){
  const D=["seg","ter","qua","qui","sex","sáb","dom"],N=["Corretiva","Preventiva","Instalação"],V=D.map(()=>[3+r()*8|0,4+r()*9|0,1+r()*5|0]);
  const W=420,H=230,ml=4,mr=40,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,max=Math.ceil(Math.max(...V.map(v=>v[0]+v[1]+v[2]))/10)*10,bw=Math.min(30,iw/D.length*.5),y=v=>mt+ih-v/max*ih;
  const body=grid(W,ml,mr,y,[0,max/2,max],t=>nf(t))+D.map((d,i)=>{const cx=ml+(i+.5)*iw/D.length;let acc=0;
    return `<g class="mk a-y" style="animation-delay:${i*.05}s" ${tip(d,N.map((n,k)=>[C[k],n,V[i][k]]))}>`+V[i].map((v,k)=>{const b=y(acc),t=y(acc+v);acc+=v;const last=k===2;
      return last?`<path d="${topBar(cx,bw,t,b-(k?2:0))}" fill="${C[k]}"/>`:`<rect x="${cx-bw/2}" y="${t}" width="${bw}" height="${Math.max(0,b-t-(k?2:0))}" fill="${C[k]}"/>`}).join("")+`</g><text x="${cx}" y="${H-6}" text-anchor="middle">${d}</text>`}).join("");
  return card({tipo:"Barras empilhadas",titulo:"Chamados por tipo",sub:"Abertos por dia na semana",svg:svg(W,H,"Barras empilhadas de chamados por tipo",body),legend:legend(N.map((n,k)=>[n,C[k]])),table:table(["Dia",...N],D.map((d,i)=>[d,...V[i]]))});
}

/* 7. Ranking horizontal */
function ranking(){
  const U=["Araucária","Cascavel","Londrina","Maringá","Ponta Grossa","Foz do Iguaçu","Guarapuava","Toledo"].map(n=>[n,60+r()*60]).sort((a,b)=>b[1]-a[1]);
  const W=420,rowH=26,H=U.length*rowH+8,lw=96,mr=50,iw=W-lw-mr,max=U[0][1];
  const body=U.map(([n,v],i)=>{const yc=8+i*rowH+rowH/2-4;return `<text x="${lw-10}" y="${yc+4}" text-anchor="end" class="${i===0?"ink":""}">${n}</text><path class="mk a-x" style="animation-delay:${i*.05}s" ${tip(n,[[C[0],"",nf(v,1)+" MWh"]])} d="${rightBar(lw,yc,16,lw+v/max*iw)}" fill="${C[0]}"/><text x="${lw+v/max*iw+8}" y="${yc+4}">${nf(v,1)}</text>`}).join("");
  return card({tipo:"Barras horizontais",titulo:"Ranking de geração",sub:"MWh no mês, maiores primeiro",svg:svg(W,H,"Ranking horizontal de geração por usina",body),table:table(["Usina","MWh"],U.map(([n,v])=>[n,nf(v,1)]))});
}

/* 8. Faixa (mín–máx) */
function range(){
  const D=["seg","ter","qua","qui","sex","sáb","dom"].map(d=>{const lo=22+r()*8,hi=lo+18+r()*22;return{d,lo,hi,av:lo+(hi-lo)*(.45+r()*.2)}});
  const W=420,H=230,ml=4,mr=44,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,mn=20,mx=Math.ceil(Math.max(...D.map(d=>d.hi))/10)*10,y=v=>mt+ih-(v-mn)/(mx-mn)*ih,bw=14;
  const body=grid(W,ml,mr,y,[mn,(mn+mx)/2,mx],t=>nf(t)+"°")+D.map((d,i)=>{const cx=ml+(i+.5)*iw/D.length;return `<g class="mk a-y" style="animation-delay:${i*.05}s;transform-origin:50% 50%" ${tip(d.d,[["","Máx",nf(d.hi,1)+"°C"],["","Média",nf(d.av,1)+"°C"],["","Mín",nf(d.lo,1)+"°C"]])}><rect x="${cx-bw/2}" y="${y(d.hi)}" width="${bw}" height="${y(d.lo)-y(d.hi)}" rx="${bw/2}" fill="${C[1]}" fill-opacity=".85"/><circle cx="${cx}" cy="${y(d.av)}" r="4" fill="var(--vt-card)" stroke="${C[1]}" stroke-width="2"/></g><text x="${cx}" y="${H-6}" text-anchor="middle">${d.d}</text>`}).join("");
  return card({tipo:"Faixa mín–máx",titulo:"Temperatura dos módulos",sub:"°C por dia, com a média marcada",svg:svg(W,H,"Faixas de temperatura mínima e máxima por dia",body),table:table(["Dia","Mín","Média","Máx"],D.map(d=>[d.d,nf(d.lo,1),nf(d.av,1),nf(d.hi,1)]))});
}

/* 9. Mapa de calor (calendário) */
function heat(){
  const weeks=26,cell=13,gap=3,W=weeks*(cell+gap)+30,H=7*(cell+gap)+22;const end=new Date();end.setHours(0,0,0,0);const start=new Date(end);start.setDate(end.getDate()-weeks*7+1-end.getDay());
  let body="",rows=[];const lab=["","seg","","qua","","sex",""];
  lab.forEach((l,i)=>{if(l)body+=`<text x="0" y="${20+i*(cell+gap)+cell-2}">${l}</text>`});
  for(let w=0;w<weeks;w++)for(let d=0;d<7;d++){const dt=new Date(start);dt.setDate(start.getDate()+w*7+d);if(dt>end)continue;
    const v=Math.round(Math.max(0,(r()*1.25-.1))*60);const lv=v===0?-1:Math.min(4,Math.floor(v/14));rows.push([dt,v]);
    if(dt.getDate()<=7&&d===0)body+=`<text x="${30+w*(cell+gap)}" y="10">${MES3[dt.getMonth()]}</text>`;
    body+=`<rect class="mk a-pop" style="animation-delay:${w*.015}s" ${tip(`${dt.getDate()} ${MES3[dt.getMonth()]}`,[["","",`${v} kWh`]])} x="${30+w*(cell+gap)}" y="${16+d*(cell+gap)}" width="${cell}" height="${cell}" rx="3" fill="${lv<0?"var(--vt-fill)":SEQ[lv]}"/>`}
  const lg=`<div class="gx-heat-legend">Menos <i style="background:var(--vt-fill)"></i>${SEQ.map(c=>`<i style="background:${c}"></i>`).join("")} Mais</div>`;
  return card({tipo:"Mapa de calor",titulo:"Geração diária",sub:"Últimas 26 semanas",span:"s12",svg:`<div style="overflow-x:auto">${svg(W,H,"Mapa de calor da geração diária",body).replace("<svg",`<svg style="width:${W}px;min-width:${W}px"`)}</div>`,legend:lg,table:table(["Data","kWh"],rows.slice(-30).reverse().map(([d,v])=>[d.toLocaleDateString("pt-BR"),v]))});
}

/* 10. Dispersão */
function scatter(){
  const P=Array.from({length:42},(_,i)=>{const k=20+r()*480;return{n:`Usina ${i+1}`,k,e:95+r()*50-(k>380?15:0)}});
  const W=420,H=250,ml=4,mr=44,mt=12,mb=34,iw=W-ml-mr,ih=H-mt-mb,y=v=>mt+ih-(v-80)/(160-80)*ih,x=v=>ml+v/500*iw;
  const body=grid(W,ml,mr,y,[80,120,160],t=>t)+[0,100,200,300,400,500].map(t=>`<text x="${x(t)}" y="${H-18}" text-anchor="middle">${t}</text>`).join("")+`<text x="${ml+iw/2}" y="${H-2}" text-anchor="middle">Potência instalada (kWp)</text>`
   +P.map((p,i)=>`<circle class="mk a-pop" style="animation-delay:${i*.02}s" ${tip(p.n,[["","kWp",nf(p.k)],["","kWh/kWp",nf(p.e)]])} cx="${x(p.k)}" cy="${y(p.e)}" r="5.5" fill="${C[2]}" fill-opacity=".85" stroke="var(--vt-card)" stroke-width="2"/>`).join("");
  return card({tipo:"Dispersão",titulo:"Tamanho x rendimento",sub:"Cada ponto é uma usina; eixo vertical em kWh/kWp no mês",svg:svg(W,H,"Dispersão de potência instalada por rendimento",body),table:table(["Usina","kWp","kWh/kWp"],P.map(p=>[p.n,nf(p.k),nf(p.e)]))});
}

/* 11. Histograma */
function histo(){
  const B=["0–2","2–4","4–8","8–12","12–24","24–48","48+"],V=[34,52,61,38,27,14,6];
  const W=420,H=220,ml=4,mr=40,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,max=nice(70),y=v=>mt+ih-v/max*ih,bw=iw/B.length;
  const body=grid(W,ml,mr,y,[0,max/2,max],t=>t)+B.map((b,i)=>`<path class="mk a-y" style="animation-delay:${i*.05}s" ${tip(`${b} horas`,[[C[3],"",V[i]+" chamados"]])} d="${topBar(ml+(i+.5)*bw,bw-2,y(V[i]),mt+ih,3)}" fill="${C[3]}"/><text x="${ml+(i+.5)*bw}" y="${H-6}" text-anchor="middle">${b}</text>`).join("");
  return card({tipo:"Histograma",titulo:"Tempo de resolução",sub:"Chamados por faixa de horas até fechar",svg:svg(W,H,"Histograma do tempo de resolução de chamados",body),table:table(["Horas","Chamados"],B.map((b,i)=>[b,V[i]]))});
}

/* 12. Funil */
function funnel(){
  const F=[["Leads",1200],["Qualificados",540],["Propostas",210],["Negociação",96],["Ganhos",41]];
  const W=420,rowH=40,H=F.length*rowH,cx=245,maxW=210;
  const body=F.map(([n,v],i)=>{const w=Math.max(30,v/F[0][1]*maxW),yy=i*rowH;const conv=i?Math.round(v/F[i-1][1]*100):null;
    return `<text x="0" y="${yy+24}" class="ink">${n}</text>${conv!==null?`<text x="0" y="${yy+37}" style="font-size:10px">${conv}% da etapa anterior</text>`:""}<rect class="mk a-x" style="animation-delay:${i*.08}s;transform-origin:50% 50%" ${tip(n,[[C[0],"",nf(v)]])} x="${cx-w/2}" y="${yy+6}" width="${w}" height="${rowH-10}" rx="6" fill="${C[0]}" fill-opacity="${1-i*.14}"/><text x="${cx+w/2+8}" y="${yy+25}">${nf(v)}</text>`}).join("");
  return card({tipo:"Funil",titulo:"Funil comercial",sub:"Conversão entre etapas no trimestre",svg:svg(W,H,"Funil comercial por etapa",body),table:table(["Etapa","Quantidade"],F.map(f=>[f[0],nf(f[1])]))});
}

/* 13. Cascata */
function waterfall(){
  const S=[["Início",180,"t"],["Novos",32,"+"],["Expansão",14,"+"],["Churn",-9,"-"],["Downgrade",-4,"-"],["Final",213,"t"]];
  const W=420,H=230,ml=4,mr=44,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,mn=140,mx=230,y=v=>mt+ih-(v-mn)/(mx-mn)*ih,bw=iw/S.length*.55;let acc=0,prev=null,body=grid(W,ml,mr,y,[140,185,230],t=>t);
  S.forEach(([n,v,k],i)=>{const cx=ml+(i+.5)*iw/S.length,before=acc;let a,b,c;if(k==="t"){a=mn;b=v;acc=v;c="var(--vt-ink2)"}else{a=acc;b=acc+v;acc=b;c=v>0?C[0]:C[1]}
    const t=y(Math.max(a,b)),bt=y(Math.min(a,b));
    if(prev!==null)body+=`<line x1="${prev}" x2="${cx-bw/2}" y1="${y(before)}" y2="${y(before)}" stroke="var(--vt-ink3)" stroke-dasharray="2 2"/>`;
    body+=`<rect class="mk a-fade" style="animation-delay:${i*.1}s" ${tip(n,[[c,"",(k==="t"?"":v>0?"+":"")+nf(v)+" mil"]])} x="${cx-bw/2}" y="${t}" width="${bw}" height="${Math.max(2,bt-t)}" rx="4" fill="${c}"/><text x="${cx}" y="${t-6}" text-anchor="middle" class="ink">${k==="t"?"":v>0?"+":""}${v}</text><text x="${cx}" y="${H-6}" text-anchor="middle">${n}</text>`;prev=cx+bw/2});
  return card({tipo:"Cascata",titulo:"Receita recorrente do mês",sub:"R$ mil, do início ao fim do mês",svg:svg(W,H,"Cascata da receita recorrente",body),legend:legend([["Aumento",C[0]],["Redução",C[1]],["Total","var(--vt-ink2)"]]),table:table(["Item","R$ mil"],S.map(s=>[s[0],s[1]]))});
}

/* 14. Bullet */
function bullet(){
  const B=[["Geração","MWh",412,450,[300,400,500]],["Disponibilidade","%",97.2,98,[90,95,100]],["Visitas","no mês",34,40,[20,30,50]],["NPS","pontos",71,65,[30,60,100]]];
  const W=420,rowH=46,H=B.length*rowH,lw=120,iw=W-lw-50;
  const body=B.map(([n,u,v,meta,[a,b,c]],i)=>{const x=t=>lw+t/c*iw,yy=i*rowH+8;
    return `<text x="0" y="${yy+14}" class="ink">${n}</text><text x="0" y="${yy+28}">${u}</text>
     <rect x="${lw}" y="${yy}" width="${x(c)-lw}" height="28" rx="5" fill="var(--vt-fill)"/><rect x="${lw}" y="${yy}" width="${x(b)-lw}" height="28" rx="5" fill="var(--vt-fill)"/><rect x="${lw}" y="${yy}" width="${x(a)-lw}" height="28" rx="5" fill="var(--vt-fill)"/>
     <rect class="mk a-x" style="animation-delay:${i*.08}s" ${tip(n,[[C[0],"Real",nf(v,1)],["var(--vt-ink)","Meta",nf(meta,1)]])} x="${lw}" y="${yy+9}" width="${x(v)-lw}" height="10" rx="3" fill="${C[0]}"/>
     <rect x="${x(meta)-1.5}" y="${yy+3}" width="3" height="22" rx="1.5" fill="var(--vt-ink)"/><text x="${x(c)+8}" y="${yy+18}">${nf(v,1)}</text>`}).join("");
  return card({tipo:"Bullet",titulo:"Real x meta",sub:"Barra azul é o realizado; traço preto é a meta; faixas cinza são ruim, ok e ótimo",svg:svg(W,H,"Gráficos bullet de real contra meta",body),legend:legend([["Realizado",C[0]],["Meta","var(--vt-ink)",1]]),table:table(["Indicador","Real","Meta"],B.map(b=>[b[0],nf(b[2],1),nf(b[3],1)]))});
}

/* 15. Linha do tempo (Gantt) */
function gantt(){
  const T=["Engenharia","Campo","Comercial"],P=[["Projeto Cascavel II",0,5,0],["Homologação Copel",2,7,0],["Instalação Toledo",4,10,1],["Comissionamento",9,12,1],["Campanha de renovação",1,6,2],["Treinamento Hub",6,8,2]];
  const W=560,rowH=30,lw=150,top=22,H=P.length*rowH+top,iw=W-lw-8,wk=12,x=w=>lw+w/wk*iw,today=7.4;
  const body=Array.from({length:wk+1},(_,w)=>`<line x1="${x(w)}" x2="${x(w)}" y1="${top-4}" y2="${H}" stroke="var(--vt-sep)" ${w%4?'stroke-dasharray="2 3"':""}/>${w<wk?`<text x="${x(w)+4}" y="12">S${w+1}</text>`:""}`).join("")
   +P.map(([n,a,b,t],i)=>{const yy=top+i*rowH;return `<text x="0" y="${yy+19}" class="${i===0?"ink":""}">${n}</text><rect class="mk a-x" style="animation-delay:${i*.07}s" ${tip(n,[[C[t],T[t],`S${a+1} a S${b}`]])} x="${x(a)}" y="${yy+6}" width="${x(b)-x(a)-2}" height="${rowH-12}" rx="6" fill="${C[t]}"/>`}).join("")
   +`<line x1="${x(today)}" x2="${x(today)}" y1="${top-6}" y2="${H}" stroke="var(--vt-red)" stroke-width="1.5"/><text x="${x(today)}" y="${top-8}" text-anchor="middle" style="fill:var(--vt-red);font-weight:600">hoje</text>`;
  return card({tipo:"Linha do tempo",titulo:"Cronograma de projetos",sub:"12 semanas, cor por time",span:"s12",svg:`<div style="overflow-x:auto">${svg(W,H,"Cronograma de projetos em 12 semanas",body).replace("<svg",`<svg style="min-width:520px"`)}</div>`,legend:legend(T.map((t,k)=>[t,C[k]])),table:table(["Projeto","Time","Início","Fim"],P.map(p=>[p[0],T[p[3]],`S${p[1]+1}`,`S${p[2]}`]))});
}

/* 16. KPIs com sparkline */
function kpis(){
  const K=[["Geração hoje","kWh",3842,+6.2],["Disponibilidade","%",98.4,+0.3],["Chamados abertos","",23,-12.5],["Receita recorrente","R$ mil",213,+4.1]];
  return `<div class="gx-kpis">${K.map(([n,u,v,d],k)=>{const pts=Array.from({length:20},(_,i)=>40-(i/19)*14*(d>0?1:-1)+(r()-.5)*14);
    const W=160,H=44,x=i=>i/19*W,y=p=>Math.max(4,Math.min(H-4,p));const good=k===2?d<0:d>0;
    return `<div class="gx-kpi"><div class="vt-eyebrow">${n}</div><div class="vt-big">${nf(v,v%1?1:0)}<small>${u}</small></div>
    <span class="gx-delta ${good?"up":"down"}">${d>0?"▲":"▼"} ${nf(Math.abs(d),1)}% ${good?"melhor":"pior"} que ontem</span>
    <div class="gx-chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tendência de ${n}"><path class="a-draw" pathLength="1" d="${mono(pts.map((p,i)=>[x(i),y(p)]))}" fill="none" stroke="${C[0]}" stroke-width="2" stroke-linecap="round"/><circle cx="${W}" cy="${y(pts[19])}" r="4" fill="${C[0]}" stroke="var(--vt-card)" stroke-width="2"/></svg></div></div>`}).join("")}</div>`;
}

/* 17. Barras radiais */
function radial(){
  const R=[["Inversores",92],["Módulos",78],["Estruturas",64],["Cabos",45]];const cx=110,cy=110;
  const body=R.map(([n,v],i)=>{const rr=86-i*20,Cc=2*Math.PI*rr*.75;return `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="var(--vt-fill)" stroke-width="13" stroke-dasharray="${Cc} 999" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/><circle class="mk" ${tip(n,[[C[i],"",v+"%"]])} cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${C[i]}" stroke-width="13" stroke-dasharray="${Cc*v/100} 999" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>`}).join("");
  return card({tipo:"Barras radiais",titulo:"Estoque por categoria",sub:"% do nível ideal",span:"s4",svg:svg(220,200,"Barras radiais do estoque por categoria",`<g class="a-spin">${body}</g>`),legend:legend(R.map(([n,v],i)=>[`${n} ${v}%`,C[i]])),table:table(["Categoria","%"],R)});
}

function downBar(cx,w,t,b,rr=4){rr=Math.min(rr,(b-t)/2,w/2);if(b-t<=0)return"";const l=cx-w/2,R=cx+w/2;return`M${l},${t}V${b-rr}Q${l},${b} ${l+rr},${b}H${R-rr}Q${R},${b} ${R},${b-rr}V${t}Z`}

/* 18. Barras divergentes */
function diverging(){
  const M=MES3.slice(0,8),E=M.map(()=>30+r()*25),S=M.map(()=>-(18+r()*22));
  const W=420,H=240,ml=4,mr=40,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,mx=60,y=v=>mt+ih/2-v/mx*(ih/2),bw=Math.min(22,iw/M.length*.5);
  const body=grid(W,ml,mr,y,[-mx,-mx/2,0,mx/2,mx],t=>nf(t))+`<line x1="${ml}" x2="${W-mr}" y1="${y(0)}" y2="${y(0)}" stroke="var(--vt-ink2)"/>`
   +M.map((m,i)=>{const cx=ml+(i+.5)*iw/M.length;return `<path class="mk a-y" style="animation-delay:${i*.05}s" ${tip(m,[[C[0],"Entradas","R$ "+nf(E[i])+" mil"],[C[1],"Saídas","R$ "+nf(-S[i])+" mil"],["","Saldo","R$ "+nf(E[i]+S[i])+" mil"]])} d="${topBar(cx,bw,y(E[i]),y(0)-1)}" fill="${C[0]}"/>
     <path class="mk a-y" style="animation-delay:${i*.05}s;transform-origin:50% 0" ${tip(m,[[C[1],"Saídas","R$ "+nf(-S[i])+" mil"]])} d="${downBar(cx,bw,y(0)+1,y(S[i]))}" fill="${C[1]}"/><text x="${cx}" y="${H-6}" text-anchor="middle">${m}</text>`}).join("");
  return card({tipo:"Barras divergentes",titulo:"Fluxo de caixa",sub:"R$ mil por mês: entradas para cima, saídas para baixo",svg:svg(W,H,"Barras divergentes de entradas e saídas",body),legend:legend([["Entradas",C[0]],["Saídas",C[1]]]),table:table(["Mês","Entradas","Saídas","Saldo"],M.map((m,i)=>[m,nf(E[i]),nf(-S[i]),nf(E[i]+S[i])]))});
}

/* 19. Barras com linha de meta (mesma unidade, um eixo só) */
function combo(){
  const R=MES3.map((_,i)=>320+Math.cos(i/11*2*Math.PI)*90+r()*50),T=MES3.map((_,i)=>330+Math.cos(i/11*2*Math.PI)*80);
  const W=900,H=260,ml=4,mr=44,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,max=nice(Math.max(...R,...T)*1.05),y=v=>mt+ih-v/max*ih,x=i=>ml+(i+.5)*iw/12,bw=Math.min(22,iw/12*.55);
  const body=grid(W,ml,mr,y,[0,max/2,max],t=>nf(t))+MES3.map((m,i)=>{const ok=R[i]>=T[i];return `<path class="mk a-y" style="animation-delay:${i*.04}s" ${tip(m,[[C[0],"Gerado",nf(R[i])+" MWh"],["var(--vt-ink)","Meta",nf(T[i])+" MWh"],["",ok?"✓ Acima da meta":"✕ Abaixo da meta",""]])} d="${topBar(x(i),bw,y(R[i]),mt+ih)}" fill="${C[0]}" fill-opacity="${ok?1:.45}"/><text x="${x(i)}" y="${H-6}" text-anchor="middle">${m}</text>`}).join("")
   +`<path class="a-draw" pathLength="1" d="${mono(T.map((t,i)=>[x(i),y(t)]))}" fill="none" stroke="var(--vt-ink)" stroke-width="2" stroke-dasharray="1" stroke-linecap="round"/>`+T.map((t,i)=>`<circle cx="${x(i)}" cy="${y(t)}" r="3" fill="var(--vt-card)" stroke="var(--vt-ink)" stroke-width="1.5"/>`).join("");
  const n=R.filter((v,i)=>v>=T[i]).length;
  return card({tipo:"Barras com meta",titulo:"Geração x meta mensal",sub:`MWh por mês. ${n} de 12 meses acima da meta; barras claras ficaram abaixo`,span:"s12",svg:svg(W,H,"Barras de geração mensal com linha de meta",body),legend:legend([["Gerado",C[0]],["Meta","var(--vt-ink)",1]]),table:table(["Mês","Gerado","Meta"],MES3.map((m,i)=>[m,nf(R[i]),nf(T[i])]))});
}

/* 20. Fluxo (Sankey de um nível) */
function sankey(){
  const D=[["Manutenção",38],["Implantação",27],["Monitoramento",21],["Consultoria",14]],tot=100;
  const W=420,H=240,x0=70,x1=300,nw=14,gap=10,top=12,ih=H-top*2-gap*(D.length-1);let ys=top,yt=top;
  const body=`<rect x="${x0-nw}" y="${top}" width="${nw}" height="${ih+gap*(D.length-1)}" rx="4" fill="var(--vt-ink2)"/><text x="${x0-nw-6}" y="${H/2-4}" text-anchor="end" class="ink">Receita</text><text x="${x0-nw-6}" y="${H/2+10}" text-anchor="end">R$ 213 mil</text>`
   +D.map(([n,v],i)=>{const h=v/tot*ih,sy=ys,ty=yt;ys+=h;yt+=h+gap;const k=(x1-x0)/2;
     return `<path class="mk a-fade" style="animation-delay:${i*.1}s" ${tip(n,[[C[i],"",v+"% · R$ "+nf(213*v/100)+" mil"]])} d="M${x0},${sy}C${x0+k},${sy} ${x1-k},${ty} ${x1},${ty}V${ty+h}C${x1-k},${ty+h} ${x0+k},${sy+h} ${x0},${sy+h}Z" fill="${C[i]}" fill-opacity=".35"/>
      <rect x="${x1}" y="${ty}" width="${nw}" height="${h}" rx="4" fill="${C[i]}"/><text x="${x1+nw+8}" y="${ty+h/2}" class="ink">${n}</text><text x="${x1+nw+8}" y="${ty+h/2+14}">${v}%</text>`}).join("");
  return card({tipo:"Fluxo (Sankey)",titulo:"Para onde vai a receita",sub:"Receita recorrente do mês por linha de serviço",svg:svg(W,H,"Fluxo da receita por linha de serviço",body),table:table(["Linha","%","R$ mil"],D.map(([n,v])=>[n,v,nf(213*v/100)]))});
}

/* 21. Orçamento por categoria (progresso com status) */
function budget(){
  const B=[["Equipe de campo",86,120],["Peças e inversores",118,110],["Veículos",41,60],["Software",19,24],["Treinamento",6,15]];
  const W=420,rowH=44,H=B.length*rowH,iw=W-8;
  const body=B.map(([n,g,o],i)=>{const p=g/o,yy=i*rowH,st=p>1?["var(--vt-red)","✕ Estourou"]:p>.85?["var(--vt-s2)","! Atenção"]:["var(--vt-green)","✓ No limite"];
    return `<text x="0" y="${yy+14}" class="ink">${n}</text><text x="${iw}" y="${yy+14}" text-anchor="end">R$ ${nf(g)} de ${nf(o)} mil · <tspan style="fill:${st[0]};font-weight:600">${st[1]}</tspan></text>
     <rect x="0" y="${yy+22}" width="${iw}" height="10" rx="5" fill="var(--vt-fill)"/><rect class="mk a-x" style="animation-delay:${i*.08}s" ${tip(n,[["","Gasto","R$ "+nf(g)+" mil"],["","Orçado","R$ "+nf(o)+" mil"],["","Uso",nf(p*100)+"%"]])} x="0" y="${yy+22}" width="${Math.min(1,p)*iw}" height="10" rx="5" fill="${p>1?"var(--vt-red)":C[0]}"/>`}).join("");
  return card({tipo:"Progresso por categoria",titulo:"Orçamento do trimestre",sub:"Gasto contra orçado; o status vem escrito, não só na cor",svg:svg(W,H,"Barras de progresso do orçamento por categoria",body),table:table(["Categoria","Gasto","Orçado","%"],B.map(([n,g,o])=>[n,nf(g),nf(o),nf(g/o*100)+"%"]))});
}

/* 22. Previsão com faixa de incerteza */
function forecast(){
  const N=18,F=6,hist=Array.from({length:N},(_,i)=>150+i*6+Math.sin(i/2)*12+r()*10),last=hist[N-1];
  const fc=Array.from({length:F+1},(_,k)=>last+k*7),band=fc.map((v,k)=>k*6);
  const W=560,H=240,ml=4,mr=44,mt=12,mb=24,iw=W-ml-mr,ih=H-mt-mb,mn=100,max=Math.ceil(Math.max(...fc.map((v,k)=>v+band[k]))/50)*50,y=v=>mt+ih-(v-mn)/(max-mn)*ih,x=i=>ml+i/(N+F-1)*iw;
  const lab=i=>{const d=new Date(2026,0,1);d.setMonth(d.getMonth()+i-12);return `${MES3[d.getMonth()]}/${String(d.getFullYear()).slice(2)}`};
  const up=fc.map((v,k)=>[x(N-1+k),y(v+band[k])]),dn=fc.map((v,k)=>[x(N-1+k),y(v-band[k])]).reverse();
  const cols=Array.from({length:N+F},(_,i)=>{const isF=i>=N-1&&i>N-1,k=i-(N-1),v=i<N?hist[i]:fc[k];
    return `<g class="col" ${tip(lab(i),i<N?[[C[0],"Real",nf(v)+" clientes"]]:[[C[2],"Previsão",nf(v)+" clientes"],["","Faixa",`${nf(v-band[k])} a ${nf(v+band[k])}`]])}><rect x="${x(i)-iw/(N+F-1)/2}" y="${mt}" width="${iw/(N+F-1)}" height="${ih}" fill="transparent"/><line class="rule" x1="${x(i)}" x2="${x(i)}" y1="${mt}" y2="${mt+ih}" stroke="var(--vt-ink3)"/><circle class="pt" cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${i<N?C[0]:C[2]}" stroke="var(--vt-card)" stroke-width="2"/></g>`}).join("");
  const body=grid(W,ml,mr,y,[mn,(mn+max)/2,max],t=>nf(t))
   +`<rect x="${x(N-1)}" y="${mt}" width="${x(N+F-1)-x(N-1)}" height="${ih}" fill="var(--vt-fill)" opacity=".5"/><text x="${x(N-1)+6}" y="${mt+14}">previsão</text>`
   +`<path class="a-fade" d="M${up.map(p=>p.join(",")).join("L")}L${dn.map(p=>p.join(",")).join("L")}Z" fill="${C[2]}" fill-opacity=".18"/>`
   +`<path class="a-draw" pathLength="1" d="${mono(hist.map((v,i)=>[x(i),y(v)]))}" fill="none" stroke="${C[0]}" stroke-width="2" stroke-linecap="round"/>`
   +`<path d="${mono(fc.map((v,k)=>[x(N-1+k),y(v)]))}" fill="none" stroke="${C[2]}" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>`
   +Array.from({length:N+F},(_,i)=>i%3===0?`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${lab(i)}</text>`:"").join("")+cols;
  return card({tipo:"Previsão",titulo:"Clientes ativos e projeção",sub:"18 meses reais e 6 projetados, com faixa de incerteza",span:"s8",svg:svg(W,H,"Linha de clientes com previsão e faixa de incerteza",body),legend:legend([["Real",C[0],1],["Previsão",C[2],1],["Faixa provável",`color-mix(in srgb,${C[2]} 30%,transparent)`]]),table:table(["Mês","Clientes","Tipo"],Array.from({length:N+F},(_,i)=>[lab(i),nf(i<N?hist[i]:fc[i-N+1]),i<N?"Real":"Previsão"]))});
}

V.graficos=()=>`<section class="sec"><div class="vt">
  <div class="vt-intro"><div><h2>Gráficos</h2><p>Vinte e dois tipos de gráfico no mesmo padrão visual: tooltip ao passar o mouse, animação de entrada, legenda e tabela com os dados. As cores foram testadas para daltonismo nos temas claro e escuro.</p></div>
  <div style="display:flex;gap:8px;align-items:center"><span class="vt-tag">Dados de exemplo</span><button class="gx-replay" id="gxReplay">Repetir animações</button></div></div>
  <div class="gx-grid gx-anim" id="gxGrid">${kpis()}${multiLine()}${donut()}${stackedArea()}${gauge()}${forecast()}${radial()}${combo()}${grouped()}${stacked()}${diverging()}${sankey()}${ranking()}${range()}${heat()}${scatter()}${histo()}${funnel()}${waterfall()}${bullet()}${budget()}${gantt()}</div>
</div></section>`;

AFTER.graficos=()=>{
  const g=$("#gxGrid");
  g.addEventListener("pointermove",e=>{const m=e.target.closest("[data-tip]"),ch=e.target.closest(".gx-chart");
    g.querySelectorAll(".vt-tip").forEach(t=>{if(!ch||t.parentElement!==ch)t.hidden=true});if(!m||!ch)return;
    const t=ch.querySelector(":scope > .vt-tip"),rc=ch.getBoundingClientRect();t.innerHTML=m.dataset.tip;t.hidden=false;
    const w=t.offsetWidth;t.style.left=Math.max(w/2,Math.min(rc.width-w/2,e.clientX-rc.left))+"px";t.style.top=(e.clientY-rc.top)+"px"});
  g.addEventListener("pointerleave",()=>g.querySelectorAll(".vt-tip").forEach(t=>t.hidden=true));
  $("#gxReplay").addEventListener("click",()=>{g.classList.remove("gx-anim");void g.offsetWidth;g.classList.add("gx-anim")});
};
})();
