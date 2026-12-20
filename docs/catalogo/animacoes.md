# Catálogo: Animações

64 elementos · rota `#animacoes` · gerado por `scripts/catalogo.mjs` em cada build (não edite à mão).
Caminhos relativos a `src/secoes/`. Abra só as faixas indicadas (`arquivo:início-fim`, linhas contadas a partir de 1).

## Vale para todos

- Função `card()` que monta a moldura: `animacoes.js:14`
- Começo do comportamento (variáveis locais que os blocos usam): `animacoes.js:66-68`
- Blocos comuns de `animacoes.js`: Botões Repetir `301-304`
- Função `card()` que monta a moldura: `animacoes-mais.js:4`
- Começo do comportamento (variáveis locais que os blocos usam): `animacoes-mais.js:22-25`
- Blocos comuns de `animacoes-mais.js`: Botões Repetir `72-74`
- Função `card()` que monta a moldura: `animacoes-bits.js:5`
- Começo do comportamento (variáveis locais que os blocos usam): `animacoes-bits.js:28-31`
- Função `card()` que monta a moldura: `animacoes-ponteiro.js:5`
- Começo do comportamento (variáveis locais que os blocos usam): `animacoes-ponteiro.js:24-27`
- Blocos comuns de `animacoes-ponteiro.js`: Botões Repetir `111-114`
- CSS compartilhado (moldura do card e classes usadas por vários elementos: `.an-again` `.an-card` `.an-grid` `.an-hint` `.an-meta` `.an-stage`): `animacoes.css:2-10,298-299`
- Tokens de cor e de movimento, `Mola` e `$`: seção "Kit compartilhado" do `README.md`.

## Elementos

