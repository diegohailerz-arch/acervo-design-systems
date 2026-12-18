/* ---------- Atos do campo de pixels (fundo do hero) ----------
   Cada ato pinta a grade com uma homenagem a uma obra de referência. campo.js chama, para cada ato:
   - quadro(e, dt): uma vez por quadro (pré-cálculo, buffers próprios)
   - cel(e, x, y, c, r, o): para cada ponto da grade; escreve em o.i (0 a 1), o.c (cor), o.dx/o.dy (deslocamento em px)
   - livres(e, poe): opcional, desenha quadradinhos fora da grade com poe(cor, opacidade, x, y, tamanho)
   e = {t, tl (tempo dentro do ato), W, H, G, cols, rows, ox, oy, mouse}. Cores: 0 texto, 1 Diego (accent), 2 Lais, 3 ok, 4 âmbar */
(()=>{
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const hash=(a,b)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const sat=x=>x<0?0:x>1?1:x;

/* 1. Toro em 1 bit com pontilhado ordenado de Bayer, como as telas do Obra Dinn; a luz segue o ponteiro */
const toro={nome:"Toro pontilhado",ref:"Lucas Pope, Return of the Obra Dinn (2018)",
  quadro(e){
    /* Dois toros nas laterais, girando em sentidos opostos; em tela estreita, um só no meio */
    const estreita=e.W<760,esc=estreita?e.W*.3:Math.min(e.W*.125,e.H*.27);
    this.ts=(estreita?[[e.W/2,e.H*.55,1]]:[[e.W*.135,e.H*.46,1],[e.W*.865,e.H*.46,-1]]).map(([cx,cy,sg])=>{
      const a=sg*e.t*.5,b=.55+Math.sin(e.t*.27)*.55*sg,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      const m=[ca,0,sa, sb*sa,cb,-sb*ca, -cb*sa,sb,cb*ca],rot=(x,y,z)=>[m[0]*x+m[1]*y+m[2]*z,m[3]*x+m[4]*y+m[5]*z,m[6]*x+m[7]*y+m[8]*z];
      let lx,ly;if(e.mouse){lx=(e.mouse.x-cx)/esc;ly=-(e.mouse.y-cy)/esc}else{lx=Math.cos(e.t*.5)*1.3*sg;ly=.9}
      const n=Math.hypot(lx,ly,-1.3);return{cx,cy,esc,rot,L:rot(lx/n,ly/n,-1.3/n),D:rot(0,0,1)}});
  },
  cel(e,x,y,c,r,o){o.i=0},
  /* Grade própria de 8 px dentro da caixa de cada toro, mais fina que a do campo */
  livres(e,poe){const P=8,o={};
    for(const T of this.ts){const R=T.esc*1.48;
      for(let y=Math.floor((T.cy-R)/P)*P;y<=T.cy+R;y+=P)for(let x=Math.floor((T.cx-R)/P)*P;x<=T.cx+R;x+=P){
        const c=x/P|0,r=y/P|0;if(this.um(T,x,y,c,r,o))poe(o.c,o.i>.5?1:.35,x,y,o.i>.5?6:1.6)}}},
  um(T,x,y,c,r,o){
    const u=(x-T.cx)/T.esc,v=-(y-T.cy)/T.esc;if(u*u+v*v>2.2)return false;
    const[px0,py0,pz0]=T.rot(u,v,-3),[dx,dy,dz]=T.D;let s=1.4;
    for(let k=0;k<44;k++){const px=px0+dx*s,py=py0+dy*s,pz=pz0+dz*s,q=Math.sqrt(px*px+pz*pz)-1,d=Math.sqrt(q*q+py*py)-.42;
      if(d<.004){const kk=Math.sqrt(px*px+pz*pz)||1,nx=px-px/kk,nz=pz-pz/kk,nl=Math.sqrt(nx*nx+py*py+nz*nz)||1;
        const dif=Math.max(0,(nx*T.L[0]+py*T.L[1]+nz*T.L[2])/nl),I=.16+.84*dif**.8;
        const on=I>(BAYER[(c&3)+(r&3)*4]+.5)/16;o.i=on?1:.12;o.c=I>.8?0:1;return true}
      s+=d;if(s>4.6)return false}
    return false}};

/* 2. Movimento diferencial de John Whitney: o ponto i gira i vezes mais rápido; a simetria passa de 7 para 5 pontas */
const harmonia={nome:"Harmonia",ref:"John Whitney, Permutations (1968)",
  /* Os pontos ficam fora da grade (livres) e deixam um rastro curto dos últimos quadros */
  quadro(e){
    const N=72,estreita=e.W<760,R=estreita?e.W*.42:Math.min(e.W*.15,e.H*.34),fase=2*Math.PI*(1/7+(1/5-1/7)*Math.min(1,e.tl/9)),giro=e.t*.12;
    const cs=estreita?[[e.W/2,e.H*.56,1]]:[[e.W*.16,e.H*.44,1],[e.W*.84,e.H*.44,-1]],pts=[];
    for(const[cx,cy,sg]of cs)for(let i=0;i<N;i++){
      const ang=sg*((i+1)*fase*Math.min(1,.35+e.tl/3)+giro),rad=R*(i+1)/N;
      pts.push(cx+Math.cos(ang)*rad,cy+Math.sin(ang)*rad,i<N/3?1:i<2*N/3?2:4)}
    this.h=this.h||[];if(this.h.length&&this.h[0].length!==pts.length)this.h.length=0;
    this.h.unshift(pts);if(this.h.length>16)this.h.pop();
  },
  cel(e,x,y,c,r,o){o.i=0},
  livres(e,poe){const K=this.h?this.h.length:0;
    for(let k=K-1;k>=0;k--){const p=this.h[k],a=(1-k/16)**1.6,s=k?3.2:5;
      for(let j=0;j<p.length;j+=3)poe(p[j+2],a,Math.round(p[j]),Math.round(p[j+1]),s)}}};

/* 3. Ondas de Bridget Riley: listras que se curvam viram pontos maiores e menores (meio-tom); o ponteiro aumenta a curva */
const corrente={nome:"Corrente",ref:"Bridget Riley, Current (1964)",
  cel(e,x,y,c,r,o){
    let amp=22+14*Math.sin(e.t*.6);if(e.mouse){const d=Math.hypot(x-e.mouse.x,y-e.mouse.y);amp+=40*Math.max(0,1-d/260)}
    const yy=y+amp*Math.sin(x*.016+e.t*1.05+y*.003),s=.5+.5*Math.sin(yy*.2);
    o.i=s*s*.78;o.c=0}};

/* 4. Quadrados concêntricos de Vera Molnar com desordem que respira; um quadrado em cor, o "1% de desordem" */
const desordem={nome:"Desordem",ref:"Vera Molnar, (Dés)Ordres (1974)",
  cel(e,x,y,c,r,o){
    const T=7,tc=Math.floor(c/T),tr=Math.floor(r/T),lc=c%T-3,lr=r%T-3,k=Math.max(Math.abs(lc),Math.abs(lr));
    o.i=0;if(k<1||hash(tc*7+k,tr)<.16)return;
    let D=.2+.8*(.5+.5*Math.sin(e.t*.7+tc*.6+tr*.9));
    if(e.mouse){const d=Math.hypot(x-e.mouse.x,y-e.mouse.y);D+=1.6*Math.max(0,1-d/220)}
    const h1=hash(tc*13+k,tr),h2=hash(tc,tr*17+k);
    o.dx=Math.sin(e.t*.9+h1*6.28)*e.G*.55*D;o.dy=Math.cos(e.t*.8+h2*6.28)*e.G*.55*D;
    o.i=.42+.1*k;o.c=hash(tc,tr)<.06?1:0}};

/* 5. Código de barras de Ryoji Ikeda: colunas binárias que rolam em velocidades diferentes e uma linha que varre */
const dados={nome:"Dados",ref:"Ryoji Ikeda, test pattern (2008)",
  cel(e,x,y,c,r,o){
    o.i=0;if(hash(c,4)<.22)return;
    const sp=hash(c,2)>.35?(hash(c,1)-.5)*28:0,L=1+Math.floor(hash(c,3)*5),idx=Math.floor((r+e.t*sp)/L);
    const varre=Math.abs(r-(e.tl*7%e.rows))<.6;
    if(varre){o.i=1;o.c=1;return}
    o.i=hash(c*31+idx,7)>.5?.86:0;o.c=0}};

window.acervoAtos=[toro,harmonia,corrente,desordem,dados];
})();
