# Acervo de Design Systems

Página única que reúne design systems públicos, diretórios de referência, componentes e portais de desenvolvedores.

## Estrutura

```
data/
  sistemas.json      design systems (empresa, nome, categoria, links)
  diretorios.json    guias, bases de dados, tokens, ícones, acessibilidade, ferramentas
  componentes.json   padrões de componente com nomes alternativos; `slug` aponta para o component.gallery, ou `url` + `fonte` para outra biblioteca de referência (Kobra, beUI…)
  portais.json       portais de documentação para desenvolvedores
  checklist.json     itens do checklist, agrupados
src/index.html       casca HTML (sidebar, painel, busca)
src/base.css         tokens de tema e estilos das páginas de lista
src/app.js           dados, rotas (ROUTES), páginas de lista (V/AFTER)
src/rotas.js         roteamento por hash, tema e busca Ctrl+K
src/secoes/          seções interativas, cada uma com .css e .js:
  vitrine            calendário, gráficos, anéis, ajustes, seletores (estilo Apple)
  graficos           22 tipos de gráfico com tooltip, animação e tabela
  animacoes          20 elementos de UI animados (molas, gestos, microinterações)
  laboratorio        demos com Motion, Anime.js, Konva, Two.js e Lottie (carregadas sob demanda)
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
