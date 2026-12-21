/* ---------- Estúdio 3D: Diego e Amora ----------
   Diego: modelo com esqueleto (estudio-diego.js), sentado na arquibancada, curvado, fumando (a brasa acende no trago, a fumaça sobe
   e sai da boca). Faz "hang loose" com a mão esquerda no hover e às vezes sozinho. Camiseta clara, bermuda cargo escura e chinelo.
   Amora: feita em código com superfícies contínuas (tubo()) e cabeça esculpida a partir de uma esfera. Filhote preta deitada de cabeça
   erguida, orelhas caídas, queixo claro, olhos castanhos, correntinha prateada; segue a bola de Animações (K.bola) com a cabeça;
   hover inclina a cabeça e levanta as orelhas; clique: corações, e a cada três cliques late.
   Cada função recebe o kit de estudio-modelos.js e devolve {atualiza(t, dt, estado)}; a Amora também devolve afagar(t). */
(()=>{
const lerp=(a,b,k)=>a+(b-a)*k,suave=x=>x*x*(3-2*x);
/* Textura de ruído fino (trama de tecido ou pelo), compartilhada */
let ruido=null;
const trama=T=>{if(ruido)return ruido;const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d"),d=g.createImageData(128,128);
  for(let i=0;i<d.data.length;i+=4){const y=(i/4/128)|0,v=200+Math.random()*55-(y%3===0?18:0);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);
  ruido=new T.CanvasTexture(c);ruido.wrapS=ruido.wrapT=T.RepeatWrapping;ruido.repeat.set(3,3);ruido.colorSpace=T.SRGBColorSpace;return ruido};

/* Tubo afunilado: superfície contínua ao longo de uma curva Catmull-Rom pelos pontos, com o raio interpolado entre `raios`
   e tampas redondas. atualizar(pontos) refaz os vértices (para braços que se mexem). */
function tubo(T,pai,pts,raios,mat,segL=26,segR=16){
  if(T.poli){segL=Math.max(3,Math.round(segL*T.poli));segR=Math.max(5,Math.round(segR*T.poli))}/* modo PS2: menos gomos */
  const n=(segL+1)*(segR+1),pos=new Float32Array(n*3),idx=[];
  for(let i=0;i<segL;i++)for(let j=0;j<segR;j++){const a=i*(segR+1)+j,b=a+segR+1;idx.push(a,a+1,b,b,a+1,b+1)}
  const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(pos,3));geo.setIndex(idx);
  const malha=new T.Mesh(geo,mat);malha.castShadow=malha.receiveShadow=true;pai.add(malha);
  const tampa=()=>{const c=new T.Mesh(new T.SphereGeometry(1,18,12),mat);c.castShadow=c.receiveShadow=true;pai.add(c);return c},t0=tampa(),t1=tampa();
  const curva=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,"centripetal");
  const raio=u=>{const f=u*(raios.length-1),i=Math.min(raios.length-2,Math.floor(f));return lerp(raios[i],raios[i+1],suave(f-i))};
  const P=new T.Vector3(),Tg=new T.Vector3(),N=new T.Vector3(),B=new T.Vector3(),ref=new T.Vector3();
  function atualizar(novos){
    if(novos)novos.forEach((p,i)=>curva.points[i].set(...p));
    /* Moldura que gira pouco: normal inicial perpendicular à tangente, depois transportada ao longo da curva */
    curva.getTangentAt(0,Tg);ref.set(0,1,0);if(Math.abs(Tg.dot(ref))>.9)ref.set(1,0,0);N.crossVectors(Tg,ref).normalize();
    for(let i=0;i<=segL;i++){const u=i/segL;curva.getPointAt(u,P);curva.getTangentAt(u,Tg);B.crossVectors(Tg,N).normalize();N.crossVectors(B,Tg).normalize();
      const r=raio(u);for(let j=0;j<=segR;j++){const v=j/segR*Math.PI*2,c=Math.cos(v),s=Math.sin(v),k=(i*(segR+1)+j)*3;
        pos[k]=P.x+r*(c*N.x+s*B.x);pos[k+1]=P.y+r*(c*N.y+s*B.y);pos[k+2]=P.z+r*(c*N.z+s*B.z)}}
    geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();geo.computeBoundingBox();
    t0.position.copy(curva.getPointAt(0));t0.scale.setScalar(raios[0]*.98);t1.position.copy(curva.getPointAt(1));t1.scale.setScalar(raios[raios.length-1]*.98);
  }
  atualizar();return{malha,atualizar,partes:[malha,t0,t1]};
}
/* Esfera esculpida: f(v) recebe o vértice unitário e devolve a escala [x,y,z] daquele ponto */
function esculpir(T,raio,f,seg=40){const g=new T.SphereGeometry(raio,seg,Math.round(seg*.75)),p=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).divideScalar(raio);const[a,b,c]=f(v);p.setXYZ(i,v.x*raio*a,v.y*raio*b,v.z*raio*c)}g.computeVertexNormals();return g}

