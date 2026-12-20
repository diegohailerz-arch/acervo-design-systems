# Catálogo: Gráficos

22 elementos · rota `#graficos` · gerado por `scripts/catalogo.mjs` em cada build (não edite à mão).
Caminhos relativos a `src/secoes/`. Abra só as faixas indicadas (`arquivo:início-fim`, linhas contadas a partir de 1).

## Vale para todos

- Cada gráfico é uma função que devolve o HTML pronto (SVG montado em texto, dados de exemplo dentro da função). A coluna Código já inclui as funções de apoio que ele chama (`grid`, `mono`, `legend`, `table`…).
- Página e comportamento comum (tooltip por `data-tip`, animação de entrada): `graficos.js:254-270`
- CSS compartilhado (moldura do card e classes usadas por vários elementos: `.gx-card` `.gx-chart` `.gx-legend` `.gx-type` `.vt-dtable` `.vt-sub` `.vt-tablewrap` `.vt-tip`): `graficos.css:3-24,50-51` `vitrine.css:37,84-92`
- Tokens de cor e de movimento, `Mola` e `$`: seção "Kit compartilhado" do `README.md`.

## Elementos

| id | Elemento | O que é | Código (função + apoio) | CSS |
|---|---|---|---|---|
| `multiLine` | Linhas múltiplas | Geração mensal por usina: MWh por mês, 3 usinas | `graficos.js:3-12,15-21,24-35` | — |
| `donut` | Rosca | Carteira por segmento: Participação no total de clientes | `graficos.js:3-9,18-21,38-45` | — |
| `stackedArea` | Área empilhada | Consumo por fonte: kW ao longo do dia | `graficos.js:3-12,15-21,48-58` | — |
| `gauge` | Medidor | Performance ratio: Média da carteira no mês | `graficos.js:3,6-7,20-21,61-67` | — |
| `grouped` | Barras agrupadas | Receita: 2025 x 2026: R$ mil, segundo semestre | `graficos.js:3-13,18-21,70-76` | — |
| `stacked` | Barras empilhadas | Chamados por tipo: Abertos por dia na semana | `graficos.js:3-9,12-13,18-21,79-86` | — |
| `ranking` | Barras horizontais | Ranking de geração: MWh no mês, maiores primeiro | `graficos.js:3-9,14,19-21,89-94` | — |
| `range` | Faixa mín–máx | Temperatura dos módulos: °C por dia, com a média marcada | `graficos.js:3-9,12,19-21,97-102` | — |
| `heat` | Mapa de calor | Geração diária: Últimas 26 semanas | `graficos.js:4-10,18-21,105-115` | `graficos.css:31-32` |
| `scatter` | Dispersão | Tamanho x rendimento: Cada ponto é uma usina; eixo vertical em kWh/kWp no mês | `graficos.js:3-9,12,19-21,118-124` | — |
| `histo` | Histograma | Tempo de resolução: Chamados por faixa de horas até fechar | `graficos.js:3,6-13,19-21,127-132` | — |
| `funnel` | Funil | Funil comercial: Conversão entre etapas no trimestre | `graficos.js:3-9,19-21,135-141` | — |
| `waterfall` | Cascata | Receita recorrente do mês: R$ mil, do início ao fim do mês | `graficos.js:3-9,12,18-21,144-152` | — |
| `bullet` | Bullet | Real x meta: Barra azul é o realizado; traço preto é a meta; faixas cinza são ruim, ok e ótimo | `graficos.js:3-9,18-21,155-164` | — |
| `gantt` | Linha do tempo | Cronograma de projetos: 12 semanas, cor por time | `graficos.js:3,6-9,18-21,167-174` | — |
| `kpis` | Indicadores (KPIs) | Fileira de números grandes com variação e minigráfico | `graficos.js:3-9,15-17,20-21,177-184` | `graficos.css:25-30,50-51` `vitrine.css:34-36,123` |
| `radial` | Barras radiais | Estoque por categoria: % do nível ideal | `graficos.js:3,6-9,18-21,187-191` | — |
| `diverging` | Barras divergentes | Fluxo de caixa: R$ mil por mês: entradas para cima, saídas para baixo | `graficos.js:3-13,18-21,193,196-203` | — |
| `combo` | Barras com meta | Geração x meta mensal | `graficos.js:3-21,206-213` | — |
| `sankey` | Fluxo (Sankey) | Para onde vai a receita: Receita recorrente do mês por linha de serviço | `graficos.js:3-9,19-21,216-224` | — |
| `budget` | Progresso por categoria | Orçamento do trimestre: Gasto contra orçado; o status vem escrito, não só na cor | `graficos.js:3-9,19-21,227-234` | — |
| `forecast` | Previsão | Clientes ativos e projeção: 18 meses reais e 6 projetados, com faixa de incerteza | `graficos.js:3-12,15-21,237-252` | — |