| id | Elemento | O que é | HTML | JS (blocos e apoio) | CSS |
|---|---|---|---|---|---|
| `island` | Ilha dinâmica | Pílula que cresce com mola para mostrar atividade em andamento. | `animacoes.js:26` | `animacoes.js:70-72` | `animacoes.css:13-25` |
| `notif` | Notificações empilhadas | Banners que descem com mola e somem sozinhos depois de alguns segundos. | `animacoes.js:27` | `animacoes.js:16-17,74-79` | `animacoes.css:28-35` `vitrine.css:155-158` |
| `sbtn` | Botão com estados | Do texto para o carregando e para o concluído, com a largura mudando suavemente. | `animacoes.js:28` | `animacoes.js:3-13,81-83` | `animacoes.css:38-45` |
| `like` | Curtir | Coração com pulso e partículas, e o contador sobe junto. | `animacoes.js:29` | `animacoes.js:3-13,85-86` | `animacoes.css:43-45,48-58` |
| `loaders` | Indicadores de carregamento | Indicador de atividade de 8 traços, arco giratório, três pontos e barra indeterminada. | `animacoes.js:30` | — | `animacoes.css:44,61-75` |
| `dl` | Download com anel | Clique para baixar; o anel enche e o ícone vira um quadrado de parar. | `animacoes.js:31` | `animacoes.js:88-93` | `animacoes.css:78-85` |
| `sk` | Skeleton para conteúdo | Silhueta com brilho enquanto carrega, depois o conteúdo entra em cascata. | `animacoes.js:32` | `animacoes.js:95-99` | `animacoes.css:88-97` `vitrine.css:37` |
| `odo` | Contador rolante | Cada dígito rola como um odômetro até o novo valor. | `animacoes.js:33` | `animacoes.js:101-104` | `animacoes.css:100-103` `vitrine.css:34,123` |
| `tabs` | Tab bar | A pílula desliza com mola até a aba escolhida e o ícone dá um pulo. | `animacoes.js:34` | `animacoes.js:3-13,106-116` | `animacoes.css:43-45,106-112` |
| `acc` | Accordion | Abre e fecha com altura animada, sem saltos. | `animacoes.js:35` | `animacoes.js:3-13,118-119` | `animacoes.css:43-45,115-123` |
| `sheet` | Folha arrastável | Arraste a alça para cima ou para baixo; a folha encaixa em três alturas. | `animacoes.js:36` | `animacoes.js:121-132` | `animacoes.css:126-137` `vitrine.css:37` |
| `swipe` | Deslizar para excluir | Arraste uma linha para a esquerda. | `animacoes.js:37` | `animacoes.js:134-142` | `animacoes.css:126-128,140-147` |
| `tilt` | Cartão 3D | Inclina acompanhando o ponteiro, com reflexo de luz. | `animacoes.js:38` | `animacoes.js:144-148` | `animacoes.css:150-155` |
| `car` | Carrossel | Rolagem com encaixe; o ponto ativo se alonga. | `animacoes.js:39` | `animacoes.js:150-152` | `animacoes.css:158-164` |
| `chat` | Conversa | Bolhas que surgem com mola e indicador de digitação. | `animacoes.js:40` | `animacoes.js:154-158` | `animacoes.css:72,167-174` |
| `play` | Play e pausa | Os ícones giram e trocam; o equalizador acompanha. | `animacoes.js:41` | `animacoes.js:3-13,160-161` | `animacoes.css:24,43-45,177-186` |
| `conf` | Comemoração | Confete em canvas quando uma meta é batida. | `animacoes.js:42` | `animacoes.js:163-172` | `animacoes.css:189-191` `vitrine.css:155-158` |
| `ctx` | Menu de contexto | Clique no cartão: ele cresce, o fundo desfoca e o menu abre com zoom. | `animacoes.js:43` | `animacoes.js:174-178` | `animacoes.css:194-203` `vitrine.css:37` |
| `todo` | Lista de tarefas | O círculo enche com mola e o texto é riscado da esquerda para a direita. | `animacoes.js:44` | — | `animacoes.css:206-214` |
| `type` | Título que aparece | Palavras entram uma a uma, saindo do desfoque. | `animacoes.js:45` | `animacoes.js:180-182` | `animacoes.css:217-220` |
| `scramble` | Texto embaralhado | Caracteres aleatórios se resolvem letra a letra, da esquerda para a direita. | `animacoes.js:46` | `animacoes.js:184-189` | `animacoes.css:223-224` |
| `stream` | Texto em streaming | As palavras chegam uma a uma, como a resposta de um assistente, com o cursor piscando. | `animacoes.js:47` | `animacoes.js:191-195` | `animacoes.css:97,227-230` |
| `voice` | Visualizador de voz | Doze barras seguem uma voz simulada com molas rápidas. | `animacoes.js:48` | `animacoes.js:197-204` | `animacoes.css:233-235` |
| `beam` | Borda luminosa | Um feixe em gradiente cônico percorre a borda do cartão sem parar. | `animacoes.js:49` | — | `animacoes.css:44,238-241` `vitrine.css:34,37,123` |
| `gooey` | Menu gooey | O botão abre quatro bolhas que se fundem como líquido (filtro SVG). | `animacoes.js:50` | `animacoes.js:206-207` | `animacoes.css:244-251` |
| `deck` | Pilha de cartões | Arraste o cartão da frente para o lado, ou clique nele, e o próximo sobe com mola. | `animacoes.js:51` | `animacoes.js:209-221` | `animacoes.css:254-258` |
| `radial` | Menu radial | Clique ou segure o botão: seis ações surgem em círculo, uma após a outra. | `animacoes.js:52` | `animacoes.js:3-13,223-229` | `animacoes.css:43-45,261-266` |
| `stars` | Avaliação por estrelas | As estrelas crescem com mola ao passar o mouse e soltam partículas ao escolher. | `animacoes.js:53` | `animacoes.js:231-233` | `animacoes.css:57,269-276` `vitrine.css:37` |
| `clap` | Aplausos | Cada clique soma mais um no balão, que sobe com mola e some. | `animacoes.js:54` | `animacoes.js:235-241` | `animacoes.css:58,279-283` `vitrine.css:37` |
| `timeline` | Linha do tempo | Quatro etapas se completam em sequência: a linha enche e o check é desenhado. | `animacoes.js:55` | `animacoes.js:243-247` | `animacoes.css:286-296` |
| `marquee` | Faixa infinita | Nomes rolam sem fim e as bordas somem em degradê. | `animacoes.js:56` | `animacoes.js:18` | `animacoes-mais.css:3-7,66` |
| `mask` | Revelação por máscara | Cada linha do título sobe de dentro de uma máscara, uma depois da outra. | `animacoes.js:57` | `animacoes.js:249-250` | `animacoes-mais.css:7,10-15,66` |
| `morph` | Forma que se transforma | Clique: os doze pontos do contorno viajam com mola até a próxima forma, girando junto. | `animacoes.js:58` | `animacoes.js:20-21,252-264` | `animacoes-mais.css:18-21` |
| `dots` | Onda na grade | Clique em qualquer ponto: uma onda sai dali e atravessa a grade, com atraso pela distância. | `animacoes.js:59` | `animacoes.js:266-271` | `animacoes-mais.css:7,24-27,66` |
| `spot` | Holofote nos cartões | Uma luz segue o ponteiro e acende a borda dos cartões mais próximos. | `animacoes.js:60` | `animacoes.js:273-276` | `animacoes-mais.css:30-36` |
| `draw` | Traço que se desenha | O contorno do logo é desenhado e depois preenchido, como numa vinheta. | `animacoes.js:61` | `animacoes.js:278-279` | `animacoes-mais.css:7,39-44,66` |
| `vtx` | Elemento compartilhado | Clique numa cor: o quadrado vira o cabeçalho da página de detalhe (View Transitions). | `animacoes.js:62` | `animacoes.js:281-290` | `animacoes-mais.css:7,47-56,66` |
| `flip` | Lista que reordena | Ordene a lista: cada linha viaja até o novo lugar com mola (técnica FLIP). | `animacoes.js:63` | `animacoes.js:292-299` | `animacoes-mais.css:59-64` `vitrine.css:42-51` |
| `amShim` | Texto com brilho | Um brilho atravessa o texto enquanto algo é processado, e a frase troca com desfoque. | `animacoes-mais.js:12` | `animacoes-mais.js:5,27-30` | `animacoes-mais.css:70-75` |
| `amFlap` | Painel de embarque | Cada letra passa pelo alfabeto até chegar no lugar, com a aba girando a cada troca, como nos painéis de aeroporto. | `animacoes-mais.js:13` | `animacoes-mais.js:6,32-39` | `animacoes-mais.css:78-82` |
| `amVira` | Cartão que vira | Clique: o cartão gira em 3D com mola e mostra o verso. | `animacoes-mais.js:14` | `animacoes-mais.js:41-42` | `animacoes-mais.css:85-93` |
| `amIcs` | Ícone que se transforma | Menu vira fechar, mais vira menos e a seta de enviar vira um check: o mesmo ícone muda de sentido sem trocar de lugar. | `animacoes-mais.js:15` | `animacoes-mais.js:44-46` | `animacoes-mais.css:96-108` |
| `amSt` | Barras de stories | A barra do topo enche e passa sozinha para o próximo quadro. | `animacoes-mais.js:16` | `animacoes-mais.js:7,48-56` | `animacoes-mais.css:111-124` |
| `amRol` | Revelação ao rolar | Role a lista: a barra do topo mostra o progresso, o título encolhe e cada bloco entra com mola quando aparece. | `animacoes-mais.js:17` | `animacoes-mais.js:8,58-63` | `animacoes-mais.css:127-137` |
| `amBusca` | Busca que expande | O botão de lupa estica com mola até virar o campo, e as sugestões entram em cascata. | `animacoes-mais.js:18` | `animacoes-mais.js:9,65-70` | `animacoes-mais.css:124,140-151` |
| `amAur` | Aurora | Três manchas de cor desfocadas se movem devagar atrás do conteúdo. | `animacoes-mais.js:19` | — | `animacoes-mais.css:154-161` `vitrine.css:34,123` |
| `abGira` | Texto giratório | A palavra troca sozinha: as letras sobem em cascata e a pílula ajusta a largura com mola. | `animacoes-bits.js:17` | `animacoes-bits.js:6,33-39` | `animacoes-bits.css:3-8,40,50,61,71-73` |
| `abFunde` | Texto que se funde | Uma palavra derrete na outra: desfoque cruzado mais um filtro de limiar, que junta as duas formas. | `animacoes-bits.js:18` | `animacoes-bits.js:7-9,41-44` | `animacoes-bits.css:11-13,40,50,61,71-73` |
| `abProx` | Texto por proximidade | Passe o ponteiro: cada letra cresce, sobe e ganha cor conforme a distância. | `animacoes-bits.js:19` | `animacoes-bits.js:8,46-52,66-68` | `animacoes-bits.css:16-17` |
| `abCont` | Contorno revelado | O texto é só contorno; uma luz segue o ponteiro com mola e acende o traço em degradê. | `animacoes-bits.js:20` | `animacoes-bits.js:9,54-59` | `animacoes-bits.css:20-22` |
| `abCirc` | Texto circular | A frase gira devagar em volta do botão; no hover, o anel dá um tranco com mola. | `animacoes-bits.js:21` | `animacoes-bits.js:9` | `animacoes-bits.css:25-32,40,50,61,71-73` |
| `abMet` | Meteoros | Riscos de luz cruzam o cartão em diagonal, cada um com seu tempo. | `animacoes-bits.js:22` | `animacoes-bits.js:12` | `animacoes-bits.css:35-40,50,61,71-73` `vitrine.css:34,123` |
| `abOndas` | Ondas concêntricas | Anéis respiram em volta do botão; o clique solta um pulso que atravessa todos. | `animacoes-bits.js:23` | `animacoes-bits.js:9-11,61-68` | `animacoes-bits.css:40,43-51,61,71-73` |
| `abOrb` | Órbitas | Ícones giram em duas órbitas, em sentidos opostos, sem tombar. | `animacoes-bits.js:24` | `animacoes-bits.js:9-13` | `animacoes-bits.css:40,50,54-61,71-73` |
| `abFeixe` | Feixe entre nós | Um feixe de luz corre pelas linhas das fontes até o centro e dali para a saída: mostra dados em trânsito. | `animacoes-bits.js:25` | `animacoes-bits.js:9-11,14` | `animacoes-bits.css:40,50,61,64-73` |
| `apPix` | Grade de pixels | No hover, pixels acendem do centro para as bordas e ficam cintilando; ao sair, apagam de fora para dentro. | `animacoes-ponteiro.js:13` | `animacoes-ponteiro.js:29-41` | `animacoes-ponteiro.css:3-7` `vitrine.css:34,123` |
| `apFa` | Faíscas no clique | Cada clique solta oito riscos que se afastam e somem: resposta imediata, em qualquer ponto da área. | `animacoes-ponteiro.js:14` | `animacoes-ponteiro.js:43-47` | `animacoes-ponteiro.css:10-15,53,85` |
| `apLente` | Lente | Uma lupa segue o ponteiro e amplia o que está embaixo: boa para letra miúda, mapa e detalhe de produto. | `animacoes-ponteiro.js:15` | `animacoes-ponteiro.js:9,49-55` | `animacoes-ponteiro.css:18-27` |
| `apSegue` | Destaque que segue | O fundo do item viaja com mola até a linha sob o ponteiro, em vez de piscar de uma para outra. | `animacoes-ponteiro.js:16` | `animacoes-ponteiro.js:6,57-62` | `animacoes-ponteiro.css:30-36,53,85` |
| `apBorda` | Entrada pela borda | A camada entra pelo lado por onde o ponteiro chegou e sai pelo lado por onde ele foi embora. | `animacoes-ponteiro.js:17` | `animacoes-ponteiro.js:64-71` | `animacoes-ponteiro.css:39-46,53,85` |
| `apLeque` | Cartões em leque | Os cartões chegam quicando e ficam em leque; o que recebe o ponteiro endireita e empurra os vizinhos. | `animacoes-ponteiro.js:18` | `animacoes-ponteiro.js:7,73-78` | `animacoes-ponteiro.css:49-53,85` |
| `apComp` | Antes e depois | Arraste a alça (ou use as setas) para comparar o rascunho com a tela final. | `animacoes-ponteiro.js:19` | `animacoes-ponteiro.js:9-10,80-88` | `animacoes-ponteiro.css:56-66` |
| `apC3d` | Carrossel 3D | Os cartões ficam em perspectiva e o escolhido vem para a frente com mola. | `animacoes-ponteiro.js:20` | `animacoes-ponteiro.js:8,90-98` | `animacoes-ponteiro.css:53,69-73,85` |
| `apCur` | Cursor com etiqueta | O cursor vira uma seta com nome, a etiqueta vem atrás com uma mola mais lenta e muda conforme o alvo. | `animacoes-ponteiro.js:21` | `animacoes-ponteiro.js:100-109` | `animacoes-ponteiro.css:76-83` |
