/* ---------- Estúdio 3D: Diego e Amora (referências: fotos dele e da Amora; pose e clima dos personagens da basement.studio) ----------
   Diego: sentado na arquibancada, curvado, cotovelos nos joelhos, mexendo no celular que ilumina o rosto. Boné creme, camiseta preta
   com manga, calça cargo bege larga, tênis cinza. Faz "hang loose" com as duas mãos quando o mouse passa por cima e às vezes sozinho.
   Amora: filhote preta deitada de cabeça erguida, orelhas caídas, queixo claro, olhos castanhos, correntinha prateada; acompanha com
   a cabeça a bola de Animações (K.bola, de estudio-moveis.js). Tecidos e pelo com textura de ruído para não parecerem plástico.
   Cada função recebe o kit de estudio-modelos.js e devolve {atualiza(t, dt, estado)}; a Amora também devolve afagar(t). */
(()=>{
const lerp=(a,b,k)=>a+(b-a)*k;
/* Textura de ruído fino (trama de tecido ou pelo), compartilhada */
let ruido=null;
const trama=T=>{if(ruido)return ruido;const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d"),d=g.createImageData(128,128);
  for(let i=0;i<d.data.length;i+=4){const y=(i/4/128)|0,v=200+Math.random()*55-(y%3===0?18:0);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);
  ruido=new T.CanvasTexture(c);ruido.wrapS=ruido.wrapT=T.RepeatWrapping;ruido.repeat.set(3,3);ruido.colorSpace=T.SRGBColorSpace;return ruido};

function diego(K){
  const{T,M,add,caixa,grupo,osso,esfera,alvo,semAresta}=K,tx=trama(T);
  const tecido=(c,r=.95)=>{const m=M(c,{r});m.map=tx;return m};
  const pele=M("#c48f6a",{r:.55}),camis=tecido("#17171a"),cargo=tecido("#bea67b"),bolso=tecido("#a99168"),tenisM=tecido("#868b92",.75),
    sola=M("#ebe7df",{r:.6}),bone=tecido("#e8dfcb",.85),logo=M("#2b3552",{r:.6}),cabelo=M("#17110d",{r:.8}),olho=M("#0e0907",{r:.12}),
    branco=M("#f1ede6",{r:.3}),sobr=M("#1a120d",{r:.9});
  const g=alvo(grupo(-3.92,.9,1.25),"Diego","Oi! Quem faz o acervo","#sobre");g.rotation.y=Math.PI/2-.35;
  const corpo=grupo(0,0,0,g);
  /* Quadril, coxas para a frente e abertas, canelas descendo até o degrau de baixo */
  osso([-.12,.09,-.02],[.12,.09,-.02],.13,cargo,corpo);
  [-1,1].forEach(s=>{osso([s*.11,.09,0],[s*.17,.13,.42],.095,cargo,corpo);osso([s*.17,.13,.44],[s*.2,-.36,.5],.088,cargo,corpo);
    const b=caixa(.04,.12,.13,bolso,s*.245,.12,.24,corpo);b.rotation.y=s*.12;
    const tn=grupo(s*.21,-.42,.57,corpo);caixa(.11,.075,.27,tenisM,0,0,0,tn);caixa(.12,.03,.28,sola,0,-.045,0,tn);caixa(.085,.035,.09,sola,0,.025,.07,tn)});
  /* Tronco em torno (peito largo, cintura fina), curvado para a frente */
  const tronco=grupo(0,.12,-.02,corpo);tronco.rotation.x=.42;
  const perfil=[[.001,0],[.14,0],[.15,.08],[.165,.22],[.19,.36],[.2,.44],[.17,.5],[.09,.54],[.001,.55]].map(([x,y])=>new T.Vector2(x,y));
  const torso=add(new T.LatheGeometry(perfil,24),camis,0,0,0,tronco);torso.scale.set(1.12,1,.72);
  /* Cabeça: rosto, queixo, nariz, orelhas, sobrancelhas, olhos, sorriso; cabelo curto; boné com aba e logo */
  const pesc=grupo(0,.53,.02,tronco);osso([0,0,0],[0,.08,.01],.048,pele,pesc);
  const cab=grupo(0,.1,.02,pesc);cab.rotation.x=.25;
  esfera(.098,pele,0,.06,0,cab,[.9,1.08,.97]);esfera(.07,pele,0,.0,.03,cab,[.95,.8,.95]);
  const nariz=add(new T.ConeGeometry(.017,.045,10),pele,0,.05,.098,cab);nariz.rotation.x=Math.PI/2-.3;
  [-1,1].forEach(s=>{esfera(.024,pele,s*.09,.055,-.005,cab,[.45,1,.8]);esfera(.009,olho,s*.033,.075,.085,cab);esfera(.003,branco,s*.033+.003,.078,.093,cab);
    const sb=caixa(.03,.006,.008,sobr,s*.034,.098,.084,cab);sb.rotation.z=-s*.12});
  const sorriso=add(new T.TorusGeometry(.024,.005,6,14,Math.PI),branco,0,.012,.085,cab);sorriso.rotation.z=Math.PI;
  add(new T.SphereGeometry(.102,20,12,0,Math.PI*2,Math.PI*.34,Math.PI*.3),cabelo,0,.06,-.01,cab);
  const copa=add(new T.SphereGeometry(.106,24,12,0,Math.PI*2,0,Math.PI*.5),bone,0,.09,0,cab);copa.scale.set(1,.85,1.06);
  const aba=add(new T.CylinderGeometry(.1,.1,.01,24,1,false,-Math.PI/2,Math.PI),bone,0,.094,.058,cab);aba.scale.set(.95,1,1.2);aba.rotation.x=.16;
  caixa(.046,.024,.005,logo,0,.13,.1,cab).rotation.x=-.45;
  /* Braços: ombro (manga curta), cotovelo e mão; duas poses misturadas, celular e "hang loose" */
  const bracos=[-1,1].map(s=>{const omb=grupo(s*.2,.46,.0,tronco);
    const manga=add(new T.CylinderGeometry(.062,.058,.13,14),camis,0,-.055,0,omb);
    osso([0,-.1,0],[0,-.27,0],.043,pele,omb);
    const cot=grupo(0,-.27,0,omb);osso([0,0,0],[0,-.22,0],.038,pele,cot);
    const mao=grupo(0,-.25,0,cot);caixa(.07,.08,.03,pele,0,0,0,mao);caixa(.06,.05,.028,pele,0,-.055,.006,mao);
    osso([-s*.035,.01,0],[-s*.08,-.015,.005],.011,pele,mao);osso([s*.025,-.03,0],[s*.04,-.105,0],.01,pele,mao);
    omb.rotation.order="ZXY";cot.rotation.order="ZXY";return{s,omb,cot,mao}});
  /* Celular entre as mãos, com a tela acesa iluminando o rosto */
  const cel=grupo(0,.08,.36,corpo);const tela=caixa(.075,.006,.15,M("#0c0c0e",{r:.3}),0,0,0,cel);cel.rotation.x=-.7;
  const vidro=add(new T.PlaneGeometry(.066,.138),new T.MeshBasicMaterial({color:new T.Color("#9fb4ff").multiplyScalar(1.6)}),0,.004,0,cel);vidro.rotation.x=-Math.PI/2;semAresta.add(vidro);
  const luz=new T.PointLight("#9fb2ff",1.2,1.2,2);luz.position.set(0,.3,.3);g.add(luz);
  let k=0;
  return{atualiza(t,dt,st){
    tronco.scale.y=1+Math.sin(t*1.9)*.008;
    const sozinho=t%14>11.5&&t%14<13.6,alvoK=st.foco==="Diego"||sozinho?1:0;k+=(alvoK-k)*Math.min(1,dt*6);
    bracos.forEach(({s,omb,cot},i)=>{
      /* Celular: braço desce até o joelho, antebraço vem para o meio; hang loose: braço para o lado, antebraço para cima */
      omb.rotation.x=lerp(-.55,-.42,k);omb.rotation.z=s*lerp(.18,1.15,k);
      cot.rotation.x=lerp(-1.25,0,k);cot.rotation.z=s*lerp(-.75,1.65+Math.sin(t*9+i)*.12*k,k)});
    tronco.rotation.x=lerp(.42,.05,k);cel.visible=k<.5;luz.intensity=k<.5?1.2:0;
    cab.rotation.x=lerp(.35+Math.sin(t*.5)*.03,-.12,k);cab.rotation.y=lerp(Math.sin(t*.3)*.08,-.45,k);
  }};
}

function amora(K){
  const{T,M,add,grupo,osso,esfera,alvo}=K,tx=trama(T);
  const pelo=M("#151517",{r:.5});pelo.map=tx;
  const focinho=M("#0a0a0b",{r:.15}),creme=M("#cbb89c",{r:.85}),olho=M("#3a2212",{r:.05}),brilho=new T.MeshBasicMaterial({color:"#ffffff"}),
    corrente=new T.MeshStandardMaterial({color:"#c9cdd3",metalness:.95,roughness:.28}),placa=new T.MeshStandardMaterial({color:"#cfd3d8",metalness:.9,roughness:.25});
  const g=alvo(grupo(-1.75,0,1.95),"Amora","Clique para fazer carinho",null);g.rotation.y=Math.PI/2-.55;
  /* Corpo em pose de esfinge: peito fundo, cintura mais fina, quadril com as patas de trás dobradas de lado */
  const corpo=grupo(0,0,0,g);
  osso([0,.2,.06],[0,.21,.24],.15,pelo,corpo);
  osso([0,.17,-.3],[0,.18,.05],.12,pelo,corpo);
  esfera(.14,pelo,0,.16,-.36,corpo,[1,.9,1]);
  [-1,1].forEach(s=>{esfera(.11,pelo,s*.11,.12,-.33,corpo,[.55,.95,1.25]);osso([s*.14,.04,-.26],[s*.14,.035,-.05],.035,pelo,corpo);
    esfera(.04,pelo,s*.14,.032,-.03,corpo,[1,.6,1.3]);
    osso([s*.075,.13,.22],[s*.075,.045,.5],.04,pelo,corpo);esfera(.044,pelo,s*.075,.036,.53,corpo,[1,.6,1.3])});
  /* Pescoço erguido e cabeça em alerta */
  const pesc=grupo(0,.24,.24,g);
  osso([0,0,0],[0,.16,.1],.075,pelo,pesc);
  for(let i=0;i<22;i++){const a=i/22*Math.PI*2,elo=add(new T.TorusGeometry(.01,.0032,6,10),corrente,Math.cos(a)*.078,.07+Math.sin(a)*.078*.45,.05+Math.sin(a)*.078*.9,pesc);elo.rotation.set(1.1,a,i%2?Math.PI/2:0)}
  esfera(.022,placa,0,.0,.13,pesc,[1,1.15,.3]);
  const cab=grupo(0,.2,.12,pesc);
  esfera(.1,pelo,0,0,0,cab,[.92,.86,1.02]);
  osso([0,-.02,.06],[0,-.04,.17],.048,pelo,cab);esfera(.026,focinho,0,-.03,.215,cab,[1.15,.85,1]);
  esfera(.038,creme,0,-.075,.1,cab,[1,.5,1.4]);
  [-1,1].forEach(s=>{esfera(.017,olho,s*.045,.025,.082,cab);esfera(.005,brilho,s*.045+.006,.032,.096,cab)});
  const orelhas=[-1,1].map(s=>{const o=grupo(s*.075,.06,-.01,cab);esfera(.065,pelo,s*.02,-.065,0,o,[.3,1,.7]);o.rotation.z=s*.25;return o});
  /* Rabo deitado no chão, curvado para o lado */
  const rabo=grupo(0,.12,-.48,g);const r1=grupo(0,0,0,rabo);osso([0,0,0],[.04,-.07,-.17],.026,pelo,r1);const r2=grupo(.04,-.07,-.17,r1);osso([0,0,0],[.12,-.03,-.12],.02,pelo,r2);
  let carinho=-9,olhar=0,incl=0;const vb=new T.Vector3();
  return{afagar:t=>{carinho=t},atualiza(t,dt,st){
    corpo.scale.y=1+Math.sin(t*2.4)*.012;
    const anim=t-carinho<2.5;let alvoO=Math.sin(t*.23)*.25,alvoI=Math.sin(t*.4)*.05;
    if(K.bola&&!anim&&st.foco!=="Amora"){K.bola.getWorldPosition(vb);g.worldToLocal(vb);vb.sub(pesc.position);alvoO=Math.max(-.9,Math.min(.9,Math.atan2(vb.x,vb.z)));alvoI=-Math.atan2(vb.y-.3,Math.hypot(vb.x,vb.z))*.6}
    if(anim)alvoO=.5;else if(st.foco==="Amora")alvoO=(st.mx||0)*.6;
    olhar+=(alvoO-olhar)*Math.min(1,dt*4);incl+=((anim?-.2:alvoI)-incl)*Math.min(1,dt*6);pesc.rotation.y=olhar;cab.rotation.x=incl;cab.rotation.z=anim?Math.sin(t*6)*.12:0;
    rabo.rotation.y=Math.sin(t*(anim?16:2.5))*(anim?.7:.15);
    orelhas.forEach((o,i)=>{const s=i?1:-1;o.rotation.z=s*(.25+(anim?.25+Math.sin(t*16)*.1:0)+(Math.sin(t*.9+i)>.97?.2:0))});
  }};
}
window.acervoEstudioGente={diego,amora};
})();
