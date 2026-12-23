# Acervo de Design Systems

Página única (HTML estático) com design systems, diretórios, componentes, portais dev, vitrine estilo Apple, gráficos, animações, laboratório de bibliotecas e gravação de GIF. Sem framework e sem dependências npm: só Node 18+.

## Como achar algo sem ler tudo

1. Abra `docs/MAPA.md`: lista cada função, seção e bloco com `arquivo:linha`.
2. Ou rode `node scripts/buscar.mjs <termo>` (ignora acentos; `--dados` ou `--codigo` para filtrar).
3. Leia só o trecho com `offset`/`limit`. Nenhum arquivo de código passa de ~300 linhas.

**Nunca leia `dist/index.html`**: é gerado, tem mais de 1 MB e repete tudo de `src/` e `data/`.

Para copiar um card de Vitrine, Gráficos, Animações, Transições, Interações ou Laboratório, `docs/catalogo/<seção>.md` dá as faixas de linhas de HTML, JS e CSS de cada elemento.

## Quando outro projeto usa o acervo como referência

Se o Diego conectar um projeto a este repositório (para copiar componentes, animações, tokens, padrões ou dados), a referência vale para **todas as páginas, menos a página inicial**. O roteiro de leitura para esse caso é o `README.md` (rotas por pedido, catálogo por seção, kit compartilhado e custo em tokens): siga por ele em vez deste arquivo.

- **Pode usar:** Sistemas, Diretórios, Componentes, Vitrine, Gráficos, Animações, Transições, Interações, Laboratório, Motion, Peças de filme, Estilos, Áudio, Trilha sonora, Launch videos, e o que elas compartilham (`mola.{css,js}`, tokens de `base.css` e `--vt-*`, `data/*.json`).
- **Não usar como referência:** a página inicial e tudo o que é só dela: `src/secoes/estudio*.{css,js}` (estúdio 3D, Diego, Amora, cenário, pós-processamento, versão PS2, faixa de cartões e rodapé), `carregando.{css,js}` (janela de carregamento com as fotos e os versos), `passagem.{css,js}` e `campo-atos.js`. É a parte pessoal do site: não copie código, visual, textos nem ideias dela para outro projeto, e não a leia para "se inspirar".
- Se o pedido no outro projeto só puder ser atendido com algo da página inicial, avise o Diego e pergunte antes.

## Onde fica cada coisa

