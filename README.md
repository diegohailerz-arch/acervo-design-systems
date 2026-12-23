# Acervo de Design Systems

Página única com design systems públicos, referências de motion e de filme, e seis seções de elementos de interface prontos para copiar (HTML, CSS e JavaScript puros, sem framework).

Site: https://diegohailerz-arch.github.io/acervo-design-systems/ · cada seção abre por `#rota` (ex.: `…/#animacoes`).

## Se você é uma IA usando este repositório como referência

Este README é o único arquivo que você precisa ler inteiro. O caminho até qualquer coisa tem três leituras:

1. **Rota**: ache o pedido na tabela "Do pedido ao arquivo", logo abaixo.
2. **Catálogo ou Grep**: abra o catálogo da seção (`docs/catalogo/<seção>.md`, uma linha por elemento) ou filtre o arquivo de dados com Grep.
3. **Faixas**: leia só as linhas que o catálogo indicou, todas na mesma rodada de chamadas.

Regras de economia:

- **Nunca leia inteiros**: `dist/index.html` (gerado, repete tudo), `data/*.json` (use Grep), `docs/MAPA.md` (use Grep nele), os arquivos de `src/secoes/` (use as faixas do catálogo). Os tamanhos estão na seção "Tamanhos".
- **`CLAUDE.md` é para quem edita o acervo**, não para quem copia dele. Só abra se for mudar este repositório.
- **Escolha antes de ler código.** O catálogo traz nome e descrição de cada elemento: decida por ali, ofereça as opções ao usuário se houver dúvida, e só então abra as faixas do elemento escolhido.
- **Um elemento custa perto de 800 tokens** (HTML, JS e CSS somados; 9 em cada 10 ficam abaixo de 1,3 mil e nenhum passa de 3 mil). Se estiver gastando mais que isso, você está lendo além das faixas.
- **A página inicial está fora do alcance** (veja "Fora do alcance"). Não leia nem copie nada dela.
- **Sem acesso ao disco?** Os mesmos caminhos valem em `https://raw.githubusercontent.com/diegohailerz-arch/acervo-design-systems/main/<caminho>`.

## Do pedido ao arquivo

| Preciso de… | Vá para | Como achar o item |
|---|---|---|
| Componente de interface animado (botão com estados, toast, abas, skeleton, folha arrastável, texto animado, fundo animado, efeito de ponteiro) | `docs/catalogo/animacoes.md` | leia o catálogo |
| Microinteração com física de mola (botão magnético, segurar para confirmar, slider, OTP, puxar para atualizar, dock) | `docs/catalogo/interacoes.md` | leia o catálogo |
| Troca de tela ou de estado (fade through, eixo compartilhado, container transform, folha modal, abas) | `docs/catalogo/transicoes.md` | leia o catálogo |
| Gráfico em SVG sem biblioteca (linhas, rosca, barras, funil, cascata, sankey, mapa de calor, KPIs) | `docs/catalogo/graficos.md` | leia o catálogo |
| Componente no estilo Apple (calendário, anéis, slider, stepper, switch, roda de horário, segmented control) | `docs/catalogo/vitrine.md` | leia o catálogo |
| Exemplo mínimo de uma biblioteca (Motion, Anime.js, Konva, Two.js, Lottie, GSAP, Three.js, Matter.js, Zdog, Rough Notation) | `docs/catalogo/laboratorio.md` | leia o catálogo |
| Curvas, durações, distâncias e molas (tokens de movimento) | `src/secoes/mola.css` e "Kit compartilhado" abaixo | arquivo pequeno, leia inteiro |
| Quanto tempo deve durar um movimento | `data/tempos.json` | arquivo pequeno, leia inteiro |
| Cores de série para gráfico, claro e escuro | tokens `--vt-s1..s4` em "Kit compartilhado" | faixa na tabela de tamanhos |
| Um design system de referência (por empresa, setor ou plataforma) | `data/sistemas.json` | Grep por `"cat":\s*"fin"`, `"br":\s*true` ou nome |
| Como outros sistemas chamam e resolvem um componente | `data/componentes.json` | Grep pelo nome ou por um apelido (`aka`) |
| Referência de motion, tokens, ícones, acessibilidade, ferramenta | `data/diretorios.json` | Grep por `"tipo":\s*"…"` ou palavra da descrição |
| Movimento de filme de produto (entrada, saída, emenda, câmera) | `data/pecas.json` | Grep por `"cat":"Câmera"`, por função ou tom |
| Linguagem visual para um vídeo (explicativo, motion design, traço, pintura) | `data/estilos.json` | Grep por `"grupo":"…"` ou palavra da descrição |
| Estrutura de um vídeo de lançamento (capítulos, duração, brief) | `data/videos.json` | Grep por empresa ou por categoria em `cats` |
| Som de interface ou trilha sintetizada | `data/sons.json`, `data/trilha-*.json` (pequenos) e `src/secoes/audio.js`, `trilha.js` | `docs/TRILHA.md` explica a trilha |
| Fazer um filme de produto do começo ao fim (roteiro, 3D em código, som, MP4, idiomas) | `.claude/skills/filme-de-produto/SKILL.md` | leia o `SKILL.md`; ele aponta o resto |
| Checklist de design system ou de revisão de movimento | `data/checklist.json` | pequeno, leia inteiro |
| Qualquer outra coisa | `node scripts/buscar.mjs <termo>` | devolve `arquivo:linha` e 140 caracteres por ocorrência; `--dados` ou `--codigo` restringem |

