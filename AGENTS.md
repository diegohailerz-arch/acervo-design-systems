# Instruções para agentes de IA

- **Consultando o acervo a partir de outro projeto** (copiar um componente, animação, token ou dado): leia só o `README.md`. Ele leva ao catálogo da seção (`docs/catalogo/<seção>.md`) e às faixas de linhas exatas.
- **Editando este repositório**: leia `CLAUDE.md` (onde fica cada coisa, convenções e fluxo).
- **Fazendo um filme de produto** (motion, vídeo de apresentação, com som): siga `.claude/skills/filme-de-produto/SKILL.md`. Traz o método, um filme-modelo e os scripts do roteiro ao MP4.
- Nunca leia `dist/index.html` (gerado) nem os arquivos de `data/` inteiros. Para achar algo: `node scripts/buscar.mjs <termo>` ou Grep em `docs/MAPA.md`.
- A página inicial (`src/secoes/estudio*`, `carregando.*`, `passagem.*`, `campo-atos.js`) não serve de referência para outro projeto.