| Quero mudar… | Arquivo |
|---|---|
| Um design system, diretório, componente ou portal | `data/sistemas.json`, `data/diretorios.json`, `data/componentes.json`, `data/portais.json` |
| Itens do checklist | `data/checklist.json` |
| Barra superior (seções principais em `PRINCIPAIS`, menu ····· com todas em `MENU_GRUPOS`), rotas, páginas de lista (Sistemas, Diretórios…) | `src/app.js` (`ROUTES`, `navTopo`, `V`, `AFTER`); estilos da barra e do menu no topo de `src/base.css` (`.topo`, `.menu`) |
| Busca Ctrl+K, tema, roteamento por hash, abrir e fechar o menu ····· | `src/rotas.js` |
| Cores do site, barra superior, cards de lista | `src/base.css` (tokens `--bg --fg --accent…` no topo) |
| Casca HTML (barra superior, menu, painel, busca) | `src/index.html` |
| Marca (o "d." de polígonos no estilo de console dos anos 90: haste, bojo de oito lados e ponto em cubo amarelo, cor por vértice; na barra superior gira como item de jogo) | `.mark` em `src/base.css`: tira de 16 quadros de 28 px embutida como fundo, animações `mark-gira` (um quadro por passo) e `mark-flutua`, parada com movimento reduzido; em `src/index.html` é só um `<span class="mark">`; favicon PNG de 64 px com fundo rosa em `src/index.html` e no `index.html` da raiz; o ícone da guia gira trocando o `href` do favicon a cada 100 ms com os 16 quadros da mesma tira (fim de `src/rotas.js`; parado na página inicial com a guia à vista e com movimento reduzido; em segundo plano o navegador limita a 1 troca por segundo); originais em `docs/marca/`; o modelo 3D é o objeto `d` de `src/secoes/estudio-objetos.js` |
| Redirecionamento do GitHub Pages para `dist/` | `index.html` (raiz; não mexer) |
| Página inicial (título sobre a cena 3D e uma faixa no estilo rauno.me com cartões das seções principais: texto grande em linhas recuadas, forma amarela, régua com indicador arrastável) | `src/secoes/estudio.{css,js}` — prefixo `st-`; define `V.inicio` e envolve `AFTER.inicio`; frases e formas dos cartões em `CARTOES`; abaixo da faixa, "Pronto para copiar" (as seis seções com botão Código, com prévia em CSS, em `COPIA`); no toque, os marcadores do 3D mostram o nome da seção ao lado do ponto (`.st-pino` em `@media (pointer:coarse)`); o movimento dos cartões (cascata, odômetro, inclinação 3D, "Abrir" magnético, prévia de Animações com mola), a régua com lupa, a costura em blocos de Bayer no pé do palco e o rodapé (índice "O acervo inteiro", marca em pixel) ficam em `src/secoes/estudio-pagina.{css,js}` (API `acervoInicio.ligar()`) |
| Estúdio 3D da página inicial (porão com cara de PS2, direção "Rua 2003": tijolo, arquibancada de compensado, grafite e luz de fim de tarde; só as seções principais da barra superior têm objeto clicável: estante=Sistemas, fichário=Diretórios, bancada=Componentes, bola quicando=Animações, TVs=Motion, outdoor no mezanino=Launch videos; fliperama, orelhão, a marca d., poste, skate, rampa, porta e letreiro são cenário; seleção hachurada com [Abrir …]) | sala, estante, escada, porta, letreiro e TVs em `src/secoes/estudio-modelos.js` (expõe o kit `K`; `K.obj(nome, x, y, z, giro, escala, pai)` põe na cena um dos 22 modelos de poucos polígonos de `estudio-objetos.js`, API `acervoObjetos.criarKit`); móveis das seções em `estudio-moveis.js`; Diego (modelo com esqueleto em `estudio-diego.js`: malha de 6.660 triângulos e 65 ossos no padrão Mixamo, convertida de um GLB do Tripo para um pacote em base64, com textura de 256 px; a pose sentada, o trago e o hang loose no hover são giros de osso em `posar()`; clicar nele não abre seção nenhuma: ele dá um trago e solta três bolinhas (argolas) de fumaça, `bolinhas()` em `estudio-gente.js`; fumaça em sprites na camada 2) e Amora (filhote preta, correntinha prateada, acompanha a bola; cada clique faz um truque: rolar, pular girando ou latir, com corações e "AU!" em `festa()` de estudio-3d.js; latido sintetizado só com o som do site ligado) em `estudio-gente.js` (a Amora usa superfícies contínuas com `tubo()` e cabeça com `esculpir()`); cenário que não leva a seção nenhuma (cones de luz, tapete persa, cartazes, plantas, poste de rua, objetos de rua do kit, LED do mezanino, sombras de contato pintadas) em `estudio-cenario.js`; render, etiquetas, hover, voo da câmera e clique em `estudio-3d.js`; quadro final (brilho, tom, grão, cor em 15 bits com pontilhado, pixelização da entrada) em `estudio-pos.js`; a cara de PS2 fica em `estudio-ps2.js` (API `acervoPS2`: preset `P` com 448 linhas, fator de gomos, neblina, texturas e luzes; `kit(T)` troca todo material por difuso e reduz os gomos das primitivas; `vestir(K)` aplica as texturas de foto de 128 px geradas no Magnific e o grafite; `objetos(K)` liga o kit de `estudio-objetos.js` aos materiais da cena e separa em uma malha por face as caixas com várias texturas, para a fusão funcionar); não existe mais o modo Humano/Máquina; a GPU do Diego é integrada, então nada de luz nova nem de mais custo por pixel sem medir; Three.js 0.180.0 por `import()` do jsDelivr |
| Passagem em pixels ao abrir uma seção pelo 3D ou pelos cards (blocos em ordem de Bayer, número e nome da seção) | `src/secoes/passagem.{css,js}` — prefixo `ps-`; API `acervoPassagem.ir("#rota", "Nome", "05")` |
| Tela de início estilo console dos anos 2000 (navegador de cartão de memória), só na primeira visita da sessão; um cartão de memória cinza com a etiqueta ACERVO gira num palco verde enquanto a barra de blocos enche; com tudo pronto aparece "APERTE START" piscando e a tela só sai com clique, toque, tecla ou botão de controle: o cartão sobe girando e o fundo se desfaz em blocos de Bayer, do centro para as bordas, com borda amarela (`dissolver()`), mostrando o estúdio (em navegador automatizado, `navigator.webdriver`, o Start é apertado sozinho, para o `fluidez.cjs` seguir funcionando); o único nome na tela é "Diego Hailer", pequeno, no canto inferior direito | `src/secoes/carregando.{css,js}` — prefixo `ld-`; API `acervoCarregando.abrir/progresso/fechar` (`fechar()` resolve depois do Start); o cartão é desenhado por um rasterizador próprio em canvas de 224 x 168 (sem Three.js, que ainda está chegando): caixa de 6 faces em `faces()`, texturas desenhadas em `texturas()` (mesmo desenho do `cartao` do kit de objetos), textura afim e 15 bits com pontilhado em `palco()`; cores da tela nos tokens `--ld-*` |
| Atos de pixel (5 homenagens: Lucas Pope, John Whitney, Bridget Riley, Vera Molnar, Ryoji Ikeda) passando nas TVs do estúdio | `src/secoes/campo-atos.js` — cada ato tem `nome`, `ref`, `quadro(e,dt)`, `cel(e,x,y,c,r,o)` e opcional `livres(e,poe)` |
| Molas e tokens de movimento (presets follow/settle/soft/lead/trail/pop/fade, `Mola.criar/animar/segmentado`, curvas `Mola.t`) | `src/secoes/mola.{css,js}` — carrega antes de todas as seções |
| Interações (28 microinterações com mola; cada uma tem `init` e `demo(t)`) | `src/secoes/interacoes.{css,js}` (1 a 18) + `interacoes-mais.{css,js}` (19 em diante, exporta `window.acervoIxMais`; o card ganha `data-fonte` para o botão Código ler o arquivo certo) — prefixo `ix-` |
| Vitrine estilo Apple (calendário, anéis, ajustes…) | `src/secoes/vitrine.{css,js}` — tokens `--vt-*` |
| Gráficos (22 tipos, um `function` por tipo) | `src/secoes/graficos.{css,js}` — prefixo `gx-` |
| Animações (64 cards) | `src/secoes/animacoes.{css,js}` (1 a 38) + `animacoes-mais.css` (31 em diante) + `animacoes-mais.js` (39 a 46: define `MAIS_V` e `MAIS_AFTER` e os liga a `V.animacoes`/`AFTER.animacoes`; o card ganha `data-fonte` para o botão Código ler o arquivo certo) + `animacoes-bits.{css,js}` (47 a 55: texto e fundos) + `animacoes-ponteiro.{css,js}` (56 a 64: componentes que respondem ao ponteiro); estes dois últimos são releituras sem framework de componentes do React Bits, Magic UI, Aceternity UI, Motion Primitives e Animate UI, com a origem citada na descrição do card, e seguem a mesma forma do `-mais` (`MAIS_V`, `MAIS_AFTER`, `data-fonte`); no bloco "Botões Repetir", chame as funções `run…` só dentro do ouvinte, porque o recorte do botão Código leva o bloco sem as funções dos outros cards — prefixo `an-` |
| Transições (12 padrões de troca de tela e de estado: fade through, eixo compartilhado, container transform, pilha, folha modal, zoom, revelação circular, cortina, desfoque, grade em cascata, botão que vira diálogo, abas) | `src/secoes/transicoes.{css,js}` — prefixo `ts-`; reusa `.an-card`; helpers `troca()` (classes `.on`/`.sai` com `--de`/`--para`), `voar()` (FLIP com Web Animations e a mola dos tokens) e `caixa()`; cada card tem um `demo` ligado ao botão Repetir e roda sozinho na primeira vez que aparece |
| Laboratório (Motion, Anime.js, Konva, Two.js, Lottie, GSAP, Three.js, Matter.js, Zdog, Rough Notation) | `src/secoes/laboratorio.{css,js}` — prefixo `lab-`; bibliotecas em `LIBS` (com `esm: true` entram por `import()`, como o Three.js) |
| Motion (página só de referências: animação, motion em design systems, transições, componentes animados e direção de filme, com busca e filtro por tipo) | itens em `data/diretorios.json`; os tipos listados em `MOTION_TIPOS` (`src/app.js`) saem de Diretórios e aparecem em Motion; `src/secoes/motion.js` (reusa `.tools .chips .grouph .grid`; ids `mo…`); no fim, a tabela "Tempos de referência" vem de `data/tempos.json` e usa `src/secoes/motion.css` (prefixo `mo-`) |
| Peças de filme (192 movimentos de filme de produto traduzidos do catálogo do Cinetic: busca, filtro por categoria e por função, link para o código de origem) | `data/pecas.json` (uma peça por linha) + `src/secoes/pecas.{css,js}` — prefixo `pf-`; o link do código é `PECAS_FONTE` (`src/app.js`) + campo `arq`; no fim, "Momentos de launch film" vem de `data/momentos.json` (motionmaxxing, Apache-2.0) |
| Estilos (299 linguagens de filme e animação por código: explicativos, motion design, pintura, traço, câmera, música e efeitos; filtro por fonte e grupo) | `data/estilos.json` + `src/secoes/estilos.{css,js}` — prefixo `es-`, reusa os cards `.pf-*` de `pecas.css`; nomes de estúdios e séries ficam como descrição genérica (pintores e artistas mantêm o nome) |
| Áudio (mesa de sons de interface sintetizados com Web Audio em 3 kits, princípios e referências) | `data/sons.json` (receitas) + `data/audio.json` (referências) + `src/secoes/audio.{css,js}` — prefixo `au-`; API global `acervoSom.tocar/kit/volume` |
| Trilha sonora (12 elementos de cinema sintetizados, cues em linha do tempo, exportação WAV, referências de efeitos/música/IA/mixagem) | `data/trilha-elementos.json` + `data/trilha-cues.json` + `src/secoes/trilha.{css,js}` — prefixo `tr-`; API `acervoTrilha.tocar/render/wav`; roteiro em `docs/TRILHA.md`; `node scripts/trilha.mjs <cue> saida.wav` |
| Sons nas demonstrações (botão "Som" no menu ·····, desligado por padrão) | fim de `src/secoes/audio.js` (`COM_SOM`, ouvintes delegados de `change`/`input`/`click`) |
| Launch videos (grade com filtros Tipo/Estilo/Setor, ficha com brief, capítulos, créditos e o post do X incorporado) | `data/videos.json` + `src/secoes/videos.{css,js}` — prefixo `lv-`; base lowkey.so |
| Botão Gravar GIF | `src/secoes/gif.{css,js}` — prefixo `gif-` |
| Botão Código (HTML + CSS recortado + JS recortado do GitHub, baixa .html independente) | `src/secoes/codigo.{css,js}` — prefixo `codigo-`; o recorte de JS depende dos comentários `/* Nome */` nos blocos de `AFTER.<seção>` e dos ids dos cards |
| Contagem das seções na barra e no menu | `src/rotas.js` (`CONTA`/`contar()`: conta `vt-card`/`gx-card`/`gx-kpi`/`an-card` no HTML da view) |
| Montagem da página e validação dos dados | `scripts/build.mjs` |
| Catálogo de elementos (`docs/catalogo/<seção>.md`: uma linha por card, com as faixas de HTML, JS e CSS) e a tabela "Tamanhos" do `README.md` (entre `<!-- gerado:inicio -->` e `<!-- gerado:fim -->`) | `scripts/catalogo.mjs` (roda no build); lê `card("id","Título","Descrição",…)`, `def({id,titulo,desc,mola…})`, as funções de `graficos.js` e os `vt-card` de `vitrine.js`; liga o card ao JS pelos comentários `/* Nome */` do `AFTER` e pelos ids, e ao CSS pelas classes com prefixo; seção nova com cards entra em `SECOES`; o resto do README é escrito à mão |
| Skill de filmes de produto (método, seis filmes estudados, filme-modelo, peças de movimento, biblioteca de sons e scripts de exportação) | `.claude/skills/filme-de-produto/`: `SKILL.md` é o roteiro de uso; o texto de cada assunto em `references/`; não entra no `dist/`. Usa o motor de `src/secoes/trilha.js` por `dist/index.html`: se mudar `acervoTrilha.wavBase64` ou o formato de `data/trilha-elementos.json`, rode `python3 .claude/skills/filme-de-produto/scripts/filme.py novo /tmp/teste` e depois `exportar /tmp/teste` |
| Medição de fluidez da página inicial (último commit x pasta de trabalho, em três telas) | `scripts/fluidez.cjs` |

