/* ---------- Estúdio 3D: móveis das seções principais (as da barra superior) ----------
   Cada entrada recebe o kit de estudio-modelos.js ({T, add, caixa, grupo, alvo, vivo, obj, ...}) e devolve a função de
   animação (t, dt, estado) ou nada. O grupo de cada móvel é um alvo com o nome da seção e a rota.
   Os modelos são os de poucos polígonos de estudio-objetos.js, postos na cena com K.obj(nome, x, y, z, giro, escala, pai).
   Planta: estante de livros (Sistemas, em estudio-modelos.js) e fichários na parede da esquerda, bancada no meio, bola na frente,
   TVs (Motion, em estudio-modelos.js) no fundo à direita e o outdoor em cima do mezanino. */
(()=>{
window.acervoEstudioMoveis=[
/* Diretórios: três fichários de aço lado a lado */
K=>{const g=K.alvo(K.grupo(-5.75,0,-4.5),"Diretórios","Fichários: guias, tokens e ferramentas","#diretorios");
  [-.54,0,.54].forEach(x=>K.obj("fichario",x,0,0,0,1,g))},

/* Componentes: bancada de oficina com o painel de ferramentas e as peças de interface acesas no tampo */
K=>{const g=K.alvo(K.grupo(.15,0,-1.75),"Componentes","Bancada: padrões de componente","#componentes");g.rotation.y=-.12;
  K.obj("bancada",0,0,0,0,1,g)},

/* Animações: bola que quica com achatamento e esticamento (os princípios da animação); a base do grupo fica no chão.
   Fica no tapete, à esquerda da linha entre a câmera e a bancada, para não cobrir a bancada de Componentes */
K=>{const{T,add,grupo,alvo}=K,g=alvo(grupo(.55,0,2.4),"Animações","Bola quicando: molas e princípios","#animacoes");
  const E=1.5,bola=K.vivo(K.obj("bola",0,0,0,0,E,g));K.bola=bola;bola.traverse(o=>{o.castShadow=false});
  /* Área de clique fixa e invisível em volta do caminho da bola: dá para clicar mesmo com ela no ar */
  const area=K.caixa(.9,1.9,.9,new T.MeshBasicMaterial({visible:false}),0,.95,0,g);area.castShadow=area.receiveShadow=false;
  const sombra=add(new T.CircleGeometry(.2,24),new T.MeshBasicMaterial({color:"#000",transparent:true,opacity:.45}),0,.006,0,g);sombra.rotation.x=-Math.PI/2;K.vivo(sombra);
  return t=>{const p=(t*1.15)%1,h=4*p*(1-p),ch=p<.06||p>.94,l=ch?1.18:1-h*.07;bola.position.y=h*1.05;bola.scale.set(E*l,E*(ch?.78:1+h*.1),E*l);bola.rotation.y=t*1.6;
    const s=.55+.45*(1-h);sombra.scale.setScalar(s);sombra.material.opacity=.15+.35*(1-h)}},

/* Launch videos: outdoor com o cartaz aceso, em cima do mezanino, à esquerda dos cartazes da parede */
K=>{const g=K.alvo(K.grupo(.9,3.31,-3.1),"Launch videos","Outdoor: vídeos de lançamento","#videos");
  K.obj("outdoor",0,0,0,0,.62,g)}
];
})();