function diego(K){
  const{T,add,grupo,alvo}=K,B=window.acervoDiegoModelo.montar(T.cru||T),{malha,osso}=B,E=1.78;
  const g=alvo(grupo(-3.92,.9,1.25),"Diego","Clique para ele soltar bolinhas de fumaça",null);g.rotation.y=Math.PI/2-.35;
  /* O grupo fica na altura do assento; o boneco desce até o quadril encostar nele. Fora da fusão: é a única malha com esqueleto */
  malha.scale.setScalar(E);malha.position.set(0,-.78,.1);malha.castShadow=malha.receiveShadow=true;malha.frustumCulled=false;malha.userData.solto=true;g.add(malha);
  /* Cigarro na mão direita (preso ao osso, por isso em unidades do boneco): papel, filtro e brasa que acende no trago */
  const fosco=c=>new T.MeshLambertMaterial({color:c}),cig=new T.Group();cig.scale.setScalar(1/E);cig.position.set(-.012,.062,.02);cig.rotation.set(1.2,0,.3);osso.RightHand.add(cig);
  add(new T.CylinderGeometry(.0055,.0055,.06,8),fosco("#f3f0ea"),0,.03,0,cig);add(new T.CylinderGeometry(.0058,.0058,.02,8),fosco("#c98a4b"),0,-.01,0,cig);
  const brasaM=new T.MeshBasicMaterial({color:new T.Color("#ff6a1a")}),brasa=add(new T.SphereGeometry(.0065,10,8),brasaM,0,.062,0,cig);
  cig.traverse(o=>{o.userData.solto=true;o.castShadow=false});
  /* Fumaça: sprites macios na camada 2 que sobem da brasa e saem da boca depois do trago */
  const fc=document.createElement("canvas");fc.width=fc.height=64;{const c=fc.getContext("2d"),gr=c.createRadialGradient(32,32,0,32,32,32);
    gr.addColorStop(0,"rgba(255,255,255,.9)");gr.addColorStop(.45,"rgba(255,255,255,.35)");gr.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=gr;c.fillRect(0,0,64,64)}
  const ft=new T.CanvasTexture(fc);
  const fumaca=Array.from({length:70},()=>{const m=new T.SpriteMaterial({map:ft,color:"#cfd3da",transparent:true,depthWrite:false,opacity:0}),sp=new T.Sprite(m);sp.visible=false;sp.layers.set(2);K.cena.add(sp);
    return{sp,v:new T.Vector3(),vida:0,t0:0,ini:.02,fim:.2,op:.3}});
  /* Bolinhas de fumaça (clique nele): argolas que saem da boca uma atrás da outra, crescem e somem. Sprites na camada 2, como a fumaça */
  const ac=document.createElement("canvas");ac.width=ac.height=64;{const c=ac.getContext("2d");c.strokeStyle="rgba(255,255,255,.28)";c.lineWidth=13;c.beginPath();c.arc(32,32,20,0,7);c.stroke();
    c.strokeStyle="rgba(255,255,255,.95)";c.lineWidth=6;c.beginPath();c.arc(32,32,20,0,7);c.stroke()}
  const at=new T.CanvasTexture(ac);
  const aneis=Array.from({length:6},()=>{const sp=new T.Sprite(new T.SpriteMaterial({map:at,color:"#e4e7ec",transparent:true,depthWrite:false,opacity:0}));sp.visible=false;sp.layers.set(2);K.cena.add(sp);return{sp,v:new T.Vector3(),t0:0}});
  let proxAnel=0,soprar=0,faltam=0;
  let prox=0;const pw=new T.Vector3(),bocaW=new T.Vector3(),fr=new T.Vector3(),qw=new T.Quaternion();
  const soltar=(p,vel,vida,ini,fim,op,t)=>{const q=fumaca[prox++%fumaca.length];q.sp.position.copy(p);q.v.copy(vel);q.vida=vida;q.t0=t;q.ini=ini;q.fim=fim;q.op=op;q.sp.visible=true};
  let k=0,ultFio=0,trago=-9,baforou=true;
  /* bolinhas(): dá um trago na hora e, quando a mão desce, solta três argolas */
  return{bolinhas(t){if(soprar||faltam)return;trago=t;baforou=true;soprar=t+1.2;faltam=3},atualiza(t,dt,st){
    const sozinho=t%16>12.5&&t%16<14.6,alvoK=st.foco==="Diego"||sozinho?1:0;k+=(alvoK-k)*Math.min(1,dt*6);
    if(t-trago>7){trago=t;baforou=false}
    const pt=Math.min(1,(t-trago)/1.3),ida=pt<1?Math.sin(pt*Math.PI):0;
    B.posar({k,ida,t});
    const forte=ida>.5?1:0;brasaM.color.setRGB(1,.35+.25*forte+.08*Math.sin(t*13),.08);
    brasa.getWorldPosition(pw);
    if(t-ultFio>.09){ultFio=t;soltar(pw,new T.Vector3((Math.random()-.5)*.02,.16+Math.random()*.05,(Math.random()-.5)*.02),2.6,.012,.12,.13,t)}
    /* Baforada: sai da boca (na cabeça do boneco a frente é o eixo x do osso) */
    if(!baforou&&t-trago>1.8){baforou=true;osso.Head.updateWorldMatrix(true,false);osso.Head.localToWorld(bocaW.set(.07,.035,0));fr.set(1,0,0).applyQuaternion(osso.Head.getWorldQuaternion(qw));
      for(let i=0;i<14;i++)soltar(bocaW,fr.clone().multiplyScalar(.25+Math.random()*.2).add(new T.Vector3((Math.random()-.5)*.08,.05+Math.random()*.06,(Math.random()-.5)*.08)),2.2+Math.random(),.035,.3,.15,t+i*.04)}
    if(faltam&&t>=soprar){faltam--;soprar=faltam?t+.4:0;osso.Head.updateWorldMatrix(true,false);osso.Head.localToWorld(bocaW.set(.07,.035,0));fr.set(1,0,0).applyQuaternion(osso.Head.getWorldQuaternion(qw));
      const a=aneis[proxAnel++%aneis.length];a.sp.position.copy(bocaW);/* vão para o lado da sala (direita da tela), não na direção do rosto: de frente para a câmera uma ficaria em cima da outra */
      a.v.set(.72,.1,-.22);a.t0=t;a.sp.visible=true}
    aneis.forEach(a=>{if(!a.sp.visible)return;const p=(t-a.t0)/2.6;if(p>=1){a.sp.visible=false;return}
      a.sp.position.addScaledVector(a.v,dt);a.v.multiplyScalar(1-dt*.35);const sc=.05+.34*Math.sqrt(p);a.sp.scale.set(sc,sc,1);a.sp.material.opacity=.6*Math.min(1,p*10)*(1-p)});
    fumaca.forEach(q=>{if(!q.sp.visible)return;const a=(t-q.t0)/q.vida;if(a<0)return;if(a>=1){q.sp.visible=false;return}
      q.sp.position.addScaledVector(q.v,dt);q.v.multiplyScalar(1-dt*.6);q.v.x+=Math.sin(t*1.3+q.t0)*dt*.02;
      const sc=q.ini+(q.fim-q.ini)*Math.sqrt(a);q.sp.scale.set(sc,sc,1);q.sp.material.opacity=q.op*Math.min(1,a*6)*(1-a)});
  }};
}

