/* ---------- Estúdio 3D: modelos (sala, estante, escada, fliperama, TVs, letreiro, Diego e Amora) ----------
   Tudo em código com primitivas do Three.js, sem arquivos 3D. Unidades em metros: x para a direita, y para cima, z para a câmera.
   window.acervoEstudioModelos.montar(T) devolve {cena, alvos, anima(t, dt, estado), luzTV}
   - alvos: grupos com userData {nome, desc, rota} para o hover e o clique
   - cada malha ganha arestas (LineSegments na camada 1) para o modo Máquina */
(()=>{
const COR_TELA=["#E8E8EC","#7C98FF","#D946EF","#4FC98A","#F59E0B"];

function montar(T){
  const cena=new T.Scene();cena.background=new T.Color("#060608");cena.fog=new T.Fog("#060608",15,30);
  const alvos=[],telas=[],semAresta=new Set(),linhasExtras=[];
  const M=(cor,o={})=>new T.MeshStandardMaterial({color:cor,roughness:o.r??.85,metalness:o.m??0,emissive:o.e||"#000000",emissiveIntensity:o.ei??1});
  const mat={chao:M("#1a191c",{r:1}),degrau:M("#232226",{r:1}),parede:M("#26262c",{r:.95}),teto:M("#0c0c0e"),madeira:M("#7a4e2c",{r:.62}),fundoEst:M("#3a2416",{r:.8}),
    aco:M("#2c2e34",{r:.38,m:.65}),plastico:M("#151518",{r:.5}),vidro:M("#0a0e13",{r:.08,m:.4}),concreto:M("#29292d",{r:.9}),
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
  mat.chao.map=tapete;mat.degrau.map=tapete;
  const chao=add(new T.PlaneGeometry(16,12),mat.chao,0,0,-.5);chao.rotation.x=-Math.PI/2;
  add(new T.PlaneGeometry(16,8),mat.parede,0,4,-5);
  const esq=add(new T.PlaneGeometry(12,8),mat.parede,-7,4,-.5);esq.rotation.y=Math.PI/2;
  const dir=add(new T.PlaneGeometry(12,8),mat.parede,7.5,4,-.5);dir.rotation.y=-Math.PI/2;
  const teto=add(new T.PlaneGeometry(16,12),mat.teto,0,7.6,-.5);teto.rotation.x=Math.PI/2;
  for(let i=0;i<5;i++){caixa(16,.18,.18,mat.aco,0,7.2,-4+i*2.1);
    for(let k=0;k<8;k++){const v=caixa(.05,.05,2.3,mat.aco,-7+k*2+1,6.95,-3+i*2.1);v.rotation.x=(k%2?1:-1)*.22}}
  [[-1.2,1.5],[2.4,.5],[5.2,1.8]].forEach(([x,z])=>{caixa(.02,1.6,.02,mat.aco,x,6.6,z);const c=add(new T.CylinderGeometry(.16,.2,.22,20),mat.aco,x,5.7,z);
    const luz=add(new T.CircleGeometry(.15,20),new T.MeshBasicMaterial({color:new T.Color("#fff1dc").multiplyScalar(3)}),x,5.58,z);luz.rotation.x=Math.PI/2;semAresta.add(luz);
    const pl=new T.SpotLight("#ffe2bd",38,12,.75,.7,1.6);pl.position.set(x,5.55,z);pl.target.position.set(x,0,z-.6);cena.add(pl,pl.target)});
  /* Luz de preenchimento na escada e na parede do fundo */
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

  /* Estante de madeira com LED quente, até o teto, cheia de livros nas cores dos design systems */
  const est=alvo(grupo(-6.75,0,0),"Estante",`${typeof SYS!=="undefined"?SYS.length:138} design systems`,"#sistemas");
  const cols=9,lin=8,z0=-4.7,larg=.82,y0=1.5,altL=.72;
  caixa(.06,lin*altL+.1,cols*larg,mat.fundoEst,-.2,y0+lin*altL/2,z0+cols*larg/2,est);
  for(let c=0;c<=cols;c++)caixa(.45,lin*altL+.04,.04,mat.madeira,0,y0+lin*altL/2,z0+c*larg,est);
  for(let r=0;r<=lin;r++){caixa(.45,.04,cols*larg,mat.madeira,0,y0+r*altL,z0+cols*larg/2,est);
    if(r>0){const l=caixa(.015,.012,cols*larg-.1,mat.led,.2,y0+r*altL-.035,z0+cols*larg/2,est);semAresta.add(l)}}
  const cores=(typeof SYS!=="undefined"?SYS:[]).map(s=>s.cor).filter(Boolean),nL=Math.max(138,cores.length);
  const livros=new T.InstancedMesh(new T.BoxGeometry(1,1,1),M("#ffffff",{r:.7}),nL);livros.castShadow=livros.receiveShadow=true;
  const mtx=new T.Matrix4(),q=new T.Quaternion(),cc=new T.Color(),geoAr=[];let n=0;
  for(let r=0;r<lin&&n<nL;r++)for(let c=0;c<cols&&n<nL;c++){if((r*7+c*3)%5===0)continue;let z=z0+c*larg+.06;
    while(z<z0+(c+1)*larg-.12&&n<nL){const w=.035+Math.random()*.035,h=.24+Math.random()*.16,inc=Math.random()<.12?.25:0;
      q.setFromEuler(new T.Euler(inc,0,0));const p=new T.Vector3(-.02,y0+r*altL+.02+h/2,z+w/2);mtx.compose(p,q,new T.Vector3(.24,h,w));
      livros.setMatrixAt(n,mtx);livros.setColorAt(n,cc.set(cores[n%cores.length]||"#888"));geoAr.push(mtx.clone());n++;z+=w+.004+(inc?.03:0)}}
  livros.count=n;est.add(livros);
  /* Arestas dos livros feitas à mão (o InstancedMesh não tem EdgesGeometry) */
  {const base=new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),pos=base.attributes.position,arr=[],v=new T.Vector3();
    geoAr.forEach(m=>{for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(m);arr.push(v.x,v.y,v.z)}});
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(arr,3));const ls=new T.LineSegments(g,mat.linha);ls.layers.set(1);est.add(ls)}

  /* Arquibancada de carpete na frente da estante */
  [[4.3,0,.225],[3.3,.45,.675],[2.3,.9,1.125]].forEach(([w,,y],i)=>caixa(w,.45,3.9,mat.degrau,-6.95+w/2,y,1.6));

  /* Fliperama embaixo da escada */
  const fl=alvo(grupo(-2.55,0,-4.35),"Fliperama","Laboratório: bibliotecas ao vivo","#laboratorio");
  caixa(.72,1.8,.7,mat.plastico,0,.9,0,fl);
  const scrF=tela(128,104,(g,t)=>{g.fillStyle="#05050a";g.fillRect(0,0,128,104);
    for(let i=0;i<26;i++){const y=(i*37+t*30*(1+i%3))%104;g.fillStyle=i%4?"#3b3b55":"#9aa6ff";g.fillRect((i*53)%128,y,1,1+i%2)}
    g.fillStyle="#F5C518";g.font="12px Silkscreen, monospace";g.textAlign="center";g.fillText("ARCHIVE",64,40);
    if(Math.floor(t*1.6)%2===0){g.fillStyle="#ffffff";g.font="8px Silkscreen, monospace";g.fillText("APERTE START",64,68)}
    const ax=((t*28)%160)-16;g.fillStyle="#F5C518";[[0,0],[2,0],[0,1],[1,1],[2,1],[3,1],[0,2],[3,2]].forEach(([a,b])=>g.fillRect(ax+a*2,86+b*2,2,2))});
  const sc=add(new T.PlaneGeometry(.56,.45),matTela(scrF,1.6),0,1.3,.33,fl);sc.rotation.x=-.18;semAresta.add(sc);
  const pc=caixa(.72,.08,.32,mat.plastico,0,1.0,.42,fl);pc.rotation.x=.35;
  add(new T.CylinderGeometry(.012,.012,.1,8),mat.aco,-.15,1.08,.45,fl);esfera(.03,new T.MeshStandardMaterial({color:"#d33"}),-.15,1.14,.45,fl);
  [[.05,"#F5C518"],[.15,"#7C98FF"],[.25,"#D946EF"]].forEach(([x,c])=>add(new T.CylinderGeometry(.025,.025,.03,14),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.5}),x,1.06,.47,fl));
  const marq=tela(128,32,(g,t)=>{g.fillStyle="#1a0f00";g.fillRect(0,0,128,32);g.fillStyle=`rgba(245,197,24,${.85+.15*Math.sin(t*9)})`;g.font="14px Silkscreen, monospace";g.textAlign="center";g.fillText("DIDI'S",64,22)});
  const mq=add(new T.PlaneGeometry(.66,.17),matTela(marq,2),0,1.7,.352,fl);semAresta.add(mq);
  [-.37,.37].forEach(x=>{const f=caixa(.02,1.7,.02,new T.MeshBasicMaterial({color:new T.Color("#F5C518").multiplyScalar(1.6)}),x,.9,.34,fl);semAresta.add(f)});

  /* Porta de vidro com a placa dos andares */
  const porta=alvo(grupo(.9,0,-4.94),"Placa dos andares","Componentes e padrões","#componentes");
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
  const ne=alvo(grupo(4.7,2.25,-4.9),"Letreiro","Sobre o acervo","#sobre");const np=add(new T.PlaneGeometry(2.8,.7),nm,0,0,0,ne);semAresta.add(np);
  const luzNeon=new T.PointLight("#dfe6ff",3.5,7,2);luzNeon.position.set(4.7,2.2,-4.2);cena.add(luzNeon);

  /* Parede de TVs passando os atos do campo de pixels */
  const tvs=alvo(grupo(4.6,0,-4.05),"Parede de TVs","Motion: referências de animação","#motion");
  const ATOS=window.acervoAtos||[];
  [[-1.3,0,.86,.68,0],[-.38,0,.8,.62,1],[.5,0,.96,.74,2],[1.45,0,.78,.6,3],[-.9,.68,.74,.58,4],[.05,.62,.86,.66,0],[1.05,.74,.7,.54,2]].forEach(([x,y,w,h,a],i)=>{
    const b=grupo(x,y,0,tvs);b.rotation.y=(i%3-1)*.12;caixa(w,h,.55,mat.plastico,0,h/2,0,b);
    const W=112,H=Math.round(112*h/w),ato=ATOS[(a+i)%Math.max(1,ATOS.length)];
    const tl=tela(W,H,(g,t)=>desenharAto(g,ato,t+i*3,W,H));
    const s=add(new T.PlaneGeometry(w*.8,h*.76),matTela(tl,1.35),0,h/2,.28,b);semAresta.add(s)});
  const luzTV=new T.PointLight("#8fa4ff",5,6,2);luzTV.position.set(4.6,1.1,-3);cena.add(luzTV);

  /* Diego sentado na arquibancada com o laptop (de frente para +x) */
  const diego=alvo(grupo(-3.92,.9,1.25),"Diego","Sobre o acervo","#sobre");diego.rotation.y=Math.PI/2-.35;
  const corpo=grupo(0,0,0,diego);
  osso([-.11,.1,0],[.11,.1,0],.13,mat.calca,corpo);
  [-.1,.1].forEach(x=>{osso([x,.1,.02],[x,.12,.44],.085,mat.calca,corpo);osso([x,.12,.46],[x,-.36,.5],.07,mat.calca,corpo);
    caixa(.11,.08,.27,mat.tenis,x,-.41,.56,corpo)});
  const tronco=grupo(0,.16,0,corpo);
  const torso=osso([0,.08,-.02],[0,.5,.06],.18,mat.camiseta,tronco);torso.scale.set(1.12,1,.8);
  const cab=grupo(0,.66,.1,tronco);cab.rotation.x=.38;
  osso([0,-.06,0],[0,.04,0],.055,mat.pele,cab);
  esfera(.115,mat.pele,0,.14,.02,cab,[.92,1.05,1]);
  const cabelo=add(new T.SphereGeometry(.122,20,12,0,Math.PI*2,0,Math.PI*.55),mat.cabelo,0,.15,0,cab);cabelo.scale.set(.95,1.05,1.05);cabelo.rotation.x=-.25;
  [-.04,.04].forEach(x=>esfera(.012,mat.olho,x,.15,.12,cab));
  const maos=[];
  [-1,1].forEach(s=>{osso([s*.2,.46,.02],[s*.2,.2,.2],.058,mat.camiseta,tronco);osso([s*.2,.2,.2],[s*.11,.12,.42],.045,mat.pele,tronco);
    maos.push(esfera(.042,mat.pele,s*.1,.11,.44,tronco,[1,.7,1.2]))});
  const lap=grupo(0,.26,.38,corpo);caixa(.36,.022,.25,mat.aco,0,0,0,lap);
  const tamp=grupo(0,.01,-.12,lap);tamp.rotation.x=-.32;caixa(.36,.24,.012,mat.aco,0,.12,0,tamp);
  const scrL=tela(128,88,(g,t)=>{g.fillStyle="#0f1016";g.fillRect(0,0,128,88);g.fillStyle="#7C98FF";g.fillRect(10,10,40,6);
    const k=(Math.sin(t*1.3)+1)/2;g.fillStyle=k>.5?"#7C98FF":"#333847";g.beginPath();g.roundRect(12,28,26,14,7);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(19+k*12,35,5,0,7);g.fill();
    g.fillStyle="#333847";g.fillRect(50,34,64,3);g.fillStyle="#E8E8EC";g.fillRect(50,34,64*(.3+.6*(Math.sin(t*.9)+1)/2),3);
    for(let i=0;i<3;i++){g.fillStyle="#262a36";g.fillRect(12+i*38,54,32,24)}g.fillStyle="#F5C518";g.fillRect(12+(Math.floor(t)%3)*38,54,32,24)});
  const sl=add(new T.PlaneGeometry(.33,.21),matTela(scrL,1.4),0,.12,.008,tamp);semAresta.add(sl);
  const luzLap=new T.PointLight("#9fb2ff",.9,1.4,2);luzLap.position.set(0,.3,.28);diego.add(luzLap);

  /* Amora: cachorra preta de pelo curto, deitada, com a coleira amarela (de frente para +z antes de girar) */
  const amora=alvo(grupo(-1.75,0,1.95),"Amora","Clique para fazer carinho",null);amora.rotation.y=Math.PI/2-.55;
  const barriga=grupo(0,0,0,amora);
  const bod=osso([0,.17,-.36],[0,.2,.18],.165,mat.pelo,barriga);bod.scale.set(1.05,.92,1);
  esfera(.15,mat.pelo,0,.25,.24,barriga,[1,1.05,1]);
  [-1,1].forEach(s=>{esfera(.11,mat.pelo,s*.13,.14,-.3,barriga,[.7,1,1.25]);osso([s*.13,.06,-.22],[s*.12,.035,.02],.04,mat.pelo,barriga);
    osso([s*.085,.1,.28],[s*.085,.045,.62],.043,mat.pelo,barriga);esfera(.048,mat.pelo,s*.085,.04,.65,barriga,[1,.65,1.25])});
  const pesc=grupo(0,.34,.36,amora);
  osso([0,-.06,-.04],[0,.06,.04],.085,mat.pelo,pesc);
  const col=add(new T.TorusGeometry(.088,.022,10,28),mat.coleira,0,-.02,0,pesc);col.rotation.x=Math.PI/2-.5;
  esfera(.024,new T.MeshStandardMaterial({color:"#d9b54a",metalness:.8,roughness:.3}),0,-.1,.08,pesc,[1,1,.35]);
  const cabA=grupo(0,.1,.06,pesc);
  esfera(.115,mat.pelo,0,.04,0,cabA,[.95,.9,1.05]);
  osso([0,.0,.08],[0,-.02,.2],.055,mat.pelo,cabA);esfera(.03,mat.focinho,0,-.01,.255,cabA);
  [-.045,.045].forEach(x=>esfera(.016,mat.olho,x,.07,.1,cabA));
  const orelhas=[-1,1].map(s=>{const o=grupo(s*.075,.12,-.02,cabA);const e=add(new T.ConeGeometry(.045,.12,12),mat.pelo,0,-.03,0,o);e.scale.set(1,1,.45);o.rotation.z=s*2.55;o.rotation.x=-.15;return o});
  const rabo=grupo(0,.17,-.5,amora);const r1=grupo(0,0,0,rabo);osso([0,0,0],[0,-.08,-.2],.03,mat.pelo,r1);const r2=grupo(0,-.08,-.2,r1);osso([0,0,0],[.04,-.06,-.18],.024,mat.pelo,r2);

  /* Luz: hemisfério baixo, LED quente da estante, janela fria com sombra, manchas de sol no chão */
  cena.add(new T.HemisphereLight("#667","#120c08",.7));
  [[-6.1,2.2,-2.6],[-6.1,3.8,.6],[-6.1,5.6,-1.8],[-6.1,1.9,2.6]].forEach(p=>{const l=new T.PointLight("#ffa154",7,6.5,2);l.position.set(...p);cena.add(l)});
  const sol=new T.SpotLight("#cfd8ff",160,30,.42,.6,1.6);sol.position.set(5,9,7);sol.target.position.set(-2.2,0,1.2);sol.castShadow=true;
  sol.shadow.mapSize.set(1024,1024);sol.shadow.bias=-.0004;sol.shadow.radius=4;cena.add(sol,sol.target);
  const mancha=document.createElement("canvas");mancha.width=mancha.height=128;{const g=mancha.getContext("2d"),gr=g.createLinearGradient(0,0,128,0);
    gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(.2,"rgba(255,255,255,1)");gr.addColorStop(.8,"rgba(255,255,255,1)");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(0,8,128,112)}
  const mtM=new T.MeshBasicMaterial({map:new T.CanvasTexture(mancha),transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,color:"#ffe9cf"});
  [[.2,1.2],[1.6,2.4],[3.1,1.6]].forEach(([x,z],i)=>{const m=add(new T.PlaneGeometry(1.1,1.5),mtM,x,.012,z);m.rotation.set(-Math.PI/2,0,.5);m.castShadow=m.receiveShadow=false;semAresta.add(m)});
  /* Poeira flutuando no feixe de luz */
  const nP=260,pp=new Float32Array(nP*3);for(let i=0;i<nP;i++){pp[i*3]=-1.5+Math.random()*5;pp[i*3+1]=Math.random()*4;pp[i*3+2]=-.5+Math.random()*3.5}
  const pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(pp,3));
  const poeira=new T.Points(pg,new T.PointsMaterial({color:"#fff3e0",size:.014,transparent:true,opacity:.4,depthWrite:false}));cena.add(poeira);semAresta.add(poeira);

  /* Arestas para o modo Máquina */
  cena.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||semAresta.has(o)||o.geometry.type==="PlaneGeometry"&&o.material===mat.parede)return;
    const ls=new T.LineSegments(new T.EdgesGeometry(o.geometry,26),mat.linha);ls.layers.set(1);o.add(ls)});
  /* Paredes e chão no modo Máquina: só o contorno da sala */
  [[-7,0,-5,7.5,0,-5],[-7,0,-5,-7,0,5.5],[-7,0,-5,-7,7.6,-5],[7.5,0,-5,7.5,7.6,-5],[-7,7.6,-5,7.5,7.6,-5]].forEach(a=>linhasExtras.push(...a));
  {const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(linhasExtras,3));const ls=new T.LineSegments(g,mat.linha);ls.layers.set(1);cena.add(ls)}

  /* Animação: respiração, digitação, olhar, rabo e orelhas da Amora, telas e poeira */
  let carinho=-9,olharAmora=0;
  function anima(t,dt,st){
    const resp=Math.sin(t*1.9);tronco.scale.y=1+resp*.008;tronco.position.y=.16+resp*.002;
    cab.rotation.x=.38+Math.sin(t*.5)*.03-(st.mx!=null?.12:0);cab.rotation.y=st.mx!=null?st.mx*.35:Math.sin(t*.3)*.06;
    maos.forEach((m,i)=>m.position.y=.11+Math.max(0,Math.sin(t*14+i*2.1))*.012*(Math.sin(t*.7)>-.3?1:0));
    const rb=Math.sin(t*2.2)*.012;barriga.scale.y=1+rb;
    const anim=t-carinho<2.5;const alvoOlhar=anim?.5:(st.perto?(st.mx||0)*.6:Math.sin(t*.23)*.25);olharAmora+=(alvoOlhar-olharAmora)*Math.min(1,dt*3);
    pesc.rotation.y=olharAmora;pesc.rotation.x=anim?-.25:Math.sin(t*.4)*.05;
    rabo.rotation.y=Math.sin(t*(anim?16:3))*(anim?.75:.18);r1.rotation.x=anim?-.4:0;
    orelhas.forEach((o,i)=>o.rotation.x=-.2+(Math.sin(t*.9+i)>0.97?.35:0)+(anim?-.3:0));
    for(let i=0;i<nP;i++){pp[i*3+1]+=dt*.04*(1+i%3);pp[i*3]+=Math.sin(t*.3+i)*dt*.02;if(pp[i*3+1]>5)pp[i*3+1]=0}pg.attributes.position.needsUpdate=true;
    if(st.quadro%2===0)telas.forEach(tl=>{if(tl.estatica)return;tl.desenha(tl.g,t);tl.tx.needsUpdate=true});
    luzTV.intensity=4.2+Math.sin(t*7.3)*.5+Math.sin(t*17.1)*.3;
  }
  return{cena,alvos,anima,afagar:t=>{carinho=t}};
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
