/* ---------- Estúdio 3D: Diego e Amora (referências: fotos dele e da Amora; pose e clima dos personagens da basement.studio) ----------
   Modelagem por superfícies contínuas: braços, pernas, tronco da Amora e rabo são tubos que afinam ao longo de uma curva suave
   (tubo()), em vez de cápsulas emendadas. Rosto esculpido a partir de uma esfera deformada. Tecido e pelo com brilho de veludo (sheen).
   Diego: sentado na arquibancada, curvado, fumando (brasa acende no trago, fumaça sobe e sai da boca). Boné branco (copa acima da sobrancelha, para o rosto continuar aparecendo), cabelo escuro curto nas laterais, bigode fino e cavanhaque (como na foto de perfil dele), relógio no pulso esquerdo, camiseta preta,
   calça cargo bege larga, tênis cinza. Faz "hang loose" com a mão esquerda no hover e às vezes sozinho.
   Amora: filhote preta deitada de cabeça erguida, orelhas caídas, queixo claro, olhos castanhos, correntinha prateada; segue a bola
   de Animações (K.bola) com a cabeça; hover inclina a cabeça e levanta as orelhas; clique: corações, e a cada três cliques late.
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
  const{T,add,caixa,grupo,esfera,alvo,semAresta}=K,tx=trama(T);
  const fisico=(cor,o={})=>new T.MeshPhysicalMaterial({color:cor,roughness:o.r??.85,metalness:0,sheen:o.sh??0,sheenRoughness:.6,sheenColor:new T.Color(o.shc||"#888"),clearcoat:o.cc??0,clearcoatRoughness:.6,map:o.map||null});
  const pele=fisico("#c8946e",{r:.5,sh:.35,shc:"#ffd2b0",cc:.15}),camis=fisico("#151518",{r:.95,sh:1,shc:"#4a4a55",map:tx}),
    cargo=fisico("#bfa77b",{r:.95,sh:.8,shc:"#e9dcc0",map:tx}),costura=fisico("#a58e66",{r:.95,sh:.6,map:tx}),tenisM=fisico("#8a8f97",{r:.7,sh:.4,map:tx}),
    sola=fisico("#efebe3",{r:.55}),bone=fisico("#eae2cf",{r:.9,sh:.9,shc:"#ffffff",map:tx}),logo=fisico("#2b3552",{r:.6}),cabelo=fisico("#16100c",{r:.75,sh:.5}),
    escuro=fisico("#120c08",{r:.2,cc:1}),branco=fisico("#f3efe8",{r:.35}),sobr=fisico("#1a120d",{r:.9}),boca=fisico("#8a4a3c",{r:.6});
  const g=alvo(grupo(-3.92,.9,1.25),"Diego","Oi! Quem faz o acervo","#sobre");g.rotation.y=Math.PI/2-.35;
  const corpo=grupo(0,0,0,g);
  /* Quadril e pernas: tubos contínuos do quadril ao tornozelo, largos como calça cargo, com bolsos laterais */
  tubo(T,corpo,[[-.15,.1,-.03],[0,.11,-.05],[.15,.1,-.03]],[.12,.15,.12],cargo,10,20);
  [-1,1].forEach(s=>{
    tubo(T,corpo,[[s*.11,.11,-.01],[s*.14,.13,.22],[s*.17,.14,.43],[s*.19,-.08,.49],[s*.21,-.36,.52]],[.118,.108,.094,.092,.088],cargo,30,18);
    const b=caixa(.05,.13,.14,costura,s*.25,.12,.24,corpo);b.rotation.set(0,s*.14,-s*.08);
    /* Tênis: corpo arredondado (tubo achatado), biqueira e sola clara */
    const tn=grupo(s*.215,-.43,.56,corpo);const pe=grupo(0,0,0,tn);pe.scale.set(1,.62,1);
    tubo(T,pe,[[0,0,-.08],[0,.01,.04],[0,0,.17]],[.052,.056,.046],tenisM,12,16);
    caixa(.115,.028,.29,sola,0,-.035,.04,tn);caixa(.07,.02,.05,sola,0,.012,-.075,tn)});
  /* Tronco: torno com peito mais largo que a cintura, gola e barra da camiseta, curvado para a frente */
  const tronco=K.vivo(grupo(0,.12,-.02,corpo));
  const perfil=[[.001,0],[.15,0],[.16,.02],[.155,.1],[.165,.22],[.19,.35],[.2,.43],[.18,.5],[.11,.545],[.06,.56],[.001,.56]].map(([x,y])=>new T.Vector2(x,y));
  const torso=add(new T.LatheGeometry(perfil,36),camis,0,0,0,tronco);torso.scale.set(1.13,1,.74);
  const gola=add(new T.TorusGeometry(.05,.009,8,24),camis,0,.55,.005,tronco);gola.rotation.x=Math.PI/2-.2;
  /* Pescoço e cabeça esculpida: maxilar mais estreito, queixo, nuca cheia, rosto levemente achatado na frente */
  const pesc=grupo(0,.53,.02,tronco);tubo(T,pesc,[[0,-.02,0],[0,.05,.005],[0,.1,.012]],[.05,.047,.046],pele,8,14);
  const cab=K.vivo(grupo(0,.11,.02,pesc));
  add(esculpir(T,.1,v=>{const mand=v.y<0?1-.24*Math.pow(-v.y,1.3):1,queixo=v.y<-.55&&v.z>0?1.08:1;return[.9*mand,1.13,(v.z>0?.98:1.06)*queixo]}),pele,0,.06,0,cab);
  const nariz=esfera(.018,pele,0,.052,.098,cab,[.75,1.15,1.25]);esfera(.012,pele,0,.038,.104,cab,[1.4,.8,1]);
  [-1,1].forEach(s=>{
    const or=add(new T.TorusGeometry(.017,.008,8,16,Math.PI*1.3),pele,s*.092,.058,-.004,cab);or.rotation.set(0,s*Math.PI/2,-.6);
    esfera(.0115,branco,s*.034,.074,.087,cab,[1.25,.8,.6]);esfera(.0072,escuro,s*.034,.074,.094,cab);
    const sb=add(new T.CapsuleGeometry(.004,.022,4,8),sobr,s*.035,.094,.09,cab);sb.rotation.z=Math.PI/2-s*.12});
  const sorriso=add(new T.TorusGeometry(.021,.0045,6,16,Math.PI),boca,0,.012,.094,cab);sorriso.rotation.set(-.25,0,Math.PI);
  /* Cabelo: laterais e nuca curtas (faixa que não passa pela frente do rosto), topo mais alto na testa e tufos que dão o volume ondulado */
  add(new T.SphereGeometry(.105,24,14,Math.PI*.86,Math.PI*1.28,Math.PI*.2,Math.PI*.42),cabelo,0,.066,-.004,cab);
  const topo=add(new T.SphereGeometry(.106,24,10,0,Math.PI*2,0,Math.PI*.34),cabelo,0,.074,-.008,cab);topo.scale.set(1,1.04,1.08);topo.rotation.x=-.3;
  /* Boné branco: copa inclinada para trás (a borda da frente fica acima da sobrancelha), botão no topo e aba curta.
     Branco fosco e um pouco abaixo do branco puro, para não estourar na luz da janela */
  const bn=fisico("#d6d3cc",{r:.95});
  const copa=add(new T.SphereGeometry(.111,28,14,0,Math.PI*2,0,Math.PI*.47),bn,0,.084,-.006,cab);copa.scale.set(1,.93,1.09);copa.rotation.x=-.1;
  esfera(.009,bn,0,.19,-.016,cab);
  const aba=add(new T.CylinderGeometry(.078,.078,.008,20),bn,0,.103,.108,cab);aba.scale.set(1.05,1,1);aba.rotation.x=.16;
  /* Bigode fino e cavanhaque */
  [-1,1].forEach(s=>{const b=add(new T.CapsuleGeometry(.0034,.015,4,8),sobr,s*.012,.031,.097,cab);b.rotation.z=Math.PI/2-s*.28});
  esfera(.013,sobr,0,-.036,.083,cab,[1.25,1,.6]);
  /* Braços: o esqueleto (ombro, cotovelo, mão) são grupos invisíveis; a pele e a manga são tubos refeitos a cada quadro */
  const v=new T.Vector3(),w=new T.Vector3();
  const bracos=[-1,1].map(s=>{const omb=grupo(s*.205,.47,0,tronco),cot=grupo(0,-.27,0,omb),mao=grupo(0,-.245,0,cot);
    omb.rotation.order="ZXY";cot.rotation.order="ZXY";K.vivo(omb,cot,mao);
    const braco=tubo(T,tronco,[[0,0,0],[0,-.1,0],[0,-.2,0],[0,-.3,0],[0,-.4,0]],[.052,.047,.041,.037,.033],pele,22,14);
    const manga=tubo(T,tronco,[[0,.02,0],[0,-.06,0],[0,-.13,0]],[.068,.067,.064],camis,8,16);
    braco.partes.concat(manga.partes).forEach(p=>{semAresta.add(p);p.userData.solto=true});
    /* Mão: palma arredondada, dedos dobrados, polegar e mindinho que se abrem no hang loose */
    esfera(.036,pele,0,-.03,0,mao,[1,1.25,.55]);
    if(s>0)add(new T.TorusGeometry(.031,.008,8,16),escuro,0,.004,0,mao).rotation.x=Math.PI/2;
    const dedos=grupo(0,-.07,.012,mao);[-.018,-.006,.006].forEach(x=>esfera(.011,pele,s*x,0,0,dedos,[1,1.6,1]));
    const pol=grupo(-s*.03,-.02,.008,mao);tubo(T,pol,[[0,0,0],[-s*.02,-.022,.01],[-s*.035,-.04,.012]],[.011,.01,.009],pele,6,10);
    const min=K.vivo(grupo(s*.026,-.06,0,mao));tubo(T,min,[[0,0,0],[s*.004,-.03,.004],[s*.006,-.055,.006]],[.009,.0085,.008],pele,6,10);
    return{s,omb,cot,mao,braco,manga,min}});
  const local=o=>tronco.worldToLocal(o.getWorldPosition(v)).toArray();
  const refazBraco=b=>{tronco.updateMatrixWorld(true);const S=local(b.omb),E=local(b.cot),W=local(b.mao),m=(a,c,k)=>a.map((x,i)=>lerp(x,c[i],k));
    b.braco.atualizar([S,m(S,E,.5),E,m(E,W,.5),W]);b.manga.atualizar([S,m(S,E,.25),m(S,E,.45)])};
  /* Cigarro entre os dedos da mão direita: papel, filtro e brasa que acende no trago */
  const cig=grupo(0,-.065,.03,bracos[0].mao);cig.rotation.set(.3,0,1.35);
  add(new T.CylinderGeometry(.0055,.0055,.06,8),fisico("#f3f0ea",{r:.7}),0,.03,0,cig);
  add(new T.CylinderGeometry(.0058,.0058,.02,8),fisico("#c98a4b",{r:.7}),0,-.01,0,cig);
  const brasaM=new T.MeshBasicMaterial({color:new T.Color("#ff6a1a")}),brasa=add(new T.SphereGeometry(.0065,10,8),brasaM,0,.062,0,cig);semAresta.add(brasa);
  const luzB={intensity:0};
  /* Fumaça: sprites macios na camada 2 que sobem da brasa e saem da boca depois do trago */
  const fc=document.createElement("canvas");fc.width=fc.height=64;{const c=fc.getContext("2d"),gr=c.createRadialGradient(32,32,0,32,32,32);
    gr.addColorStop(0,"rgba(255,255,255,.9)");gr.addColorStop(.45,"rgba(255,255,255,.35)");gr.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=gr;c.fillRect(0,0,64,64)}
  const ft=new T.CanvasTexture(fc);
  const fumaca=Array.from({length:70},()=>{const m=new T.SpriteMaterial({map:ft,color:"#cfd3da",transparent:true,depthWrite:false,opacity:0}),sp=new T.Sprite(m);sp.visible=false;sp.layers.set(2);K.cena.add(sp);
    return{sp,v:new T.Vector3(),vida:0,t0:0,ini:.02,fim:.2,op:.3}});
  let prox=0;const pw=new T.Vector3(),bocaW=new T.Vector3();
  const soltar=(p,vel,vida,ini,fim,op,t)=>{const q=fumaca[prox++%fumaca.length];q.sp.position.copy(p);q.v.copy(vel);q.vida=vida;q.t0=t;q.ini=ini;q.fim=fim;q.op=op;q.sp.visible=true};
  let k=0,ultFio=0,trago=-9,baforou=true;
  return{atualiza(t,dt,st){
    tronco.scale.y=1+Math.sin(t*1.9)*.007;
    const sozinho=t%16>12.5&&t%16<14.6,alvoK=st.foco==="Diego"||sozinho?1:0;k+=(alvoK-k)*Math.min(1,dt*6);
    if(t-trago>7){trago=t;baforou=false}
    const pt=Math.min(1,(t-trago)/1.3),ida=pt<1?Math.sin(pt*Math.PI):0,[d,e]=bracos;
    d.omb.rotation.x=lerp(-.62,-1.05,ida);d.omb.rotation.z=d.s*lerp(.22,.05,ida);d.cot.rotation.x=lerp(-2.05,-2.55,ida);d.cot.rotation.z=d.s*lerp(-.25,-.55,ida);
    e.omb.rotation.x=lerp(-.55,-.42,k);e.omb.rotation.z=e.s*lerp(.2,1.15,k);e.cot.rotation.x=lerp(-1.2,0,k);e.cot.rotation.z=e.s*lerp(-.7,1.65+Math.sin(t*9)*.12*k,k);
    e.mao.rotation.y=lerp(0,-e.s*1.2,k);e.min.rotation.z=lerp(.9*e.s,0,k);
    tronco.rotation.x=lerp(.4,.18,k);
    cab.rotation.x=lerp(.02+Math.sin(t*.5)*.03,-.12,Math.max(k,ida*.6));cab.rotation.y=lerp(Math.sin(t*.3)*.08,-.45,k);
    bracos.forEach(refazBraco);
    const forte=ida>.5?1:0;brasaM.color.setRGB(1,.35+.25*forte+.08*Math.sin(t*13),.08);luzB.intensity=.25+.9*forte;
    brasa.getWorldPosition(pw);
    if(t-ultFio>.09){ultFio=t;soltar(pw,new T.Vector3((Math.random()-.5)*.02,.16+Math.random()*.05,(Math.random()-.5)*.02),2.6,.012,.12,.13,t)}
    if(!baforou&&t-trago>1.8){baforou=true;cab.localToWorld(bocaW.set(0,.012,.11));const fr=new T.Vector3(0,0,1).applyQuaternion(cab.getWorldQuaternion(new T.Quaternion()));
      for(let i=0;i<14;i++)soltar(bocaW,fr.clone().multiplyScalar(.25+Math.random()*.2).add(new T.Vector3((Math.random()-.5)*.08,.05+Math.random()*.06,(Math.random()-.5)*.08)),2.2+Math.random(),.035,.3,.15,t+i*.04)}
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
