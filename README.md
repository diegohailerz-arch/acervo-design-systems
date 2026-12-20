# Acervo de Design Systems

Página única que reúne design systems públicos, diretórios de referência, componentes e portais de desenvolvedores.

## Estrutura

```
data/
  sistemas.json      design systems (empresa, nome, categoria, links)
  diretorios.json    guias, bases de dados, tokens, ícones, acessibilidade, ferramentas; os tipos de `MOTION_TIPOS` (`src/app.js`) aparecem na página Motion, os demais em Diretórios
  componentes.json   padrões de componente com nomes alternativos; `slug` aponta para o component.gallery, ou `url` + `fonte` para outra biblioteca de referência (Kobra, beUI…)
  portais.json       portais de documentação para desenvolvedores
  checklist.json     itens do checklist, agrupados
  pecas.json         peças de filme (vocabulário de movimentos traduzido do catálogo do Cinetic)
  momentos.json      momentos de launch film (nome, grupo, desc), traduzidos do motionmaxxing; aparecem no fim de Peças de filme
  estilos.json       estilos de filme e animação por código (nome, fonte, grupo, desc, url; opcionais tecnica e prompt)
  tempos.json        tempos de referência por tipo de movimento (movimento, duracao, curva, token, nota, fonte); tabela no fim de Motion
src/index.html       casca HTML (barra superior, menu, painel, busca)
src/base.css         tokens de tema e estilos das páginas de lista
src/app.js           dados, rotas (ROUTES), páginas de lista (V/AFTER)
src/rotas.js         roteamento por hash, tema e busca Ctrl+K
src/secoes/          seções interativas, cada uma com .css e .js:
  estudio            página inicial: topo, trilho de seções e mural (estudio.js) e o estúdio 3D (estudio-modelos.js, estudio-moveis.js, estudio-gente.js, estudio-3d.js)
  passagem           transição em pixels ao abrir uma seção
  carregando         tela de início estilo console (cartão de memória girando e "Aperte Start")
  campo-atos         5 atos de pixel (Lucas Pope, John Whitney, Bridget Riley, Vera Molnar, Ryoji Ikeda) usados nas TVs do estúdio
  vitrine            calendário, gráficos, anéis, ajustes, seletores (estilo Apple)
  graficos           22 tipos de gráfico com tooltip, animação e tabela
  animacoes          64 elementos de UI animados (molas, gestos, microinterações); cards 39 a 46 em animacoes-mais.js, 47 a 55 em animacoes-bits.js e 56 a 64 em animacoes-ponteiro.js
  transicoes         12 transições entre telas e estados (padrões do Material e do iOS com os tokens de movimento)
  motion             página de referências de motion (animação, motion em design systems, transições, componentes animados, direção de filme), com busca e filtro por tipo
  pecas              página Peças de filme: 192 movimentos com quando usar e o que evitar, busca e filtros por categoria e função
  laboratorio        demos com Motion, Anime.js, Konva, Two.js, Lottie, GSAP, Three.js, Matter.js, Zdog e Rough Notation (carregadas sob demanda)
  gif                botão Gravar GIF em todos os cards (modern-screenshot + gifenc)
  codigo             botão Código em todos os cards: HTML do card, CSS recortado das folhas da página e JS recortado da seção (lido do GitHub); baixa um .html que roda sozinho
scripts/build.mjs    valida os dados e gera dist/index.html
scripts/check-links.mjs  testa todos os links dos arquivos em data/
scripts/mapa.mjs     gera docs/MAPA.md (índice arquivo:linha; roda no build)
scripts/buscar.mjs   busca um termo em data/, src/ e scripts/
docs/MAPA.md         índice gerado para achar código sem ler tudo
CLAUDE.md            guia para IA: onde fica cada coisa e convenções
dist/index.html      página pronta, um arquivo só, abre direto no navegador
```

### `data/audio.json` e `data/sons.json` (Áudio)

`audio.json`: referências de som em produto, no mesmo esquema de `diretorios.json` (`nome`, `url`, `tipo`, `desc`). Tipos: Diretrizes, Sons de interface, Motores e componentes, Listas.

`sons.json`: receitas dos sons de interface tocados na página, sintetizados com Web Audio (não há arquivos de áudio no repositório).

| Campo | O que é |
|---|---|
| `id`, `nome`, `uso` | identificador usado em `acervoSom.tocar(id)`, rótulo e quando usar |
| `notas` | `[[início s, duração s, frequência inicial Hz, frequência final Hz ou 0, ganho relativo], …]`; frequência final diferente de 0 faz o tom deslizar |
| `ruido` | opcional, `[início s, duração s]` de um estalo de ruído filtrado (tecla) |

O timbre vem do kit (`KITS` em `src/secoes/audio.js`: onda, ataque, cauda, harmônico, ganho), não da receita.

### `data/trilha-elementos.json` e `data/trilha-cues.json` (Trilha sonora)

Elementos de cinema sintetizados e cues (trilhas montadas). Roteiro completo em `docs/TRILHA.md`.

| Arquivo | Campo | O que é |
|---|---|---|
| elementos | `id`, `nome`, `uso` | identificador, rótulo e quando usar |
| elementos | `sala` | quanto do som vai para a reverberação (0 a 1) |
| elementos | `camadas` | lista de camadas `osc` (`onda`, `ini`, `dur`, `f: [inicial, final]`, `g`, `atk`, opcionais `det` em cents e `lp: [inicial, final]`) ou `ruido` (`filtro`, `ini`, `dur`, `f`, `g`, `atk`, `q`). `atk` é a fração da duração até o pico: perto de 0 é golpe, perto de 1 é crescendo |
| cues | `id`, `nome`, `desc`, `dur` | identificação e duração total em segundos |
| cues | `eventos` | `[[segundo, id do elemento, ganho], …]` |

