# Mapa do repositório

Gerado por `scripts/mapa.mjs` em cada build. Não edite à mão.
Use `arquivo:linha` para abrir só o trecho que importa.

## src/index.html (50 linhas)

- `src/index.html:10` __CSS__
- `src/index.html:48` __JS__

## src/base.css (225 linhas)

- `src/base.css:55` Menu completo: todas as seções em grupos, tema e som
- `src/base.css:71` Larguras médias: some o status, depois os links (o menu ····· tem todos)
- `src/base.css:75` Hero
- `src/base.css:84` Stage: UI primitives with Figma-like selection
- `src/base.css:111` Stat tiles
- `src/base.css:119` Section
- `src/base.css:127` List rows
- `src/base.css:140` Filters
- `src/base.css:151` Grid of cards (directories / components / portals)
- `src/base.css:164` Checklist
- `src/base.css:182` About
- `src/base.css:189` Command palette
- `src/base.css:200` Responsive

## src/app.js (277 linhas)

- `src/app.js:1` Dados injetados por scripts/build.mjs a partir de data/*.json
- `src/app.js:2` constante DATA
- `src/app.js:3` Tipos de data/diretorios.json que pertencem à página Motion; o resto fica em Diretórios
- `src/app.js:4` constante MOTION_TIPOS
- `src/app.js:5` constante REFS_MOTION
- `src/app.js:7` constante PECAS_FONTE
- `src/app.js:8` constante SYS
- `src/app.js:9` constante CATS
- `src/app.js:11` Utilidades
- `src/app.js:21` Tipos de data/audio.json que pertencem à página Trilha sonora; o resto fica em Áudio
- `src/app.js:22` constante TRILHA_TIPOS
- `src/app.js:23` constante REFS_TRILHA
- `src/app.js:24` constante ROUTES
- `src/app.js:29` constante PRINCIPAIS
- `src/app.js:30` constante MENU_GRUPOS
- `src/app.js:32` função navTopo()
- `src/app.js:36` função sysRow()
- `src/app.js:46` função linkCard()
- `src/app.js:48` Glifos dos componentes, desenhados em HTML com tokens
- `src/app.js:49` função glyph()
- `src/app.js:114` padrões vindos de Kobra, beUI, Reverse UI, Libraries.dev e Evil Charts
- `src/app.js:161` Views
- `src/app.js:165` inicio: definida em src/secoes/estudio.js (cena 3D, trilho e mural)
- `src/app.js:166` bloco sistemas()
- `src/app.js:179` bloco diretorios()
- `src/app.js:188` bloco componentes()
- `src/app.js:197` bloco portais()
- `src/app.js:205` bloco checklist()
- `src/app.js:214` bloco sobre()
- `src/app.js:229` Comportamento por view
- `src/app.js:230` constante AFTER
- `src/app.js:231` bloco inicio()
- `src/app.js:232` bloco sistemas()
- `src/app.js:244` bloco diretorios()
- `src/app.js:250` bloco componentes()
- `src/app.js:262` bloco checklist()

## src/rotas.js (102 linhas)

- `src/rotas.js:1` Roteamento por hash, tema e busca geral (Ctrl+K). Roda depois das seções extras.
- `src/rotas.js:3` função route()
- `src/rotas.js:17` função pausarFora()
- `src/rotas.js:24` constante CONTA
- `src/rotas.js:26` função contar()
- `src/rotas.js:27` Menu ·····: abre embaixo da barra; fecha com Esc, clique fora ou troca de página
- `src/rotas.js:28` função fecharMenu()
- `src/rotas.js:42` Tema
- `src/rotas.js:48` Busca geral
- `src/rotas.js:49` constante INDEX
- `src/rotas.js:61` função palDraw()
- `src/rotas.js:67` função palOpen()
- `src/rotas.js:68` função palClose()

## src/secoes/animacoes-bits.css (74 linhas)

- `src/secoes/animacoes-bits.css:2` 47 Texto giratório
- `src/secoes/animacoes-bits.css:10` 48 Texto que se funde
- `src/secoes/animacoes-bits.css:15` 49 Texto por proximidade
- `src/secoes/animacoes-bits.css:19` 50 Contorno revelado
- `src/secoes/animacoes-bits.css:24` 51 Texto circular
- `src/secoes/animacoes-bits.css:34` 52 Meteoros
- `src/secoes/animacoes-bits.css:42` 53 Ondas concêntricas
- `src/secoes/animacoes-bits.css:53` 54 Órbitas
- `src/secoes/animacoes-bits.css:63` 55 Feixe entre nós

## src/secoes/animacoes-bits.js (75 linhas)

- `src/secoes/animacoes-bits.js:6` constante GIRA
- `src/secoes/animacoes-bits.js:7` constante FUNDE
- `src/secoes/animacoes-bits.js:8` constante PROX
- `src/secoes/animacoes-bits.js:12` constante METEOROS
- `src/secoes/animacoes-bits.js:13` constante ORBITA
- `src/secoes/animacoes-bits.js:14` constante FEIXES
- `src/secoes/animacoes-bits.js:16` constante MAIS_V
- `src/secoes/animacoes-bits.js:28` constante MAIS_AFTER
- `src/secoes/animacoes-bits.js:33` Texto giratório
- `src/secoes/animacoes-bits.js:41` Texto que se funde
- `src/secoes/animacoes-bits.js:46` Texto por proximidade
- `src/secoes/animacoes-bits.js:54` Contorno revelado
- `src/secoes/animacoes-bits.js:61` Ondas concêntricas
- `src/secoes/animacoes-bits.js:66` Botões Repetir
- `src/secoes/animacoes-bits.js:71` Liga os cards novos à página de Animações
- `src/secoes/animacoes-bits.js:72` página #animacoes
- `src/secoes/animacoes-bits.js:73` comportamento #animacoes

## src/secoes/animacoes-mais.css (162 linhas)

- `src/secoes/animacoes-mais.css:2` 31 Faixa infinita
- `src/secoes/animacoes-mais.css:9` 32 Revelação por máscara
- `src/secoes/animacoes-mais.css:17` 33 Forma que se transforma
- `src/secoes/animacoes-mais.css:23` 34 Onda na grade
- `src/secoes/animacoes-mais.css:29` 35 Holofote nos cartões
- `src/secoes/animacoes-mais.css:38` 36 Traço que se desenha
- `src/secoes/animacoes-mais.css:46` 37 Elemento compartilhado
- `src/secoes/animacoes-mais.css:58` 38 Lista que reordena
- `src/secoes/animacoes-mais.css:68` ===== Parte 3: cards 39 a 46 (animacoes-mais.js) =====
- `src/secoes/animacoes-mais.css:69` 39 Texto com brilho
- `src/secoes/animacoes-mais.css:77` 40 Painel de embarque
- `src/secoes/animacoes-mais.css:84` 41 Cartão que vira
- `src/secoes/animacoes-mais.css:95` 42 Ícone que se transforma
- `src/secoes/animacoes-mais.css:110` 43 Barras de stories
- `src/secoes/animacoes-mais.css:126` 44 Revelação ao rolar
- `src/secoes/animacoes-mais.css:139` 45 Busca que expande
- `src/secoes/animacoes-mais.css:153` 46 Aurora

## src/secoes/animacoes-mais.js (81 linhas)

- `src/secoes/animacoes-mais.js:5` constante FRASES
- `src/secoes/animacoes-mais.js:6` constante FLAP
- `src/secoes/animacoes-mais.js:7` constante STORIES
- `src/secoes/animacoes-mais.js:8` constante BLOCOS
- `src/secoes/animacoes-mais.js:11` constante MAIS_V
- `src/secoes/animacoes-mais.js:22` constante MAIS_AFTER
- `src/secoes/animacoes-mais.js:27` Texto com brilho
- `src/secoes/animacoes-mais.js:32` Painel de embarque
- `src/secoes/animacoes-mais.js:41` Cartão que vira
- `src/secoes/animacoes-mais.js:44` Ícone que se transforma
- `src/secoes/animacoes-mais.js:48` Barras de stories
- `src/secoes/animacoes-mais.js:58` Revelação ao rolar
- `src/secoes/animacoes-mais.js:65` Busca que expande
- `src/secoes/animacoes-mais.js:72` Botões Repetir
- `src/secoes/animacoes-mais.js:77` Liga os cards novos à página de Animações
- `src/secoes/animacoes-mais.js:78` página #animacoes
- `src/secoes/animacoes-mais.js:79` comportamento #animacoes

## src/secoes/animacoes-ponteiro.css (86 linhas)

- `src/secoes/animacoes-ponteiro.css:2` 56 Grade de pixels
- `src/secoes/animacoes-ponteiro.css:9` 57 Faíscas no clique
- `src/secoes/animacoes-ponteiro.css:17` 58 Lente
- `src/secoes/animacoes-ponteiro.css:29` 59 Destaque que segue
- `src/secoes/animacoes-ponteiro.css:38` 60 Entrada pela borda
- `src/secoes/animacoes-ponteiro.css:48` 61 Cartões em leque
- `src/secoes/animacoes-ponteiro.css:55` 62 Antes e depois
- `src/secoes/animacoes-ponteiro.css:68` 63 Carrossel 3D
- `src/secoes/animacoes-ponteiro.css:75` 64 Cursor com etiqueta

## src/secoes/animacoes-ponteiro.js (121 linhas)

- `src/secoes/animacoes-ponteiro.js:6` constante MENU
- `src/secoes/animacoes-ponteiro.js:7` constante LEQUE
- `src/secoes/animacoes-ponteiro.js:8` constante GALERIA
- `src/secoes/animacoes-ponteiro.js:9` constante BARRAS
- `src/secoes/animacoes-ponteiro.js:12` constante MAIS_V
- `src/secoes/animacoes-ponteiro.js:24` constante MAIS_AFTER
- `src/secoes/animacoes-ponteiro.js:29` Grade de pixels
- `src/secoes/animacoes-ponteiro.js:43` Faíscas no clique
- `src/secoes/animacoes-ponteiro.js:49` Lente
- `src/secoes/animacoes-ponteiro.js:57` Destaque que segue
- `src/secoes/animacoes-ponteiro.js:64` Entrada pela borda
- `src/secoes/animacoes-ponteiro.js:73` Cartões em leque
- `src/secoes/animacoes-ponteiro.js:80` Antes e depois
- `src/secoes/animacoes-ponteiro.js:90` Carrossel 3D
- `src/secoes/animacoes-ponteiro.js:100` Cursor com etiqueta
- `src/secoes/animacoes-ponteiro.js:111` Botões Repetir
- `src/secoes/animacoes-ponteiro.js:117` Liga os cards novos à página de Animações
- `src/secoes/animacoes-ponteiro.js:118` página #animacoes
- `src/secoes/animacoes-ponteiro.js:119` comportamento #animacoes

## src/secoes/animacoes.css (300 linhas)

- `src/secoes/animacoes.css:1` Animações: elementos de UI com movimento. Usa os tokens --vt-*
- `src/secoes/animacoes.css:12` 1 Ilha dinâmica
- `src/secoes/animacoes.css:27` 2 Notificações
- `src/secoes/animacoes.css:37` 3 Botão com estados
- `src/secoes/animacoes.css:47` 4 Curtir
- `src/secoes/animacoes.css:60` 5 Indicadores de carregamento
- `src/secoes/animacoes.css:77` 6 Anel de download
- `src/secoes/animacoes.css:87` 7 Skeleton
- `src/secoes/animacoes.css:99` 8 Contador rolante
- `src/secoes/animacoes.css:105` 9 Tab bar
- `src/secoes/animacoes.css:114` 10 Accordion
- `src/secoes/animacoes.css:125` 11 Aparelho (sheet e lista)
- `src/secoes/animacoes.css:139` 12 Deslizar para excluir
- `src/secoes/animacoes.css:149` 13 Cartão 3D
- `src/secoes/animacoes.css:157` 14 Carrossel
- `src/secoes/animacoes.css:166` 15 Chat
- `src/secoes/animacoes.css:176` 16 Play/pause
- `src/secoes/animacoes.css:188` 17 Confete
- `src/secoes/animacoes.css:193` 18 Menu de contexto
- `src/secoes/animacoes.css:205` 19 Lista de tarefas
- `src/secoes/animacoes.css:216` 20 Texto que aparece
- `src/secoes/animacoes.css:222` 21 Texto embaralhado
- `src/secoes/animacoes.css:226` 22 Texto em streaming
- `src/secoes/animacoes.css:232` 23 Visualizador de voz
- `src/secoes/animacoes.css:237` 24 Borda luminosa
- `src/secoes/animacoes.css:243` 25 Menu gooey
- `src/secoes/animacoes.css:253` 26 Pilha de cartões
- `src/secoes/animacoes.css:260` 27 Menu radial
- `src/secoes/animacoes.css:268` 28 Estrelas
- `src/secoes/animacoes.css:278` 29 Aplausos
- `src/secoes/animacoes.css:285` 30 Linha do tempo

## src/secoes/animacoes.js (307 linhas)

- `src/secoes/animacoes.js:1` Animações: elementos de UI com movimento (cards 1 a 38; 39 em diante em animacoes-mais.js)
- `src/secoes/animacoes.js:16` constante NOTIFS
- `src/secoes/animacoes.js:18` constante MQ
- `src/secoes/animacoes.js:19` Formas do morph: raios de 12 pontos em volta do centro (círculo, flor, estrela, gota)
- `src/secoes/animacoes.js:20` constante FORMAS
- `src/secoes/animacoes.js:21` constante FORMAS_NOME
- `src/secoes/animacoes.js:23` página #animacoes
- `src/secoes/animacoes.js:66` comportamento #animacoes
- `src/secoes/animacoes.js:70` Ilha
- `src/secoes/animacoes.js:74` Notificações
- `src/secoes/animacoes.js:81` Botão com estados
- `src/secoes/animacoes.js:85` Curtir
- `src/secoes/animacoes.js:88` Download
- `src/secoes/animacoes.js:95` Skeleton
- `src/secoes/animacoes.js:101` Odômetro
- `src/secoes/animacoes.js:106` Tab bar
- `src/secoes/animacoes.js:118` Accordion
- `src/secoes/animacoes.js:121` Folha arrastável
- `src/secoes/animacoes.js:134` Deslizar para excluir
- `src/secoes/animacoes.js:144` Cartão 3D
- `src/secoes/animacoes.js:150` Carrossel
- `src/secoes/animacoes.js:154` Conversa
- `src/secoes/animacoes.js:160` Play
- `src/secoes/animacoes.js:163` Confete
- `src/secoes/animacoes.js:174` Menu de contexto
- `src/secoes/animacoes.js:180` Título
- `src/secoes/animacoes.js:184` Texto embaralhado
- `src/secoes/animacoes.js:191` Texto em streaming
- `src/secoes/animacoes.js:197` Visualizador de voz
- `src/secoes/animacoes.js:206` Menu gooey
- `src/secoes/animacoes.js:209` Pilha de cartões
- `src/secoes/animacoes.js:223` Menu radial
- `src/secoes/animacoes.js:231` Estrelas
- `src/secoes/animacoes.js:235` Aplausos
- `src/secoes/animacoes.js:243` Linha do tempo
- `src/secoes/animacoes.js:249` Revelação por máscara
- `src/secoes/animacoes.js:252` Forma que se transforma
- `src/secoes/animacoes.js:266` Onda na grade
- `src/secoes/animacoes.js:273` Holofote nos cartões
- `src/secoes/animacoes.js:278` Traço que se desenha
- `src/secoes/animacoes.js:281` Elemento compartilhado
- `src/secoes/animacoes.js:292` Lista que reordena
- `src/secoes/animacoes.js:301` Botões Repetir

## src/secoes/audio.css (33 linhas)

- `src/secoes/audio.css:1` Áudio: mesa de sons de interface e referências. Prefixo au

## src/secoes/audio.js (125 linhas)

- `src/secoes/audio.js:3` constante SONS
- `src/secoes/audio.js:5` constante KITS
- `src/secoes/audio.js:13` Motor
- `src/secoes/audio.js:14` função motor()
- `src/secoes/audio.js:20` função osc()
- `src/secoes/audio.js:26` função chiado()
- `src/secoes/audio.js:33` Toca um som pelo id. Devolve a duração em segundos (0 se o navegador não tem Web Audio)
- `src/secoes/audio.js:34` função tocar()
- `src/secoes/audio.js:46` constante COM_SOM
- `src/secoes/audio.js:65` Partitura do som: tempo no eixo x, altura (log) no eixo y
- `src/secoes/audio.js:66` função partitura()
- `src/secoes/audio.js:78` página #audio
- `src/secoes/audio.js:106` comportamento #audio

## src/secoes/campo-atos.js (85 linhas)

- `src/secoes/campo-atos.js:8` constante BAYER
- `src/secoes/campo-atos.js:15` Dois toros nas laterais, girando em sentidos opostos; em tela estreita, um só no meio
- `src/secoes/campo-atos.js:24` Grade própria de 8 px dentro da caixa de cada toro, mais fina que a do campo
- `src/secoes/campo-atos.js:41` Os pontos ficam fora da grade (livres) e deixam um rastro curto dos últimos quadros

## src/secoes/carregando.css (46 linhas)

- `src/secoes/carregando.css:14` barra e Start ocupam o mesmo lugar: a troca não mexe no resto da tela
- `src/secoes/carregando.css:29` Start apertado: fica aceso em amarelo, sem piscar
- `src/secoes/carregando.css:42` telas grandes: pixels triplicados

## src/secoes/carregando.js (145 linhas)

- `src/secoes/carregando.js:13` constante CZ
- `src/secoes/carregando.js:15` constante B4
- `src/secoes/carregando.js:19` Textura: desenha num canvas e guarda os pixels
- `src/secoes/carregando.js:20` função tex()
- `src/secoes/carregando.js:22` função texturas()
- `src/secoes/carregando.js:35` função faces()
- `src/secoes/carregando.js:43` função palco()
- `src/secoes/carregando.js:46` Fundo: verde que cai para as bordas, com uma grade fina; já sai pontilhado
- `src/secoes/carregando.js:50` Triângulo com textura afim (sem correção de perspectiva, de propósito)
- `src/secoes/carregando.js:58` ang = giro em torno do eixo vertical; sobe e brilho só mexem na saída
- `src/secoes/carregando.js:63` inclina o cartão, gira e olha um pouco de cima
- `src/secoes/carregando.js:65` sombra pontilhada no chão: estreita quando o cartão fica de lado e some conforme ele sobe
- `src/secoes/carregando.js:71` só as faces viradas para a câmera (em 0, 0, DIST)
- `src/secoes/carregando.js:79` função abrir()
- `src/secoes/carregando.js:98` Depois do Start o cartão gira rápido, sobe e clareia
- `src/secoes/carregando.js:103` Botão de controle: qualquer um vale como Start
- `src/secoes/carregando.js:108` função progresso()
- `src/secoes/carregando.js:113` função dissolver()
- `src/secoes/carregando.js:130` função esperar()
- `src/secoes/carregando.js:141` função fechar()

## src/secoes/codigo.css (14 linhas)

- (sem marcadores)

## src/secoes/codigo.js (159 linhas)

- `src/secoes/codigo.js:5` constante REPO
- `src/secoes/codigo.js:6` constante RAW
- `src/secoes/codigo.js:7` constante SECOES
- `src/secoes/codigo.js:8` constante TAG
- `src/secoes/codigo.js:15` constante PSEUDO
- `src/secoes/codigo.js:16` função cssDoCard()
- `src/secoes/codigo.js:53` JS: recorte do código-fonte da seção
- `src/secoes/codigo.js:54` função recortar()
- `src/secoes/codigo.js:80` constante SHIM
- `src/secoes/codigo.js:83` função jsFinal()
- `src/secoes/codigo.js:91` HTML do card com a cadeia de ancestrais (seção, grade) para o CSS alcançar
- `src/secoes/codigo.js:92` função htmlDoCard()
- `src/secoes/codigo.js:98` função pagina()
- `src/secoes/codigo.js:118` Janela
- `src/secoes/codigo.js:119` função abrir()
- `src/secoes/codigo.js:152` função decorar()

## src/secoes/estilos.css (4 linhas)

- `src/secoes/estilos.css:1` Estilos: reusa os cards de Peças de filme (.pf-*). Prefixo es

## src/secoes/estilos.js (55 linhas)

- `src/secoes/estilos.js:1` Estilos: linguagens visuais e sonoras para filmes feitos por código
- `src/secoes/estilos.js:4` constante ESTILOS
- `src/secoes/estilos.js:5` constante FONTES
- `src/secoes/estilos.js:16` função estiloCard()
- `src/secoes/estilos.js:23` página #estilos
- `src/secoes/estilos.js:35` comportamento #estilos
- `src/secoes/estilos.js:36` Grupos dependem da fonte escolhida

## src/secoes/estudio-3d.js (171 linhas)

- `src/secoes/estudio-3d.js:8` função iniciar()
- `src/secoes/estudio-3d.js:17` Tamanho: acompanha o painel; pixel ratio limitado para manter 60 quadros
- `src/secoes/estudio-3d.js:23` Tela em pé: a câmera procura o Diego e a Amora
- `src/secoes/estudio-3d.js:27` Câmera: entra de longe e encosta; o ponteiro dá paralaxe com mola
- `src/secoes/estudio-3d.js:30` Entrada: a imagem chega em blocos grandes e afina até o pixel
- `src/secoes/estudio-3d.js:33` Hover, etiquetas e clique
- `src/secoes/estudio-3d.js:54` Número de cada seção na mesma ordem do trilho e da barra lateral
- `src/secoes/estudio-3d.js:65` Clique: voo da câmera até o objeto e passagem em pixels para a seção
- `src/secoes/estudio-3d.js:66` função acionar()
- `src/secoes/estudio-3d.js:76` função festa()
- `src/secoes/estudio-3d.js:81` função latido()
- `src/secoes/estudio-3d.js:118` Laço
- `src/secoes/estudio-3d.js:122` função quadro()
- `src/secoes/estudio-3d.js:151` Movimento reduzido: um quadro parado
- `src/secoes/estudio-3d.js:162` função parar()

## src/secoes/estudio-cenario.js (64 linhas)

- `src/secoes/estudio-cenario.js:31` Plantas: vaso claro e folhas largas em hastes inclinadas (embaixo da escada e no mezanino)
- `src/secoes/estudio-cenario.js:50` Mezanino: fita de LED na borda (acende o que está embaixo) e mesa com monitor

## src/secoes/estudio-diego.js (55 linhas)

- `src/secoes/estudio-diego.js:9` constante PAC
- `src/secoes/estudio-diego.js:10` constante COR
- `src/secoes/estudio-diego.js:13` função montar()
- `src/secoes/estudio-diego.js:28` função criarPose()
- `src/secoes/estudio-diego.js:31` giro em eixo do boneco: local novo = paiMundo^-1 · R · paiMundo · local
- `src/secoes/estudio-diego.js:34` dobra de dedo: giro no eixo do próprio osso
- `src/secoes/estudio-diego.js:39` sentado, curvado para a frente; o tronco respira
- `src/secoes/estudio-diego.js:43` braço direito: antebraço na coxa; no trago a mão sobe até a boca
- `src/secoes/estudio-diego.js:45` braço esquerdo: antebraço na coxa; no hang loose sobe ao lado da cabeça e balança
- `src/secoes/estudio-diego.js:47` dedos: meio fechados em repouso; no hang loose só o polegar e o mindinho ficam abertos

## src/secoes/estudio-gente.js (147 linhas)

- `src/secoes/estudio-gente.js:10` Textura de ruído fino (trama de tecido ou pelo), compartilhada
- `src/secoes/estudio-gente.js:18` função tubo()
- `src/secoes/estudio-gente.js:28` função atualizar()
- `src/secoes/estudio-gente.js:40` Esfera esculpida: f(v) recebe o vértice unitário e devolve a escala [x,y,z] daquele ponto
- `src/secoes/estudio-gente.js:41` função esculpir()
- `src/secoes/estudio-gente.js:44` função diego()
- `src/secoes/estudio-gente.js:54` Fumaça: sprites macios na camada 2 que sobem da brasa e saem da boca depois do trago
- `src/secoes/estudio-gente.js:69` bolinhas(): dá um trago na hora e, quando a mão desce, solta três argolas
- `src/secoes/estudio-gente.js:78` Baforada: sai da boca (na cabeça do boneco a frente é o eixo x do osso)
- `src/secoes/estudio-gente.js:92` função amora()
- `src/secoes/estudio-gente.js:103` Pata de trás dobrada de lado: coxa cheia e a pata deitada no chão
- `src/secoes/estudio-gente.js:107` Pata da frente esticada para a frente
- `src/secoes/estudio-gente.js:110` Pescoço erguido, correntinha prateada com plaquinha
- `src/secoes/estudio-gente.js:123` Rabo deitado no chão, curvado para o lado

## src/secoes/estudio-modelos.js (199 linhas)

- `src/secoes/estudio-modelos.js:7` constante COR_TELA
- `src/secoes/estudio-modelos.js:9` função montar()
- `src/secoes/estudio-modelos.js:28` Osso: cápsula de a até b (pontos [x,y,z] no espaço do pai)
- `src/secoes/estudio-modelos.js:33` Tela de canvas: textura que se redesenha no laço
- `src/secoes/estudio-modelos.js:39` Sala: chão, paredes, teto com treliça (as texturas entram em acervoPS2.vestir)
- `src/secoes/estudio-modelos.js:51` Luz de preenchimento na escada e na parede do fundo
- `src/secoes/estudio-modelos.js:52` Contorno frio vindo da frente e da direita: separa os móveis escuros do fundo
- `src/secoes/estudio-modelos.js:56` Mezanino com guarda-corpo
- `src/secoes/estudio-modelos.js:61` Escada de aço sem espelho, encostada na parede do fundo
- `src/secoes/estudio-modelos.js:85` Arquibancada de carpete na frente da estante
- `src/secoes/estudio-modelos.js:88` Porta de vidro com a placa dos andares
- `src/secoes/estudio-modelos.js:99` Letreiro ARCHIVE em neon embaixo do mezanino
- `src/secoes/estudio-modelos.js:134` Poeira flutuando no feixe de luz
- `src/secoes/estudio-modelos.js:176` Animação: respiração, digitação, olhar, rabo e orelhas da Amora, telas e poeira
- `src/secoes/estudio-modelos.js:177` função anima()
- `src/secoes/estudio-modelos.js:187` função desenharAto()

## src/secoes/estudio-moveis.js (32 linhas)

- `src/secoes/estudio-moveis.js:9` Diretórios: três fichários de aço lado a lado

## src/secoes/estudio-objetos.js (143 linhas)

- `src/secoes/estudio-objetos.js:9` função criarKit()

## src/secoes/estudio-pagina.css (128 linhas)

- `src/secoes/estudio-pagina.css:26` Cartões: número da seção, entrada em cascata e odômetro
- `src/secoes/estudio-pagina.css:39` Prévia de Animações: posições de repouso (o movimento vem de estudio-pagina.js)
- `src/secoes/estudio-pagina.css:48` Régua: lupa nos traços e indicador que acompanha com mola
- `src/secoes/estudio-pagina.css:95` Rodapé: índice de todas as seções e a marca em pixel

## src/secoes/estudio-pagina.js (72 linhas)

- `src/secoes/estudio-pagina.js:10` constante B8
- `src/secoes/estudio-pagina.js:13` função ligar()
- `src/secoes/estudio-pagina.js:23` Inclinação 3D e "Abrir" magnético
- `src/secoes/estudio-pagina.js:34` Prévia de Animações: roda só enquanto o cartão aparece na tela
- `src/secoes/estudio-pagina.js:40` Bola: parábola (gravidade) com esticamento no ar e achatamento no chão
- `src/secoes/estudio-pagina.js:48` Régua com lupa e pontos do celular

## src/secoes/estudio-pos.js (61 linhas)

- `src/secoes/estudio-pos.js:8` constante VERT
- `src/secoes/estudio-pos.js:9` constante CLARO
- `src/secoes/estudio-pos.js:13` Gaussiana de 9 amostras feita com 5 leituras (aproveita o filtro linear da textura)
- `src/secoes/estudio-pos.js:14` constante BORRA
- `src/secoes/estudio-pos.js:19` constante FINAL
- `src/secoes/estudio-pos.js:34` 15 bits: cada canal em "niv" degraus, com o pontilhado preso à grade de baixa resolução
- `src/secoes/estudio-pos.js:38` função criar()
- `src/secoes/estudio-pos.js:52` W×H: a cena em baixa resolução; Wf×Hf: o quadro final, na resolução da tela

## src/secoes/estudio-ps2.js (70 linhas)

- `src/secoes/estudio-ps2.js:8` constante TEX
- `src/secoes/estudio-ps2.js:23` função kit()
- `src/secoes/estudio-ps2.js:37` textura(): uma das fotos embutidas acima, pronta para repetir
- `src/secoes/estudio-ps2.js:40` função vestir()
- `src/secoes/estudio-ps2.js:53` função objetos()

## src/secoes/estudio.css (126 linhas)

- `src/secoes/estudio.css:12` Painel 3D: sempre à noite, nos dois temas
- `src/secoes/estudio.css:17` Título sobre a cena, com um degradê escuro para a leitura
- `src/secoes/estudio.css:23` Marcadores: um ponto amarelo por seção principal; o nome aparece na seleção
- `src/secoes/estudio.css:43` Truques da Amora: corações em pixel e "AU!" sobem e somem
- `src/secoes/estudio.css:76` Prévias

## src/secoes/estudio.js (141 linhas)

- `src/secoes/estudio.js:7` constante THREE_URL
- `src/secoes/estudio.js:10` Número da seção: a mesma ordem das etiquetas do 3D e da passagem em pixels
- `src/secoes/estudio.js:11` constante NUM
- `src/secoes/estudio.js:12` constante SETA_BAIXO
- `src/secoes/estudio.js:15` Rodapé: esteira de monogramas, índice de todas as seções e a marca em pixel
- `src/secoes/estudio.js:18` constante COPIA
- `src/secoes/estudio.js:36` constante CARTOES
- `src/secoes/estudio.js:50` página #inicio
- `src/secoes/estudio.js:75` função telaMotion()
- `src/secoes/estudio.js:90` comportamento #inicio
- `src/secoes/estudio.js:94` Título: espera o estúdio (e a janela de carregamento) para entrar palavra por palavra
- `src/secoes/estudio.js:97` 3D: janela de carregamento só na primeira visita da sessão
- `src/secoes/estudio.js:119` função trilho()

## src/secoes/gif.css (19 linhas)

- `src/secoes/gif.css:1` Gravação de GIF: botão em cada card e janela com o resultado

## src/secoes/gif.js (92 linhas)

- `src/secoes/gif.js:4` constante SHOT
- `src/secoes/gif.js:5` constante GIFENC
- `src/secoes/gif.js:6` constante SECOES
- `src/secoes/gif.js:7` constante DUR
- `src/secoes/gif.js:8` constante QUADRO_A_QUADRO
- `src/secoes/gif.js:9` constante FPS
- `src/secoes/gif.js:16` Recomeça as animações CSS e Web Animations do card, para o GIF pegar do início
- `src/secoes/gif.js:17` função restart()
- `src/secoes/gif.js:22` função modal()
- `src/secoes/gif.js:40` Quadro a quadro: o card desenha o estado exato do segundo t (Interações)
- `src/secoes/gif.js:51` Ao vivo: para animações movidas por JS e bibliotecas externas
- `src/secoes/gif.js:85` função decorar()

## src/secoes/graficos.css (52 linhas)

- `src/secoes/graficos.css:1` Gráficos: usa os tokens --vt-* da Vitrine
- `src/secoes/graficos.css:35` Animações de entrada (desligadas com movimento reduzido)

## src/secoes/graficos.js (270 linhas)

- `src/secoes/graficos.js:1` Gráficos: 22 tipos com tooltip, animação de entrada e tabela (dados de exemplo)
- `src/secoes/graficos.js:4` constante SEQ
- `src/secoes/graficos.js:8` função rng()
- `src/secoes/graficos.js:10` constante MES3
- `src/secoes/graficos.js:11` função nice()
- `src/secoes/graficos.js:12` função grid()
- `src/secoes/graficos.js:13` função topBar()
- `src/secoes/graficos.js:14` função rightBar()
- `src/secoes/graficos.js:15` função mono()
- `src/secoes/graficos.js:23` 1. Linhas múltiplas
- `src/secoes/graficos.js:24` função multiLine()
- `src/secoes/graficos.js:37` 2. Rosca
- `src/secoes/graficos.js:38` função donut()
- `src/secoes/graficos.js:47` 3. Área empilhada
- `src/secoes/graficos.js:48` função stackedArea()
- `src/secoes/graficos.js:60` 4. Medidor
- `src/secoes/graficos.js:61` função gauge()
- `src/secoes/graficos.js:69` 5. Barras agrupadas
- `src/secoes/graficos.js:70` função grouped()
- `src/secoes/graficos.js:78` 6. Barras empilhadas
- `src/secoes/graficos.js:79` função stacked()
- `src/secoes/graficos.js:88` 7. Ranking horizontal
- `src/secoes/graficos.js:89` função ranking()
- `src/secoes/graficos.js:96` 8. Faixa (mín–máx)
- `src/secoes/graficos.js:97` função range()
- `src/secoes/graficos.js:104` 9. Mapa de calor (calendário)
- `src/secoes/graficos.js:105` função heat()
- `src/secoes/graficos.js:117` 10. Dispersão
- `src/secoes/graficos.js:118` função scatter()
- `src/secoes/graficos.js:126` 11. Histograma
- `src/secoes/graficos.js:127` função histo()
- `src/secoes/graficos.js:134` 12. Funil
- `src/secoes/graficos.js:135` função funnel()
- `src/secoes/graficos.js:143` 13. Cascata
- `src/secoes/graficos.js:144` função waterfall()
- `src/secoes/graficos.js:154` 14. Bullet
- `src/secoes/graficos.js:155` função bullet()
- `src/secoes/graficos.js:166` 15. Linha do tempo (Gantt)
- `src/secoes/graficos.js:167` função gantt()
- `src/secoes/graficos.js:176` 16. KPIs com sparkline
- `src/secoes/graficos.js:177` função kpis()
- `src/secoes/graficos.js:186` 17. Barras radiais
- `src/secoes/graficos.js:187` função radial()
- `src/secoes/graficos.js:193` função downBar()
- `src/secoes/graficos.js:195` 18. Barras divergentes
- `src/secoes/graficos.js:196` função diverging()
- `src/secoes/graficos.js:205` 19. Barras com linha de meta (mesma unidade, um eixo só)
- `src/secoes/graficos.js:206` função combo()
- `src/secoes/graficos.js:215` 20. Fluxo (Sankey de um nível)
- `src/secoes/graficos.js:216` função sankey()
- `src/secoes/graficos.js:226` 21. Orçamento por categoria (progresso com status)
- `src/secoes/graficos.js:227` função budget()
- `src/secoes/graficos.js:236` 22. Previsão com faixa de incerteza
- `src/secoes/graficos.js:237` função forecast()
- `src/secoes/graficos.js:254` página #graficos
- `src/secoes/graficos.js:260` comportamento #graficos

## src/secoes/interacoes-detalhes.css (149 linhas)

- `src/secoes/interacoes-detalhes.css:1` Interações 29 a 38 (interacoes-detalhes.js): detalhes de acabamento. Prefixo ix-dt
- `src/secoes/interacoes-detalhes.css:3` 29 Troca de ícone com desfoque
- `src/secoes/interacoes-detalhes.css:18` 30 Entrada em cascata dividida
- `src/secoes/interacoes-detalhes.css:31` 31 Raio concêntrico
- `src/secoes/interacoes-detalhes.css:43` 32 Números tabulares
- `src/secoes/interacoes-detalhes.css:54` 33 Menu que nasce do botão
- `src/secoes/interacoes-detalhes.css:72` 34 Dicas agrupadas
- `src/secoes/interacoes-detalhes.css:84` 35 Erro com tremida
- `src/secoes/interacoes-detalhes.css:96` 36 Botão que espera do jeito certo
- `src/secoes/interacoes-detalhes.css:107` 37 Tabela que vira cartões (container query: 7,5rem + 5rem + 5rem + espaços = 20rem)
- `src/secoes/interacoes-detalhes.css:130` 38 Transição x keyframes
- `src/secoes/interacoes-detalhes.css:147` Gravação quadro a quadro: o JS desenha cada quadro, sem transição nem keyframes por cima

## src/secoes/interacoes-detalhes.js (150 linhas)

- `src/secoes/interacoes-detalhes.js:10` constante COPIA
- `src/secoes/interacoes-detalhes.js:11` constante ITENS
- `src/secoes/interacoes-detalhes.js:16` 29. Troca de ícone com desfoque
- `src/secoes/interacoes-detalhes.js:26` 30. Entrada em cascata dividida
- `src/secoes/interacoes-detalhes.js:27` constante FRASE
- `src/secoes/interacoes-detalhes.js:38` 31. Raio concêntrico
- `src/secoes/interacoes-detalhes.js:51` 32. Números tabulares
- `src/secoes/interacoes-detalhes.js:61` 33. Menu que nasce do botão
- `src/secoes/interacoes-detalhes.js:74` 34. Dicas agrupadas
- `src/secoes/interacoes-detalhes.js:75` constante FERR
- `src/secoes/interacoes-detalhes.js:93` 35. Erro com tremida
- `src/secoes/interacoes-detalhes.js:107` 36. Botão que espera do jeito certo
- `src/secoes/interacoes-detalhes.js:113` Indicador só depois de 200 ms; uma vez à vista, fica pelo menos 400 ms
- `src/secoes/interacoes-detalhes.js:123` 37. Tabela que vira cartões
- `src/secoes/interacoes-detalhes.js:124` constante USINAS
- `src/secoes/interacoes-detalhes.js:136` 38. Transição x keyframes
- `src/secoes/interacoes-detalhes.js:137` constante VAI

## src/secoes/interacoes-mais.css (109 linhas)

- `src/secoes/interacoes-mais.css:1` Interações 19 a 28 (interacoes-mais.js). Prefixo ix
- `src/secoes/interacoes-mais.css:3` 19 Curtir
- `src/secoes/interacoes-mais.css:16` 20 Deslizar para arquivar
- `src/secoes/interacoes-mais.css:26` 21 Puxar para atualizar
- `src/secoes/interacoes-mais.css:36` 22 Cartão com inclinação 3D
- `src/secoes/interacoes-mais.css:44` 23 Avaliação por estrelas
- `src/secoes/interacoes-mais.css:55` 24 Acordeão
- `src/secoes/interacoes-mais.css:64` 25 Avisos empilhados
- `src/secoes/interacoes-mais.css:74` 26 Painel com degraus
- `src/secoes/interacoes-mais.css:88` 27 Botão com estados
- `src/secoes/interacoes-mais.css:99` 28 Adicionar ao carrinho

## src/secoes/interacoes-mais.js (196 linhas)

- `src/secoes/interacoes-mais.js:7` constante CHECK
- `src/secoes/interacoes-mais.js:8` constante ITENS
- `src/secoes/interacoes-mais.js:10` Centro de um elemento em coordenadas de outro
- `src/secoes/interacoes-mais.js:12` Odômetro: colunas de 0 a 9 que rolam de a para b
- `src/secoes/interacoes-mais.js:13` função odoSet()
- `src/secoes/interacoes-mais.js:20` 19. Curtir
- `src/secoes/interacoes-mais.js:21` constante FAISCAS
- `src/secoes/interacoes-mais.js:22` constante CORACAO
- `src/secoes/interacoes-mais.js:40` 20. Deslizar para arquivar
- `src/secoes/interacoes-mais.js:41` constante LINHAS
- `src/secoes/interacoes-mais.js:64` 21. Puxar para atualizar
- `src/secoes/interacoes-mais.js:82` 22. Cartão com inclinação 3D
- `src/secoes/interacoes-mais.js:97` 23. Avaliação por estrelas
- `src/secoes/interacoes-mais.js:98` constante NOTAS
- `src/secoes/interacoes-mais.js:113` 24. Acordeão
- `src/secoes/interacoes-mais.js:114` constante FAQ
- `src/secoes/interacoes-mais.js:127` 25. Avisos empilhados
- `src/secoes/interacoes-mais.js:128` constante AVISOS
- `src/secoes/interacoes-mais.js:146` 26. Painel que sobe com degraus
- `src/secoes/interacoes-mais.js:147` constante DEGRAUS
- `src/secoes/interacoes-mais.js:164` 27. Botão com estados
- `src/secoes/interacoes-mais.js:179` 28. Adicionar ao carrinho

## src/secoes/interacoes.css (147 linhas)

- `src/secoes/interacoes.css:10` 1 Botão magnético
- `src/secoes/interacoes.css:15` 2 Segurar para confirmar
- `src/secoes/interacoes.css:22` 3 Copiar
- `src/secoes/interacoes.css:29` 4 Menu gosmento
- `src/secoes/interacoes.css:37` 5 Tooltip que desliza
- `src/secoes/interacoes.css:43` 6 Slider gelatina
- `src/secoes/interacoes.css:50` 7 Cordinha
- `src/secoes/interacoes.css:56` 8 Stepper com odômetro
- `src/secoes/interacoes.css:65` 9 Menção
- `src/secoes/interacoes.css:73` 10 OTP
- `src/secoes/interacoes.css:86` 11 Força da senha
- `src/secoes/interacoes.css:95` 12 Limite de caracteres
- `src/secoes/interacoes.css:103` 13 Convidar
- `src/secoes/interacoes.css:113` 14 Soltar arquivos
- `src/secoes/interacoes.css:125` 15 Troca de plano
- `src/secoes/interacoes.css:133` 16 Modo foco
- `src/secoes/interacoes.css:140` 17 Cookie
- `src/secoes/interacoes.css:144` 18 Dock com lupa

## src/secoes/interacoes.js (298 linhas)

- `src/secoes/interacoes.js:8` constante CHECK
- `src/secoes/interacoes.js:9` constante ITENS
- `src/secoes/interacoes.js:13` função odoHTML()
- `src/secoes/interacoes.js:14` função odoSet()
- `src/secoes/interacoes.js:22` 1. Botão magnético
- `src/secoes/interacoes.js:38` 2. Segurar para confirmar
- `src/secoes/interacoes.js:55` 3. Copiar
- `src/secoes/interacoes.js:67` 4. Menu gosmento
- `src/secoes/interacoes.js:68` constante GOO
- `src/secoes/interacoes.js:82` 5. Tooltip que desliza
- `src/secoes/interacoes.js:83` constante TT
- `src/secoes/interacoes.js:97` 6. Slider gelatina
- `src/secoes/interacoes.js:114` 7. Cordinha
- `src/secoes/interacoes.js:130` 8. Stepper com odômetro
- `src/secoes/interacoes.js:142` 9. Menção
- `src/secoes/interacoes.js:143` constante PESSOAS
- `src/secoes/interacoes.js:161` 10. Código OTP
- `src/secoes/interacoes.js:175` 11. Força da senha
- `src/secoes/interacoes.js:176` constante REGRAS
- `src/secoes/interacoes.js:177` constante NIVEL
- `src/secoes/interacoes.js:192` 12. Limite de caracteres
- `src/secoes/interacoes.js:193` constante LIM
- `src/secoes/interacoes.js:204` 13. Convidar pessoas
- `src/secoes/interacoes.js:218` 14. Soltar arquivos
- `src/secoes/interacoes.js:219` constante ARQ
- `src/secoes/interacoes.js:237` 15. Troca de plano
- `src/secoes/interacoes.js:249` 16. Modo foco
- `src/secoes/interacoes.js:260` 17. Mordida no cookie
- `src/secoes/interacoes.js:261` constante BITES
- `src/secoes/interacoes.js:274` 18. Dock com lupa
- `src/secoes/interacoes.js:275` constante DOCK
- `src/secoes/interacoes.js:289` página #interacoes
- `src/secoes/interacoes.js:294` comportamento #interacoes

## src/secoes/laboratorio.css (62 linhas)

- `src/secoes/laboratorio.css:1` Laboratório: demos com bibliotecas externas. Reusa .an-card/.an-stage/.an-meta
- `src/secoes/laboratorio.css:11` Motion: bola com mola
- `src/secoes/laboratorio.css:16` Motion: lista
- `src/secoes/laboratorio.css:21` Anime.js: grade
- `src/secoes/laboratorio.css:25` Anime.js: traço
- `src/secoes/laboratorio.css:28` Konva
- `src/secoes/laboratorio.css:31` Two.js
- `src/secoes/laboratorio.css:35` Lottie
- `src/secoes/laboratorio.css:39` GSAP: barras com linha do tempo
- `src/secoes/laboratorio.css:48` Three.js
- `src/secoes/laboratorio.css:53` Matter.js: etiquetas posicionadas pelo motor de física
- `src/secoes/laboratorio.css:57` Zdog
- `src/secoes/laboratorio.css:60` Rough Notation

## src/secoes/laboratorio.js (253 linhas)

- `src/secoes/laboratorio.js:3` constante CDN
- `src/secoes/laboratorio.js:4` constante LIBS
- `src/secoes/laboratorio.js:16` Carrega um script uma vez só; compartilhado com a gravação de GIF
- `src/secoes/laboratorio.js:19` Bibliotecas publicadas só como módulo (Three.js) entram por import()
- `src/secoes/laboratorio.js:28` Animação Lottie feita à mão: anel que pulsa, ponto que quica e quadrado girando
- `src/secoes/laboratorio.js:32` constante LOTTIE
- `src/secoes/laboratorio.js:41` constante ITENS
- `src/secoes/laboratorio.js:43` página #laboratorio
- `src/secoes/laboratorio.js:105` comportamento #laboratorio
- `src/secoes/laboratorio.js:115` Motion
- `src/secoes/laboratorio.js:128` Anime.js
- `src/secoes/laboratorio.js:139` Konva
- `src/secoes/laboratorio.js:155` Two.js
- `src/secoes/laboratorio.js:167` Lottie
- `src/secoes/laboratorio.js:174` Fora da tela a animação pausa; ao voltar, retoma só se a pessoa não tinha pausado
- `src/secoes/laboratorio.js:180` GSAP
- `src/secoes/laboratorio.js:190` Three.js
- `src/secoes/laboratorio.js:214` Matter.js
- `src/secoes/laboratorio.js:233` Zdog
- `src/secoes/laboratorio.js:244` Rough Notation

## src/secoes/mola.css (30 linhas)

- `src/secoes/mola.css:12` Molas como curvas CSS (sobrescritas por mola.js com linear() quando suportado)
- `src/secoes/mola.css:16` Nomes antigos usados pelas seções, agora apontando para as molas

## src/secoes/mola.js (77 linhas)

- `src/secoes/mola.js:8` constante PRESETS
- `src/secoes/mola.js:10` função integrar()
- `src/secoes/mola.js:12` função criar()
- `src/secoes/mola.js:20` função animar()
- `src/secoes/mola.js:28` Curvas por tempo (puras, sem estado): mesmo resultado para o mesmo p
- `src/secoes/mola.js:38` Quadros-chave: [[t, valor], ...] com curva entre eles
- `src/secoes/mola.js:41` Resposta ao degrau de um preset (de 0 a 1, partindo do repouso), amostrada como linear()
- `src/secoes/mola.js:42` função curva()
- `src/secoes/mola.js:48` função css()
- `src/secoes/mola.js:57` função segmentado()
- `src/secoes/mola.js:69` Para demos por tempo: posiciona a pílula entre os botões a e b, com progresso p

## src/secoes/motion.css (13 linhas)

- `src/secoes/motion.css:1` Motion: tabela de tempos de referência (data/tempos.json). Prefixo mo

## src/secoes/motion.js (41 linhas)

- `src/secoes/motion.js:4` constante REFS
- `src/secoes/motion.js:7` página #motion
- `src/secoes/motion.js:20` comportamento #motion
- `src/secoes/motion.js:21` Lista agrupada por tipo
- `src/secoes/motion.js:34` Tabela de tempos, filtrada por origem (interface ou filme)

## src/secoes/passagem.css (3 linhas)

- `src/secoes/passagem.css:1` Passagem em pixels entre a página inicial e uma seção (passagem.js). Prefixo ps

## src/secoes/passagem.js (33 linhas)

- `src/secoes/passagem.js:6` constante B8
- `src/secoes/passagem.js:9` função ir()

## src/secoes/pecas.css (20 linhas)

- (sem marcadores)

## src/secoes/pecas.js (51 linhas)

- `src/secoes/pecas.js:4` constante PECAS
- `src/secoes/pecas.js:5` constante CATS_PF
- `src/secoes/pecas.js:6` constante FUNCOES
- `src/secoes/pecas.js:7` constante MOMENTOS_GRUPOS
- `src/secoes/pecas.js:12` função pecaCard()
- `src/secoes/pecas.js:19` página #pecas
- `src/secoes/pecas.js:34` comportamento #pecas
- `src/secoes/pecas.js:35` Lista agrupada por categoria

## src/secoes/transicoes.css (128 linhas)

- `src/secoes/transicoes.css:18` Peças das telas de exemplo
- `src/secoes/transicoes.css:43` Lista de base, detalhe que empurra (pilha) e folha modal
- `src/secoes/transicoes.css:93` Cortina: dois panos atravessam a tela e o conteúdo troca enquanto ela está coberta
- `src/secoes/transicoes.css:107` Dissolver com desfoque, grade em cascata e abas

## src/secoes/transicoes.js (149 linhas)

- `src/secoes/transicoes.js:4` constante TILES
- `src/secoes/transicoes.js:5` constante APPS
- `src/secoes/transicoes.js:22` página #transicoes
- `src/secoes/transicoes.js:39` comportamento #transicoes
- `src/secoes/transicoes.js:60` Fade through
- `src/secoes/transicoes.js:66` Eixo compartilhado
- `src/secoes/transicoes.js:73` Container transform
- `src/secoes/transicoes.js:79` Empurrar (pilha)
- `src/secoes/transicoes.js:85` Folha modal
- `src/secoes/transicoes.js:90` Zoom a partir do ícone
- `src/secoes/transicoes.js:96` Revelação circular
- `src/secoes/transicoes.js:104` Cortina
- `src/secoes/transicoes.js:112` Dissolver com desfoque
- `src/secoes/transicoes.js:118` Grade em cascata
- `src/secoes/transicoes.js:127` Botão que vira diálogo
- `src/secoes/transicoes.js:133` Abas com direção e altura
- `src/secoes/transicoes.js:140` Botões Repetir e primeira exibição: cada card roda sozinho uma vez, quando aparece na tela

## src/secoes/trilha.css (43 linhas)

- `src/secoes/trilha.css:10` Linha do tempo
- `src/secoes/trilha.css:23` Elementos

## src/secoes/trilha.js (163 linhas)

- `src/secoes/trilha.js:3` constante ELEM
- `src/secoes/trilha.js:4` constante TIPOS
- `src/secoes/trilha.js:5` constante TAXA
- `src/secoes/trilha.js:11` Motor: funciona igual num AudioContext (ao vivo) e num OfflineAudioContext (exportação)
- `src/secoes/trilha.js:12` função sala()
- `src/secoes/trilha.js:18` função mesa()
- `src/secoes/trilha.js:25` função env()
- `src/secoes/trilha.js:31` função camada()
- `src/secoes/trilha.js:53` Exportação: renderiza fora do tempo real e empacota em WAV 16 bits estéreo 48 kHz
- `src/secoes/trilha.js:61` função wav()
- `src/secoes/trilha.js:80` Ao vivo
- `src/secoes/trilha.js:82` função vivo()
- `src/secoes/trilha.js:83` função parar()
- `src/secoes/trilha.js:84` função tocar()
- `src/secoes/trilha.js:93` Desenhos
- `src/secoes/trilha.js:94` função forma()
- `src/secoes/trilha.js:106` função linha()
- `src/secoes/trilha.js:114` página #trilha
- `src/secoes/trilha.js:146` comportamento #trilha

## src/secoes/videos.css (69 linhas)

- `src/secoes/videos.css:1` Launch videos: grade de referências e ficha com brief, capítulos e créditos. Prefixo lv
- `src/secoes/videos.css:11` Grade
- `src/secoes/videos.css:24` Ficha

## src/secoes/videos.js (125 linhas)

- `src/secoes/videos.js:3` constante VID
- `src/secoes/videos.js:4` Categorias do Lowkey, agrupadas em três eixos
- `src/secoes/videos.js:5` constante GRUPOS
- `src/secoes/videos.js:10` constante ROT
- `src/secoes/videos.js:11` constante ORD
- `src/secoes/videos.js:12` constante PAPEL
- `src/secoes/videos.js:22` função filtrar()
- `src/secoes/videos.js:35` página #videos
- `src/secoes/videos.js:52` Ficha do vídeo
- `src/secoes/videos.js:53` função ficha()
- `src/secoes/videos.js:78` O post incorporado avisa a própria altura; o palco acompanha para não sobrar faixa vazia
- `src/secoes/videos.js:83` função tecla()
- `src/secoes/videos.js:93` Incorporação oficial do post: o vídeo toca a partir do X, na conta de quem publicou
- `src/secoes/videos.js:109` comportamento #videos

## src/secoes/vitrine.css (164 linhas)

- `src/secoes/vitrine.css:1` Vitrine: componentes no estilo das interfaces da Apple. Tokens próprios, escopados em .vt
- `src/secoes/vitrine.css:41` Segmented control
- `src/secoes/vitrine.css:53` Calendar
- `src/secoes/vitrine.css:80` Charts
- `src/secoes/vitrine.css:94` Rings
- `src/secoes/vitrine.css:104` Storage bar
- `src/secoes/vitrine.css:113` Settings list
- `src/secoes/vitrine.css:126` Switch
- `src/secoes/vitrine.css:132` Slider
- `src/secoes/vitrine.css:138` Stepper
- `src/secoes/vitrine.css:145` Wheel picker
- `src/secoes/vitrine.css:154` Buttons

## src/secoes/vitrine.js (284 linhas)

- `src/secoes/vitrine.js:1` Vitrine: componentes no estilo Apple (dados de exemplo)
- `src/secoes/vitrine.js:3` constante MESES
- `src/secoes/vitrine.js:4` constante MES3
- `src/secoes/vitrine.js:5` constante DIAS
- `src/secoes/vitrine.js:6` constante DIAS3
- `src/secoes/vitrine.js:13` Gerador determinístico para os dados de exemplo
- `src/secoes/vitrine.js:14` função rng()
- `src/secoes/vitrine.js:16` Eventos de exemplo, relativos a hoje
- `src/secoes/vitrine.js:17` constante HOJE
- `src/secoes/vitrine.js:19` constante EVENTOS
- `src/secoes/vitrine.js:29` função calHTML()
- `src/secoes/vitrine.js:45` função eventsHTML()
- `src/secoes/vitrine.js:54` Dados dos gráficos
- `src/secoes/vitrine.js:55` função geracao()
- `src/secoes/vitrine.js:62` constante PER
- `src/secoes/vitrine.js:65` Curva monotônica (Fritsch–Carlson): não passa abaixo de zero entre pontos
- `src/secoes/vitrine.js:66` função monotone()
- `src/secoes/vitrine.js:77` função niceMax()
- `src/secoes/vitrine.js:79` função lineChart()
- `src/secoes/vitrine.js:112` constante TELA
- `src/secoes/vitrine.js:114` função barChart()
- `src/secoes/vitrine.js:134` constante ANEIS
- `src/secoes/vitrine.js:135` função ringsSVG()
- `src/secoes/vitrine.js:143` constante ARMAZ
- `src/secoes/vitrine.js:144` constante TOTAL
- `src/secoes/vitrine.js:146` constante ICON
- `src/secoes/vitrine.js:157` função isDark()
- `src/secoes/vitrine.js:159` página #vitrine
- `src/secoes/vitrine.js:227` comportamento #vitrine
- `src/secoes/vitrine.js:228` Calendário
- `src/secoes/vitrine.js:243` Linha
- `src/secoes/vitrine.js:252` Barras
- `src/secoes/vitrine.js:256` Redesenha ao mudar a largura
- `src/secoes/vitrine.js:261` Slider
- `src/secoes/vitrine.js:264` Stepper
- `src/secoes/vitrine.js:269` Modo escuro pelo switch
- `src/secoes/vitrine.js:272` Roda de horário
- `src/secoes/vitrine.js:280` Segmented controls: pílula deslizante com mola (Mola.segmentado, em mola.js)

## scripts/build.mjs (67 linhas)

- `scripts/build.mjs:50` constante ORDEM

## scripts/buscar.mjs (28 linhas)

- (sem marcadores)

## scripts/catalogo.mjs (243 linhas)

- `scripts/catalogo.mjs:10` constante SEC
- `scripts/catalogo.mjs:15` Seções com elementos de código
- `scripts/catalogo.mjs:17` constante SECOES
- `scripts/catalogo.mjs:25` constante CASCA
- `scripts/catalogo.mjs:27` Utilidades
- `scripts/catalogo.mjs:29` constante RX_CLASSE
- `scripts/catalogo.mjs:46` CSS: unidades (regra, bloco de várias linhas ou keyframes) com as classes que citam
- `scripts/catalogo.mjs:47` função folha()
- `scripts/catalogo.mjs:65` função cssDe()
- `scripts/catalogo.mjs:76` JS: declarações de apoio (topo do arquivo), elementos e blocos do comportamento
- `scripts/catalogo.mjs:78` função apoios()
- `scripts/catalogo.mjs:85` função apoiosUsados()
- `scripts/catalogo.mjs:91` função blocos()
- `scripts/catalogo.mjs:106` Leitura de cada tipo de seção: devolve { els, cab }
- `scripts/catalogo.mjs:107` função lerCards()
- `scripts/catalogo.mjs:138` função lerDef()
- `scripts/catalogo.mjs:157` função lerGraficos()
- `scripts/catalogo.mjs:170` função lerVitrine()
- `scripts/catalogo.mjs:190` Escrita
- `scripts/catalogo.mjs:191` constante LEITOR
- `scripts/catalogo.mjs:217` Bloco gerado do README: tamanhos em tokens (estimativa: 1 token a cada 3,3 caracteres)
- `scripts/catalogo.mjs:221` constante DADOS

## scripts/check-links.mjs (44 linhas)

- `scripts/check-links.mjs:8` constante LINK_KEYS
- `scripts/check-links.mjs:9` constante UA

## scripts/fluidez.cjs (43 linhas)

- `scripts/fluidez.cjs:8` constante CHROME

## scripts/mapa.mjs (54 linhas)

- `scripts/mapa.mjs:18` constante RX

## scripts/trilha.mjs (66 linhas)

- (sem marcadores)

## Dados (data/*.json)

| Arquivo | Itens | Por categoria |
|---|---|---|
| sistemas.json | 138 | big 22 · saas 34 · fin 11 · cons 18 · midia 4 · gov 16 · oss 33 · Brasil 5 |
| diretorios.json | 295 | Guia 12 · Base de dados 6 · Componentes 13 · Checklist 3 · Tokens 5 · Cor e tipografia 8 · Ícones 10 · Acessibilidade 6 · Ferramentas 14 · Gráficos e calendários 20 · Animação e motion 57 · Inspiração 30 · UI kits e recursos 9 · Componentes animados 18 · Motion em design systems 22 · Ilustrações e 3D 11 · Transições 16 · Filme e direção 18 · Skills para agentes 17 |
| componentes.json | 102 | — |
| portais.json | 45 | Plataformas 6 · IA 4 · Produtividade e SaaS 12 · Pagamentos 5 · Infra e código 11 · Frameworks 7 |
| pecas.json | 192 | Câmera 11 · Visuais 14 · Efeitos 21 · Fundos 12 · Molduras de app 7 · Objetos 26 · Viradas 23 · Tipografia 43 · Interface 35 |
| estilos.json | 299 | Explainer Video 132 · MG Styles 15 15 · Huashu Art Motion 62 · Anidoodle 90 |

Para achar um item: `node scripts/buscar.mjs <termo>` (mostra arquivo:linha).
