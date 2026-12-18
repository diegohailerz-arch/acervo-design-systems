/* ---------- Estúdio 3D: Diego e Amora (referências: fotos dele e da Amora; pose e clima dos personagens da basement.studio) ----------
   Diego: sentado na arquibancada, curvado, fumando: a brasa acende no trago e a fumaça sobe e sai da boca. Boné creme, camiseta preta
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
  /* Braços: ombro (manga curta), cotovelo e mão. Direito (s=-1, do lado da câmera) segura o cigarro; esquerdo apoia no joelho
     e faz "hang loose" no hover */
  const bracos=[-1,1].map(s=>{const omb=grupo(s*.2,.46,.0,tronco);
    add(new T.CylinderGeometry(.062,.058,.13,14),camis,0,-.055,0,omb);
    osso([0,-.1,0],[0,-.27,0],.043,pele,omb);
    const cot=grupo(0,-.27,0,omb);osso([0,0,0],[0,-.22,0],.038,pele,cot);
    const mao=grupo(0,-.25,0,cot);caixa(.07,.08,.03,pele,0,0,0,mao);caixa(.06,.05,.028,pele,0,-.055,.006,mao);
    osso([-s*.035,.01,0],[-s*.08,-.015,.005],.011,pele,mao);osso([s*.025,-.03,0],[s*.04,-.105,0],.01,pele,mao);
    omb.rotation.order="ZXY";cot.rotation.order="ZXY";return{s,omb,cot,mao}});
  /* Cigarro entre os dedos da mão direita: papel, filtro e brasa que acende no trago */
  const mD=bracos[0].mao,cig=grupo(.0,-.06,.03,mD);cig.rotation.set(.3,0,1.35);
  K.add(new T.CylinderGeometry(.0055,.0055,.06,8),M("#f3f0ea",{r:.7}),0,.03,0,cig);
  K.add(new T.CylinderGeometry(.0058,.0058,.02,8),M("#c98a4b",{r:.7}),0,-.01,0,cig);
  const brasaM=new T.MeshBasicMaterial({color:new T.Color("#ff6a1a")});const brasa=K.add(new T.SphereGeometry(.0065,10,8),brasaM,0,.062,0,cig);semAresta.add(brasa);
  const luzB=new T.PointLight("#ff7a2a",.25,.6,2);brasa.add(luzB);
  /* Fumaça: sprites macios que sobem da brasa (fio fino) e saem da boca depois do trago (baforada) */
  const fc=document.createElement("canvas");fc.width=fc.height=64;{const c=fc.getContext("2d"),gr=c.createRadialGradient(32,32,0,32,32,32);
    gr.addColorStop(0,"rgba(255,255,255,.9)");gr.addColorStop(.45,"rgba(255,255,255,.35)");gr.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=gr;c.fillRect(0,0,64,64)}
  const ft=new T.CanvasTexture(fc);
  const fumaca=Array.from({length:70},()=>{const m=new T.SpriteMaterial({map:ft,color:"#cfd3da",transparent:true,depthWrite:false,opacity:0});const sp=new T.Sprite(m);sp.visible=false;sp.layers.set(2);K.cena.add(sp);
    return{sp,v:new T.Vector3(),vida:0,t0:0,ini:.02,fim:.2,op:.3}});
  let prox=0;const pw=new T.Vector3(),boca=new T.Vector3();
  const soltar=(p,v,vida,ini,fim,op,t)=>{const q=fumaca[prox++%fumaca.length];q.sp.position.copy(p);q.v.copy(v);q.vida=vida;q.t0=t;q.ini=ini;q.fim=fim;q.op=op;q.sp.visible=true};
  let k=0,ultFio=0,trago=-9,baforou=true;
  return{atualiza(t,dt,st){
    tronco.scale.y=1+Math.sin(t*1.9)*.008;
    const sozinho=t%16>12.5&&t%16<14.6,alvoK=st.foco==="Diego"||sozinho?1:0;k+=(alvoK-k)*Math.min(1,dt*6);
    /* Trago a cada 7 s: a mão vai até a boca por 1,3 s, a brasa acende; meio segundo depois sai a baforada */
    if(t-trago>7){trago=t;baforou=false}
    const pt=Math.min(1,(t-trago)/1.3),ida=pt<1?Math.sin(pt*Math.PI):0;
    const[d,e]=bracos;
    d.omb.rotation.x=lerp(-.62,-1.05,ida);d.omb.rotation.z=d.s*lerp(.22,.05,ida);
    d.cot.rotation.x=lerp(-2.05,-2.55,ida);d.cot.rotation.z=d.s*lerp(-.25,-.55,ida);
    e.omb.rotation.x=lerp(-.55,-.42,k);e.omb.rotation.z=e.s*lerp(.18,1.15,k);
    e.cot.rotation.x=lerp(-1.25,0,k);e.cot.rotation.z=e.s*lerp(-.75,1.65+Math.sin(t*9)*.12*k,k);
    tronco.rotation.x=lerp(.38,.18,k);
    cab.rotation.x=lerp(.18+Math.sin(t*.5)*.03,-.12,Math.max(k,ida*.6));cab.rotation.y=lerp(Math.sin(t*.3)*.08,-.45,k);
    const forte=ida>.5?1:0;brasaM.color.setRGB(1,.35+.25*forte+.08*Math.sin(t*13),.08);luzB.intensity=.25+.9*forte;
    /* Fio de fumaça da brasa e baforada da boca */
    brasa.getWorldPosition(pw);
    if(t-ultFio>.09){ultFio=t;soltar(pw,new T.Vector3((Math.random()-.5)*.02,.16+Math.random()*.05,(Math.random()-.5)*.02),2.6,.015,.16,.28,t)}
    if(!baforou&&t-trago>1.8){baforou=true;cab.localToWorld(boca.set(0,.01,.11));const fr=new T.Vector3(0,0,1).applyQuaternion(cab.getWorldQuaternion(new T.Quaternion()));
      for(let i=0;i<14;i++)soltar(boca,fr.clone().multiplyScalar(.25+Math.random()*.2).add(new T.Vector3((Math.random()-.5)*.08,.05+Math.random()*.06,(Math.random()-.5)*.08)),2.2+Math.random(),.04,.38,.32,t+i*.04)}
    fumaca.forEach(q=>{if(!q.sp.visible)return;const a=(t-q.t0)/q.vida;if(a<0)return;if(a>=1){q.sp.visible=false;return}
      q.sp.position.addScaledVector(q.v,dt);q.v.multiplyScalar(1-dt*.6);q.v.x+=Math.sin(t*1.3+q.t0)*dt*.02;
      const sc=q.ini+(q.fim-q.ini)*Math.sqrt(a);q.sp.scale.set(sc,sc,1);q.sp.material.opacity=q.op*Math.min(1,a*6)*(1-a)});
  }};
}

