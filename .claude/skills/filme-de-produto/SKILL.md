---
name: filme-de-produto
description: Cria filmes curtos de produto (motion, 10 a 35 s, com trilha) em código, do roteiro ao MP4 e ao artifact editável, e as peças que acompanham (versões em outros idiomas, PDF comercial com telas reais). Use sempre que Diego pedir vídeo, motion, animação, vídeo de apresentação, teaser, vídeo do CMMS, SCADA, Performance, BESS, Solan ou de qualquer software, "faz um vídeo disso", opções de roteiro, ideias de motion, trocar ou refazer o som, gerar o vídeo em inglês, espanhol ou francês, ou quando mandar um print de um quadro dizendo que uma transição, um texto ou um som está ruim. Não use para editar um vídeo gravado por câmera nem para gravar tutorial de tela.
---

# Filme de produto

Um filme nosso é **uma ideia visual contínua**, desenhada em código, com som sincronizado e uma frase no fim. O método veio de seis filmes feitos e corrigidos com o Diego. Leia `references/filmes.md` antes de propor roteiro: é o que evita repetir uma ideia e mostra o que já deu certo.

## O caminho

1. **Entender.** O que é o produto, quem assiste, onde vai passar. Se houver repositório ou print, as telas do filme saem deles (`references/telas-reais.md`).
2. **Roteiro.** Se ele pediu opções, ofereça de 3 a 4 em texto curto: nome, a ideia visual, a frase final, duração. Recomende uma. Ele escolhe com uma letra; comece em seguida, sem nova rodada de perguntas. Como escrever: `references/roteiro.md`.
3. **Montar o filme** numa pasta própria (comandos abaixo). Movimento, texto e transição: `references/direcao.md`.
4. **Olhar os quadros** antes de filmar: uma folha de contato geral e outra, de 0,1 em 0,1 s, em cada transição.
5. **Som** a partir do que acontece na tela: `references/som.md`.
6. **Exportar**, abrir a folha do MP4 final e publicar a versão editável: `references/publicar.md`.
7. **Entregar** curto: o que o filme mostra, em uma linha por trecho; o que é suposição e ele precisa confirmar; o que não deu para verificar.

Depois vêm, se ele pedir, os idiomas (`references/idiomas.md`) e o PDF comercial (`references/pdf-comercial.md`).

## Comandos

```bash
F=<pasta desta skill>/scripts/filme.py
python3 $F novo meu-filme                  # copia um filme de 12 s que já funciona
python3 $F novo pecas --pecas              # demonstração das 6 peças de movimento, uma a cada 3 s
python3 $F folha meu-filme --em 0:12:0.75  # folha de contato: .saida/pt-BR/folha.jpg
python3 $F folha meu-filme --em 4.8:5.6:0.1 --colunas 4
python3 $F exportar meu-filme              # som + vídeo + medição → meu-filme/<arquivo>.mp4
python3 $F exportar meu-filme --idioma en  # precisa de textos.en.json
```

Precisa de Python 3, Node 18+, ffmpeg e Chrome ou Edge (`NAVEGADOR` aponta outro). Na primeira vez instala `playwright-core` e as fontes em `~/.cache/filme-de-produto`. O som usa o motor do acervo: fora deste repositório, aponte `ACERVO` para um clone ou deixe o script clonar.

12 s de filme a 60 qps levam cerca de 50 s para exportar em duas CPUs. Exporte uma vez, depois de aprovar as folhas.

## O que tem na pasta de um filme

| Arquivo | O que é |
|---|---|
| `filme.json` | título, nome do MP4, logo, volume alvo; `imagens` lista outros arquivos usados |
| `scenes.json` | cenas com duração, cores, fontes e descrição (é o que o player do artifact lê) |
| `textos.pt-BR.json` | todo texto que aparece na tela, por chave (`W.tx.chave`) |
| `base.css`, `shared.js` | cores e estilos; `W.cor` repete as cores para o canvas |
| `shared-1-kit.js` | tempo, entrada de palavras, caixas |
| `shared-2-camera.js` | 3D em canvas, sem biblioteca |
| `shared-2-pecas.js` | as peças de movimento dos seis filmes |
| `shared-3-filme.js` | **o filme**: é aqui que se trabalha |
| `cue.json` / `score.js` | som do MP4 / som do player do artifact |

O script gera sozinho `scene-<id>.js`, `W.from` (início de cada cena) e `W.lang`.

## A regra que sustenta tudo

O filme é uma função do tempo: `W.P.filme.build(root, kit)` monta o palco uma vez e devolve `render(t)`, que desenha **qualquer** segundo sem depender do anterior. Todas as cenas chamam a mesma função com o tempo global, então a "cena" é só um marcador na linha do tempo e não existe corte. Por isso: nada de `requestAnimationFrame`, `setTimeout`, transição em CSS, `Math.random()` ou estado guardado entre quadros. Aleatório fixo sai de `Math.sin(i * 12.9) * 43758.5 % 1`.

Como cada cena monta a sua cópia do palco, ids de SVG (gradiente, clipPath) precisam ser únicos por cópia (`'g' + (W.n = (W.n || 0) + 1)`). Um id repetido aponta para um palco escondido e o preenchimento some.

## Limites

- Números, nomes e telas inventados levam na tela "Imagens ilustrativas, com dados de demonstração". Dado real de cliente, credencial e senha encontrados em repositório nunca entram no filme, nem na resposta.
- O filme só promete o que o produto faz. Função que ainda não existe leva "em breve"; na dúvida, entra na lista do que ele precisa confirmar.
- Nada pisca mais de três vezes por segundo.
- Não use serviço pago de geração (Magnific e parecidos) sem ele pedir naquele filme; se usar, diga quantos créditos custou.
- Se um filme de referência for enviado, estude ritmo e estrutura e crie outra coisa: não copie personagem, tela, marca nem música.