Para achar uma função pelo nome sem rodar nada: Grep em `docs/MAPA.md` (índice `arquivo:linha` de funções, blocos e seções de CSS).

## Tamanhos

<!-- gerado:inicio -->
Tamanhos em tokens são estimativas (1 token a cada 3,3 caracteres), recalculadas em cada build.

| Seção | Elementos | Catálogo (leia este) | Custo do catálogo | Código inteiro (não leia) |
|---|---|---|---|---|
| Vitrine | 8 | `docs/catalogo/vitrine.md` | ~650 | ~11 mil em 2 arquivos |
| Gráficos | 22 | `docs/catalogo/graficos.md` | ~1,2 mil | ~11 mil em 2 arquivos |
| Animações | 64 | `docs/catalogo/animacoes.md` | ~4,2 mil | ~39 mil em 8 arquivos |
| Transições | 12 | `docs/catalogo/transicoes.md` | ~1,1 mil | ~10 mil em 2 arquivos |
| Interações | 38 | `docs/catalogo/interacoes.md` | ~2,9 mil | ~34 mil em 6 arquivos |
| Laboratório | 12 | `docs/catalogo/laboratorio.md` | ~1,0 mil | ~8,2 mil em 2 arquivos |

| Dados (um item por linha) | Itens | Página | Inteiro (não leia) | Campos bons para o Grep |
|---|---|---|---|---|
| `data/sistemas.json` | 138 | Sistemas | ~8,2 mil | `empresa` `nome` `cat` `br` `plataformas` |
| `data/diretorios.json` | 295 | Diretórios e Motion | ~19 mil | `nome` `tipo` `desc` |
| `data/componentes.json` | 102 | Componentes | ~5,3 mil | `nome` `aka` `desc` |
| `data/portais.json` | 45 | Portais dev | ~1,9 mil | `nome` `grupo` |
| `data/checklist.json` | 8 | Checklist | ~1,5 mil | `titulo` |
| `data/pecas.json` | 192 | Peças de filme | ~31 mil | `nome` `cat` `funcao` `tom` |
| `data/momentos.json` | 53 | Peças de filme (fim) | ~3,6 mil | `nome` `grupo` |
| `data/estilos.json` | 299 | Estilos | ~36 mil | `nome` `fonte` `grupo` |
| `data/tempos.json` | 39 | Motion (tabela de tempos) | ~2,9 mil | `movimento` `token` |
| `data/videos.json` | 124 | Launch videos | ~36 mil | `empresa` `titulo` `cats` |
| `data/sons.json` | 14 | Áudio (receitas) | ~600 | `id` `uso` |
| `data/audio.json` | 102 | Áudio e Trilha (referências) | ~6,5 mil | `nome` `tipo` |
| `data/trilha-elementos.json` | 12 | Trilha sonora | ~1,5 mil | `id` `uso` |
| `data/trilha-cues.json` | 3 | Trilha sonora | ~550 | `id` `desc` |

| Kit compartilhado | Faixa | Custo |
|---|---|---|
| Tokens de cor `--vt-*` (claro e escuro) | `src/secoes/vitrine.css:3-22` | ~500 |
| Tokens de movimento e molas em CSS | `src/secoes/mola.css` (inteiro) | ~700 |
| `Mola` (física de mola em JS) | `src/secoes/mola.js` (inteiro) | ~1,5 mil |
| Tokens do site (`--bg --fg --accent`…) | `src/base.css:4-16` | ~300 |

