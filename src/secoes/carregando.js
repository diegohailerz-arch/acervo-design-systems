/* ---------- Janela de carregamento no estilo de instalador antigo (referência: Poolsuite) ----------
   Foto: o dourado da rotatória de Piraju (SP), cidade do Diego, em 1 bit com o pontilhado de Atkinson e o corpo em amarelo
   (pirá-ju: "peixe amarelo" em tupi). Ela se revela em blocos na ordem de Bayer por cima do toro do ato 1 (campo-atos.js),
   e a água do chafariz cintila em degraus. FOTO = 168 x 168 bits (1 = tinta); MASC = faixas do peixe por linha, em base 36.
   Barra em blocos e o nome do arquivo da vez.
   API: window.acervoCarregando.abrir(), .progresso(0..1, texto), .fechar() -> Promise. Prefixo ld- */
(()=>{
let el=null,raf=0,mostra=0,alvo=0,t0=0;
const FOTO="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJIEkkmCAAAAAAQCAAAAAgCEkIEEmgRAAAAIACSYgBAARCSAQkAAAAgBIEgBAAAJAJEmAABJEYEAAAhAIACAJRAMAAAEGIRACSIAEBggACACAQQAABBAAAgQAGIIIICSQAAAgIAAABABAAAQAIIAJgiCJBEEAQAAIAAACCAAASAAIiCkgIkkgURgAkJAgAAoQgAGAAEACSggACAAEBAAAkAAAiCAAIAAhAAAQQIAAAQQBAAAAAAACAAAgIgIJAAMAAAAAADAAQEBAAAAgQAADACCQSQAkAAAAAAEJJAQAAAAIGASAAAQkQASAAAAAAADICIABmAIAATAMAIEDECAAAAAAAAAkAAAAIkAQAAAgAgJYJEgAAIAAAgAkAAAAAABASAQgAgIAggEQAIAAAYCQIQAIAAABAAAAEACkEiQAAAAtMDQAAEiBkIIQAhIIAASFSIAAABAABAQAkAgQBBBAIAAAAAEQAJJMkJASEkhAAyJAYAEBCSQBAAJIshCQAACIgQAEwAAIiJIUQQAIAAIiAEQAAQkAJCEgAAAAAAAABALEAgCEyREBJEARAIAAAAgQ+ABBAIAwAARQCSIQAAQAEjISAACHvgAQCAMCAAMTIIjCEIBIgAiAyAAd/4ACAgBEAgAICkAAQiICJSSIAg/3+cAABAEQAASAwAAECAiQEQAAIHg/+UAQEAAiAAEABAkhIQAFQABEAcD//GEEIAGJIAJIAEAIBFZAAAAABwP/+CCAQkgAAQICSRJCRAAAAAAAHgf7uDAhAAAAAAkAJACQAAAAAAQAcB/+8DABAIBBAAEBkaQAAAQAACEwwD//8HiEAAYAAQRAAAAAAAAJLYgDgP89+OgIAEAAAAAAAAAACTJAAAAGAf/fcegiABgBAAAAAACVoAASAgCMF/vvO+ggAAAgAQAADAQAAQCCIAgIP/r7v9iAAiAAAAASYCEAAAIAAAIYv/efv9iEQIhAAQFJEIgkEAAAAMgxf33855kAASAACCRJEAIAQAQACCBjf/t7e+gAJCAAgAAACECSChDbQgTH/26zOdgIJAAAARAACBgAIMIARAGP532vvdgIAAAgAAAAEIJJBAIABCMP7/Nu+5gEACAAgACJJCAAADAAAAY/73t/W+ggAAAAAQJIIAkkyIkCEAw/Z3n5WbgAIAAggAECEkBAAAAAAIj/935vf7AAACAgmkRCQBAAEyAAABn997ts87AAAAAAAAAICASRAAABoDP+Zv2+79BIIAAAAAAIgSAEYAAMLSP7u57b63AAAAAggAZAJAMggACQAGf5uf5ztuEAABAAAAAwAJgkEgCQEk/ObY+e06BKIAAQAAAECAAAACZAxM932vPbz6IQAACAAACAAkETQJACCZ95ZvbkL+GAABAEABAAkBBAAAAIIT9vOza9u8AAIAIEACIABQQgBgABAz27mdmzX0AAACAQAEAAAEgAUAAgRnzc1t3M38AAABAIAES2IAAAAAAABHbfdrZtvoCAIAAgAQAACQCACQABDP8nOad79IAAACAgAQIAEgIEAAAIGe3p+22f54AAABGABAABAAAAQAAAE+26XtvnaQCAAIBABAAAABNgCAABN9PO1rZ5OQCAEAAACAAkgAAAAAAAb553NbWdnwAAAhAAEAEAIIAACAA0T223rd2m5gAAIAQAIAAQDDAECEAEz2dO6m9s9gCAAAAAQALAQQgAARABn5tz2zv/1BSAEFgAQAACBMkwAAADG9u115L77AAAEAABAAAEiCSCSAAGOffsZu27rEAAAAABAABAYwSJCAAPpnTre+2/6ACAQQAEAAAJENJkgAAf75s3GdvzmAABEAAEAAIklBASAJA+2bOV1m//mAAAAgAIAAIEgQAJCAB+zW3e1q/vMABCCAAIAADAAAYIAAD/rczms7ufMAAABACQEAAAAAAgAAH9tvO5rN/bcACIEEAhQEAAAAABAAPeUn57bdZ/cAAAACBAAAAAAAAxIAf7X03M83f+MABACABAAAAAAJJAAA++bdM2nm3+IABAABAAEyASSQAASB9+tzbLae3uIAISRgQmiAJCQAkgAD36s2zpbTt2IABCMSEIIIAIBCAIAHb2zZk9ldp+IABAAQQABECAIQSAsPr1fN/GZl3v4AAABIJSQAIgCBAkAc/9JmbbM2R4QAAAAGIAESAKQEAhQ/nxtzZ37058QABAAgAgAgGABAJCRz3629mW67BwwAAAAABJIIAAkSEEj876+c2zMuThwACkITJASCCAQghEHPb5tmZtnLFbgAEAAEAiBAIkBIJQPzf5lrNM5YPXgQEAQAEiAICBkSSQa9r7WZmzM0ZtkAIAJiAQEgSYAEkk7P/qaX87Wkc/BDAAIIDFEGAAJJJB1q35rnfOyY7/AEgzCQggQAJEkQIIfrv9M95npB5/IAiACQSIiQAQEECIH1v72W28vB3+ACEMgESRAECBIgRAA+37zmWTGn/+EgEhDIBBJEIIAJEAIH7cc5pmzP/mQFhJAJJIJRBICEBGAA/5mbNssf/8KQIQRkCCkQEBEQIAIAD6bM2fIfv8AABCQAwISMAIFCCCJAByzmy/Q//4UQUZIhAJIiBIQIgYgmh9szMk1/+5BMEhIgEiIIAAAiECIAh97N9sx//wCBBEgCQCQBIRKCQgEYQ7Sb2bMv/ggQYSQgARE0DACRCJEhA8GyTzRn/iYEGJMhGMEEQAEQSBIhAdttt9z//ACghkgQACTJAjJEQkCEEf5dvv+7/JESIQQCCSQgAIIBERkQgcz6++7/mExECBMBiQkQBAggBAFGIOPqbnN9GAIgAICQYJJIJQGIQJBAAOIli99wcSKaRCCCAhCJIUAACAQRkHS087eW8RiCQQwCACSEAEgEI0mUSHObdv3/4ERkkAIQSSJQJgZBkEgkQjtr09vM4AURIJIECQhGIQCQAAIAAD0tmed25JESSQGEgMIACQCMzZJAABTGbzu3wRJIkGAIBBCYAkIhAAgySRjazvm7yQSJIJAAxQyGIAgREkKACQ0psaNvhKSkSIBAAWJAJYBAQBABJA0lNXm5giIkkCQBCABZQEYmFIQgBIbc5knfmJkSJEAkQFUEWQCAgSEEAAbz++nmgkTJSJogEkSSAIkQiQhJAgO3mzjpoSIkSiICAJJIIiBIZAkgIkOWzNXvCCkkkgmSCRABAAYjBMIggAHJZpX/EkkSJIhAgUiEyUCAEhAIEBCtM3jGIJISSSYiYEiQAAAYwERCQBDmnmz8JCTJEhAAEgBAEiTAARESQgBy7vz4AAAAAAAAAAAEAIEAkCSRAJA5PbN4AAAAAAAICQBBQQIAhoAMCBQd/UxsAAAAAAwAAEBIEUAAQBBAAkCcY220AAAAAHwgAhAiDAAAMEJIIAAPLLM+AAAAA/YAAAAgAAAAhAiQGSBGs9a+AAAAH7IAAABIAQBIiGEkAQADlNW6AAAAfs4YkppGAQgSIAkgAAAhV89bGZMw+zZCSEIAAIBARAiAAAgJ9zLfABAD23YIASEgEgAlEwAASAgIabavAgCG1swIAAhCAQAkgAAAAAAAOs2vgIgPtuxCJBAQBCASAAAAgkwCGllzwCI9P6gAAAQkQIBAAAEaAIEBD2db5AB5vZgJAgAgKQQpiGDAQAkAhq7c8IHs8nAICCICAQAAAhYACSIAQ5s3+AO327AggIFAAABWCAAKAQAAId25uA7bzKEEkBAgCIBBgADCQEQACPSefD7uZeAQAQAAEQAIMAAAAkCAAjbfjnOtvCAAAAAAEAEiQgAIADIIEB5zj/0luDgAAAAAADJJCABIRABCAI9497J24AwAAAAASkJIgABCAEAEAAPOefvbgD4AAAAAIkAAAQAIAAkAECDzeP//Af+AACAiAAAgAAAABIkiQgh92///z8HAAAAAAAAAgAmAACAAAAIbw9////nAAAAAAAAALMgzaAAAAAIPt/yffzaAAAAAAAAAQCZICAAAAAEg//ljfNaAAAAAAABMkyEJkAAAAACB9/MYxlmAAAAAE20iJJkkAAAAAAIJ4D/Wsy+AAAAASAEiSAAAAAAAAABA8AP23baAAACSSZgAAAAAAAAAAAEg4wDvXd6AkkQAAAAAAAAAAAAAAAAJ4BA55m2AAAAAAAAAAAAAAAAAAABI4AQPP7sECSJJAAAAAAAAAAAAAAAg8CADyfYRokkAAAAAAAAAAAAAASCB4AAA/nxIAAAAAAAAAAAAAAASSAQD4kTIP9gAAAAAAAAAAAAAAJJAAEES8lIAD9AAAAAAAAAAAAAkkgABJEjJ4AAAA7AAAAAAAAAAACSAAgksSQAA8AAAAOAAAAAAAAACSIAJIWJAAAAB8AAAAAAAAAAAAESIAgkkmQAAAAAB4AAAAAAAAAAACRAgkGSQAAAAAAAA+AAAAAAAAAAAIAIMlQAAAAAAAAAD8gAAAAAAAAAABMmSAAAAAAAAAAAN9gAAAAAAAAAARCAAAAAAAAAAAAA//4AAAAAAAAAAIAAAAAAAAAAAAAAf/gAAAAAAACS2AAAAAAAAAAAAAAA//0AAAAACSySBAAAAAAAAAAAAAAA//0AAASTZIJJIAAAAAAAAAAAAAAAf/gASTJIElAAAAAAAAAAAAAAAAAAf/ibEkAAAAAAAAAAAAAAAAAAAAAE//yAgAAAAAAAA";
const MASC=".....................3035.2x37.2v39.2o3a.2l3a.2j3b.2h3b.2f3c.2d3c.2c3d.2a3d.293d.283d.283d.273d.263d.253d.243d.233d.223d.213d.203d.203c.1z3c.1y3c.1y3c.1x3b.1x3b.1w3b.1v3b.1v3a.1u3a.1t3a.1t39.1s39.1r39.1r38.1q38.1p38.1p37.1o37.1n36.1m36.1l36.1k35.1j35.1i35.1h34.1g34.1f34.1e34.1d34.1c33.1b33.1a33.1933.1833.1732.1632.1532.1432.1331.1231.1131.1030.0z30.1130.132z.162z.192z.1c2y.1g2y.1h2x.1h2x.1h2w.1i2v.1i2v.1j2u.1j2u.1j2t.1k2t.1k2s.1l2s.1l2r.1m2r.1m2r.1n2q.1n2q.1o2p.1o2p.1p2p.1p2p.1q2p.1q2o.1r2o.1s2n.1s2m.1t2l.1u2l.1v2m3o3q.1v2m3l3q.1w2n3i3r.1x2n3f3r.1y2n3d3r.1z2o3c3r.1z2o3a3r.212o393q.222p383q.232q363p.242r353p.252s333o.262t323o.272t303n.282u2y3n.2a2v2x3n.2b3p.2c3q.2e3r.2g3t.2h3u.2j3u.2k3t.2o3t.2t3t.2y3t.323t.343t.363t.383s.3a3r.3c3q.3e3p.3g3o.3i3o.3k3n............";
const N=168,BLOCO=8,AGUA=156;
/* Posição do bloco na ordem de Bayer 8x8 (0 a 63), a mesma lógica da passagem em pixels */
const ordem=(x,y)=>{let v=0;for(let b=0;b<3;b++){const xb=x>>b&1,yb=y>>b&1;v=v<<2|(xb^yb)<<1|yb}return v};
/* Monta a foto numa tela fora da página; pinta(q) redesenha com a água do chafariz no passo q */
function peixe(papel,tinta,ouro){
  const c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d",{willReadFrequently:true}),im=g.createImageData(N,N),px=new Uint32Array(im.data.buffer);
  const cor=s=>{g.fillStyle=s;g.fillRect(0,0,1,1);const d=g.getImageData(0,0,1,1).data;return(255<<24|d[2]<<16|d[1]<<8|d[0])>>>0};
  const P=cor(papel),T=cor(tinta),O=cor(ouro),bin=atob(FOTO),base=new Uint32Array(N*N);
  for(let i=0;i<N*N;i++)base[i]=bin.charCodeAt(i>>3)&128>>(i&7)?T:P;
  MASC.split(".").forEach((r,y)=>{for(let k=0;k<r.length;k+=4){const a=parseInt(r.slice(k,k+2),36),b=parseInt(r.slice(k+2,k+4),36);for(let x=a;x<b;x++)if(base[y*N+x]===P)base[y*N+x]=O}});
  const pinta=q=>{px.set(base);
    if(q>=0)for(let y=AGUA;y<N;y++){const d=y&1?q:-q,larg=2+(y-AGUA)%3;for(let x=0;x<N;x++){const i=y*N+x;if(base[i]===P&&(((x+d+y*7)%23)+23)%23<larg)px[i]=T}}
    g.putImageData(im,0,0)};
  return{c,pinta};
}
function abrir(){
  if(el)return;
  el=document.createElement("div");el.className="ld-fundo";el.setAttribute("role","status");el.setAttribute("aria-live","polite");
  el.innerHTML=`<div class="ld-janela">
    <canvas class="ld-foto" width="168" height="168" aria-hidden="true"></canvas>
    <div class="ld-info">
      <div class="ld-titulo"><span>ARCHIVE</span><svg viewBox="0 0 64 30" aria-hidden="true"><g fill="currentColor">${[0,5,10,15,20,25].map((y,i)=>`<rect x="${Math.max(0,32-Math.sqrt(Math.max(0,30*30-(30-y)*(30-y))))}" y="${y+1}" width="${2*Math.sqrt(Math.max(0,30*30-(30-y)*(30-y)))}" height="${2.4+i*.35}"/>`).join("")}</g></svg></div>
      <b class="ld-versao">Didi's Design Systems Archive · Versão 2026.12</b>
      <small class="ld-legenda">Na foto: o dourado de Piraju (SP). Pirá-ju, “peixe amarelo” em tupi</small>
      <i class="ld-creditos">Diego Hailer, Lais e Amora, com ${typeof SYS!=="undefined"?SYS.length:138} design systems públicos e as fontes citadas em cada página</i>
      <small class="ld-copy">© 2026 Didi's Design Systems Archive</small>
      <div class="ld-status"><span class="ld-txt">Carregando sistemas.json</span><span class="ld-pct">0%</span></div>
      <div class="ld-barra" aria-hidden="true">${"<i></i>".repeat(34)}</div>
    </div></div>`;
  document.body.appendChild(el);t0=performance.now();mostra=0;alvo=0;
  const foto=el.querySelector(".ld-foto").getContext("2d"),toro=(window.acervoAtos||[])[0],blocos=[...el.querySelectorAll(".ld-barra i")],pct=el.querySelector(".ld-pct");
  const cs=getComputedStyle(el),tinta=cs.getPropertyValue("--ld-tinta").trim()||"#111",papel=cs.getPropertyValue("--ld-papel").trim()||"#fff",ouro=cs.getPropertyValue("--ld-peixe").trim()||"#F5C518";
  const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,P=peixe(papel,tinta,ouro);let agua=null;
  const passo=agora=>{const t=(agora-t0)/1000;mostra+=(alvo-mostra)*.12;
    /* r = quanto da foto já apareceu; a água anda 6 passos por segundo */
    const r=calmo?1:Math.min(1,Math.max(0,(t-.25)/.9)),q=calmo?-1:Math.floor(t*6);
    if(q!==agua){agua=q;P.pinta(q)}
    if(r<1){foto.fillStyle=papel;foto.fillRect(0,0,168,168)}
    if(r<1&&toro&&toro.livres){const e={t:t+2,tl:t,W:168,H:168,G:8,mouse:null};toro.quadro(e);foto.fillStyle=tinta;toro.livres(e,(c,a,x,y,s)=>{if(a>.5)foto.fillRect(x-3,y-3,6,6);else foto.fillRect(x-.8,y-.8,1.6,1.6)})}
    if(r>=1)foto.drawImage(P.c,0,0);
    else if(r>0)for(let by=0;by<N/BLOCO;by++)for(let bx=0;bx<N/BLOCO;bx++)if(ordem(bx&7,by&7)<r*64)foto.drawImage(P.c,bx*BLOCO,by*BLOCO,BLOCO,BLOCO,bx*BLOCO,by*BLOCO,BLOCO,BLOCO);
    const n=Math.round(mostra*blocos.length);blocos.forEach((b,i)=>b.classList.toggle("on",i<n));pct.textContent=Math.round(mostra*100)+"%";
    raf=requestAnimationFrame(passo)};
  raf=requestAnimationFrame(passo);
}
function progresso(p,txt){if(!el)return;alvo=Math.max(alvo,Math.min(1,p));if(txt)el.querySelector(".ld-txt").textContent=txt}
function fechar(){return new Promise(ok=>{if(!el)return ok();const e=el;progresso(1,"Pronto");
  setTimeout(()=>{e.classList.add("sai");setTimeout(()=>{cancelAnimationFrame(raf);e.remove();if(el===e)el=null;ok()},420)},380)})}
window.acervoCarregando={abrir,progresso,fechar};
})();
