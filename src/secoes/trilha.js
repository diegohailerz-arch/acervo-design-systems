/* Trilha sonora: elementos de cinema sintetizados com Web Audio, cues montadas em linha do tempo e exportação em WAV */
(()=>{
const ELEM = DATA.trilhaElementos, CUES = DATA.trilhaCues;
const TIPOS = TRILHA_TIPOS, REFS = REFS_TRILHA;
const TAXA = 48000;
const elem = id=>ELEM.find(e=>e.id===id);
const durElem = e=>Math.max(...e.camadas.map(c=>c.ini+c.dur));
const tempo = s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
let dlNs=null;try{window.claude?.use?.("downloads").then(n=>{dlNs=n}).catch(()=>{})}catch(e){}

/* Motor: funciona igual num AudioContext (ao vivo) e num OfflineAudioContext (exportação) */
function sala(ctx){
  const n=Math.floor(ctx.sampleRate*3.2),buf=ctx.createBuffer(2,n,ctx.sampleRate);let s=20260116;
  const rnd=()=>((s=(s*1664525+1013904223)>>>0)/4294967296)*2-1;
  for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);for(let i=0;i<n;i++)d[i]=rnd()*Math.pow(1-i/n,2.6)}
  const c=ctx.createConvolver();c.buffer=buf;return c;
}
function mesa(ctx){
  const saida=ctx.createGain(),seco=ctx.createGain(),molhado=ctx.createGain(),rev=sala(ctx),lim=ctx.createDynamicsCompressor();
  lim.threshold.value=-8;lim.knee.value=6;lim.ratio.value=12;lim.attack.value=.003;lim.release.value=.25;
  molhado.gain.value=.55;seco.connect(lim);rev.connect(molhado).connect(lim);lim.connect(saida).connect(ctx.destination);
  return {saida,seco,rev};
}
/* Envelope: golpes sobem em curva exponencial; crescendos longos (atk > .5) sobem em linha reta, senão só aparecem no fim */
function env(g,t,dur,pico,atk){
  const p=Math.max(pico,.0002),topo=t+Math.max(.002,dur*atk);
  g.gain.setValueAtTime(.0001,t);
  if(atk>.5)g.gain.linearRampToValueAtTime(p,topo);else g.gain.exponentialRampToValueAtTime(p,topo);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
}
function camada(ctx,m,c,t0,ganho,envio){
  const t=t0+c.ini,fim=t+c.dur,g=ctx.createGain();env(g,t,c.dur,c.g*ganho,c.atk);
  g.connect(m.seco);if(envio){const e=ctx.createGain();e.gain.value=envio;g.connect(e).connect(m.rev)}
  if(c.t==="ruido"){
    const n=Math.ceil(ctx.sampleRate*c.dur),buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const s=ctx.createBufferSource(),f=ctx.createBiquadFilter();s.buffer=buf;f.type=c.filtro;f.Q.value=c.q||1;
    f.frequency.setValueAtTime(c.f[0],t);f.frequency.exponentialRampToValueAtTime(c.f[1],fim);
    s.connect(f).connect(g);s.start(t);return;
  }
  let destino=g;
  if(c.lp){const f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.setValueAtTime(c.lp[0],t);f.frequency.exponentialRampToValueAtTime(c.lp[1],t+c.dur*Math.max(c.atk,.3));f.connect(g);destino=f}
  const vozes=c.det||[0];
  for(const cents of vozes){
    const o=ctx.createOscillator(),v=ctx.createGain();o.type=c.onda;o.detune.value=cents;v.gain.value=1/vozes.length;
    o.frequency.setValueAtTime(c.f[0],t);if(c.f[1]!==c.f[0])o.frequency.exponentialRampToValueAtTime(c.f[1],fim);
    o.connect(v).connect(destino);o.start(t);o.stop(fim+.05);
  }
}
const agendarElem=(ctx,m,e,t0,ganho=1)=>e.camadas.forEach(c=>camada(ctx,m,c,t0,ganho,e.sala));
const agendarCue=(ctx,m,cue,t0)=>cue.eventos.forEach(([t,id,g=1])=>agendarElem(ctx,m,elem(id),t0+t,g));