Para comparar: `dist/index.html` ~447 mil · `docs/MAPA.md` ~15 mil · `CLAUDE.md` ~5,7 mil.
<!-- gerado:fim -->

## Como copiar um elemento

1. No catálogo da seção, pegue a linha do elemento. Ela traz as faixas de **HTML**, **JS** (o bloco do comportamento mais as constantes e funções de apoio que ele usa) e **CSS** (regras e keyframes das classes do elemento).
2. Leia as faixas em paralelo. A parte "Vale para todos" do catálogo lista o que é comum à seção (moldura do card, variáveis locais do comportamento, blocos comuns): leia só se o código copiado citar algo que não veio nas faixas.
3. Adapte ao projeto de destino:
   - **Moldura**: `.an-card`, `.an-stage`, `.an-meta`, `.vt-card` e `.gx-card` são a vitrine do acervo. Leve o conteúdo do palco, não a moldura.
   - **Estrutura**: cada seção define `V.<seção>` (função que devolve o HTML em texto) e `AFTER.<seção>` (liga os eventos depois que o HTML entra na página). No destino, o HTML vira o componente e o bloco do `AFTER` vira o código de montagem.
   - **Cores**: troque `var(--vt-*)` pelos tokens do projeto de destino, ou copie o bloco de tokens (claro e escuro).
   - **Movimento**: mantenha as molas e durações por token (`var(--mola-*)`, `var(--duration-*)`); copie `mola.css` e, se o JS chamar `Mola`, `mola.js`.
   - **Atalhos do acervo**: `$` é `document.querySelector`; `later()` e `alive()` são locais do `AFTER` (temporizador que se limpa ao sair da página); `.fora-da-tela` pausa animações de cards fora da vista; `window.acervoLoad(url, global)` carrega uma biblioteca do CDN sob demanda.
   - **Gravação de GIF**: `__renderAt`, `__dur`, `__fim`, `demo(t)` e `reset()` existem só para o botão Gravar GIF. Descarte.
   - **Movimento reduzido**: os elementos respeitam `prefers-reduced-motion`. Preserve as regras `@media` que vierem nas faixas.
4. Dados de exemplo (usinas, MWh, chamados) são fictícios: troque pelos dados do destino.

Outra via, para uma pessoa: no site, todo card tem um botão **Código** que baixa um `.html` independente com o HTML, o CSS e o JS daquele elemento.

## Kit compartilhado

Resumo suficiente para usar sem abrir os arquivos. As faixas exatas estão na tabela de tamanhos.

**Tokens de cor `--vt-*`** (em `:root`, com versões clara e escura): superfícies `--vt-bg --vt-card --vt-fill --vt-fill2`; texto `--vt-ink --vt-ink2 --vt-ink3`; linha `--vt-sep`; estado `--vt-blue --vt-blue-soft --vt-green --vt-red`; séries de gráfico `--vt-s1 --vt-s2 --vt-s3 --vt-s4` (validadas para daltonismo; não crie uma quinta, agrupe em "Outros" com `--vt-free`); `--vt-shadow`; fontes `--vt-font --vt-round`.

**Tokens de movimento** (`mola.css`):

| Grupo | Tokens |
|---|---|
| Duração | `--duration-stagger` 40 ms · `-micro` 80 · `-quick` 150 · `-fast` 250 · `-medium` 350 · `-slow` 400 · `-very-slow` 500 |
| Molas (curvas CSS) | `--mola-follow` · `--mola-settle` · `--mola-soft` · `--mola-pop` · `--mola-fade`, cada uma com `--mola-<nome>-t` (duração) |
| Curva sem mola | `--ease-smooth-out` |
| Distância | `--distance-micro` 4 px · `-small` 6 · `-base` 8 · `-medium` 12 · `-large` 30 |
| Escala | `--scale-large` .96 · `-medium` .97 · `-small` .98 · `-tiny` .99 |
| Desfoque | `--blur-small` 2 px · `-medium` 3 · `-large` 8 |
| Apelidos antigos | `--spring` = `--mola-settle` · `--ease-out` = `--mola-soft` · `--ease-io` |