function amora(K){
  const{T,add,grupo,esfera,alvo}=K,tx=trama(T);
  const pelo=new T.MeshPhysicalMaterial({color:"#202026",roughness:.55,sheen:.9,sheenRoughness:.45,sheenColor:new T.Color("#6a7190"),map:tx});
  const focinho=new T.MeshPhysicalMaterial({color:"#0a0a0b",roughness:.25,clearcoat:.8}),creme=new T.MeshPhysicalMaterial({color:"#8e7d66",roughness:.85,sheen:.6,sheenColor:new T.Color("#fff1dc")}),
    olho=new T.MeshPhysicalMaterial({color:"#3a2212",roughness:.05,clearcoat:1}),brilho=new T.MeshBasicMaterial({color:"#ffffff"}),
    corrente=new T.MeshStandardMaterial({color:"#c9cdd3",metalness:.95,roughness:.28}),placa=new T.MeshStandardMaterial({color:"#cfd3d8",metalness:.9,roughness:.25});
  const g=alvo(grupo(-1.75,0,1.95),"Amora","Clique para brincar",null);g.rotation.y=Math.PI/2-.55;
  /* Corpo deitado em esfinge: um tubo contínuo da cauda ao peito (quadril largo, cintura fina, peito fundo) */
  const corpo=K.vivo(grupo(0,0,0,g));
  tubo(T,corpo,[[0,.15,-.45],[0,.18,-.32],[0,.17,-.08],[0,.2,.12],[0,.27,.27]],[.09,.14,.115,.15,.11],pelo,32,22);
  [-1,1].forEach(s=>{
    /* Pata de trás dobrada de lado: coxa cheia e a pata deitada no chão */
    esfera(.1,pelo,s*.105,.13,-.3,corpo,[.6,.95,1.25]);
    tubo(T,corpo,[[s*.14,.07,-.32],[s*.15,.045,-.2],[s*.14,.035,-.04]],[.045,.036,.034],pelo,12,14);
    esfera(.038,pelo,s*.14,.032,-.02,corpo,[1.05,.62,1.35]);
    /* Pata da frente esticada para a frente */
    tubo(T,corpo,[[s*.08,.17,.18],[s*.085,.08,.27],[s*.082,.045,.42],[s*.08,.038,.55]],[.052,.042,.036,.034],pelo,18,14);
    esfera(.042,pelo,s*.08,.034,.58,corpo,[1.05,.6,1.35])});
  /* Pescoço erguido, correntinha prateada com plaquinha */
  const pesc=K.vivo(grupo(0,.24,.24,g));
  tubo(T,pesc,[[0,0,0],[0,.09,.05],[0,.17,.1]],[.09,.08,.072],pelo,12,18);
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2,elo=add(new T.TorusGeometry(.0095,.003,6,10),corrente,Math.cos(a)*.083,.075+Math.sin(a)*.083*.45,.045+Math.sin(a)*.083*.9,pesc);elo.rotation.set(1.1,a,i%2?Math.PI/2:0)}
  esfera(.022,placa,0,.0,.135,pesc,[1,1.15,.3]);
  /* Cabeça esculpida (crânio mais largo atrás), focinho afunilado, nariz úmido, queixo claro, olhos com brilho, orelhas caídas */
  const cab=K.vivo(grupo(0,.2,.12,pesc));
  add(esculpir(T,.1,v=>[.92*(v.y<0?1-.12*-v.y:1),.86,v.z<0?1.06:1]),pelo,0,0,0,cab);
  tubo(T,cab,[[0,.005,.04],[0,-.015,.11],[0,-.03,.17]],[.068,.055,.043],pelo,12,18);
  esfera(.027,focinho,0,-.026,.218,cab,[1.2,.85,1]);
  esfera(.03,creme,0,-.078,.095,cab,[1,.45,1.3]);
  [-1,1].forEach(s=>{esfera(.018,olho,s*.046,.026,.082,cab);esfera(.0055,brilho,s*.046+.006,.033,.097,cab)});
  const orelhas=[-1,1].map(s=>{const o=K.vivo(grupo(s*.075,.065,-.01,cab));const m=esfera(.07,pelo,s*.018,-.07,0,o,[.26,1,.72]);m.rotation.z=s*.1;o.rotation.z=s*.25;return o});
  /* Rabo deitado no chão, curvado para o lado */
  const rabo=K.vivo(grupo(0,.13,-.46,g));tubo(T,rabo,[[0,0,0],[.02,-.06,-.12],[.09,-.09,-.22],[.18,-.1,-.26]],[.032,.026,.02,.014],pelo,16,12);
  /* Comportamento de cachorro, tudo com molas: parada segue a bola; hover inclina a cabeça e levanta as orelhas; clique, corações e latido a cada três */
  const mola=(x,p)=>Mola.criar(x,p),yaw=mola(0,"soft"),pitch=mola(0,"soft"),tilt=mola(0,"pop"),orel=mola(0,"pop"),abana=mola(0,"soft"),peito=mola(0,"pop");
  let cliques=0,tC=-9,latindo=-9;const vb=new T.Vector3();
  return{afagar:t=>{cliques++;tC=t;peito.empurrar(1.6);if(cliques%3===0){latindo=t;return"latir"}return"carinho"},atualiza(t,dt,st){
    [yaw,pitch,tilt,orel,abana,peito].forEach(m=>m.passo(dt));
    corpo.scale.y=1+Math.sin(t*2.4)*.012;
    const hover=st.foco==="Amora",feliz=t-tC<2.2,late=t-latindo<1.1;
    let alvoYaw=Math.sin(t*.23)*.25,alvoPitch=Math.sin(t*.4)*.04;
    if(K.bola&&!hover&&!feliz){K.bola.getWorldPosition(vb);g.worldToLocal(vb);vb.sub(pesc.position);alvoYaw=Math.max(-.9,Math.min(.9,Math.atan2(vb.x,vb.z)));alvoPitch=-Math.atan2(vb.y-.3,Math.hypot(vb.x,vb.z))*.6}
    if(hover){alvoYaw=.35+(st.mx||0)*.3;alvoPitch=-.12}
    if(feliz){alvoYaw=.45;alvoPitch=-.32}
    yaw.alvo=alvoYaw;pitch.alvo=alvoPitch+(late?-Math.abs(Math.sin((t-latindo)*Math.PI*2/.55))*.3:0);
    tilt.alvo=hover?.32:feliz?-.18:0;orel.alvo=hover||feliz?1:0;abana.alvo=hover||feliz?1:.15;peito.alvo=0;
    pesc.rotation.y=yaw.x;cab.rotation.x=pitch.x;cab.rotation.z=tilt.x;
    corpo.position.y=Math.max(0,peito.x)*.04;pesc.position.y=.24+Math.max(0,peito.x)*.05;
    rabo.rotation.y=Math.sin(t*(4+abana.x*12))*(.12+abana.x*.55);
    const pisca=Math.sin(t*.9)>.97?.2:0;
    orelhas.forEach((o,i)=>{const sg=i?1:-1;o.rotation.z=sg*(.25+orel.x*.4+pisca);o.rotation.x=-orel.x*.25});
  }};
}
window.acervoEstudioGente={diego,amora};
})();
