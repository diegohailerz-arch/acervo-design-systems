/* ---------- Estúdio 3D: cenário (o que dá clima à sala e não leva a nenhuma seção) ----------
   Cones de luz sob as lâmpadas, tapete, cartazes na parede do mezanino, plantas, poltrona com luminária de piso,
   fita de LED na borda do mezanino e mesa com monitor lá em cima. Nada aqui é clicável.
   Cada entrada recebe o kit de estudio-modelos.js e pode devolver uma função de animação (t, dt, estado). */
(()=>{
const pintar=(T,w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return tx};

window.acervoEstudioCenario=[
/* Cones de luz: a poeira no ar acende embaixo das duas lâmpadas que aparecem no quadro (some nas bordas e perto do chão).
   Só a face da frente, para não pintar o mesmo pixel duas vezes. Camada 2: fica fora do modo Máquina */
K=>{const{T,add,semAresta}=K;
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{cor:{value:new T.Color("#ffd9a8")}},
    vertexShader:`varying vec3 vN,vV;varying float vY;void main(){vY=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`precision highp float;varying vec3 vN,vV;varying float vY;uniform vec3 cor;void main(){float f=pow(abs(dot(normalize(vN),normalize(vV))),2.4);gl_FragColor=vec4(cor,f*vY*vY*.22);}`});
  K.lampadas.slice(0,2).forEach(([x,z])=>{const c=add(new T.CylinderGeometry(.14,1.6,5.5,40,1,true),m,x,2.83,z);c.castShadow=c.receiveShadow=false;c.layers.set(2);semAresta.add(c)})},

/* Tapete com borda creme e grade de pontos amarelos, entre a arquibancada e a poltrona */
K=>{const{T,M,add}=K;
  const tx=pintar(T,512,360,(g,w,h)=>{g.fillStyle="#1d1f2b";g.fillRect(0,0,w,h);
    for(let i=0;i<5000;i++){const v=Math.random()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},.04)`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}
    g.strokeStyle="#e9e2d0";g.lineWidth=6;g.strokeRect(18,18,w-36,h-36);g.lineWidth=2;g.strokeRect(32,32,w-64,h-64);
    g.fillStyle="#F5C518";for(let y=58;y<h-48;y+=24)for(let x=58;x<w-48;x+=24)g.fillRect(x,y,4,4)});
  const m=M("#8a8a8a",{r:1});m.map=tx;const t=add(new T.PlaneGeometry(4.4,3.1),m,-.5,.012,1.75);t.rotation.x=-Math.PI/2;t.rotation.z=.06;t.castShadow=false},

/* Cartazes na parede do mezanino: espécime de tipo, paleta com as cores dos sistemas e grade de 8 pt */
K=>{const{T,M,add,caixa,mat,semAresta}=K;const cores=(typeof SYS!=="undefined"?SYS:[]).map(s=>s.cor).filter(Boolean);
  const artes=[(g,w,h)=>{g.fillStyle="#efe9da";g.fillRect(0,0,w,h);g.fillStyle="#141414";g.font="700 180px Geist, sans-serif";g.fillText("Aa",20,200);g.fillRect(24,240,w-48,3);
      g.font="500 15px 'Geist Mono', monospace";["Display 700","Texto 400","Mono 500"].forEach((s,i)=>g.fillText(s,24,276+i*24))},
    (g,w,h)=>{g.fillStyle="#0d0d10";g.fillRect(0,0,w,h);for(let r=0;r<6;r++)for(let c=0;c<4;c++){g.fillStyle=cores[(r*4+c)*5%Math.max(1,cores.length)]||"#7C98FF";g.fillRect(22+c*55,18+r*55,47,47)}},
    (g,w,h)=>{g.fillStyle="#F5C518";g.fillRect(0,0,w,h);g.strokeStyle="rgba(20,20,20,.3)";g.lineWidth=1;g.beginPath();for(let x=16;x<w;x+=16){g.moveTo(x,0);g.lineTo(x,h)}for(let y=16;y<h;y+=16){g.moveTo(0,y);g.lineTo(w,y)}g.stroke();
      g.fillStyle="#141414";g.beginPath();g.arc(w/2,h*.4,72,0,7);g.fill();g.font="700 44px Geist, sans-serif";g.fillText("8pt",24,h-28)}];
  artes.forEach((f,i)=>{const tx=pintar(T,256,360,f),m=M("#ffffff",{r:.8});m.map=tx;m.emissive.set("#ffffff");m.emissiveMap=tx;m.emissiveIntensity=.3;
    const x=3.3+i*1.05;caixa(1.04,1.44,.04,mat.plastico,x,5.05,-4.96);const p=add(new T.PlaneGeometry(.96,1.36),m,x,5.05,-4.935);p.castShadow=false;semAresta.add(p)})},

/* Plantas: vaso claro e folhas largas em hastes inclinadas (embaixo da escada e no mezanino) */
K=>{const{T,M,add,grupo,esfera}=K;const vaso=M("#d8d2c4",{r:.7}),terra=M("#2a1d14",{r:1}),folhas=["#2f6b3f","#3a7d49","#285c38"].map(c=>M(c,{r:.55}));
  const planta=(x,y,z,s,n)=>{const g=grupo(x,y,z);g.scale.setScalar(s);add(new T.CylinderGeometry(.2,.15,.36,20),vaso,0,.18,0,g);add(new T.CylinderGeometry(.185,.185,.02,20),terra,0,.36,0,g);
    for(let i=0;i<n;i++){const p=grupo(0,.36,0,g);p.rotation.y=i*2.4;const alt=.35+((i*37)%10)/10*.7,q=grupo(0,0,0,p);q.rotation.z=-(.3+((i*53)%10)/10*.7);
      add(new T.CylinderGeometry(.007,.011,alt,6),folhas[2],0,alt/2,0,q);const f=esfera(.2,folhas[i%3],0,alt+.15,0,q,[.62,1,.07]);f.rotation.set(0,.3,-.5)}};
  planta(-3.95,0,-3.45,1.25,11);planta(6.05,3.31,-3.1,1.1,9)},