## Convenções

- **Dados novos vão em `data/*.json`**, nunca no código. Esquema de cada arquivo no `README.md`. Categorias de sistema (`cat`): `big saas fin cons midia gov oss`; `br: true` = Brasil; `destaque: true` = página inicial.
- **Seção nova**: crie `src/secoes/<nome>.css` e `.js`, registre em `ORDEM` (`scripts/build.mjs`) e em `ROUTES` (`src/app.js`). No JS, defina `V.<nome> = () => html` e `AFTER.<nome> = () => { ... }` dentro de um IIFE.
- **Cores só por token** (`var(--vt-s1)` etc.), com versões clara e escura. Séries de gráfico: `--vt-s1..s4` (validadas para daltonismo); nunca crie uma quinta cor, agrupe em "Outros".
- Cada seção usa seu prefixo de classe (`st- ld- ps- vt- gx- an- ix- lab- au- tr- lv- gif- codigo-`) para não colidir.
- **Movimento:** nada de `ease`/`cubic-bezier` soltos. Use `var(--mola-*)` (molas) ou os tokens `--duration-* --ease-smooth-out --scale-* --blur-* --distance-*` de `mola.css`. Animação guiada por JS usa `Mola.criar` + `Mola.animar`. Abrir é mais lento que fechar.
- **GIF quadro a quadro:** um card que define `el.__renderAt(t)`, `el.__dur` (segundos) e `el.__fim()` é gravado frame a frame (veja `interacoes.js`).
- Bibliotecas externas só de `cdn.jsdelivr.net`/`cdnjs`, com versão exata, carregadas sob demanda via `window.acervoLoad(url, global)`.
- Não use `id` igual ao nome global de uma biblioteca (ex.: `id="lottie"` sobrescreve `window.lottie`).
- Texto da interface em português do Brasil.

