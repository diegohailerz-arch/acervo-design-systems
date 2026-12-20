# Catálogo: Transições

12 elementos · rota `#transicoes` · gerado por `scripts/catalogo.mjs` em cada build (não edite à mão).
Caminhos relativos a `src/secoes/`. Abra só as faixas indicadas (`arquivo:início-fim`, linhas contadas a partir de 1).

## Vale para todos

- Função `card()` que monta a moldura: `transicoes.js:13`
- Começo do comportamento (variáveis locais que os blocos usam): `transicoes.js:39-58`
- Blocos comuns de `transicoes.js`: Botões Repetir e primeira exibição: cada card roda sozinho uma vez, quando aparece na tela `140-146`
- CSS compartilhado (moldura do card e classes usadas por vários elementos: `.an-again` `.an-card` `.an-grid` `.an-hint` `.an-meta` `.an-stage` `.ts-bar` `.ts-bk` `.ts-cx` `.ts-kpi` `.ts-lista` `.ts-ln` `.ts-row` `.ts-tela` `.ts-v`): `transicoes.css:1-5,8-10,19-28,44-45,48,52,55-57,80,109-112,126-127` `animacoes.css:2-10,298-299`
- Tokens de cor e de movimento, `Mola` e `$`: seção "Kit compartilhado" do `README.md`.

## Elementos

| id | Elemento | O que é | HTML | JS (blocos e apoio) | CSS |
|---|---|---|---|---|---|
| `tsFt` | Fade through | A tela atual some e a nova surge crescendo de 92%. | `transicoes.js:25` | `transicoes.js:3,6-18,60-64` | `transicoes.css:11,30,38-41` |
| `tsAx` | Eixo compartilhado | As duas telas andam no mesmo eixo: X para passos em sequência, Y para níveis de uma lista, Z para entrar e sair de um nível. | `transicoes.js:26` | `transicoes.js:18-19,66-71` | `transicoes.css:2,12-15,29,33-37,79` `vitrine.css:37,42-51` |
| `tsCt` | Container transform | A linha da lista cresce até virar a tela de detalhe, e o conteúdo novo aparece dentro dela. | `transicoes.js:27` | `transicoes.js:3,14-17,73-77` | `transicoes.css:60-67,76-80` |
| `tsPu` | Empurrar (pilha) | O detalhe entra pela direita e a lista recua um pouco e escurece, como na navegação do iOS. | `transicoes.js:28` | `transicoes.js:3,14-17,79-83` | `transicoes.css:29,46-49` |
| `tsSh` | Folha modal | A folha sobe com mola e a tela de trás recua e arredonda os cantos. | `transicoes.js:29` | `transicoes.js:3,14-16,85-88` | `transicoes.css:31-32,50-57,78` `vitrine.css:155-158` |
| `tsZm` | Zoom a partir do ícone | O app cresce de dentro do ícone tocado e a grade se afasta e desfoca. | `transicoes.js:30` | `transicoes.js:5,16,90-94` | `transicoes.css:60-73,76-80` |
| `tsCi` | Revelação circular | O tema novo abre em círculo a partir do botão tocado (clip-path). | `transicoes.js:31` | `transicoes.js:3,6-17,20,96-102` | `transicoes.css:84-91` |
| `tsCo` | Cortina | Dois panos atravessam a tela e a página troca enquanto ela está coberta. | `transicoes.js:32` | `transicoes.js:16,104-110` | `transicoes.css:94-105` |
| `tsBl` | Dissolver com desfoque | O texto antigo sobe e desfoca enquanto o novo chega de baixo. | `transicoes.js:33` | `transicoes.js:18,112-116` | `transicoes.css:12,16,108-113` |
| `tsGr` | Grade em cascata | Ao filtrar, os cartões saem juntos e os novos entram um depois do outro, com mola. | `transicoes.js:34` | `transicoes.js:4,19,118-125` | `transicoes.css:2,25,114-120` `vitrine.css:42-51` |
| `tsMo` | Botão que vira diálogo | O botão cresce e vira o próprio formulário, sem mudar de cor. | `transicoes.js:35` | `transicoes.js:15-16,127-131` | `transicoes.css:31-33,60-66,74-81` `vitrine.css:155-158` |
| `tsAb` | Abas com direção e altura | O conteúdo entra pelo lado da aba escolhida, o traço desliza com mola e a altura do cartão acompanha. | `transicoes.js:36` | `transicoes.js:3,14-18,133-138` | `transicoes.css:12-15,121-127` |