function amora(K){
  const{T,M,add,grupo,osso,esfera,alvo}=K,tx=trama(T);
  const pelo=M("#151517",{r:.5});pelo.map=tx;
  const focinho=M("#0a0a0b",{r:.15}),creme=M("#cbb89c",{r:.85}),olho=M("#3a2212",{r:.05}),brilho=new T.MeshBasicMaterial({color:"#ffffff"}),
    corrente=new T.MeshStandardMaterial({color:"#c9cdd3",metalness:.95,roughness:.28}),placa=new T.MeshStandardMaterial({color:"#cfd3d8",metalness:.9,roughness:.25});
  const g=alvo(grupo(-1.75,0,1.95),"Amora","Clique para brincar",null);const BASE_Y=Math.PI/2-.55;g.rotation.y=BASE_Y;
  /* Corpo em pose de esfinge: peito fundo, cintura mais fina, quadril com as patas de trás dobradas de lado */
  const corpo=grupo(0,0,0,g);
  osso([0,.2,.06],[0,.21,.24],.15,pelo,corpo);
  osso([0,.17,-.3],[0,.18,.05],.12,pelo,corpo);
  esfera(.14,pelo,0,.16,-.36,corpo,[1,.9,1]);
  const pernas=[];
  [-1,1].forEach(s=>{esfera(.11,pelo,s*.11,.12,-.33,corpo,[.55,.95,1.25]);
    const pt=grupo(s*.14,.04,-.26,corpo);osso([0,0,0],[0,-.005,.21],.035,pelo,pt);esfera(.04,pelo,0,-.008,.23,pt,[1,.6,1.3]);pernas.push(pt);
    const pf=grupo(s*.075,.13,.22,corpo);osso([0,0,0],[0,-.085,.28],.04,pelo,pf);esfera(.044,pelo,0,-.094,.31,pf,[1,.6,1.3]);pernas.push(pf)});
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
  /* Truques, um por clique, em ciclo: rolar de barriga para cima, pular girando, latir */
  const TRUQUES=["rolar","pular","latir"],DUR={rolar:2.8,pular:1.3,latir:1.3};
  let truque=null,tT=-9,nT=0,olhar=0,incl=0;const vb=new T.Vector3();
  const io=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
  return{afagar:t=>{if(truque&&t-tT<DUR[truque])return null;truque=TRUQUES[nT++%TRUQUES.length];tT=t;return truque},atualiza(t,dt,st){
    const p=truque?(t-tT)/DUR[truque]:1,ativo=truque&&p<1;
    corpo.scale.y=1+Math.sin(t*2.4)*.012;
    /* Rolar: deita de lado e vira de barriga para cima, patas balançando, e volta */
    let ang=0,alt=0,giro=0;
    if(ativo&&truque==="rolar"){const ida=Math.min(1,p/.22),volta=Math.max(0,(p-.78)/.22);ang=Math.PI*io(ida)*(1-io(volta));alt=.37*(1-Math.cos(ang))/2}
    if(ativo&&truque==="pular"){alt=.55*Math.sin(Math.PI*p);giro=Math.PI*2*io(p)}
    g.rotation.z=ang;g.position.y=alt;g.rotation.y=BASE_Y+giro;
    pernas.forEach((pp,i)=>pp.rotation.x=ang>2?Math.sin(t*16+i*1.7)*.45:0);
    /* Cabeça: acompanha a bola; no hover, olha para o ponteiro; latindo, dá trancos para cima */
    let alvoO=Math.sin(t*.23)*.25,alvoI=Math.sin(t*.4)*.05;
    if(K.bola&&!ativo&&st.foco!=="Amora"){K.bola.getWorldPosition(vb);g.worldToLocal(vb);vb.sub(pesc.position);alvoO=Math.max(-.9,Math.min(.9,Math.atan2(vb.x,vb.z)));alvoI=-Math.atan2(vb.y-.3,Math.hypot(vb.x,vb.z))*.6}
    if(st.foco==="Amora"&&!ativo){alvoO=(st.mx||0)*.6;alvoI=-.15}
    if(ativo&&truque==="latir"){alvoO=.35;alvoI=-.3-Math.abs(Math.sin(t*15))*.28*(p<.85?1:0)}
    olhar+=(alvoO-olhar)*Math.min(1,dt*5);incl+=(alvoI-incl)*Math.min(1,dt*8);pesc.rotation.y=olhar;cab.rotation.x=incl;
    const feliz=st.foco==="Amora"||ativo;
    rabo.rotation.y=Math.sin(t*(feliz?16:2.5))*(feliz?.7:.15);
    orelhas.forEach((o,i)=>{const s=i?1:-1;o.rotation.z=s*(.25+(feliz?.35+Math.sin(t*14)*.08:0)+(Math.sin(t*.9+i)>.97?.2:0))});
  }};
}
window.acervoEstudioGente={diego,amora};
})();
