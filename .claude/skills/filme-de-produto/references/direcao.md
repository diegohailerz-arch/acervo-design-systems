# Direção: movimento, texto e transição

Quase tudo aqui veio de uma correção do Diego ou de um defeito achado nas folhas de contato.

## Transição

- **Nenhum quadro vazio.** Se, no meio da troca, um quadro parado mostrar só uma forma lisa num fundo vazio, a transição está errada. Pare no meio de cada uma e olhe.
- O que sai **causa** ou **vira** o que entra: o botão solta a linha, o painel se deita, a usina pousa na coluna.
- Em objeto que muda de forma, o conteúdo novo começa a entrar antes de o antigo sumir, e o desfoque existe só durante a troca (`W.forma`).
- Vermelho e verde não se misturam direto: o meio é marrom. Passe por um tom claro, em 0,15 a 0,3 s, ou cubra com uma varredura.

## Ritmo

- Frase na tela: 1 s mais 0,3 s por palavra. Cartão com título e apoio: pelo menos 2 s parado, sem outra coisa disputando atenção.
- Depois de um movimento grande, 0,5 s de quase repouso, para o olho achar o assunto.
- Quase repouso não é congelar: a câmera segue com um giro de 5 a 10 graus ao longo da cena.
- Entrada em sequência: 0,03 a 0,1 s entre itens, no máximo 0,8 s no total.
- `W.eIO` para deslocar, `W.eOut` para aparecer, `W.pop` para pousar, linear (`x => x`) só entre chaves de um movimento que continua.

## Texto

- Legenda de 56 a 76 px, nome de item 38 a 44 px, apoio nunca menor que 25 px (em 1920 x 1080). O filme é visto no celular.
- Legenda sempre no mesmo canto durante o filme. Se a imagem passa por baixo, ponha um véu do tom do fundo (`.veu`), que some com a legenda.
- Entrada por palavra, saindo do desfoque (`W.split` uma vez, `W.wordsIn` em cada quadro).

## Composição

- O assunto ocupa pelo menos metade da altura da tela. Mapa pequeno no meio de um fundo claro parece slide.
- Uma cor de alerta por quadro e um só ponto de alerta. Verde da marca é o "normal".
- Várias opções lado a lado: um controle segmentado, não pílulas soltas e apertadas.
- Sombra, chão e uma luz de fundo fraca dão profundidade; brilho em tudo tira.

## 3D sem biblioteca

`W.camera(g, {cx, cy, zoom, giro, alt, foco})` devolve `p(x, y, z)` (ponto na tela), `poli`, `prisma`, `fundo` (ordem) e `fora` (está fora da tela).

- Desenhe do fundo para a frente: ordene por `cam.fundo(x, y)`.
- Descarte com `cam.fora` antes de desenhar: em zoom alto quase tudo está fora.
- Nível de detalhe por zoom, com entrada gradual em escala logarítmica.
- `alt` 90 é vista de cima; 50 a 57 para conjunto; 27 a 40 para detalhe.
- Funciona no player do artifact e no MP4 sem baixar nada.

## Revisão antes de exportar

1. Folha geral de 0,75 em 0,75 s: a história se entende sem som?
2. Folha de 0,1 em 0,1 s em cada transição: há quadro vazio, marrom ou com texto sobre texto?
3. Leia toda legenda em voz alta durante o tempo em que fica na tela.
4. O número mostrado bate com o desenho (barras, contagens, porcentagens)?
5. O último quadro serve de capa?

Quando ele mandar um print com uma queixa, ache o segundo exato, veja a folha de 0,1 s em volta e corrija a causa. Procure o mesmo defeito no resto do filme antes de reenviar.
