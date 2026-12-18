/* ---------- Estúdio 3D: um móvel para cada seção do acervo ----------
   Cada entrada recebe o kit de estudio-modelos.js ({T, M, mat, add, caixa, grupo, osso, esfera, tela, matTela, alvo, semAresta})
   e devolve a função de animação (t, dt, estado) ou nada. O grupo de cada móvel é um alvo com o nome da seção e a rota.
   Planta (x para a direita, z para a câmera): fichário sob a estante, câmera de cinema e bancada no meio, vitrine e cavalete à direita,
   toca-discos e caixa de som no canto direito, mural do checklist na parede do fundo, portal, telão e gráficos no mezanino. */
(()=>{
const AMARELO="#F5C518",AZUL="#7C98FF",ROSA="#D946EF",VERDE="#4FC98A",LARANJA="#F59E0B";
const brilho=(T,c,k=1.8)=>{const m=new T.MeshBasicMaterial({color:new T.Color(c)});m.color.multiplyScalar(k);return m};

window.acervoEstudioMoveis=[
/* Diretórios: fichário de biblioteca com gavetinhas e puxadores de latão */
K=>{const{T,M,caixa,grupo,alvo,mat}=K;const g=alvo(grupo(-6.45,0,-2.3),"Diretórios","Fichário: guias, tokens e ferramentas","#diretorios");g.rotation.y=Math.PI/2;
  caixa(1.3,1.25,.6,mat.madeira,0,.625,0,g);const lat=M("#c9a04a",{r:.3,m:.8}),gav=[];
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){const d=caixa(.28,.25,.04,M("#8a5a33",{r:.6}),-.45+c*.3,.25+r*.28,.31,g);caixa(.07,.02,.02,lat,-.45+c*.3,.25+r*.28,.34,g);gav.push(d)}
  return(t)=>{const i=Math.floor(t/1.6)%gav.length;gav.forEach((d,j)=>d.position.z=.31+(j===i?Math.sin((t%1.6)/1.6*Math.PI)*.18:0))}},

/* Componentes: bancada com peças de interface em 3D (botão, switch, slider, checkbox, card) */
K=>{const{T,M,caixa,grupo,osso,esfera,alvo,mat}=K;const g=alvo(grupo(.75,0,-.55),"Componentes","Bancada: padrões de componente","#componentes");g.rotation.y=-.25;
  caixa(1.7,.06,.8,mat.madeira,0,.9,0,g);[[-.8,-.35],[.8,-.35],[-.8,.35],[.8,.35]].forEach(([x,z])=>caixa(.05,.9,.05,mat.aco,x,.45,z,g));
  osso([-.62,.99,.05],[-.32,.99,.05],.05,M(AMARELO,{r:.4}),g);
  osso([-.12,.97,-.12],[.12,.97,-.12],.045,M(AZUL,{r:.4}),g);const knob=esfera(.04,M("#ffffff",{r:.3}),.1,.97,-.12,g);
  caixa(.4,.012,.03,M("#3a3d46"),.25,.94,.18,g);const sld=esfera(.035,M("#f0f0f0",{r:.3}),.25,.95,.18,g);
  const chk=caixa(.09,.09,.09,M(VERDE,{r:.4}),.62,.98,-.1,g);
  const card=caixa(.34,.02,.24,M("#e9e9ee",{r:.6}),-.35,.94,-.18,g);card.rotation.y=.2;caixa(.26,.004,.1,M(AZUL),-.35,.955,-.22,g).rotation.y=.2;
  return(t)=>{const k=(Math.sin(t*1.4)+1)/2;knob.position.x=-.1+k*.2;sld.position.x=.07+(Math.sin(t*.9)+1)/2*.36;chk.rotation.y=Math.floor(t/2)%2?Math.PI/4:0}},

/* Vitrine: caixa de vidro com anéis de atividade girando */
K=>{const{T,M,caixa,add,grupo,alvo,mat}=K;const g=alvo(grupo(1.75,0,-2.45),"Vitrine","Vitrine: componentes no estilo Apple","#vitrine");
  caixa(1,.9,.6,mat.plastico,0,.45,0,g);const vid=new T.MeshStandardMaterial({color:"#9fb6d8",transparent:true,opacity:.14,roughness:.05,metalness:.2});
  const cx=caixa(1,.8,.6,vid,0,1.3,0,g);cx.castShadow=false;
  const aneis=[[.26,ROSA],[.19,VERDE],[.12,AZUL]].map(([r,c])=>{const a=add(new T.TorusGeometry(r,.03,10,48,Math.PI*1.6),brilho(T,c,1.5),0,1.3,0,g);return a});
  const luz=new T.PointLight("#c9d6ff",1.6,2.4,2);luz.position.set(0,1.5,.2);g.add(luz);
  return(t)=>aneis.forEach((a,i)=>{a.rotation.z=-t*(.6+i*.25);a.rotation.y=Math.sin(t*.5)*.4})},

/* Gráficos: painel na parede do mezanino com barras que sobem e descem */
K=>{const{T,M,caixa,grupo,alvo}=K;const g=alvo(grupo(5.6,4.85,-4.92),"Gráficos","Painel: gráficos com tooltip e animação","#graficos");
  caixa(2.3,1.3,.06,M("#101116",{r:.5}),0,0,0,g);const cs=[AZUL,VERDE,LARANJA,ROSA];
  const barras=Array.from({length:8},(_,i)=>{const b=caixa(.18,1,.06,brilho(T,cs[i%4],1.3),-.9+i*.26,-.5,.06,g);return b});
  caixa(2.1,.01,.02,M("#55575f"),0,-.52,.05,g);
  return(t)=>barras.forEach((b,i)=>{const h=.15+.85*(.5+.5*Math.sin(t*.8+i*.9))*(.4+.6*((i*37)%7)/7);b.scale.y=h;b.position.y=-.52+h/2})},

/* Animações: bola que quica com achatamento e esticamento (os princípios da animação) */
K=>{const{T,M,add,esfera,grupo,alvo}=K;const g=alvo(grupo(1.25,0,1.75),"Animações","Bola quicando: molas e princípios","#animacoes");
  const bola=esfera(.24,M(LARANJA,{r:.35}),0,.24,0,g);K.bola=bola;const sombra=add(new T.CircleGeometry(.26,24),new T.MeshBasicMaterial({color:"#000",transparent:true,opacity:.45}),0,.006,0,g);sombra.rotation.x=-Math.PI/2;K.semAresta.add(sombra);
  [[.0,AZUL],[.6,ROSA]].forEach(([d],i)=>{});
  return(t)=>{const p=(t*1.15)%1,h=4*p*(1-p),y=.24+h*1.3,ch=p<.06||p>.94;bola.position.y=ch?.2:y;bola.scale.set(ch?1.25:1-h*.12,ch?.72:1+h*.18,ch?1.25:1-h*.12);
    const s=.55+.45*(1-h);sombra.scale.setScalar(s);sombra.material.opacity=.15+.35*(1-h)}},

/* Interações: pedestal com botão grande e chave que se aperta sozinha */
K=>{const{T,M,caixa,add,grupo,alvo,mat}=K;const g=alvo(grupo(3.75,0,1.95),"Interações","Pedestal: microinterações com mola","#interacoes");g.rotation.y=-.5;
  caixa(.38,.95,.38,M("#24252b",{r:.45,m:.3}),0,.475,0,g);caixa(.46,.05,.46,M("#3a3c44",{r:.4,m:.4}),0,.975,0,g);
  const bt=add(new T.CylinderGeometry(.11,.11,.08,28),M(ROSA,{r:.35,e:ROSA,ei:.25}),-.06,1.04,.04,g);
  const ch=caixa(.06,.14,.06,M("#f1f1f1",{r:.4}),.12,1.06,-.08,g);
  return(t)=>{const p=t%2.4;bt.position.y=1.04-(p<.18?.035:0);ch.rotation.x=Math.floor(t/2.4)%2?.5:-.5}},

/* Peças de filme: câmera de cinema no tripé, com dois rolos, apontada para o Diego */
K=>{const{T,M,caixa,add,grupo,osso,alvo,mat}=K;const g=alvo(grupo(-.95,0,.55),"Peças de filme","Câmera: vocabulário de filme","#pecas");g.rotation.y=2.3;
  [0,2.1,4.2].forEach(a=>osso([0,1.25,0],[Math.cos(a)*.42,0,Math.sin(a)*.42],.018,mat.aco,g));
  const cam=grupo(0,1.38,0,g);caixa(.26,.24,.42,M("#18191d",{r:.4}),0,0,0,cam);
  const lente=add(new T.CylinderGeometry(.075,.09,.2,20),M("#0c0c0e",{r:.2,m:.5}),0,0,.3,cam);lente.rotation.x=Math.PI/2;
  const rolos=[[-.12],[.14]].map(([z])=>{const r=add(new T.CylinderGeometry(.13,.13,.04,24),M("#26272c",{r:.4,m:.4}),0,.24,z,cam);r.rotation.z=Math.PI/2;return r});
  const rec=add(new T.SphereGeometry(.018,10,8),brilho(T,"#ff3b3b",2),.1,.1,.2,cam);K.semAresta.add(rec);
  return(t)=>{rolos.forEach((r,i)=>r.rotation.x=t*(i?2:-2));rec.visible=Math.floor(t*1.5)%2===0}},

/* Estilos: cavalete com uma tela pintada pelos atos de pixel */
K=>{const{T,M,caixa,add,grupo,osso,alvo,mat,tela,matTela}=K;const g=alvo(grupo(2.95,0,.75),"Estilos","Cavalete: linguagens visuais","#estilos");g.rotation.y=-.35;
  osso([-.32,0,.1],[0,1.75,-.05],.025,mat.madeira,g);osso([.32,0,.1],[0,1.75,-.05],.025,mat.madeira,g);osso([0,0,-.42],[0,1.55,-.07],.025,mat.madeira,g);
  caixa(.8,.04,.08,mat.madeira,0,.72,.04,g);
  const ATOS=window.acervoAtos||[],ato=ATOS[2]||ATOS[0];
  const tl=tela(96,76,(c,t)=>{c.fillStyle="#f3ede0";c.fillRect(0,0,96,76);if(!ato)return;const G=6,cols=17,rows=13,e={t,tl:t%9,W:96,H:76,G,cols,rows,ox:0,oy:0,mouse:null},o={};
    ato.quadro&&ato.quadro(e,1/30);for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){o.i=0;o.c=0;o.dx=0;o.dy=0;ato.cel(e,k*G,r*G,k,r,o);if(o.i<.05)continue;const s=1+o.i*G*.62;c.fillStyle=["#1b1b20",AZUL,ROSA,VERDE,LARANJA][o.c]||"#1b1b20";c.fillRect(k*G-s/2,r*G-s/2,s,s)}});
  const q=caixa(.82,.66,.03,M("#efe8da"),0,1.1,.03,g);
  K.semAresta.add(add(new T.PlaneGeometry(.76,.6),matTela(tl,1.05),0,1.1,.05,g));
  return null},

/* Áudio: toca-discos num móvel baixo, com o disco girando e o braço sobre ele */
K=>{const{T,M,caixa,add,grupo,alvo,mat}=K;const g=alvo(grupo(5.35,0,-.95),"Áudio","Toca-discos: sons de interface","#audio");g.rotation.y=-.4;
  caixa(1.2,.6,.5,mat.madeira,0,.3,0,g);caixa(.5,.06,.4,M("#1a1b1f",{r:.4}),0,.63,0,g);
  const disco=add(new T.CylinderGeometry(.17,.17,.012,36),M("#0b0b0d",{r:.25}),0,.67,0,g);
  add(new T.CylinderGeometry(.06,.06,.014,20),M(AMARELO,{r:.5}),0,.672,0,disco).position.set(0,.002,0);
  const braco=caixa(.02,.02,.26,M("#c9ccd2",{r:.3,m:.8}),.18,.69,.02,g);braco.rotation.y=.4;
  return(t)=>{disco.rotation.y=-t*3.5}},

/* Trilha sonora: caixa de som de palco com os alto-falantes pulsando, como na foto */
K=>{const{T,M,caixa,add,grupo,alvo}=K;const g=alvo(grupo(6.35,0,1.0),"Trilha sonora","Caixa de som: cues e efeitos de cinema","#trilha");g.rotation.y=-.75;
  caixa(.56,.95,.46,M("#202126",{r:.5,m:.2}),0,.475,0,g);caixa(.5,.14,.02,M("#34363e",{r:.5}),0,.83,.235,g);
  const cones=[[.5,.18],[.2,.1]].map(([y,r])=>{const c=add(new T.CylinderGeometry(r,r*.6,.08,28),M("#2e3036",{r:.5}),0,y,.22,g);c.rotation.x=Math.PI/2;return c});
  [[-.17,"#4FC98A"],[-.1,AMARELO],[-.03,"#ff5a5a"]].forEach(([x,c])=>K.semAresta.add(add(new T.SphereGeometry(.011,8,6),brilho(T,c,2),x,.83,.25,g)));
  return(t)=>{const b=Math.max(0,Math.sin(t*Math.PI*2*2));cones.forEach((c,i)=>c.scale.set(1,1+b*.6*(i?.5:1),1))}},

/* Checklist: mural de cortiça com fichas e vistos na parede do fundo */
K=>{const{T,M,caixa,add,grupo,alvo,tela,matTela}=K;const g=alvo(grupo(2.6,1.75,-4.93),"Checklist","Mural: o que um design system precisa","#checklist");
  caixa(1.15,.85,.04,M("#9b7650",{r:.95}),0,0,0,g);
  const tl=tela(128,96,(c,t)=>{c.clearRect(0,0,128,96);const itens=["Tokens","Cores","Tipografia","Ícones","Acessib.","Docs"];
    itens.forEach((s,i)=>{const x=6+(i%2)*62,y=6+Math.floor(i/2)*30;c.fillStyle=i%3===1?"#fff3a8":"#f6f3ea";c.fillRect(x,y,56,24);c.fillStyle="#2b2b30";c.font="9px 'Geist Mono', monospace";c.fillText(s,x+16,y+15);
      const feito=i<=Math.floor(t/1.2)%7;c.strokeStyle=feito?"#14874B":"#9a9aa2";c.lineWidth=2;c.strokeRect(x+4,y+8,8,8);if(feito){c.beginPath();c.moveTo(x+5,y+12);c.lineTo(x+8,y+15);c.lineTo(x+13,y+8);c.stroke()}})});
  K.semAresta.add(add(new T.PlaneGeometry(1.05,.78),matTela(tl,1.1),0,0,.025,g));return null},

/* Portais dev: anel de luz no topo da escada com um redemoinho de pontos */
K=>{const{T,M,add,grupo,alvo,tela}=K;const g=alvo(grupo(.15,4.2,-3.85),"Portais dev","Portal: documentação para desenvolvedores","#portais");
  const anel=add(new T.TorusGeometry(.72,.05,14,64),brilho(T,AZUL,2.2),0,0,0,g);
  const tl=tela(128,128,(c,t)=>{c.fillStyle="rgba(4,6,16,.35)";c.fillRect(0,0,128,128);for(let i=0;i<70;i++){const a=i*2.399+t*(1+i%5*.2),r=(i*7+t*30)%60;c.fillStyle=i%4?"#7C98FF":"#F5C518";c.fillRect(64+Math.cos(a)*r,64+Math.sin(a)*r,2,2)}});
  const m=new T.MeshBasicMaterial({map:tl.tx,transparent:true});m.color.setScalar(1.6);K.semAresta.add(add(new T.CircleGeometry(.68,48),m,0,0,0,g));
  const luz=new T.PointLight(AZUL,6,4,2);luz.position.set(0,0,.6);g.add(luz);
  return(t)=>{anel.rotation.z=t*.4;luz.intensity=5+Math.sin(t*3)*1.2}},

/* Launch videos: telão pendurado na frente do mezanino, com contagem regressiva e play */
K=>{const{T,M,caixa,add,grupo,alvo,tela,matTela,mat}=K;const g=alvo(grupo(2.75,5.05,-2.15),"Launch videos","Telão: vídeos de lançamento","#videos");
  caixa(2.5,1.45,.08,M("#0b0b0d",{r:.4}),0,0,0,g);[-1.1,1.1].forEach(x=>caixa(.015,2.2,.015,mat.aco,2.75+x,6.85,-2.15));
  const tl=tela(256,144,(c,t)=>{c.fillStyle="#0a0b10";c.fillRect(0,0,256,144);const p=t%6;
    if(p<3){c.fillStyle="#F5C518";c.font="64px Silkscreen, monospace";c.textAlign="center";c.textBaseline="middle";c.fillText(String(3-Math.floor(p)),128,70);
      c.strokeStyle="#F5C518";c.lineWidth=3;c.beginPath();c.arc(128,72,52,-Math.PI/2,-Math.PI/2+(p%1)*Math.PI*2);c.stroke()}
    else{c.fillStyle="#E8E8EC";c.font="22px Silkscreen, monospace";c.textAlign="center";c.textBaseline="middle";c.fillText("LAUNCH",128,58);
      c.beginPath();c.moveTo(118,84);c.lineTo(142,98);c.lineTo(118,112);c.fill();c.fillStyle="#7C98FF";c.fillRect(20,128,216*((p-3)/3),4)}});
  K.semAresta.add(add(new T.PlaneGeometry(2.38,1.34),matTela(tl,1.4),0,0,.045,g));return null}
];
})();