/* Canto de leitura: poltrona de veludo azul virada para a arquibancada e luminária de piso acesa.
   A luminária não é uma luz de verdade (cada luz custa em todos os pixels): a cúpula brilha e uma mancha quente pintada no chão faz o resto */
K=>{const{T,M,add,caixa,grupo,esfera,mat,cena}=K;
  const veludo=new T.MeshPhysicalMaterial({color:"#2d3fae",roughness:.8,sheen:1,sheenRoughness:.45,sheenColor:new T.Color("#9fb0ff")});
  const p=grupo(3.15,0,.55);p.rotation.y=-Math.PI/2+.35;
  caixa(.72,.2,.7,veludo,0,.36,0,p);caixa(.72,.56,.16,veludo,0,.68,-.3,p).rotation.x=-.15;[-.38,.38].forEach(x=>caixa(.12,.34,.7,veludo,x,.5,0,p));
  esfera(.3,veludo,0,.47,.03,p,[1.08,.24,1.02]);[[-.3,-.28],[.3,-.28],[-.3,.28],[.3,.28]].forEach(([x,z])=>add(new T.CylinderGeometry(.018,.014,.26,8),mat.aco,x,.13,z,p));
  const l=grupo(3.65,0,-.3);add(new T.CylinderGeometry(.16,.17,.03,24),mat.aco,0,.015,0,l);add(new T.CylinderGeometry(.012,.012,1.5,8),mat.aco,0,.78,0,l);
  const cup=new T.MeshBasicMaterial({color:new T.Color("#ffd29a").multiplyScalar(1.7),side:T.DoubleSide});K.semAresta.add(add(new T.CylinderGeometry(.12,.2,.26,28,1,true),cup,0,1.62,0,l));
  const halo=new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:new T.Color("#ffb776").multiplyScalar(.2),map:pintar(T,128,128,(g,w)=>{const gr=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);gr.addColorStop(0,"#fff");gr.addColorStop(.35,"rgba(255,255,255,.4)");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(0,0,w,w)})});
  const h=add(new T.PlaneGeometry(3.4,3.4),halo,3.6,.02,-.1);h.rotation.x=-Math.PI/2;h.castShadow=h.receiveShadow=false;h.layers.set(2);K.semAresta.add(h)},

/* Sombras de contato: manchas escuras pintadas embaixo de cada móvel, para nada parecer flutuar. Uma textura e um material só (viram um desenho) */
K=>{const{T,add,semAresta}=K;
  const m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,color:"#000",opacity:.62,map:pintar(T,64,64,(g,w)=>{const gr=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);gr.addColorStop(0,"#fff");gr.addColorStop(.55,"rgba(255,255,255,.55)");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(0,0,w,w)})});
  [[3.15,.55,1.5,1.5],[.15,-1.75,2.5,1.5],[-2.35,-2.55,1.5,1.5],[-5.75,-4.4,2,1.2],[-3.95,-3.45,1,1],[3.1,-4,3.9,1.5],[3.65,-.3,.7,.7]].forEach(([x,z,w,d])=>{
    const p=add(new T.PlaneGeometry(w,d),m,x,.016,z);p.rotation.x=-Math.PI/2;p.castShadow=p.receiveShadow=false;p.layers.set(2);semAresta.add(p)})},

/* Mezanino: fita de LED na borda (acende o que está embaixo) e mesa com monitor */
K=>{const{T,add,caixa,mat,semAresta}=K;const led=caixa(8.2,.02,.02,mat.led,3.1,3.075,-2.5);led.castShadow=false;semAresta.add(led);
  caixa(1.5,.05,.7,mat.madeira,4.2,4.05,-4.3);[-.7,.7].forEach(x=>caixa(.05,.74,.6,mat.aco,4.2+x,3.68,-4.3));
  caixa(.74,.46,.03,mat.plastico,4.2,4.42,-4.45);caixa(.04,.14,.04,mat.aco,4.2,4.14,-4.45);
  const tx=pintar(T,256,160,(g,w,h)=>{g.fillStyle="#0e1018";g.fillRect(0,0,w,h);g.fillStyle="#1b1e2c";g.fillRect(0,0,56,h);
    ["#F5C518","#7C98FF","#D946EF","#4FC98A"].forEach((c,i)=>{g.fillStyle=c;g.fillRect(72+i*44,20,36,36)});
    g.fillStyle="#e8e8ec";for(let i=0;i<5;i++)g.fillRect(72,76+i*15,150-i*22,6);g.fillStyle="#7C98FF";for(let i=0;i<6;i++)g.fillRect(10,16+i*18,36,8)});
  const m=new T.MeshBasicMaterial({map:tx});m.color.setScalar(1.5);semAresta.add(add(new T.PlaneGeometry(.7,.42),m,4.2,4.42,-4.433))}
];
})();
