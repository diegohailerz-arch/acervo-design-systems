/* ---------- Estúdio 3D: pós-processamento (a "câmera" da cena) ----------
   Recebe a cena em duas versões (A = Humano em HDR, B = Máquina em arestas) e monta o quadro final:
   1. Brilho (bloom): separa o que passa do limiar (lâmpadas, telas, neon, LED), reduz para 1/4 e 1/8 e borra em dois raios.
   2. Lente: leve separação de cor nas bordas, tom de filme (ACES), sombras frias e luzes quentes, grão fino e vinheta.
   3. Varredura diagonal entre Humano e Máquina, pixelização da entrada e pó de pixels nas sombras.
   API: window.acervoEstudioPos.criar(T, renderer) -> {A, B, U, medir(w, h), brilho(), final(), descartar()} */
(()=>{
const VERT=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const CLARO=`precision highp float;varying vec2 vUv;uniform sampler2D tx;uniform vec2 px;uniform float lim;
void main(){vec3 c=vec3(0.);
  for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;vec3 s=texture2D(tx,vUv+o).rgb;float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(lim,lim+.7,l);}
  gl_FragColor=vec4(min(c*.25,vec3(10.)),1.);}`;
/* Gaussiana de 9 amostras feita com 5 leituras (aproveita o filtro linear da textura) */
const BORRA=`precision highp float;varying vec2 vUv;uniform sampler2D tx;uniform vec2 dir;
void main(){vec3 c=texture2D(tx,vUv).rgb*.227;
  c+=(texture2D(tx,vUv+dir*1.385).rgb+texture2D(tx,vUv-dir*1.385).rgb)*.316;
  c+=(texture2D(tx,vUv+dir*3.231).rgb+texture2D(tx,vUv-dir*3.231).rgb)*.0703;
  gl_FragColor=vec4(c,1.);}`;
const FINAL=`precision highp float;varying vec2 vUv;
uniform sampler2D tA,tB,tG1,tG2;uniform vec2 res;uniform float t,pix,frente,de,para,expo,po,brilho;uniform vec3 corFaixa;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
  vec2 px=gl_FragCoord.xy,uv=vUv;
  if(pix>1.){uv=(floor(px/pix)*pix+pix*.5)/res;}
  float d=uv.x*.78+(1.-uv.y)*.22,m=smoothstep(frente-.015,frente+.015,d);
  float maq=mix(para,de,m);
  vec2 q=uv-.5,ca=q*dot(q,q)*.006;
  vec3 hdr=vec3(texture2D(tA,uv+ca).r,texture2D(tA,uv).g,texture2D(tA,uv-ca).b);
  hdr+=(texture2D(tG1,uv).rgb*.55+texture2D(tG2,uv).rgb*.9)*brilho;
  vec3 a=pow(aces(hdr*expo),vec3(1./2.2));
  float la=dot(a,vec3(.299,.587,.114));
  a=mix(vec3(la),a,1.1);a+=vec3(-.006,.002,.016)*(1.-la)*(1.-la);a*=mix(vec3(1.),vec3(1.03,1.,.96),la);
  vec3 c=mix(a,texture2D(tB,uv).rgb,maq);
  /* Pó de pixels: nuvens em blocos que derivam devagar nas sombras, só no modo Máquina (no Humano parecia sujeira) */
  vec2 b=floor(px/11.);float n=rn(b*.075+vec2(t*.035,t*.018))*.7+rn(b*.21-vec2(t*.05,0.))*.3;
  float l=dot(c,vec3(.299,.587,.114));float dz=step(.6,n)*floor(h(b+floor(t*5.))*4.)/4.*(.2*maq)*pow(1.-l,3.)*po;
  c+=vec3(dz);
  /* Faixa da varredura: blocos acesos na fronteira entre os dois mundos */
  float f=1.-smoothstep(0.,.03,abs(d-frente));c+=corFaixa*f*step(.45,h(b+floor(t*20.)))*.9;
  c+=(h(px+fract(t)*317.)-.5)*.026*(1.-.6*maq);
  float v=length(vUv-.5)*1.25;c*=1.-.4*v*v;
  gl_FragColor=vec4(c,1.);}`;

function criar(T,ren){
  const rt=(s,d)=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:s,depthBuffer:d});
  const A=rt(2,true),B=rt(2,true),g=[0,1,2,3].map(()=>rt(0,false));
  const mk=(f,u)=>new T.ShaderMaterial({vertexShader:VERT,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
  const mClaro=mk(CLARO,{tx:{value:A.texture},px:{value:new T.Vector2()},lim:{value:1.2}});
  const mBorra=mk(BORRA,{tx:{value:null},dir:{value:new T.Vector2()}});
  const mFinal=mk(FINAL,{tA:{value:A.texture},tB:{value:B.texture},tG1:{value:g[0].texture},tG2:{value:g[3].texture},res:{value:new T.Vector2(1,1)},
    t:{value:0},pix:{value:26},frente:{value:-.1},de:{value:1},para:{value:1},expo:{value:1.3},po:{value:.5},brilho:{value:1},corFaixa:{value:new T.Color("#F5C518")}});
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),mFinal),cena=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1);cena.add(quad);
  const passa=(m,dest)=>{quad.material=m;ren.setRenderTarget(dest);ren.render(cena,cam)};
  const borra=(de,para,dx,dy)=>{mBorra.uniforms.tx.value=de.texture;mBorra.uniforms.dir.value.set(dx/de.width,dy/de.height);passa(mBorra,para)};
  const n=(v,k)=>Math.max(1,v>>k);
  return{A,B,U:mFinal.uniforms,
    medir(W,H){A.setSize(W,H);B.setSize(W,H);g[0].setSize(n(W,2),n(H,2));g[1].setSize(n(W,2),n(H,2));g[2].setSize(n(W,3),n(H,3));g[3].setSize(n(W,3),n(H,3));
      mFinal.uniforms.res.value.set(W,H);mClaro.uniforms.px.value.set(1/W,1/H)},
    brilho(){passa(mClaro,g[0]);borra(g[0],g[1],1,0);borra(g[1],g[0],0,1);borra(g[0],g[2],2,0);borra(g[2],g[3],0,2);borra(g[3],g[2],2.5,0);borra(g[2],g[3],0,2.5)},
    final(){passa(mFinal,null)},
    descartar(){[A,B,...g].forEach(x=>x.dispose());[mClaro,mBorra,mFinal].forEach(x=>x.dispose());quad.geometry.dispose()}};
}
window.acervoEstudioPos={criar};
})();
