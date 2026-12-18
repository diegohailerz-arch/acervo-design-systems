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
| Menu lateral, rotas, páginas de lista (Sistemas, Diretórios…) | `src/app.js` (`ROUTES`, `V`, `AFTER`) |
| Busca Ctrl+K, tema, roteamento por hash | `src/rotas.js` |
| Cores do site, sidebar, cards de lista | `src/base.css` (tokens `--bg --fg --accent…` no topo) |
| Casca HTML (sidebar, painel, busca) | `src/index.html` |
| Redirecionamento do GitHub Pages para `dist/` | `index.html` (raiz; não mexer) |
| Palco da página inicial (cursores Diego e Lais usando switch, slider, checkbox e botão; quadro de seleção estilo Figma) | `src/secoes/palco.{css,js}` — prefixo `pl-`; markup em `V.inicio` (`src/app.js`); para quando sai da página ou a aba some; movimento reduzido mostra quadro parado |
| Atos do campo de pixels (5 homenagens que se revezam a cada 9 s: toros pontilhados de Lucas Pope/Obra Dinn, Harmonia de John Whitney, Corrente de Bridget Riley, Desordem de Vera Molnar, Dados de Ryoji Ikeda; etiqueta de museu com setas) | `src/secoes/campo-atos.js` — cada ato tem `nome`, `ref`, `quadro(e,dt)`, `cel(e,x,y,c,r,o)` e opcional `livres(e,poe)` para pontos fora da grade; ato novo = objeto novo em `window.acervoAtos` |
| Campo de pixels atrás do hero (ARCHIVE montado por pixels que fogem do ponteiro, rastros de luz do Diego, da Lais e de quem visita, ondas a cada clique, confete de pixels ao publicar; entrada do título palavra por palavra) | `src/secoes/campo.{css,js}` — prefixo `cp-`; canvas único com desenho em lotes; API `acervoCampo.onda(el, força, cor)` e `.publicar(el)`, chamada pelo `palco.js`; movimento reduzido desenha só a grade parada e mantém o ARCHIVE em texto |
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
| Sons nas demonstrações (botão "Som" da barra lateral, desligado por padrão) | fim de `src/secoes/audio.js` (`COM_SOM`, ouvintes delegados de `change`/`input`/`click`) |
| Launch videos (grade com filtros Tipo/Estilo/Setor, ficha com brief, capítulos, créditos e o post do X incorporado) | `data/videos.json` + `src/secoes/videos.{css,js}` — prefixo `lv-`; base lowkey.so |
| Botão Gravar GIF | `src/secoes/gif.{css,js}` — prefixo `gif-` |
| Botão Código (HTML + CSS recortado + JS recortado do GitHub, baixa .html independente) | `src/secoes/codigo.{css,js}` — prefixo `codigo-`; o recorte de JS depende dos comentários `/* Nome */` nos blocos de `AFTER.<seção>` e dos ids dos cards |
| Contagem das seções na sidebar | `src/rotas.js` (conta `vt-card`/`gx-card`/`gx-kpi`/`an-card` no HTML da view) |
| Montagem da página e validação dos dados | `scripts/build.mjs` |
| Selo "Atualizado …" no topo do painel | `src/index.html` (`#atualizado`) + fim de `src/rotas.js`; a data vem do build e só muda quando o HTML gerado muda (hash no comentário `<!--acervo:…-->` no fim do dist) |

## Convenções

- **Dados novos vão em `data/*.json`**, nunca no código. Esquema de cada arquivo no `README.md`. Categorias de sistema (`cat`): `big saas fin cons midia gov oss`; `br: true` = Brasil; `destaque: true` = página inicial.
- **Seção nova**: crie `src/secoes/<nome>.css` e `.js`, registre em `ORDEM` (`scripts/build.mjs`) e em `ROUTES` (`src/app.js`). No JS, defina `V.<nome> = () => html` e `AFTER.<nome> = () => { ... }` dentro de um IIFE.
- **Cores só por token** (`var(--vt-s1)` etc.), com versões clara e escura. Séries de gráfico: `--vt-s1..s4` (validadas para daltonismo); nunca crie uma quinta cor, agrupe em "Outros".
- Cada seção usa seu prefixo de classe (`pl- vt- gx- an- ix- lab- au- tr- lv- gif- codigo-`) para não colidir.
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

Depois republicar `dist/index.html` no artifact https://claude.ai/artifact/R3YdPx7mkRZcV71KdGLTgg (mesmo `url`, com `capabilities: {downloads: true}` já gravado).
