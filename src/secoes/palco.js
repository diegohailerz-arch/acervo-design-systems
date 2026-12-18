/* Palco da página inicial: dois cursores (Diego e Lais) usam os componentes de verdade, com molas.
   Diego: liga e desliga o switch, arrasta o slider, marca o checkbox e publica (spinner → Publicado, versão sobe).
   Lais: passa pelo card e pelos avatares. Um quadro de seleção estilo Figma segue o componente em foco. */
(()=>{
const espera=ms=>new Promise(r=>setTimeout(r,ms));

function palco(st){
  const $p=s=>st.querySelector(s), M=window.Mola;
  const el={btn:$p(".p-btn"),rot:$p(".pl-rot"),tip:$p(".p-tip"),tgl:$p(".p-tgl"),card:$p(".p-card"),sld:$p(".p-sld"),chk:$p(".p-chk"),av:$p(".p-av"),badge:$p(".p-badge"),ver:$p(".pl-ver"),
    sel:$p(".pl-sel"),tag:$p(".pl-tag"),diego:$p(".pl-diego"),lais:$p(".pl-lais")};
  let vivo=true, versao=[2,4,0];
  /* Posição em relação ao palco, somando os pais posicionados (o quadradinho do checkbox está dentro do .prim) */
  const caixa=e=>{let x=0,y=0,n=e;while(n&&n!==st){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{x,y,w:e.offsetWidth,h:e.offsetHeight}};
  const centro=(e,fx=.5,fy=.5)=>{const c=caixa(e);return[c.x+c.w*fx,c.y+c.h*fy]};

  /* Molas: cursores (soft, com leve atraso humano), quadro de seleção (settle), botão do switch (pop), slider (follow) */
  const cur=(x,y,p)=>({x:M.criar(x,p),y:M.criar(y,p)});
  const diego=cur(...centro(el.tgl,.2,2.2),"soft"), lais=cur(st.offsetWidth*.6,st.offsetHeight*.7,"trail");
  const s0=caixa(el.tgl), sel={x:M.criar(s0.x),y:M.criar(s0.y),w:M.criar(s0.w),h:M.criar(s0.h),a:M.criar(0,"fade")};
  const knob=M.criar(1,"pop"), sld=M.criar(.62,"follow"), aperto=M.criar(1,"pop");
  const molas=[diego.x,diego.y,lais.x,lais.y,sel.x,sel.y,sel.w,sel.h,sel.a,knob,sld,aperto];
  const pinta=()=>{
    el.diego.style.transform=`translate(${diego.x.x}px,${diego.y.x}px)`;
    el.lais.style.transform=`translate(${lais.x.x}px,${lais.y.x}px)`;
    el.sel.style.cssText=`transform:translate(${sel.x.x-6}px,${sel.y.x-6}px);width:${sel.w.x+12}px;height:${sel.h.x+12}px;opacity:${M.t.clamp(sel.a.x)}`;
    el.tgl.style.setProperty("--k",knob.x.toFixed(3));
    const p=M.t.clamp(sld.x);el.sld.style.setProperty("--p",p.toFixed(4));
    el.btn.style.scale=aperto.x.toFixed(4);
  };
  /* Um laço só de requestAnimationFrame enquanto a página inicial está aberta e a aba visível */
  let raf=0,ultimo=0;
  const quadro=t=>{const dt=Math.max(0,Math.min(.05,(t-ultimo)/1000||0));ultimo=t;molas.forEach(m=>m.passo(dt));pinta();raf=vivo?requestAnimationFrame(quadro):0};
  const ligar=()=>{if(!raf&&vivo&&!document.hidden){ultimo=performance.now();raf=requestAnimationFrame(quadro)}};
  const desligar=()=>{cancelAnimationFrame(raf);raf=0};
  const vis=()=>document.hidden?desligar():ligar();
  document.addEventListener("visibilitychange",vis);

  /* Ações */
  /* O quadro some no trajeto e reaparece já no componente; se ainda estiver visível, desliza até ele */
  const focar=(e,nome)=>{const c=caixa(e),[x,y,w,h]=[sel.x,sel.y,sel.w,sel.h];
    if(sel.a.x<.2){x.fixar(c.x-8);y.fixar(c.y-8);w.fixar(c.w+16);h.fixar(c.h+16)}
    x.alvo=c.x;y.alvo=c.y;w.alvo=c.w;h.alvo=c.h;sel.a.alvo=1;
    el.tag.textContent=`${nome||e.dataset.nome}  ${c.w}×${c.h}`};
  const soltar=()=>{sel.a.alvo=0};
  const irPara=async(c,[x,y],ms=900)=>{c.x.alvo=x;c.y.alvo=y;const t0=performance.now();
    while(vivo&&performance.now()-t0<ms&&Math.hypot(c.x.x-x,c.y.x-y)>1.5)await espera(30)};
  /* Cada clique abre uma onda no campo de pixels (campo.js) com a cor de quem clicou */
  const clique=async(cEl,forca=.8)=>{cEl.classList.remove("clica");void cEl.offsetWidth;cEl.classList.add("clica");
    window.acervoCampo&&acervoCampo.onda(cEl.querySelector("svg"),forca,cEl===el.lais?2:1);await espera(140)};
  const ondas=()=>{el.av.classList.remove("acena");void el.av.offsetWidth;el.av.classList.add("acena")};
  const subirVersao=()=>{versao[2]++;if(versao[2]>9){versao[2]=0;versao[1]++}
    const novo=document.createElement("span");novo.className="pl-ver entra";novo.textContent=`v${versao.join(".")}`;
    const velho=el.badge.querySelector(".pl-ver:not(.sai)");velho.classList.add("sai");el.badge.appendChild(novo);
    setTimeout(()=>velho.remove(),600);el.ver=novo};

  async function diegoLaco(){
    await espera(500);
    while(vivo){
      /* Switch: desliga e liga */
      soltar();await irPara(diego,centro(el.tgl,.72,.62));focar(el.tgl);await espera(180);
      await clique(el.diego);knob.alvo=0;el.tgl.classList.remove("on");await espera(650);
      await clique(el.diego);knob.alvo=1;el.tgl.classList.add("on");await espera(500);
      /* Slider: segura o botão e arrasta; o cursor segue o botão */
      soltar();const ponto=p=>{const c=caixa(el.sld);return[c.x+c.w*p+2,c.y+c.h/2+4]};
      await irPara(diego,ponto(sld.x));focar(el.sld);await espera(150);el.sld.classList.add("segura");
      for(const alvo of [.24,.9,.7]){sld.alvo=alvo;const t0=performance.now();
        while(vivo&&performance.now()-t0<620){const[x,y]=ponto(sld.x);diego.x.fixar(x);diego.y.fixar(y);await espera(16)}}
      el.sld.classList.remove("segura");await espera(250);
      /* Checkbox */
      soltar();await irPara(diego,centro(el.chk.firstElementChild,.7,.7));focar(el.chk);await espera(180);
      await clique(el.diego);el.chk.classList.remove("on");await espera(520);
      await clique(el.diego);el.chk.classList.add("on");await espera(450);
      /* Publicar: dica de atalho, aperto com mola, spinner, Publicado, versão sobe e os avatares acenam */
      soltar();await irPara(diego,centro(el.btn,.62,.66));focar(el.btn);el.tip.classList.add("mostra");await espera(550);
      aperto.alvo=.93;await clique(el.diego);aperto.alvo=1;el.tip.classList.remove("mostra");
      el.btn.classList.add("enviando");await espera(1100);
      el.btn.classList.remove("enviando");el.btn.classList.add("feito");el.rot.textContent="Publicado";subirVersao();ondas();
      window.acervoCampo&&acervoCampo.publicar(el.btn);
      el.card.classList.remove("brilha");void el.card.offsetWidth;el.card.classList.add("brilha");
      soltar();await irPara(diego,centro(el.btn,1.35,-.35),700);await espera(1500);
      el.btn.classList.remove("feito");el.rot.textContent="Publicar";await espera(400);
    }
  }
  async function laisLaco(){
    await espera(2600);
    while(vivo){
      await irPara(lais,centro(el.card,.78,.42),1400);await espera(900);
      await irPara(lais,centro(el.card,.3,.78),1100);await espera(700);
      await irPara(lais,centro(el.av,.7,.55),1500);await clique(el.lais,.6);ondas();await espera(1600);
      await irPara(lais,centro(el.badge,-.4,.2),1500);await espera(1800);
    }
  }
  pinta();ligar();diegoLaco();laisLaco();
  /* Para tudo quando a página inicial sai de cena */
  const fim=()=>{vivo=false;desligar();document.removeEventListener("visibilitychange",vis);removeEventListener("hashchange",fim)};
  addEventListener("hashchange",fim);
}

/* Liga depois do comportamento que app.js já tem para a página inicial */
const antes=AFTER.inicio;
AFTER.inicio=()=>{antes&&antes();const st=document.querySelector("#palco");if(!st)return;
  if(Mola.reduzir()){st.classList.add("parado");return}
  requestAnimationFrame(()=>palco(st))};
})();
