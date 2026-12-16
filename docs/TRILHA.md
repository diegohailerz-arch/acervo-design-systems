# Roteiro: trilha sonora para um motion

Para o Claude (ou quem for sonorizar). A página **Trilha sonora** do acervo mostra e toca tudo o que está aqui.

## 1. Ler o motion

Antes de qualquer som, liste os **pontos de virada** em segundos, com a precisão de um quadro (1/30 s ou 1/60 s):

| Segundo | O que acontece na tela | Peso |
|---|---|---|
| 0,0 | abre em preto | baixo |
| 2,4 | primeiro elemento entra da esquerda (movimento de 0,5 s) | médio |
| 6,0 | logo aparece | **máximo** |

Fontes para isso: o código da animação (durações e atrasos de Remotion, Motion, GSAP, CSS), a linha do tempo do After Effects ou a pessoa que fez o motion. Se não houver, assista quadro a quadro com `ffmpeg -i video.mp4 -vf "fps=30,showinfo" -f null -`.

## 2. Escolher a estrutura

- **Três atos** (trailer, abertura, revelação): clima → tensão → resolução. O ponto de peso máximo cai perto de dois terços da duração.
- **Metrônomo** (demo de produto, tutorial): pulso constante, um whoosh por troca de tela, corte na entrada de cada texto, fecho curto.
- **Assinatura** (logo, vinheta de 3 a 6 s): reverso → impacto no quadro do logo → brilho e cauda.

## 3. Escrever a cue

As cues ficam em `data/trilha-cues.json`. Cada evento é `[segundo, id do elemento, ganho de 0 a 1]`:

```json
{"id":"minha-cue","nome":"Lançamento X","dur":10,"desc":"…","eventos":[
  [0,"pad",0.8],[0,"pulso",0.9],[1,"pulso",0.9],
  [4.6,"reverso",0.7],[6,"impacto",1],[6,"subdrop",0.8],[6.05,"brilho",1],[6.6,"motivo",0.8]
]}
```

Regras práticas:

- **Impacto no quadro exato** do ponto de virada. Reverso começa `duração do reverso` antes (1,4 s) para terminar colado no impacto.
- **Whoosh** começa 0,1 s antes do movimento e tem a duração do movimento (o elemento `whoosh` tem 0,55 s).
- **Tensão**: repita `tique` ou `pulso` diminuindo o intervalo (1 s → 0,5 → 0,25 → 0,125) até o impacto.
- **Antes do impacto, tire som**: ganho do riser e do reverso entre 0,5 e 0,75; o impacto fica em 1.
- **Uma coisa por faixa**: grave (impacto, subdrop, pulso), médio (pad, braam, motivo), agudo (brilho, tique). Não empilhe dois sons fortes na mesma faixa no mesmo segundo.
- **Braam** no máximo duas vezes por peça.
- `dur` da cue = último evento + cauda (2 a 3 s), para o som não ser cortado.

Elementos disponíveis (receitas em `data/trilha-elementos.json`): `pad`, `pulso`, `tique`, `whoosh`, `reverso`, `riser`, `impacto`, `subdrop`, `braam`, `brilho`, `motivo`, `corte`. Para criar um novo, copie um parecido e ajuste: `osc` é tom (onda, frequência inicial e final, `det` em cents engrossa, `lp` abre o filtro), `ruido` é ruído filtrado (whoosh, ar, chiado). `atk` perto de 0 é golpe, perto de 1 é crescendo.

## 4. Exportar

```bash
node scripts/build.mjs                              # se mexeu em data/ ou src/
node scripts/trilha.mjs minha-cue trilha.wav        # cue do arquivo de dados
node scripts/trilha.mjs cue-avulsa.json trilha.wav  # ou uma cue num arquivo à parte, sem tocar no acervo
```

Sai WAV 48 kHz estéreo 16 bits, com pico normalizado em -1 dBFS. Usa o Edge ou o Chrome da máquina em modo headless (variável `NAVEGADOR` para apontar outro).

## 5. Misturar com o vídeo e entregar

```bash
# Trilha no vídeo (substitui o áudio original)
ffmpeg -i motion.mp4 -i trilha.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest saida.mp4

# Loudness para YouTube e redes: -14 LUFS integrado, pico até -1 dBTP (duas passadas dão o resultado mais preciso)
ffmpeg -i trilha.wav -af loudnorm=I=-14:TP=-1:LRA=11:print_format=summary -f null -
ffmpeg -i trilha.wav -af loudnorm=I=-14:TP=-1:LRA=11 -ar 48000 trilha-14lufs.wav

# Narração por cima: a trilha abaixa quando a voz entra (sidechain)
ffmpeg -i trilha.wav -i voz.wav -filter_complex "[0][1]sidechaincompress=threshold=0.05:ratio=8:attack=20:release=300[t];[t][1]amix=inputs=2:normalize=0" mix.wav

# Somar um efeito baixado (ex.: impacto de biblioteca) aos 6 s
ffmpeg -i trilha.wav -i impacto.wav -filter_complex "[1]adelay=6000|6000[i];[0][i]amix=inputs=2:normalize=0" trilha2.wav
```

## 6. Ir além do sintetizado

Os elementos daqui são esboços honestos, bons para marcar tempo e testar a estrutura. Para soar como cinema, troque ou some camadas com material gravado, listado na página:

- **Efeitos de cinema**: 99Sounds, Sonniss GDC, Mixkit, Pixabay, Freesound (filtre CC0).
- **Orquestra**: VSCO 2 CE e VCSL (CC0, SFZ), Spitfire LABS, Pianobook.
- **IA**: ElevenLabs (efeitos e música por texto, com API), Stable Audio, ACE-Step.

**Licença:** confira a de cada arquivo antes de publicar. Os elementos sintetizados do acervo são livres.
