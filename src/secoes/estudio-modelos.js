/* ---------- Estúdio 3D: modelos (sala, estante, escada, fliperama, TVs, letreiro, Diego e Amora) ----------
   Tudo em código com primitivas do Three.js, sem arquivos 3D. Unidades em metros: x para a direita, y para cima, z para a câmera.
   window.acervoEstudioModelos.montar(T) devolve {cena, alvos, anima(t, dt, estado), luzTV}
   - alvos: grupos com userData {nome, desc, rota} para o hover e o clique
   - cada malha ganha arestas (LineSegments na camada 1) para o modo Máquina */
(()=>{
const COR_TELA=["#E8E8EC","#7C98FF","#D946EF","#4FC98A","#F59E0B"];

function montar(T){
  const cena=new T.Scene();cena.background=new T.Color("#060608");cena.fog=new T.Fog("#080a12",7,30);
  const alvos=[],telas=[],semAresta=new Set(),linhasExtras=[],vivos=new Set(),sombras=[],LAMP=[[-1.2,1.5],[2.4,.5],[5.2,1.8]];
  /* vivo(): marca o que se mexe (posição, giro ou escala mudam no laço); o resto é fundido em poucas malhas no fim (fundir) */
  const vivo=(...os)=>{os.forEach(o=>vivos.add(o));return os[0]};
  const M=(cor,o={})=>new T.MeshStandardMaterial({color:cor,roughness:o.r??.85,metalness:o.m??0,emissive:o.e||"#000000",emissiveIntensity:o.ei??1});
  /* Fosco(): superfícies sem brilho nenhum (parede, teto, degraus, concreto) usam o material difuso, bem mais barato por pixel e
     muito mais rápido de compilar; são elas que ocupam quase a tela toda */
  const Fosco=cor=>new T.MeshLambertMaterial({color:cor});
  const mat={chao:M("#232328",{r:1}),degrau:M("#232226",{r:1}),parede:Fosco("#3a3a42"),teto:Fosco("#0c0c0e"),madeira:M("#7a4e2c",{r:.62}),fundoEst:M("#3a2416",{r:.8}),
    aco:M("#2c2e34",{r:.38,m:.65}),plastico:M("#151518",{r:.5}),vidro:M("#0a0e13",{r:.08,m:.4}),concreto:Fosco("#29292d"),
    led:new T.MeshBasicMaterial({color:new T.Color("#ffb066").multiplyScalar(2.2)}),
    pele:M("#b88a6a",{r:.6}),camiseta:M("#1d1d22",{r:.9}),calca:M("#26303f",{r:.85}),tenis:M("#e9e6df",{r:.7}),cabelo:M("#1f1712",{r:.8}),
    pelo:M("#141416",{r:.5}),focinho:M("#0b0b0c",{r:.25}),coleira:M("#F5C518",{r:.45,e:"#5a4300",ei:.4}),olho:M("#2a170c",{r:.1}),
    linha:new T.LineBasicMaterial({color:"#f2f2f2",transparent:true,opacity:.9})};
  const add=(geo,m,x,y,z,pai=cena)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;pai.add(o);return o};
  const caixa=(w,h,d,m,x,y,z,pai)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,pai);
  const grupo=(x,y,z,pai=cena)=>{const g=new T.Group();g.position.set(x,y,z);pai.add(g);return g};
  /* Osso: cápsula de a até b (pontos [x,y,z] no espaço do pai) */
  const osso=(a,b,r,m,pai)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),L=d.length();
    const o=add(new T.CapsuleGeometry(r,Math.max(.001,L),6,12),m,0,0,0,pai);o.position.copy(A).add(B).multiplyScalar(.5);
    o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o};
  const esfera=(r,m,x,y,z,pai,s=[1,1,1])=>{const o=add(new T.SphereGeometry(r,20,14),m,x,y,z,pai);o.scale.set(...s);return o};
  /* Tela de canvas: textura que se redesenha no laço */
  const tela=(w,h,desenha)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
    const o={c,g:c.getContext("2d"),tx,desenha};telas.push(o);return o};
  const matTela=(tl,forca=1.5)=>{const m=new T.MeshBasicMaterial({map:tl.tx});m.color.setScalar(forca);return m};
  const alvo=(g,nome,desc,rota)=>{g.userData={nome,desc,rota};alvos.push(g);return g};

  /* Sala: chão, paredes, teto com treliça */
  const ruido=document.createElement("canvas");ruido.width=ruido.height=256;{const g=ruido.getContext("2d"),d=g.createImageData(256,256);
    for(let i=0;i<d.data.length;i+=4){const v=20+Math.random()*26;d.data[i]=v;d.data[i+1]=v*.96;d.data[i+2]=v*1.04;d.data[i+3]=255}g.putImageData(d,0,0)}
  const tapete=new T.CanvasTexture(ruido);tapete.wrapS=tapete.wrapT=T.RepeatWrapping;tapete.repeat.set(10,8);tapete.colorSpace=T.SRGBColorSpace;
  mat.degrau.map=tapete;
  const cv=(w,f)=>{const c=document.createElement("canvas");c.width=c.height=w;f(c.getContext("2d"),w);const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;return tx};
  /* Chão de concreto polido: a aspereza varia em manchas, então cada luz se espelha de um jeito; juntas a cada 4 m */
  const polido=cv(256,(g,w)=>{g.fillStyle="#787878";g.fillRect(0,0,w,w);
    for(let i=0;i<90;i++){const x=Math.random()*w,y=Math.random()*w,r=14+Math.random()*46,gr=g.createRadialGradient(x,y,0,x,y,r),v=Math.random()<.5?40:190;
      gr.addColorStop(0,`rgba(${v},${v},${v},.35)`);gr.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
    g.fillStyle="#c8c8c8";g.fillRect(0,0,w,2);g.fillRect(0,0,2,w)});
  polido.repeat.set(4,3);mat.chao.roughnessMap=polido;
  /* Paredes de concreto aparente: painéis de 2 m com junta e os quatro furos da fôrma */
  const painel=cv(512,(g,w)=>{g.fillStyle="#cfcfd4";g.fillRect(0,0,w,w);
    for(let i=0;i<1400;i++){const v=Math.random()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},.035)`;g.fillRect(Math.random()*w,Math.random()*w,4+Math.random()*60,1+Math.random()*5)}
    g.strokeStyle="rgba(0,0,0,.55)";g.lineWidth=4;g.strokeRect(0,0,w,w);g.fillStyle="rgba(0,0,0,.6)";[[.2,.2],[.8,.2],[.2,.8],[.8,.8]].forEach(([x,y])=>{g.beginPath();g.arc(x*w,y*w,8,0,7);g.fill()})});
  painel.colorSpace=T.SRGBColorSpace;painel.repeat.set(8,4);mat.parede.map=painel;
  const chao=add(new T.PlaneGeometry(16,12),mat.chao,0,0,-.5);chao.rotation.x=-Math.PI/2;
  add(new T.PlaneGeometry(16,8),mat.parede,0,4,-5);
  const esq=add(new T.PlaneGeometry(12,8),mat.parede,-7,4,-.5);esq.rotation.y=Math.PI/2;
  const dir=add(new T.PlaneGeometry(12,8),mat.parede,7.5,4,-.5);dir.rotation.y=-Math.PI/2;
  const teto=add(new T.PlaneGeometry(16,12),mat.teto,0,7.6,-.5);teto.rotation.x=Math.PI/2;
  for(let i=0;i<5;i++){caixa(16,.18,.18,mat.aco,0,7.2,-4+i*2.1);
    for(let k=0;k<8;k++){const v=caixa(.05,.05,2.3,mat.aco,-7+k*2+1,6.95,-3+i*2.1);v.rotation.x=(k%2?1:-1)*.22}}
  LAMP.forEach(([x,z])=>{caixa(.02,1.6,.02,mat.aco,x,6.6,z);const c=add(new T.CylinderGeometry(.16,.2,.22,20),mat.aco,x,5.7,z);
    const luz=add(new T.CircleGeometry(.15,20),new T.MeshBasicMaterial({color:new T.Color("#fff1dc").multiplyScalar(3)}),x,5.58,z);luz.rotation.x=Math.PI/2;semAresta.add(luz);
    const pl=new T.SpotLight("#ffe2bd",38,12,.75,.7,1.6);pl.position.set(x,5.55,z);pl.target.position.set(x,0,z-.6);cena.add(pl,pl.target)});
  /* Luz de preenchimento na escada e na parede do fundo */
  /* Contorno frio vindo da frente e da direita: separa os móveis escuros do fundo */
  const contorno=new T.DirectionalLight("#b9c6ff",.55);contorno.position.set(7,4,6);cena.add(contorno);
  const fundo=new T.PointLight("#9aa3c0",9,10,2);fundo.position.set(.6,2.6,-2.2);cena.add(fundo);

  /* Mezanino com guarda-corpo */
  caixa(8.2,.22,2.5,mat.concreto,3.1,3.2,-3.75);
  for(let x=-1;x<=7.1;x+=.55)caixa(.04,1,.04,mat.aco,x,3.8,-2.52);
  caixa(8.2,.05,.06,mat.aco,3.1,4.3,-2.52);caixa(8.2,.03,.03,mat.aco,3.1,3.75,-2.52);

  /* Escada de aço sem espelho, encostada na parede do fundo */
  const passos=14,x0=-4.7,x1=-1.05,alt=3.1;
  for(let i=0;i<passos;i++)caixa(.27,.05,1.1,mat.aco,x0+(i+.5)*(x1-x0)/passos,(i+1)*alt/passos,-4.35);
  const L=Math.hypot(x1-x0,alt),ang=Math.atan2(alt,x1-x0);
  [-4.92,-3.78].forEach(z=>{const s=caixa(L,.16,.04,mat.aco,(x0+x1)/2,alt/2,z);s.rotation.z=ang});
  const cor=caixa(L,.04,.04,mat.aco,(x0+x1)/2,alt/2+.95,-3.74);cor.rotation.z=ang;
  for(let i=1;i<passos;i+=3){const x=x0+(i+.5)*(x1-x0)/passos;caixa(.025,.95,.025,mat.aco,x,(i+1)*alt/passos+.47,-3.74)}

  /* Estante de madeira com LED quente, até o teto, cheia de livros: as cores vêm dos design systems, puxadas para o papel ou para o escuro */
  const est=alvo(grupo(-6.75,0,0),"Sistemas",`Estante: um livro por design system`,"#sistemas");
  const cols=9,lin=8,z0=-4.7,larg=.82,y0=1.5,altL=.72;
  caixa(.06,lin*altL+.1,cols*larg,mat.fundoEst,-.2,y0+lin*altL/2,z0+cols*larg/2,est);
  for(let c=0;c<=cols;c++)caixa(.45,lin*altL+.04,.04,mat.madeira,0,y0+lin*altL/2,z0+c*larg,est);
  for(let r=0;r<=lin;r++){caixa(.45,.04,cols*larg,mat.madeira,0,y0+r*altL,z0+cols*larg/2,est);
    if(r>0){const l=caixa(.015,.012,cols*larg-.1,mat.led,.2,y0+r*altL-.035,z0+cols*larg/2,est);semAresta.add(l)}}
  const cores=(typeof SYS!=="undefined"?SYS:[]).map(s=>s.cor).filter(Boolean),nL=1300,tom=new T.Color();
  const livros=new T.InstancedMesh(new T.BoxGeometry(1,1,1),M("#ffffff",{r:.7}),nL);livros.castShadow=livros.receiveShadow=true;
  const mtx=new T.Matrix4(),q=new T.Quaternion(),cc=new T.Color(),geoAr=[];let n=0;
  for(let r=0;r<lin&&n<nL;r++)for(let c=0;c<cols&&n<nL;c++){const tipo=(r*7+c*3)%11;if(tipo===0)continue;let z=z0+c*larg+.06;const fim=z0+(c+1)*larg-.1-(tipo%4===1?.26:0);
    while(z<fim&&n<nL){const w=.035+Math.random()*.035,h=.24+Math.random()*.16,inc=Math.random()<.12?.25:0;
      q.setFromEuler(new T.Euler(inc,0,0));const p=new T.Vector3(-.02,y0+r*altL+.02+h/2,z+w/2);mtx.compose(p,q,new T.Vector3(.24,h,w));
      livros.setMatrixAt(n,mtx);livros.setColorAt(n,cc.set(cores[(n*7)%cores.length]||"#888").lerp(tom.set(n%3?"#24242a":"#ddd5c2"),n%13===0?.1:.6+Math.random()*.32));if(n%41===0)livros.setColorAt(n,cc.set("#F5C518"));geoAr.push(mtx.clone());n++;z+=w+.004+(inc?.03:0)}}
  livros.count=n;est.add(livros);
  /* Arestas dos livros feitas à mão (o InstancedMesh não tem EdgesGeometry) */
  {const base=new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),pos=base.attributes.position,arr=[],v=new T.Vector3();
    geoAr.forEach(m=>{for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(m);arr.push(v.x,v.y,v.z)}});
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(arr,3));const ls=new T.LineSegments(g,mat.linha);ls.layers.set(1);est.add(ls)}

  /* Arquibancada de carpete na frente da estante */
  [[4.3,0,.225],[3.3,.45,.675],[2.3,.9,1.125]].forEach(([w,,y],i)=>caixa(w,.45,3.9,mat.degrau,-6.95+w/2,y,1.6));

  /* Fliperama na frente da escada, virado para a câmera: gabinete com o perfil clássico (base, painel de controle, tela inclinada,
     letreiro), contorno de neon amarelo nas duas laterais, tela com jogo e luz própria no chão */
  const fl=grupo(-2.35,0,-2.55);fl.rotation.y=.6;fl.scale.setScalar(1.15);
  const PERFIL=[[-.35,0],[.36,0],[.36,.9],[.47,.98],[.45,1.04],[.2,1.1],[.14,1.62],[.25,1.66],[.25,1.92],[-.35,1.92]];
  {const sh=new T.Shape();PERFIL.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();
    const geo=new T.ExtrudeGeometry(sh,{depth:.72,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:2});geo.translate(0,0,-.36);
    const gab=add(geo,M("#111114",{r:.35,m:.25}),0,0,0,fl);gab.rotation.y=-Math.PI/2;
    const neon=new T.MeshBasicMaterial({color:new T.Color("#F5C518").multiplyScalar(2)});
    [-.372,.372].forEach(x=>{const cam=new T.CurvePath();for(let i=0;i<PERFIL.length;i++){const p=PERFIL[i],q=PERFIL[(i+1)%PERFIL.length];cam.add(new T.LineCurve3(new T.Vector3(x,p[1],p[0]),new T.Vector3(x,q[1],q[0])))}
      semAresta.add(add(new T.TubeGeometry(cam,160,.007,6,true),neon,0,0,0,fl))})}
  const scrF=tela(160,128,(g,t)=>{g.fillStyle="#05050a";g.fillRect(0,0,160,128);
    for(let i=0;i<34;i++){const y=(i*37+t*30*(1+i%3))%128;g.fillStyle=i%4?"#3b3b55":"#9aa6ff";g.fillRect((i*53)%160,y,1,1+i%2)}
    g.fillStyle="#F5C518";g.font="16px Silkscreen, monospace";g.textAlign="center";g.fillText("ARCHIVE",80,46);
    if(Math.floor(t*1.6)%2===0){g.fillStyle="#ffffff";g.font="8px Silkscreen, monospace";g.fillText("APERTE START",80,78)}
    const ax=((t*34)%200)-20;g.fillStyle="#F5C518";[[0,0],[2,0],[0,1],[1,1],[2,1],[3,1],[0,2],[3,2]].forEach(([p,q])=>g.fillRect(ax+p*3,104+q*3,3,3));
    g.globalAlpha=.16;g.fillStyle="#000";for(let y=0;y<128;y+=2)g.fillRect(0,y,160,1);g.globalAlpha=1});
  const sc=add(new T.PlaneGeometry(.56,.44),matTela(scrF,1.7),0,1.36,.183,fl);sc.rotation.x=-.115;semAresta.add(sc);
  const marq=tela(160,48,(g,t)=>{g.fillStyle="#140b00";g.fillRect(0,0,160,48);g.fillStyle=`rgba(245,197,24,${.86+.14*Math.sin(t*9)})`;g.font="22px Silkscreen, monospace";g.textAlign="center";g.fillText("DIDI'S",80,32)});
  semAresta.add(add(new T.PlaneGeometry(.66,.22),matTela(marq,2.2),0,1.79,.258,fl));
  /* Painel: manche e três botões */
  const pnl=grupo(0,1.07,.33,fl);pnl.rotation.x=.22;
  add(new T.CylinderGeometry(.012,.012,.1,8),mat.aco,-.16,.05,0,pnl);esfera(.032,new T.MeshStandardMaterial({color:"#e0332e",roughness:.3}),-.16,.11,0,pnl);
  [[.02,"#F5C518"],[.12,"#7C98FF"],[.22,"#D946EF"]].forEach(([x,c])=>add(new T.CylinderGeometry(.026,.026,.025,16),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.6}),x,.012,0,pnl));
  /* Porta das fichas */
  caixa(.3,.32,.01,M("#1b1b20",{r:.4,m:.4}),0,.45,.366,fl);
  [-.06,.06].forEach(x=>semAresta.add(add(new T.PlaneGeometry(.035,.05),new T.MeshBasicMaterial({color:new T.Color("#ff3b2f").multiplyScalar(1.8)}),x,.5,.373,fl)));
  const luzF=new T.PointLight("#ffc23a",3.2,3.4,2);luzF.position.set(0,1.2,.8);fl.add(luzF);

  /* Porta de vidro com a placa dos andares */
  const porta=grupo(.35,0,-4.94);
  caixa(1.9,2.95,.08,mat.aco,0,1.475,0,porta);caixa(1.7,2.75,.04,mat.vidro,0,1.45,.05,porta);
  const placa=tela(256,256,(g)=>{g.clearRect(0,0,256,256);g.fillStyle="#f1f1f1";g.font="600 44px Geist, sans-serif";g.fillText("2",30,70);g.fillText("1",30,170);
    g.font="13px 'Geist Mono', monospace";g.fillStyle="#cfcfcf";["Motion","Peças de filme","Estilos","Trilha sonora"].forEach((s,i)=>g.fillText(s,84,40+i*16));
    ["Sistemas","Diretórios","Componentes","Laboratório"].forEach((s,i)=>g.fillText(s,84,140+i*16));
    g.strokeStyle="#cfcfcf";g.lineWidth=2;g.beginPath();g.moveTo(84,98);g.lineTo(100,82);g.moveTo(84,82);g.lineTo(100,82);g.lineTo(100,98);
    g.moveTo(84,214);g.lineTo(104,214);g.lineTo(97,207);g.moveTo(104,214);g.lineTo(97,221);g.stroke()});
  placa.desenha(placa.g,0);placa.tx.needsUpdate=true;placa.estatica=true;
  const pm=new T.MeshBasicMaterial({map:placa.tx,transparent:true});const pl=add(new T.PlaneGeometry(.8,.8),pm,-.1,1.65,.08,porta);semAresta.add(pl);

  /* Letreiro ARCHIVE em neon embaixo do mezanino */
  const neon=tela(512,128,(g,t)=>{g.clearRect(0,0,512,128);const liga=t<1.4?(Math.sin(t*40)>.2?1:.25):1;
    g.font="64px Silkscreen, monospace";g.textAlign="center";g.textBaseline="middle";g.shadowColor="rgba(255,255,255,.9)";g.shadowBlur=18*liga;
    g.fillStyle=`rgba(255,255,255,${.95*liga})`;g.fillText("ARCHIVE",256,66);g.shadowBlur=0});
  const nm=new T.MeshBasicMaterial({map:neon.tx,transparent:true});nm.color.setScalar(2.2);
  const ne=grupo(2.75,2.35,-4.9);const np=add(new T.PlaneGeometry(2.8,.7),nm,0,0,0,ne);semAresta.add(np);
  const luzNeon=new T.PointLight("#dfe6ff",3.5,7,2);luzNeon.position.set(2.75,2.3,-4.2);cena.add(luzNeon);

  /* Parede de TVs passando os atos do campo de pixels */
  const tvs=alvo(grupo(3.05,0,-4.05),"Motion","Parede de TVs: referências de animação","#motion");
  const ATOS=window.acervoAtos||[];
  [[-1.3,0,.86,.68,0],[-.38,0,.8,.62,1],[.5,0,.96,.74,2],[1.45,0,.78,.6,3],[-.9,.68,.74,.58,4],[.05,.62,.86,.66,0],[1.05,.74,.7,.54,2]].forEach(([x,y,w,h,a],i)=>{
    const b=grupo(x,y,0,tvs);b.rotation.y=(i%3-1)*.12;caixa(w,h,.55,mat.plastico,0,h/2,0,b);
    const W=112,H=Math.round(112*h/w),ato=ATOS[(a+i)%Math.max(1,ATOS.length)];
    const tl=tela(W,H,(g,t)=>desenharAto(g,ato,t+i*3,W,H));
    const s=add(new T.PlaneGeometry(w*.8,h*.76),matTela(tl,1.35),0,h/2,.28,b);semAresta.add(s)});
  const luzTV=new T.PointLight("#8fa4ff",5,6,2);luzTV.position.set(3.05,1.1,-3);cena.add(luzTV);

  /* Diego, Amora e os móveis de cada seção (estudio-gente.js, estudio-moveis.js) */
  const K={T,cena,M,mat,add,caixa,grupo,osso,esfera,tela,matTela,alvo,semAresta,vivo,lampadas:LAMP};
  const gente=window.acervoEstudioGente,pDiego=gente.diego(K),pAmora=gente.amora(K);
  const moveis=(window.acervoEstudioMoveis||[]).concat(window.acervoEstudioCenario||[]).map(f=>f(K)).filter(Boolean);

  /* Luz: hemisfério baixo, LED quente da estante, janela fria com sombra, manchas de sol no chão */
  cena.add(new T.HemisphereLight("#667","#120c08",.85));
  [[-6.1,2.2,-2.6],[-6.1,3.8,.6],[-6.1,1.9,2.6]].forEach(p=>{const l=new T.PointLight("#ffa154",7,6.5,2);l.position.set(...p);cena.add(l)});
  const sol=new T.SpotLight("#cfd8ff",240,30,.42,.6,1.6);sol.position.set(5,9,7);sol.target.position.set(-2.2,0,1.2);sol.castShadow=true;
  sol.shadow.mapSize.set(1024,1024);sol.shadow.bias=-.0004;sol.shadow.radius=4;cena.add(sol,sol.target);sombras.push({luz:sol,cada:3});
  /* A luz fria entra por uma janela de caixilho: o desenho dos vidros cai no chão e na arquibancada */
  sol.map=cv(256,(g,w)=>{g.fillStyle="#000";g.fillRect(0,0,w,w);g.fillStyle="#fff";for(let r=0;r<5;r++)for(let c=0;c<4;c++)g.fillRect(44+c*43,28+r*41,37,35)});
  const mancha=document.createElement("canvas");mancha.width=mancha.height=128;{const g=mancha.getContext("2d"),gr=g.createLinearGradient(0,0,128,0);
    gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(.2,"rgba(255,255,255,1)");gr.addColorStop(.8,"rgba(255,255,255,1)");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(0,8,128,112)}
  const mtM=new T.MeshBasicMaterial({map:new T.CanvasTexture(mancha),transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,color:"#ffe9cf"});
  /* Poeira flutuando no feixe de luz */
  const nP=260,pp=new Float32Array(nP*3);for(let i=0;i<nP;i++){pp[i*3]=-1.5+Math.random()*5;pp[i*3+1]=Math.random()*4;pp[i*3+2]=-.5+Math.random()*3.5}
  const pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(pp,3));
  const poeira=new T.Points(pg,new T.PointsMaterial({color:"#fff3e0",size:.012,transparent:true,opacity:.09,depthWrite:false}));cena.add(poeira);semAresta.add(poeira);

  /* Arestas para o modo Máquina */
  cena.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||semAresta.has(o)||o.geometry.type==="PlaneGeometry"&&o.material===mat.parede)return;
    const ls=new T.LineSegments(new T.EdgesGeometry(o.geometry,26),mat.linha);ls.layers.set(1);o.add(ls)});
  /* Paredes e chão no modo Máquina: só o contorno da sala */
  [[-7,0,-5,7.5,0,-5],[-7,0,-5,-7,0,5.5],[-7,0,-5,-7,7.6,-5],[7.5,0,-5,7.5,7.6,-5],[-7,7.6,-5,7.5,7.6,-5]].forEach(a=>linhasExtras.push(...a));
  {const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(linhasExtras,3));const ls=new T.LineSegments(g,mat.linha);ls.layers.set(1);cena.add(ls)}

  /* Fusão: cada desenho separado custa caro para o navegador (centenas por quadro). Tudo que não se mexe sozinho é somado
     numa malha só por material, dentro do grupo mais próximo que se mexe (vivo) ou que é alvo de clique. O visual não muda. */
  (function fundir(){
    cena.updateMatrixWorld(true);
    const limite=o=>o===cena||vivos.has(o)||alvos.includes(o),lotes=new Map(),m=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3(),tintas=new Map();
    /* Materiais lisos (sem textura, sem luz própria) que só mudam de cor viram um só: a cor vai para os vértices. Cada troca de
       material obriga o navegador a reenviar todas as luzes, então menos materiais pesa tanto quanto menos peças. */
    const liso=q=>(q.type==="MeshStandardMaterial"||q.type==="MeshLambertMaterial")&&!q.map&&!q.emissiveMap&&!q.roughnessMap&&!q.metalnessMap&&!q.normalMap&&!q.bumpMap&&!q.alphaMap&&!q.aoMap
      &&!q.transparent&&q.side===T.FrontSide&&!q.vertexColors&&q.emissive.r+q.emissive.g+q.emissive.b===0;
    const chave=q=>liso(q)?q.type+"/"+(q.roughness??1)+"/"+(q.metalness??0):q.id;
    const tinta=q=>{const k=chave(q);if(!tintas.has(k)){const n=q.clone();n.color.set("#ffffff");n.vertexColors=true;tintas.set(k,n)}return tintas.get(k)};
    cena.traverse(o=>{
      if(!(o.isMesh||o.isLineSegments)||o.isInstancedMesh||o.userData.solto||Array.isArray(o.material)||o.material.visible===false||vivos.has(o))return;
      let dono=o.parent;while(!limite(dono))dono=dono.parent;
      const k=[dono.id,o.isMesh?chave(o.material):o.material.id,o.layers.mask,+!!o.isMesh,+o.castShadow,+o.receiveShadow].join("|");
      if(!lotes.has(k))lotes.set(k,{dono,itens:[]});lotes.get(k).itens.push(o)});
    const fundidos=new Set();
    lotes.forEach(({dono,itens})=>{
      if(itens.length<2)return;
      const inv=new T.Matrix4().copy(dono.matrixWorld).invert(),malha=!!itens[0].isMesh;let nV=0,nI=0;
      itens.forEach(o=>{const g=o.geometry;nV+=g.attributes.position.count;nI+=g.index?g.index.count:g.attributes.position.count});
      const pos=new Float32Array(nV*3),nor=malha?new Float32Array(nV*3):null,uv=malha?new Float32Array(nV*2):null,idx=malha?new Uint32Array(nI):null,pintar=malha&&liso(itens[0].material),cor=pintar?new Float32Array(nV*3):null;let a=0,b=0;
      itens.forEach(o=>{const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,ix=g.index;m.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(m);
        for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);const j=(a+i)*3;pos[j]=v.x;pos[j+1]=v.y;pos[j+2]=v.z;if(pintar){const c=o.material.color;cor[j]=c.r;cor[j+1]=c.g;cor[j+2]=c.b}
          if(malha){if(n){v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();nor[j]=v.x;nor[j+1]=v.y;nor[j+2]=v.z}if(u){uv[(a+i)*2]=u.getX(i);uv[(a+i)*2+1]=u.getY(i)}}}
        if(malha){const c=ix?ix.count:p.count,vira=m.determinant()<0;for(let i=0;i<c;i+=3){const x=a+(ix?ix.getX(i):i),y=a+(ix?ix.getX(i+1):i+1),z=a+(ix?ix.getX(i+2):i+2);idx[b++]=x;idx[b++]=vira?z:y;idx[b++]=vira?y:z}}
        a+=p.count;fundidos.add(o)});
      const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(pos,3));
      if(malha){geo.setAttribute("normal",new T.BufferAttribute(nor,3));geo.setAttribute("uv",new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(idx,1))}
      if(pintar)geo.setAttribute("color",new T.BufferAttribute(cor,3));
      const o0=itens[0],novo=malha?new T.Mesh(geo,pintar?tinta(o0.material):o0.material):new T.LineSegments(geo,o0.material);novo.layers.mask=o0.layers.mask;novo.castShadow=o0.castShadow;novo.receiveShadow=o0.receiveShadow;dono.add(novo)});
    /* As peças originais saem da cena; as que ainda seguram algo que não foi fundido só deixam de ser desenhadas (camada 5) */
    fundidos.forEach(o=>{o.geometry.dispose();if(o.children.every(c=>fundidos.has(c)))o.removeFromParent();else o.layers.set(5)});
  })();

  /* Animação: respiração, digitação, olhar, rabo e orelhas da Amora, telas e poeira */
  function anima(t,dt,st){
    pDiego.atualiza(t,dt,st);pAmora.atualiza(t,dt,st);moveis.forEach(m=>m(t,dt,st));
    for(let i=0;i<nP;i++){pp[i*3+1]+=dt*.04*(1+i%3);pp[i*3]+=Math.sin(t*.3+i)*dt*.02;if(pp[i*3+1]>5)pp[i*3+1]=0}pg.attributes.position.needsUpdate=true;
    if(st.quadro%2===0)telas.forEach(tl=>{if(tl.estatica)return;tl.desenha(tl.g,t);tl.tx.needsUpdate=true});
    luzTV.intensity=4.2+Math.sin(t*7.3)*.5+Math.sin(t*17.1)*.3;
  }
  return{cena,alvos,anima,afagar:pAmora.afagar,sombras};
}

/* Um ato do campo de pixels desenhado numa tela de TV pequena (fósforo claro sobre preto, com linhas de varredura) */
function desenharAto(g,ato,t,W,H){
  g.fillStyle="#07080c";g.fillRect(0,0,W,H);if(!ato)return;
  const G=6,cols=Math.floor(W/G)+1,rows=Math.floor(H/G)+1,e={t,tl:t%9,W,H,G,cols,rows,ox:(W-(cols-1)*G)/2,oy:(H-(rows-1)*G)/2,mouse:null},o={};
  ato.quadro&&ato.quadro(e,1/30);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){o.i=0;o.c=0;o.dx=0;o.dy=0;const x=e.ox+c*G,y=e.oy+r*G;ato.cel(e,x,y,c,r,o);
    if(o.i<.04)continue;const s=1+o.i*G*.62;g.globalAlpha=Math.min(1,.25+o.i*.75);g.fillStyle=COR_TELA[o.c]||COR_TELA[0];g.fillRect(x+o.dx-s/2,y+o.dy-s/2,s,s)}
  if(ato.livres)ato.livres(e,(c,a,x,y,s)=>{g.globalAlpha=Math.min(1,a);g.fillStyle=COR_TELA[c]||COR_TELA[0];g.fillRect(x-s/4,y-s/4,s/2,s/2)});
  g.globalAlpha=.18;g.fillStyle="#000";for(let y=0;y<H;y+=2)g.fillRect(0,y,W,1);g.globalAlpha=1;
}

window.acervoEstudioModelos={montar};
})();