/* Exportação: renderiza fora do tempo real e empacota em WAV 16 bits estéreo 48 kHz */
async function render(alvo){
  if(typeof alvo==="string"&&!CUES.some(c=>c.id===alvo)&&!elem(alvo))throw new Error(`"${alvo}" não é cue nem elemento. Cues: ${CUES.map(c=>c.id).join(", ")}. Elementos: ${ELEM.map(e=>e.id).join(", ")}.`);
  const cue=typeof alvo==="string"?(CUES.find(c=>c.id===alvo)||{dur:durElem(elem(alvo))+2.5,eventos:[[0,alvo,1]]}):alvo;
  const Off=window.OfflineAudioContext||window.webkitOfflineAudioContext,ctx=new Off(2,Math.ceil(cue.dur*TAXA),TAXA),m=mesa(ctx);
  agendarCue(ctx,m,cue,0);
  return ctx.startRendering();
}
function wav(buf){
  const n=buf.length,canais=buf.numberOfChannels,dv=new DataView(new ArrayBuffer(44+n*canais*2)),txt=(o,s)=>[...s].forEach((ch,i)=>dv.setUint8(o+i,ch.charCodeAt(0)));
  let pico=0;const ch=[];for(let c=0;c<canais;c++){const d=buf.getChannelData(c);ch.push(d);for(let i=0;i<n;i++){const a=Math.abs(d[i]);if(a>pico)pico=a}}
  const k=pico>0?Math.min(1.4,.89/pico):1; /* normaliza para pico em -1 dBFS, sem subir mais que 3 dB */
  txt(0,"RIFF");dv.setUint32(4,36+n*canais*2,true);txt(8,"WAVEfmt ");dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,canais,true);
  dv.setUint32(24,buf.sampleRate,true);dv.setUint32(28,buf.sampleRate*canais*2,true);dv.setUint16(32,canais*2,true);dv.setUint16(34,16,true);txt(36,"data");dv.setUint32(40,n*canais*2,true);
  let o=44;for(let i=0;i<n;i++)for(let c=0;c<canais;c++){const v=Math.max(-1,Math.min(1,ch[c][i]*k));dv.setInt16(o,v<0?v*32768:v*32767,true);o+=2}
  return new Blob([dv],{type:"audio/wav"});
}
async function baixar(alvo,nome,msg){
  msg.textContent="Renderizando…";
  try{
    const blob=wav(await render(alvo)),arq=`${nome}.wav`;
    if(dlNs){await dlNs.save({filename:arq,data:blob});msg.textContent=`${arq} salvo.`;return}
    const a=document.createElement("a"),url=URL.createObjectURL(blob);a.href=url;a.download=arq;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
    msg.textContent=`${arq} baixado (${(blob.size/1048576).toFixed(1)} MB, 48 kHz estéreo).`;
  }catch(e){msg.textContent=e&&e.code==="declined"?"Download cancelado.":"Não deu para exportar neste navegador."}
}

/* Ao vivo */
let ctx=null,atual=null;
function vivo(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!ctx)ctx=new C();if(ctx.state==="suspended")ctx.resume();return ctx}
function parar(){if(atual){const m=atual;atual=null;try{m.saida.gain.setTargetAtTime(0,ctx.currentTime,.04);setTimeout(()=>m.saida.disconnect(),400)}catch(e){}}}
function tocar(alvo){
  if(!vivo())return 0;parar();
  const m=mesa(ctx);atual=m;
  if(typeof alvo==="string"&&elem(alvo)){agendarElem(ctx,m,elem(alvo),ctx.currentTime+.03);return durElem(elem(alvo))}
  const cue=typeof alvo==="string"?CUES.find(c=>c.id===alvo):alvo;agendarCue(ctx,m,cue,ctx.currentTime+.05);return cue.dur;
}
window.acervoTrilha={tocar,parar,render,wav,elementos:ELEM.map(e=>e.id),cues:CUES.map(c=>c.id),
  wavBase64:async a=>{const b=new Uint8Array(await wav(await render(a)).arrayBuffer());let s="";for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode.apply(null,b.subarray(i,i+32768));return btoa(s)}};