Regras: nada de `ease` ou `cubic-bezier` soltos; abrir é mais lento que fechar; sem `linear()` no navegador, valem os `cubic-bezier` de reserva do próprio `mola.css`.

**`Mola` (`mola.js`, global `window.Mola`)**:

- `Mola.PRESETS` (rigidez, amortecimento): `follow` 900/50 · `settle` 280/22 · `soft` 260/24 · `lead` 620/36 · `trail` 190/19 · `pop` 520/16 · `fade` 420/32.
- `Mola.criar(x0, preset)` devolve uma mola: `.x`, `.v`, `.alvo` (atribua o destino), `.passo(dt)`, `.parada()`, `.fixar(x)`, `.empurrar(v)`, `.preset(nome)`.
- `Mola.animar([molas], desenhar)` devolve `{iniciar(), parar(), ativa}`: roda `requestAnimationFrame` até todas pararem.
- `Mola.t`: curvas puras de `p` em 0..1 (`spring`, `soft`, `expo`, `io`) e utilidades (`clamp`, `mix`, `seg`, `kf`).
- `Mola.segmentado(el)`: pílula deslizante para um grupo de botões com `aria-pressed`.
- `Mola.reduzir()`: verdadeiro com movimento reduzido.

Padrão de uso:

```js
const m = Mola.criar(0, "settle");
const an = Mola.animar([m], () => { el.style.transform = `translateX(${m.x}px)`; });
m.alvo = 120; an.iniciar();
```

## Dados

Todo arquivo de `data/` é uma lista JSON com **um item por linha**: Grep devolve itens inteiros. Alguns arquivos têm espaço depois dos dois-pontos e outros não, então use `\s*` no padrão (`"tipo":\s*"Guia"`). Limite o resultado (`head_limit`) quando o filtro for largo.

| Arquivo | Campos (opcionais entre parênteses) |
|---|---|
| `sistemas.json` | `empresa` `nome` `cat` (`big saas fin cons midia gov oss`) `cor` `site` `plataformas` (`repo` `storybook` `figma` `docs` `br` `destaque`) |
| `diretorios.json` | `nome` `url` `tipo` `desc`; os tipos de `MOTION_TIPOS` (`src/app.js`) aparecem na página Motion, os demais em Diretórios |
| `componentes.json` | `nome` `aka` (outros nomes) `desc` `glifo`, mais `slug` (component.gallery) ou `url` + `fonte` |
| `portais.json` | `nome` `url` `grupo` `desc` |
| `checklist.json` | `titulo` `desc` `itens` |
| `pecas.json` | `nome` (nome do componente no Cinetic, não traduzir) · `cat` (Tipografia, Interface, Objetos, Viradas, Efeitos, Câmera, Fundos, Visuais, Molduras de app) · `funcao` (Entrada, Saída, Emenda, Ênfase, Construção, Em repouso, Loop) · `tom` (calmo, forte, divertido, técnico, editorial) · `quadros` (duração a 30 fps) · `resumo` `usar` (`evitar`) · `arq` (caminho no Cinetic; o link usa `PECAS_FONTE` de `src/app.js`) |
| `momentos.json` | `nome` `grupo` `desc` |
| `estilos.json` | `nome` `fonte` `grupo` `desc` `url` (`tecnica` `prompt`) |
| `tempos.json` | `movimento` `duracao` `curva` `token` `nota` `fonte` |
| `videos.json` | `id` (`empresa/slug`) `titulo` `empresa` `data` `dur` (s) `formato` · `mux` `thumbT` (miniatura em `image.mux.com`) · `post` `web` · `views` `curtidas` · `cats` (rótulos e eixos em `GRUPOS`, `src/secoes/videos.js`) · `creditos` `[{papel, nome, url}]` · `caps` `[[segundo, "capítulo"]]` · `brief` (até 320 caracteres) |
| `audio.json` | `nome` `url` `tipo` `desc`; os tipos de `TRILHA_TIPOS` (`src/app.js`) aparecem em Trilha sonora, os demais em Áudio |
| `sons.json` | `id` `nome` `uso` · `notas` `[[início s, duração s, Hz inicial, Hz final ou 0, ganho]]` (final diferente de 0 desliza o tom) · (`ruido` `[início s, duração s]`). O timbre vem do kit (`KITS` em `src/secoes/audio.js`). Tocar: `acervoSom.tocar(id)` |
| `trilha-elementos.json` | `id` `nome` `uso` · `sala` (reverberação, 0 a 1) · `camadas`: `osc` (`onda` `ini` `dur` `f: [inicial, final]` `g` `atk`, opcionais `det` em cents e `lp`) ou `ruido` (`filtro` `ini` `dur` `f` `g` `atk` `q`). `atk` é a fração da duração até o pico |
| `trilha-cues.json` | `id` `nome` `desc` `dur` (s) · `eventos` `[[segundo, id do elemento, ganho]]` |