## Fluidez (a máquina do Diego tem placa de vídeo integrada Intel UHD)

Meta: 60 quadros por segundo na página inicial. Mexeu no 3D ou em animação? Rode `node scripts/fluidez.cjs` antes de publicar e compare com o commit anterior.

- **Fusão automática** (`fundir()` em `estudio-modelos.js`): tudo que não se mexe é somado em poucas malhas por material. O que se mexe no laço precisa de `K.vivo(objeto)`; geometria refeita a cada quadro, de `userData.solto = true`. Nunca crie material dentro de laço: um material por peça impede a fusão.
- **Luzes custam em todos os pixels e no tempo de compilação**: não adicione `PointLight`/`SpotLight`; use material emissivo (o brilho do pós-processamento faz o resto). Só a luz `sol` faz sombra. Superfícies foscas grandes usam `Fosco()` (difuso).
- **Regulador de qualidade** (`regular()` em `estudio-3d.js`): se a média passar de 21 ms por quadro, a resolução interna do 3D desce (degraus em `NIVEIS`); o degrau fica guardado por um dia em `localStorage["st-nivel"]`. A cena em si é sempre desenhada em 448 linhas sem MSAA (`P.linhas` em `estudio-ps2.js`); o degrau só mexe no quadro final. Não suba as linhas nem o teto de pixel ratio (1,25) sem medir.
- **Compilação**: `iniciar()` compila os programas fora da thread principal (`compileAsync`) e desenha um quadro de aquecimento antes de fechar a janela de carregamento; `estudio.js` espera `ctl.pronto`.
- **Celular**: o palco ocupa a tela inteira e a câmera segue a inclinação do aparelho (`orient` em `estudio-3d.js`, com repouso que se ajusta sozinho); no iPhone o sensor só liga depois do primeiro toque e do aviso do sistema.
- **Fora da tela não anima**: `pausarFora()` em `rotas.js` põe `.fora-da-tela` nos cards que saem da vista (pausa as animações em CSS). Laço em JavaScript novo (rAF, `setInterval`, biblioteca) tem de parar fora da tela e ao trocar de página (veja `aoVer`/`fins` em `laboratorio.js`).

## Fluxo de trabalho (sempre)

```bash
node scripts/build.mjs        # gera dist/index.html e docs/MAPA.md
node scripts/check-links.mjs  # só se mexeu em data/; 0 quebrados para seguir
git add -A && git commit      # um commit por mudança
git push                      # GitHub Pages republica em ~1 min
```

Site público: https://diegohailerz-arch.github.io/acervo-design-systems/ · Repo: https://github.com/diegohailerz-arch/acervo-design-systems

Depois republicar `dist/index.html` no artifact https://claude.ai/artifact/5h84dwpfZkeGKvaLj7Faau (mesmo `url`, com `capabilities: {downloads: true}` já gravado).
