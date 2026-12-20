/* ---------- Estúdio 3D: pós-processamento (a "câmera" da cena, com cara de PS2) ----------
   Recebe a cena em HDR e baixa resolução (448 linhas, sem suavização) e monta o quadro final na resolução da tela:
   1. Brilho (bloom): separa o que passa do limiar (lâmpadas, telas, neon, LED), reduz para 1/4 e 1/8 e borra em dois raios.
   2. Tom de filme (ACES), saturação e tinta do preset (estudio-ps2.js), grão fino e vinheta.
   3. Cor em 15 bits com pontilhado de Bayer na grade de baixa resolução, e a pixelização da entrada.
   API: window.acervoEstudioPos.criar(T, renderer, preset) -> {A, U, medir(w, h, wFinal, hFinal), brilho(), final(), descartar()} */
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
uniform sampler2D tA,tG1,tG2;uniform vec2 res,baixa;uniform float t,pix,expo,brilho,niv,sat,grao,vin;uniform vec3 tinta;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float b4(vec2 a){return b2(.5*a)*.25+b2(a);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
  vec2 px=gl_FragCoord.xy,uv=vUv;
  if(pix>1.){uv=(floor(px/pix)*pix+pix*.5)/res;}
  vec3 hdr=texture2D(tA,uv).rgb+(texture2D(tG1,uv).rgb*.55+texture2D(tG2,uv).rgb*.9)*brilho;
  vec3 c=pow(aces(hdr*expo),vec3(1./2.2));
  float la=dot(c,vec3(.299,.587,.114));
  c=mix(vec3(la),c,1.1*sat);c+=vec3(-.006,.002,.016)*(1.-la)*(1.-la);c*=mix(vec3(1.),vec3(1.03,1.,.96),la)*tinta;
  c+=(h(px+fract(t)*317.)-.5)*.026*grao;
  float v=length(vUv-.5)*1.25;c*=1.-.4*vin*v*v;
  /* 15 bits: cada canal em "niv" degraus, com o pontilhado preso à grade de baixa resolução */
  c=floor(max(c,0.)*niv+b4(floor(vUv*baixa)))/niv;
  gl_FragColor=vec4(c,1.);}`;

function criar(T,ren,P){
  const rt=d=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:0,depthBuffer:d});
  const A=rt(true),g=[0,1,2,3].map(()=>rt(false));
  const mk=(f,u)=>new T.ShaderMaterial({vertexShader:VERT,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
  const mClaro=mk(CLARO,{tx:{value:A.texture},px:{value:new T.Vector2()},lim:{value:1.2}});
  const mBorra=mk(BORRA,{tx:{value:null},dir:{value:new T.Vector2()}});
  const mFinal=mk(FINAL,{tA:{value:A.texture},tG1:{value:g[0].texture},tG2:{value:g[3].texture},res:{value:new T.Vector2(1,1)},baixa:{value:new T.Vector2(1,1)},
    t:{value:0},pix:{value:26},expo:{value:1.3},brilho:{value:1},niv:{value:31},sat:{value:1},grao:{value:1},vin:{value:1},tinta:{value:new T.Vector3(1,1,1)}});
  Object.entries(P.pos).forEach(([k,v])=>{const u=mFinal.uniforms[k];Array.isArray(v)?u.value.set(...v):u.value=v});
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),mFinal),cena=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1);cena.add(quad);
  const passa=(m,dest)=>{quad.material=m;ren.setRenderTarget(dest);ren.render(cena,cam)};
  const borra=(de,para,dx,dy)=>{mBorra.uniforms.tx.value=de.texture;mBorra.uniforms.dir.value.set(dx/de.width,dy/de.height);passa(mBorra,para)};
  const n=(v,k)=>Math.max(1,v>>k);
  return{A,U:mFinal.uniforms,
    /* W×H: a cena em baixa resolução; Wf×Hf: o quadro final, na resolução da tela */
    medir(W,H,Wf,Hf){A.setSize(W,H);g[0].setSize(n(W,2),n(H,2));g[1].setSize(n(W,2),n(H,2));g[2].setSize(n(W,3),n(H,3));g[3].setSize(n(W,3),n(H,3));
      mFinal.uniforms.res.value.set(Wf,Hf);mFinal.uniforms.baixa.value.set(W,H);mClaro.uniforms.px.value.set(1/W,1/H)},
    brilho(){passa(mClaro,g[0]);borra(g[0],g[1],1,0);borra(g[1],g[0],0,1);borra(g[0],g[2],2,0);borra(g[2],g[3],0,2);borra(g[3],g[2],2.5,0);borra(g[2],g[3],0,2.5)},
    final(){passa(mFinal,null)},
    descartar(){[A,...g].forEach(x=>x.dispose());[mClaro,mBorra,mFinal].forEach(x=>x.dispose());quad.geometry.dispose()}};
}
window.acervoEstudioPos={criar};
})();