Não há arquivos de áudio no repositório: tudo é sintetizado com Web Audio. Exportar trilha: `node scripts/trilha.mjs <cue|elemento|arquivo.json> saida.wav` (48 kHz estéreo); roteiro em `docs/TRILHA.md`.

## Fora do alcance: a página inicial

A página inicial é a parte pessoal do site. Em outro projeto, não leia, não copie e não use como inspiração:

- `src/secoes/estudio*.{css,js}` (estúdio 3D, personagens, cenário, pós-processamento, faixa de cartões e rodapé)
- `src/secoes/carregando.{css,js}` (tela de início)
- `src/secoes/passagem.{css,js}` e `src/secoes/campo-atos.js`
- `docs/marca/` (a marca "d.")

Se o pedido só puder ser atendido com algo daí, avise o Diego e pergunte antes.

## Mapa do repositório

```
README.md            este arquivo: rotas para quem consulta
CLAUDE.md            guia para quem edita o acervo (onde fica cada coisa, convenções, fluidez)
data/*.json          todo o conteúdo de lista (um item por linha)
docs/catalogo/*.md   um elemento por linha, com as faixas de HTML, JS e CSS (gerado)
docs/MAPA.md         índice arquivo:linha de funções e blocos (gerado; use com Grep)
docs/TRILHA.md       roteiro da trilha sonora
src/index.html       casca da página
src/base.css         tokens do site e páginas de lista
src/app.js           rotas (ROUTES), páginas de lista (V / AFTER), utilidades
src/rotas.js         roteamento por hash, tema, busca Ctrl+K
src/secoes/          uma seção por par .css + .js, cada uma com seu prefixo de classe
scripts/             build, catálogo, mapa, busca, teste de links, trilha, medição de fluidez
dist/index.html      página pronta em um arquivo só (gerada)
```

Prefixos de classe: `vt-` Vitrine · `gx-` Gráficos · `an-` Animações · `ts-` Transições · `ix-` Interações · `lab-` Laboratório · `mo-` Motion · `pf-` Peças de filme · `es-` Estilos · `au-` Áudio · `tr-` Trilha · `lv-` Launch videos · `gif-` · `codigo-`.

## Manter o acervo

Sem dependências: só Node 18 ou mais novo.

```bash
npm run build             # valida data/, gera dist/index.html, docs/MAPA.md, docs/catalogo/ e a tabela de tamanhos deste README
npm run check-links       # testa os links de data/ (não testa `post` nem `web` dos vídeos: o X bloqueia robôs)
npm run buscar -- termo   # arquivo:linha de qualquer coisa
npm run catalogo          # só o catálogo e a tabela de tamanhos
```

Para o catálogo continuar exato: em Animações, Transições e Laboratório, cada card nasce de `card("id", "Título", "Descrição", …)` e o comportamento dele fica sob um comentário `/* Nome */` em linha própria dentro do `AFTER`; em Interações, de `def({id, titulo, desc, mola, …})`; em Gráficos, de uma `function` por tipo. A primeira frase da descrição é o que aparece no catálogo.

Adicionar um design system: inclua um objeto em `data/sistemas.json` e rode `check-links` e `build`.

```json
{ "empresa": "Empresa", "nome": "Nome do sistema", "cat": "saas", "cor": "#123456",
  "site": "https://...", "repo": "https://...", "storybook": "https://...",
  "plataformas": "Web · React", "br": true, "destaque": false }
```

`br: true` põe o sistema no filtro Brasil; `destaque: true` mostra na página inicial.

## Créditos

Fontes e licenças do conteúdo traduzido ou adaptado (Cinetic, LottieFiles, motionmaxxing, Explainer Video, MG Styles 15, Huashu Art Motion, Anidoodle, lowkey.so e outros): `docs/CREDITOS.md`. Ao copiar dados de `data/` para outro projeto, leve o crédito correspondente.