/* Desenhos */
function forma(e){
  const T=durElem(e),y=f=>37-Math.log2(Math.max(f,20)/20)/Math.log2(500)*34,x=t=>2+t/T*96;
  return `<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${e.camadas.map(c=>c.t==="ruido"
    ?`<path class="tr-ru" d="M${x(c.ini).toFixed(1)} ${y(c.f[0]).toFixed(1)}L${x(c.ini+c.dur).toFixed(1)} ${y(c.f[1]).toFixed(1)}"/>`
    :`<path class="tr-os" d="M${x(c.ini).toFixed(1)} ${y(c.f[0]).toFixed(1)}L${x(c.ini+c.dur).toFixed(1)} ${y(c.f[1]).toFixed(1)}"/>`).join("")}</svg><i class="tr-cur"></i>`;
}
const cardElem=e=>`<div class="tr-elem" data-el="${e.id}" style="--d:${Math.round(durElem(e)*1000)}ms">
  <button type="button" class="tr-roll" data-tocar="${e.id}" aria-label="Tocar ${esc(e.nome)}">${forma(e)}</button>
  <div class="tr-nome">${esc(e.nome)}<small>${durElem(e)<1?`${Math.round(durElem(e)*1000)} ms`:`${durElem(e).toFixed(1).replace(".",",")} s`}</small></div>
  <div class="tr-uso">${esc(e.uso)}</div>
  <button type="button" class="chip" data-wav="${e.id}">WAV</button>
</div>`;
function linha(cue){
  const usados=ELEM.filter(e=>cue.eventos.some(ev=>ev[1]===e.id));
  const marcas=Array.from({length:Math.floor(cue.dur)+1},(_,s)=>`<i style="left:${s/cue.dur*100}%">${s}</i>`).join("");
  return `<div class="tr-linha" style="--d:${cue.dur}s"><div class="tr-regua">${marcas}</div>${usados.map(e=>`<div class="tr-faixa"><span>${esc(e.nome)}</span><div>${cue.eventos.filter(ev=>ev[1]===e.id).map(([t,,g=1])=>
    `<b style="left:${t/cue.dur*100}%;width:${Math.max(.6,Math.min(durElem(e),cue.dur-t)/cue.dur*100)}%;opacity:${.35+.65*g}" title="${esc(e.nome)} aos ${t} s"></b>`).join("")}</div></div>`).join("")}<i class="tr-agulha"></i></div>`;
}
let cueSel=CUES[0].id;

