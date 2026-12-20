# Catálogo: Vitrine

8 elementos · rota `#vitrine` · gerado por `scripts/catalogo.mjs` em cada build (não edite à mão).
Caminhos relativos a `src/secoes/`. Abra só as faixas indicadas (`arquivo:início-fim`, linhas contadas a partir de 1).

## Vale para todos

- Começo da página (dados de exemplo usados pelos cards): `vitrine.js:159-164`
- Blocos comuns: Segmented controls: pílula deslizante com mola (Mola.segmentado, em mola.js) `280-281`
- CSS compartilhado (moldura do card e classes usadas por vários elementos: `.vt-card` `.vt-eyebrow` `.vt-h` `.vt-sub`): `vitrine.css:30-34,37,121-123,162`
- Tokens de cor e de movimento, `Mola` e `$`: seção "Kit compartilhado" do `README.md`.

## Elementos

| id | Elemento | O que é | HTML | JS (blocos e apoio) | CSS |
|---|---|---|---|---|---|
| `calendario` | Calendário | Classes: `.vt-seg` `.vt-events` | `vitrine.js:165-169` | `vitrine.js:3-10,17-52,228-241` | `vitrine.css:42-51,54-78,162` |
| `geracao-de-energia` | Geração de energia | Classes: `.vt-seg` `.vt-big` `.vt-chart` `.vt-table-toggle` `.vt-tablewrap` | `vitrine.js:171-177` | `vitrine.js:3-7,14,17-18,55-63,66-110,243-250,256-259` | `vitrine.css:35-36,42-51,81-92` |
| `tempo-de-tela` | Tempo de tela | Classes: `.vt-big` `.vt-chart` | `vitrine.js:179-183` | `vitrine.js:112-132,252-254` | `vitrine.css:35-36,81-86` |
| `metas-do-mes` | Metas do mês | Classes: `.vt-rings` `.vt-ring-legend` | `vitrine.js:185-190` | `vitrine.js:7,134-141` | `vitrine.css:95-102` |
| `armazenamento` | Armazenamento | Classes: `.vt-stack` `.vt-legend` | `vitrine.js:192-196` | `vitrine.js:7,143-144` | `vitrine.css:105-111` |
| `controles` | Controles | Classes: `.vt-slider` `.vt-range` `.vt-big` `.vt-stepper` `.vt-btns` `.vt-btn` | `vitrine.js:198-205` | `vitrine.js:154-155,261-267` | `vitrine.css:35-36,133-136,139-143,155-159` |
| `lista-de-ajustes` | Lista de ajustes | Classes: `.vt-list` `.vt-row` `.vt-switch` `.vt-foot` | `vitrine.js:207-217` | `vitrine.js:11,146-153,157,269-270` | `vitrine.css:114-124,127-130` |
| `alarme` | Alarme | Classes: `.vt-wheel` `.vt-col` `.vt-colon` | `vitrine.js:219-225` | `vitrine.js:272-278` | `vitrine.css:146-152` |