Exportar: botão "Baixar WAV" na página ou `node scripts/trilha.mjs <cue|elemento|arquivo.json> saida.wav` (WAV 48 kHz estéreo).

Os tipos de `data/audio.json` listados em `TRILHA_TIPOS` (`src/app.js`) aparecem na página Trilha sonora; os demais, na página Áudio.

### `data/pecas.json` (Peças de filme)

Uma peça por linha. Tradução para português do catálogo de movimentos do [Cinetic](https://github.com/Leonxlnx/cinetic) (`skills/cinetic/kit/src/kit/library/catalog/`), licença MIT, Copyright (c) 2026 Leonxlnx.

| Campo | O que é |
|---|---|
| `nome` | nome do componente no Cinetic (não traduzir) |
| `cat` | Tipografia, Interface, Objetos, Viradas, Efeitos, Câmera, Fundos, Visuais ou Molduras de app |
| `funcao` | lista: Entrada, Saída, Emenda, Ênfase, Construção, Em repouso, Loop |
| `tom` | lista: calmo, forte, divertido, técnico, editorial |
| `quadros` | duração típica do movimento em quadros a 30 fps |
| `resumo`, `usar`, `evitar` | como a peça se parece, quando escolher e o cuidado (`evitar` é opcional) |
| `arq` | caminho do arquivo de origem dentro da pasta `library` do Cinetic; a página monta o link com `PECAS_FONTE` (`src/app.js`) |

### Créditos de conteúdo traduzido

- `data/tempos.json` (linhas `fonte: "LottieFiles"`) e o grupo "Revisão de movimento" de `data/checklist.json`: baseados no [motion-design-skill](https://github.com/LottieFiles/motion-design-skill) da LottieFiles, licença MIT.
- `data/momentos.json`, `data/tempos.json` (linhas `fonte: "motionmaxxing"`) e o grupo "Filme sem cara de IA" de `data/checklist.json`: traduzidos e adaptados do [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing), Made by Tejas Makwana, licenciado sob a Apache License 2.0 (https://www.apache.org/licenses/LICENSE-2.0). O texto foi modificado (tradução e resumo). Nenhum componente de terceiros do repositório (GSAP, fontes) foi copiado.
- `data/estilos.json`: descrições traduzidas e resumidas de [Explainer Video](https://github.com/doorlessai/explainer-video) (MIT), [MG Styles 15](https://github.com/Vincentwei1021/mg-styles-15) (MIT), [Huashu Art Motion](https://github.com/alchaincyf/huashu-art-motion) (MIT) e [Anidoodle](https://github.com/alexgreensh/anidoodle) (Copyright 2026 Alex Greenshpun, Apache License 2.0; texto modificado). Nenhuma imagem, vídeo, som ou código desses repositórios foi copiado; os nomes de estúdios e séries foram trocados por descrições do estilo.

### `data/videos.json` (Launch videos)

Um item por vídeo de lançamento. Base: [lowkey.so](https://lowkey.so/) (catálogo, categorias, capítulos e números); `brief` é texto próprio em português.

| Campo | O que é |
|---|---|
| `id` | `empresa/slug`, igual ao caminho no Lowkey |
| `titulo`, `empresa`, `data` (AAAA-MM-DD), `dur` (segundos), `formato` (`16:9`, `1:1`, `4:5`) | identificação |
| `mux`, `thumbT` | id da miniatura em `image.mux.com` e o segundo do quadro (padrão 5) |
| `post`, `web` | post original no X (é ele que toca na ficha) e site da empresa |
| `views`, `curtidas` | como exibidos no Lowkey na data da coleta (`14.2M`, `29.1k`) |
| `cats` | slugs das categorias do Lowkey; rótulos e eixos (Tipo, Estilo, Setor) em `GRUPOS`, `src/secoes/videos.js` |
| `creditos` | `[{papel, nome, url}]` |
| `caps` | `[[segundo, "nome do capítulo"], …]` |
| `brief` | até 320 caracteres: o que foi lançado e como o vídeo conta |

`check-links.mjs` não testa `post` nem `web` (o X bloqueia robôs).

## Uso

```bash
npm run build        # gera dist/index.html
npm run check-links  # lista links quebrados (404, DNS, certificado) e bloqueados para robôs
npm run buscar -- termo   # acha arquivo:linha de qualquer coisa
```

Sem dependências: só Node 18 ou mais novo.

## Como adicionar um design system

Inclua um objeto em `data/sistemas.json`:

```json
{ "empresa": "Empresa", "nome": "Nome do sistema", "cat": "saas", "cor": "#123456",
  "site": "https://...", "repo": "https://...", "storybook": "https://...",
  "plataformas": "Web · React", "br": true, "destaque": false }
```

- `cat`: `big`, `saas`, `fin`, `cons`, `midia`, `gov` ou `oss`
- `br: true` coloca o sistema no filtro Brasil
- `destaque: true` mostra na página inicial
- `repo`, `storybook`, `figma` e `docs` são opcionais

Depois rode `npm run check-links` e `npm run build`.

## Fontes

The Design System Guide, Componly, Design System Checklist, Design Systems Surf, Design Systems Repo e The Component Gallery, mais os sites oficiais de cada sistema.
