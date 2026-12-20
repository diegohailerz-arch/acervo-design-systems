/* ---------- Estúdio 3D: móveis das seções principais (as da barra superior) ----------
   Cada entrada recebe o kit de estudio-modelos.js ({T, M, mat, add, caixa, grupo, osso, esfera, tela, matTela, alvo, semAresta})
   e devolve a função de animação (t, dt, estado) ou nada. O grupo de cada móvel é um alvo com o nome da seção e a rota.
   Planta: estante (Sistemas, em estudio-modelos.js) e fichário na parede da esquerda, bancada no meio, bola na frente,
   TVs (Motion, em estudio-modelos.js) no fundo à direita e o telão pendurado na frente do mezanino. */
(()=>{
const AMARELO="#F5C518",AZUL="#7C98FF",ROSA="#D946EF",VERDE="#4FC98A",LARANJA="#F59E0B";
const brilho=(T,c,k=1.8)=>{const m=new T.MeshBasicMaterial({color:new T.Color(c)});m.color.multiplyScalar(k);return m};

window.acervoEstudioMoveis=[
/* Diretórios: fichário de biblioteca com gavetinhas e puxadores de latão */
K=>{const{T,M,caixa,grupo,alvo,mat}=K;const g=alvo(grupo(-5.75,0,-4.5),"Diretórios","Fichário: guias, tokens e ferramentas","#diretorios");
  caixa(1.3,1.25,.6,mat.madeira,0,.625,0,g);const lat=M("#c9a04a",{r:.3,m:.8}),frente=M("#8a5a33",{r:.6}),gav=[];
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){const d=K.vivo(caixa(.28,.25,.04,frente,-.45+c*.3,.25+r*.28,.31,g));caixa(.07,.02,.02,lat,-.45+c*.3,.25+r*.28,.34,g);gav.push(d)}
  return(t)=>{const i=Math.floor(t/1.6)%gav.length;gav.forEach((d,j)=>d.position.z=.31+(j===i?Math.sin((t%1.6)/1.6*Math.PI)*.18:0))}},

/* Componentes: bancada com peças de interface em 3D (botão, switch, slider, checkbox, card) */
K=>{const{T,M,caixa,grupo,osso,esfera,alvo,mat}=K;const g=alvo(grupo(.15,0,-1.75),"Componentes","Bancada: padrões de componente","#componentes");g.rotation.y=-.12;
  caixa(1.7,.06,.8,mat.madeira,0,.9,0,g);[[-.8,-.35],[.8,-.35],[-.8,.35],[.8,.35]].forEach(([x,z])=>caixa(.05,.9,.05,mat.aco,x,.45,z,g));
  osso([-.62,.99,.05],[-.32,.99,.05],.05,M(AMARELO,{r:.4}),g);
  osso([-.12,.97,-.12],[.12,.97,-.12],.045,M(AZUL,{r:.4}),g);const knob=K.vivo(esfera(.04,M("#ffffff",{r:.3}),.1,.97,-.12,g));
  caixa(.4,.012,.03,M("#3a3d46"),.25,.94,.18,g);const sld=K.vivo(esfera(.035,M("#f0f0f0",{r:.3}),.25,.95,.18,g));
  const chk=K.vivo(caixa(.09,.09,.09,M(VERDE,{r:.4}),.62,.98,-.1,g));
  const card=caixa(.34,.02,.24,M("#e9e9ee",{r:.6}),-.35,.94,-.18,g);card.rotation.y=.2;caixa(.26,.004,.1,M(AZUL),-.35,.955,-.22,g).rotation.y=.2;
  return(t)=>{const k=(Math.sin(t*1.4)+1)/2;knob.position.x=-.1+k*.2;sld.position.x=.07+(Math.sin(t*.9)+1)/2*.36;chk.rotation.y=Math.floor(t/2)%2?Math.PI/4:0}},

/* Animações: bola que quica com achatamento e esticamento (os princípios da animação) */
K=>{const{T,M,add,esfera,grupo,alvo}=K;const g=alvo(grupo(.95,0,1.55),"Animações","Bola quicando: molas e princípios","#animacoes");
  const R=.17,bola=K.vivo(acervoPS2.bola(K,R,g));K.bola=bola;bola.castShadow=false;
  /* Área de clique fixa e invisível em volta do caminho da bola: dá para clicar mesmo com ela no ar */
  const alvoBola=K.caixa(.9,1.9,.9,new T.MeshBasicMaterial({visible:false}),0,.95,0,g);alvoBola.castShadow=alvoBola.receiveShadow=false;K.semAresta.add(alvoBola);const sombra=add(new T.CircleGeometry(.2,24),new T.MeshBasicMaterial({color:"#000",transparent:true,opacity:.45}),0,.006,0,g);sombra.rotation.x=-Math.PI/2;K.semAresta.add(sombra);K.vivo(sombra);
  [[.0,AZUL],[.6,ROSA]].forEach(([d],i)=>{});
  return(t)=>{const p=(t*1.15)%1,h=4*p*(1-p),y=R+h*1.05,ch=p<.06||p>.94;bola.position.y=ch?R*.8:y;bola.scale.set(ch?1.18:1-h*.07,ch?.78:1+h*.1,ch?1.18:1-h*.07);
    bola.rotation.y=t*1.6;
    const s=.55+.45*(1-h);sombra.scale.setScalar(s);sombra.material.opacity=.15+.35*(1-h)}},

/* Launch videos: telão pendurado na frente do mezanino, com contagem regressiva e play */
K=>{const{T,M,caixa,add,grupo,alvo,tela,matTela,mat}=K;const g=alvo(grupo(1.55,4.15,-2.15),"Launch videos","Telão: vídeos de lançamento","#videos");
  caixa(2.5,1.45,.08,M("#0b0b0d",{r:.4}),0,0,0,g);[-1.1,1.1].forEach(x=>caixa(.015,3.1,.015,mat.aco,1.55+x,6.4,-2.15));
  const tl=tela(256,144,(c,t)=>{c.fillStyle="#0a0b10";c.fillRect(0,0,256,144);const p=t%6;
    if(p<3){c.fillStyle="#F5C518";c.font="64px Silkscreen, monospace";c.textAlign="center";c.textBaseline="middle";c.fillText(String(3-Math.floor(p)),128,70);
      c.strokeStyle="#F5C518";c.lineWidth=3;c.beginPath();c.arc(128,72,52,-Math.PI/2,-Math.PI/2+(p%1)*Math.PI*2);c.stroke()}
    else{c.fillStyle="#E8E8EC";c.font="22px Silkscreen, monospace";c.textAlign="center";c.textBaseline="middle";c.fillText("LAUNCH",128,58);
      c.beginPath();c.moveTo(118,84);c.lineTo(142,98);c.lineTo(118,112);c.fill();c.fillStyle="#7C98FF";c.fillRect(20,128,216*((p-3)/3),4)}});
  K.semAresta.add(add(new T.PlaneGeometry(2.38,1.34),matTela(tl,1.4),0,0,.045,g));return null}
];
})();