V.trilha = ()=>{
  const cue=CUES.find(c=>c.id===cueSel);
  return `<section class="sec tr">
    <div class="sec-h"><h2>Trilha sonora</h2></div>
    <p class="lede">Base para sonorizar motions: ${ELEM.length} elementos de cinema sintetizados na hora, ${CUES.length} cues montadas em linha do tempo com exportação em WAV e ${REFS.length} referências de efeitos, música, instrumentos, IA e mixagem.</p>
    <div class="tr-painel">
      <div class="tools">
        <div class="chips" id="trCues">${CUES.map(c=>`<button class="chip ${c.id===cueSel?"on":""}" data-cue="${c.id}">${esc(c.nome)}</button>`).join("")}</div>
        <div class="chips tr-acoes"><button type="button" class="chip on" id="trTocar">Tocar</button><button type="button" class="chip" id="trParar">Parar</button><button type="button" class="chip" id="trBaixar">Baixar WAV</button></div>
      </div>
      <p class="tr-nota"><span id="trDesc">${esc(cue.desc)}</span> <span id="trMsg" class="tr-msg"></span></p>
      <div id="trLinha">${linha(cue)}</div>
    </div>
    <h3 class="grouph">Elementos <small>${ELEM.length}</small></h3>
    <p class="tr-nota">Clique na forma para ouvir. Linha cheia é tom (altura no eixo vertical), linha tracejada é ruído filtrado. As receitas ficam em <code>data/trilha-elementos.json</code>.</p>
    <div class="tr-grid" id="trGrid">${ELEM.map(cardElem).join("")}</div>
    <h3 class="grouph">Como montar uma trilha</h3>
    <ol class="au-regras">
      <li><b>Marque os pontos de virada.</b> Liste os segundos em que algo muda no motion: entrada de título, troca de cena, logo. A trilha é construída de trás para frente a partir do maior deles.</li>
      <li><b>Três atos.</b> Clima (cama e pulso), tensão (repetição que acelera, riser, reverso) e resolução (impacto, grave, cauda). Num vídeo de 10 s, a virada cai perto de dois terços.</li>
      <li><b>Antes do impacto, tire som.</b> Um reverso ou meio segundo de quase silêncio faz o golpe parecer maior do que qualquer aumento de volume.</li>
      <li><b>Uma coisa por faixa de frequência.</b> Grave (sub, impacto), médio (pad, braam, motivo), agudo (brilho, tique). Dois sons brigando na mesma faixa viram lama.</li>
      <li><b>Movimento pede som com a mesma duração.</b> Whoosh do tamanho do deslocamento, corte no quadro exato da entrada. Erro de 2 quadros já se percebe.</li>
      <li><b>Entregue no nível da plataforma.</b> Em torno de -14 LUFS integrado e pico até -1 dBTP para YouTube e redes; confira com um medidor antes de publicar.</li>
    </ol>
    <h3 class="grouph">Para o Claude</h3>
    <p class="tr-nota">O roteiro de trabalho está em <code>docs/TRILHA.md</code>: como ler o motion, escrever uma cue em <code>data/trilha-cues.json</code> (lista de <code>[segundo, elemento, ganho]</code>), exportar com <code>node scripts/trilha.mjs &lt;cue&gt; saida.wav</code> e juntar ao vídeo com ffmpeg. Nesta página: <code>acervoTrilha.tocar("trailer")</code>, <code>acervoTrilha.render(cue)</code>.</p>
    ${TIPOS.map(t=>{const rs=REFS.filter(r=>r.tipo===t);return rs.length?`<h3 class="grouph">${esc(t)} <small>${rs.length}</small></h3><div class="grid">${rs.map(r=>linkCard(r,t)).join("")}</div>`:""}).join("")}
    <p class="lv-fonte">Licenças mudam de arquivo para arquivo e de plano para plano. Antes de publicar um vídeo, confira a licença de cada som baixado; os elementos desta página são sintetizados aqui e podem ser usados livremente.</p>
  </section>`;
};

AFTER.trilha = ()=>{
  const msg=$("#trMsg"),semAudio=()=>{msg.textContent="Este navegador não tem Web Audio."};
  const agulha=on=>{const l=$("#trLinha .tr-linha");if(!l)return;l.classList.remove("tocando");if(on){void l.offsetWidth;l.classList.add("tocando")}};
  $("#trCues").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;cueSel=b.dataset.cue;parar();
    document.querySelectorAll("#trCues .chip").forEach(c=>c.classList.toggle("on",c===b));
    const cue=CUES.find(c=>c.id===cueSel);$("#trDesc").textContent=cue.desc;msg.textContent="";$("#trLinha").innerHTML=linha(cue)});
  $("#trTocar").addEventListener("click",()=>{if(tocar(cueSel))agulha(true);else semAudio()});
  $("#trParar").addEventListener("click",()=>{parar();agulha(false)});
  $("#trBaixar").addEventListener("click",()=>baixar(cueSel,`trilha-${cueSel}`,msg));
  $("#trGrid").addEventListener("click",e=>{
    const w=e.target.closest("[data-wav]");if(w)return baixar(w.dataset.wav,`elemento-${w.dataset.wav}`,msg);
    const t=e.target.closest("[data-tocar]");if(!t)return;agulha(false);
    if(!tocar(t.dataset.tocar))return semAudio();
    const c=t.closest(".tr-elem");c.classList.remove("tocando");void c.offsetWidth;c.classList.add("tocando")});
  addEventListener("hashchange",parar,{once:true});
};
})();
