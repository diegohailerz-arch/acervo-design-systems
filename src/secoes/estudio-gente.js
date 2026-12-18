/* ---------- Estúdio 3D: Diego e Amora, a partir das fotos de referência ----------
   Diego: boné creme com aba, camiseta preta, calça cargo bege larga com bolsos, tênis cinza com sola clara, sorriso; sentado na
   arquibancada digitando no laptop; faz "hang loose" com as duas mãos quando o mouse passa por cima e de vez em quando sozinho.
   Amora: filhote preta de pelo curto, orelhas caídas, queixo claro, olhos castanhos, viseira xadrez roxa e creme, coleira amarela.
   Cada função recebe o kit de estudio-modelos.js e devolve {atualiza(t, dt, estado)}; a Amora também devolve afagar(t). */
(()=>{
const lerp=(a,b,k)=>a+(b-a)*k;

function diego(K){
  const{T,M,add,caixa,grupo,osso,esfera,alvo,tela,matTela,semAresta}=K;
  const pele=M("#c99670",{r:.58}),camis=M("#131316",{r:.95}),cargo=M("#c2ab80",{r:.95}),costura=M("#a8916a",{r:.95}),tenisM=M("#8b9097",{r:.7}),
    sola=M("#eeebe4",{r:.6}),bone=M("#ece4d1",{r:.85}),logo=M("#2b3552",{r:.6}),cabelo=M("#1a130f",{r:.85}),olho=M("#120c08",{r:.15}),dente=M("#f6f3ec",{r:.4});
  const g=alvo(grupo(-3.92,.9,1.25),"Diego","Oi! Quem faz o acervo","#sobre");g.rotation.y=Math.PI/2-.35;
  const corpo=grupo(0,0,0,g);
  /* Quadril e pernas abertas, como na foto, com bolsos cargo */
  osso([-.13,.1,0],[.13,.1,0],.145,cargo,corpo);
  [-1,1].forEach(s=>{osso([s*.12,.1,.02],[s*.18,.12,.44],.105,cargo,corpo);osso([s*.18,.12,.46],[s*.22,-.37,.53],.1,cargo,corpo);
    caixa(.05,.13,.15,costura,s*.27,.12,.27,corpo);
    const tn=grupo(s*.23,-.44,.6,corpo);caixa(.12,.075,.28,tenisM,0,0,0,tn);caixa(.13,.03,.29,sola,0,-.045,0,tn);caixa(.09,.03,.1,sola,0,.02,.06,tn)});
  const tronco=grupo(0,.16,0,corpo);
  const torso=osso([0,.08,-.02],[0,.5,.04],.19,camis,tronco);torso.scale.set(1.16,1,.82);
  /* Cabeça: rosto, cabelo curto na nuca, boné creme com aba e logo, olhos e sorriso */
  const cab=grupo(0,.66,.08,tronco);
  osso([0,-.07,0],[0,.03,0],.058,pele,cab);
  esfera(.11,pele,0,.13,.02,cab,[.9,1.06,.98]);
  [-1,1].forEach(s=>esfera(.026,pele,s*.1,.12,0,cab,[.5,1,.8]));
  add(new T.SphereGeometry(.116,20,12,0,Math.PI*2,Math.PI*.32,Math.PI*.3),cabelo,0,.13,-.012,cab);
  const copa=add(new T.SphereGeometry(.123,24,12,0,Math.PI*2,0,Math.PI*.5),bone,0,.168,0,cab);copa.scale.set(1,.88,1.06);
  const aba=add(new T.CylinderGeometry(.115,.115,.012,24,1,false,-Math.PI/2,Math.PI),bone,0,.172,.065,cab);aba.scale.set(.95,1,1.15);aba.rotation.x=.14;
  caixa(.055,.028,.006,logo,0,.215,.112,cab).rotation.x=-.45;
  [-1,1].forEach(s=>esfera(.011,olho,s*.037,.14,.098,cab));
  const sorriso=add(new T.TorusGeometry(.03,.007,6,14,Math.PI),dente,0,.088,.098,cab);sorriso.rotation.z=Math.PI;
  /* Braços em grupos (ombro e cotovelo) para misturar duas poses: digitando e "hang loose" */
  const bracos=[-1,1].map(s=>{const omb=grupo(s*.23,.45,.02,tronco);
    osso([0,0,0],[0,-.13,0],.068,camis,omb);osso([0,-.12,0],[0,-.27,0],.05,pele,omb);
    const cot=grupo(0,-.27,0,omb);osso([0,0,0],[0,-.23,0],.046,pele,cot);
    const mao=grupo(0,-.26,0,cot);esfera(.046,pele,0,0,0,mao,[1,1.1,.7]);
    osso([0,0,0],[-s*.075,-.02,0],.015,pele,mao);osso([s*.02,-.03,0],[s*.045,-.105,0],.013,pele,mao);
    omb.rotation.order="ZXY";cot.rotation.order="ZXY";return{s,omb,cot}});
  /* Laptop no colo, com a tela tocando um palco de componentes */
  const lap=grupo(0,.28,.37,corpo);caixa(.36,.022,.25,K.mat.aco,0,0,0,lap);
  const tamp=grupo(0,.01,-.12,lap);tamp.rotation.x=-.32;caixa(.36,.24,.012,K.mat.aco,0,.12,0,tamp);
  const scr=tela(128,88,(c,t)=>{c.fillStyle="#0f1016";c.fillRect(0,0,128,88);c.fillStyle="#7C98FF";c.fillRect(10,10,40,6);
    const k=(Math.sin(t*1.3)+1)/2;c.fillStyle=k>.5?"#7C98FF":"#333847";c.beginPath();c.roundRect(12,28,26,14,7);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(19+k*12,35,5,0,7);c.fill();
    c.fillStyle="#333847";c.fillRect(50,34,64,3);c.fillStyle="#E8E8EC";c.fillRect(50,34,64*(.3+.6*(Math.sin(t*.9)+1)/2),3);
    for(let i=0;i<3;i++){c.fillStyle="#262a36";c.fillRect(12+i*38,54,32,24)}c.fillStyle="#F5C518";c.fillRect(12+(Math.floor(t)%3)*38,54,32,24)});
  semAresta.add(add(new T.PlaneGeometry(.33,.21),matTela(scr,1.4),0,.12,.008,tamp));
  const luz=new T.PointLight("#9fb2ff",.9,1.4,2);luz.position.set(0,.3,.28);g.add(luz);
  let k=0;
  return{atualiza(t,dt,st){
    const resp=Math.sin(t*1.9);tronco.scale.y=1+resp*.008;
    const sozinho=t%14>11.5&&t%14<13.6,alvoK=st.foco==="Diego"||sozinho?1:0;k+=(alvoK-k)*Math.min(1,dt*6);
    bracos.forEach(({s,omb,cot},i)=>{omb.rotation.x=lerp(-.5,0,k);omb.rotation.z=s*lerp(.12,1.15,k);cot.rotation.x=lerp(-1.1,0,k);cot.rotation.z=s*lerp(0,1.65+Math.sin(t*9+i)*.12*k,k);
      cot.position.y=-.27+(k<.1?Math.max(0,Math.sin(t*14+i*2.1))*.012:0)});
    cab.rotation.x=lerp(.36+Math.sin(t*.5)*.03,-.08,k);cab.rotation.y=lerp(st.mx!=null?st.mx*.3:Math.sin(t*.3)*.06,-.45,k);
  }};
}

function amora(K){
  const{T,M,add,grupo,osso,esfera,alvo}=K;
  const pelo=M("#121214",{r:.55}),focinho=M("#0a0a0b",{r:.18}),creme=M("#d9ccb7",{r:.8}),olho=M("#3d2413",{r:.05}),brilho=new T.MeshBasicMaterial({color:"#ffffff"}),
    coleira=M("#F5C518",{r:.45,e:"#5a4300",ei:.4}),placa=new T.MeshStandardMaterial({color:"#cfd3d8",metalness:.9,roughness:.25});
  /* Viseira xadrez roxa e creme (textura de canvas) */
  const xc=document.createElement("canvas");xc.width=xc.height=64;{const c=xc.getContext("2d");for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?"#9a5cc6":"#ece3cf";c.fillRect(x*8,y*8,8,8)}}
  const xt=new T.CanvasTexture(xc);xt.colorSpace=T.SRGBColorSpace;xt.wrapS=xt.wrapT=T.RepeatWrapping;xt.repeat.set(3,1);
  const viseiraM=new T.MeshStandardMaterial({map:xt,roughness:.85,side:T.DoubleSide});
  const g=alvo(grupo(-1.75,0,1.95),"Amora","Clique para fazer carinho",null);g.rotation.y=Math.PI/2-.55;
  const corpo=grupo(0,0,0,g);
  const bod=osso([0,.15,-.3],[0,.18,.12],.15,pelo,corpo);bod.scale.set(1.05,.92,1);
  esfera(.14,pelo,0,.23,.2,corpo);
  [-1,1].forEach(s=>{esfera(.1,pelo,s*.12,.13,-.25,corpo,[.7,1,1.25]);osso([s*.12,.05,-.18],[s*.11,.035,.04],.038,pelo,corpo);
    osso([s*.08,.09,.25],[s*.08,.042,.56],.042,pelo,corpo);esfera(.047,pelo,s*.08,.038,.59,corpo,[1,.65,1.25])});
  const pesc=grupo(0,.32,.3,g);
  osso([0,-.06,-.04],[0,.06,.04],.085,pelo,pesc);
  const col=add(new T.TorusGeometry(.088,.022,10,28),coleira,0,-.02,0,pesc);col.rotation.x=Math.PI/2-.5;
  esfera(.022,placa,0,-.1,.08,pesc,[1,1,.35]);
  /* Cabeça de filhote: maior em relação ao corpo */
  const cab=grupo(0,.11,.06,pesc);
  esfera(.128,pelo,0,.04,0,cab,[.96,.92,1.04]);
  osso([0,0,.08],[0,-.03,.2],.06,pelo,cab);esfera(.034,focinho,0,-.022,.262,cab,[1.1,.85,1]);
  esfera(.045,creme,0,-.085,.15,cab,[1,.55,1.25]);
  [-1,1].forEach(s=>{esfera(.021,olho,s*.052,.06,.106,cab);esfera(.006,brilho,s*.052+.007,.068,.124,cab)});
  const orelhas=[-1,1].map(s=>{const o=grupo(s*.1,.1,-.01,cab);esfera(.075,pelo,s*.02,-.075,0,o,[.32,1,.72]);o.rotation.z=s*.22;return o});
  const band=add(new T.CylinderGeometry(.13,.132,.045,32,1,true),viseiraM,0,.1,-.005,cab);band.rotation.x=-.22;
  const aba=add(new T.CylinderGeometry(.2,.2,.012,32,1,false,-Math.PI/2,Math.PI),viseiraM,0,.118,.05,cab);aba.rotation.x=.12;aba.scale.set(.85,1,1);
  const rabo=grupo(0,.15,-.45,g);const r1=grupo(0,0,0,rabo);osso([0,0,0],[0,-.07,-.18],.028,pelo,r1);const r2=grupo(0,-.07,-.18,r1);osso([0,0,0],[.04,-.05,-.16],.022,pelo,r2);
  let carinho=-9,olhar=0;
  return{afagar:t=>{carinho=t},atualiza(t,dt,st){
    corpo.scale.y=1+Math.sin(t*2.4)*.012;
    const anim=t-carinho<2.5,alvoO=anim?.5:(st.foco==="Amora"?(st.mx||0)*.6:Math.sin(t*.23)*.25);olhar+=(alvoO-olhar)*Math.min(1,dt*3);
    pesc.rotation.y=olhar;pesc.rotation.x=anim?-.25:Math.sin(t*.4)*.05;cab.rotation.z=anim?Math.sin(t*6)*.12:Math.sin(t*.35)*.06;
    rabo.rotation.y=Math.sin(t*(anim?16:3))*(anim?.75:.2);r1.rotation.x=anim?-.4:0;
    orelhas.forEach((o,i)=>{const s=i?1:-1;o.rotation.z=s*(.22+(anim?.25+Math.sin(t*16)*.1:0)+(Math.sin(t*.9+i)>.97?.2:0))});
  }};
}
window.acervoEstudioGente={diego,amora};
})();
