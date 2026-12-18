# Acervo de Design Systems

Página única (HTML estático) com design systems, diretórios, componentes, portais dev, vitrine estilo Apple, gráficos, animações, laboratório de bibliotecas e gravação de GIF. Sem framework e sem dependências npm: só Node 18+.

## Como achar algo sem ler tudo

1. Abra `docs/MAPA.md`: lista cada função, seção e bloco com `arquivo:linha`.
2. Ou rode `node scripts/buscar.mjs <termo>` (ignora acentos; `--dados` ou `--codigo` para filtrar).
3. Leia só o trecho com `offset`/`limit`. Nenhum arquivo de código passa de ~300 linhas.

**Nunca leia `dist/index.html`**: é gerado, tem ~220 KB e repete tudo de `src/` e `data/`.

## Onde fica cada coisa

| Quero mudar… | Arquivo |
|---|---|
| Um design system, diretório, componente ou portal | `data/sistemas.json`, `data/diretorios.json`, `data/componentes.json`, `data/portais.json` |
| Itens do checklist | `data/checklist.json` |
| Barra superior (seções principais em `PRINCIPAIS`, menu ····· com todas em `MENU_GRUPOS`), rotas, páginas de lista (Sistemas, Diretórios…) | `src/app.js` (`ROUTES`, `navTopo`, `V`, `AFTER`); estilos da barra e do menu no topo de `src/base.css` (`.topo`, `.menu`) |
| Busca Ctrl+K, tema, roteamento por hash, abrir e fechar o menu ····· | `src/rotas.js` |
| Cores do site, barra superior, cards de lista | `src/base.css` (tokens `--bg --fg --accent…` no topo) |
| Casca HTML (barra superior, menu, painel, busca) | `src/index.html` |
| Redirecionamento do GitHub Pages para `dist/` | `index.html` (raiz; não mexer) |
| Página inicial (título sobre a cena 3D, botão Humano/Máquina e uma faixa no estilo rauno.me com cartões das seções principais: texto grande em linhas recuadas, forma amarela, régua com indicador arrastável) | `src/secoes/estudio.{css,js}` — prefixo `st-`; define `V.inicio` e envolve `AFTER.inicio`; frases e formas dos cartões em `CARTOES` |
| Estúdio 3D da página inicial (porão no clima da basement.studio; só as seções principais da barra superior têm objeto clicável: estante=Sistemas, fichário=Diretórios, bancada=Componentes, bola quicando=Animações, TVs=Motion, telão=Launch videos; fliperama, porta e letreiro são cenário; seleção hachurada com [Abrir …]) | sala, estante, escada, fliperama, porta, letreiro e TVs em `src/secoes/estudio-modelos.js` (expõe o kit `K`); móveis das seções em `estudio-moveis.js`; Diego (boné creme, camiseta preta, cargo bege, fumando com fumaça em sprites na camada 2, faz hang loose no hover) e Amora (filhote preta, correntinha prateada, acompanha a bola; cada clique faz um truque: rolar, pular girando ou latir, com corações e "AU!" em `festa()` de estudio-3d.js; latido sintetizado só com o som do site ligado) em `estudio-gente.js`; render, varredura Humano/Máquina, etiquetas, hover, voo da câmera e clique em `estudio-3d.js`; Three.js 0.180.0 por `import()` do jsDelivr |
| Passagem em pixels ao abrir uma seção pelo 3D ou pelos cards (blocos em ordem de Bayer, número e nome da seção) | `src/secoes/passagem.{css,js}` — prefixo `ps-`; API `acervoPassagem.ir("#rota", "Nome", "05")` |
| Janela de carregamento estilo instalador antigo (referência Poolsuite), só na primeira visita da sessão | `src/secoes/carregando.{css,js}` — prefixo `ld-`; API `acervoCarregando.abrir/progresso/fechar` |
| Atos de pixel (5 homenagens: Lucas Pope, John Whitney, Bridget Riley, Vera Molnar, Ryoji Ikeda) passando nas TVs do estúdio e na foto da janela de carregamento | `src/secoes/campo-atos.js` — cada ato tem `nome`, `ref`, `quadro(e,dt)`, `cel(e,x,y,c,r,o)` e opcional `livres(e,poe)` |
| Molas e tokens de movimento (presets follow/settle/soft/lead/trail/pop/fade, `Mola.criar/animar/segmentado`, curvas `Mola.t`) | `src/secoes/mola.{css,js}` — carrega antes de todas as seções |
| Interações (28 microinterações com mola; cada uma tem `init` e `demo(t)`) | `src/secoes/interacoes.{css,js}` (1 a 18) + `interacoes-mais.{css,js}` (19 em diante, exporta `window.acervoIxMais`; o card ganha `data-fonte` para o botão Código ler o arquivo certo) — prefixo `ix-` |
| Vitrine estilo Apple (calendário, anéis, ajustes…) | `src/secoes/vitrine.{css,js}` — tokens `--vt-*` |
| Gráficos (22 tipos, um `function` por tipo) | `src/secoes/graficos.{css,js}` — prefixo `gx-` |
| Animações (46 cards) | `src/secoes/animacoes.{css,js}` (1 a 38) + `animacoes-mais.css` (31 em diante) + `animacoes-mais.js` (39 a 46: define `MAIS_V` e `MAIS_AFTER` e os liga a `V.animacoes`/`AFTER.animacoes`; o card ganha `data-fonte` para o botão Código ler o arquivo certo) — prefixo `an-` |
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
| Selo "Atualizado …" na barra superior | `src/index.html` (`#atualizado`) + fim de `src/rotas.js`; a data vem do build e só muda quando o HTML gerado muda (hash no comentário `<!--acervo:…-->` no fim do dist) |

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

## Fluxo de trabalho (sempre)

```bash
node scripts/build.mjs        # gera dist/index.html e docs/MAPA.md
node scripts/check-links.mjs  # só se mexeu em data/; 0 quebrados para seguir
git add -A && git commit      # um commit por mudança
git push                      # GitHub Pages republica em ~1 min
```

Site público: https://diegohailerz-arch.github.io/acervo-design-systems/ · Repo: https://github.com/diegohailerz-arch/acervo-design-systems

Depois republicar `dist/index.html` no artifact https://claude.ai/artifact/TopkmU8Bz539SYHumfWRYR (mesmo `url`, com `capabilities: {downloads: true}` já gravado).
