# Catálogo: Laboratório

12 elementos · rota `#laboratorio` · gerado por `scripts/catalogo.mjs` em cada build (não edite à mão).
Caminhos relativos a `src/secoes/`. Abra só as faixas indicadas (`arquivo:início-fim`, linhas contadas a partir de 1).

## Vale para todos

- Função `card()` que monta a moldura: `laboratorio.js:24`
- Começo do comportamento (variáveis locais que os blocos usam): `laboratorio.js:105-113`
- CSS compartilhado (moldura do card e classes usadas por vários elementos: `.an-again` `.an-card` `.an-grid` `.an-hint` `.an-meta` `.an-stage`): `laboratorio.css:1` `animacoes.css:2-10,298-299`
- Tokens de cor e de movimento, `Mola` e `$`: seção "Kit compartilhado" do `README.md`.

## Elementos

| id | Elemento | O que é | HTML | JS (blocos e apoio) | CSS |
|---|---|---|---|---|---|
| `spring` | Arraste com mola (motion) | Arraste a bola e solte. | `laboratorio.js:46-49` | `laboratorio.js:3-17,20-22,41,115-126` | `laboratorio.css:12-14` |
| `stagger` | Lista em cascata (motion) | Os itens entram um depois do outro, com mola. | `laboratorio.js:50-53` | `laboratorio.js:3-17,20-22,41,115-126` | `laboratorio.css:17-19` |
| `grid` | Onda na grade (anime) | Clique em qualquer ponto: a onda parte dele. | `laboratorio.js:54-58` | `laboratorio.js:3-17,20-21,128-137` | `laboratorio.css:22-23` |
| `draw` | Traço desenhado (anime) | O contorno de um painel solar se desenha e se apaga em loop. | `laboratorio.js:59-63` | `laboratorio.js:3-17,20-21,128-137` | `laboratorio.css:26` |
| `konva` | Editor de formas (konva) | Clique para selecionar, arraste para mover e use as alças para girar e redimensionar. | `laboratorio.js:64-67` | `laboratorio.js:3-17,20-21,30-31,139-153` | `laboratorio.css:8-9,29` `vitrine.css:155-158` |
| `two` | Sol generativo (two) | Raios e ondas desenhados a cada quadro em SVG. | `laboratorio.js:68-72` | `laboratorio.js:3-17,20-22,155-165` | `laboratorio.css:32-33` |
| `lottie` | Animação Lottie (lottie) | Arquivo Lottie em JSON tocado no navegador. | `laboratorio.js:73-77` | `laboratorio.js:3-17,20-22,30-39,167-178` | `laboratorio.css:8-9,36-37,46` `vitrine.css:134-136,155-158` |
| `gsap` | Linha do tempo com controle (gsap) | As barras sobem em cascata e o total aparece. | `laboratorio.js:78-82` | `laboratorio.js:3-17,20-22,180-188` | `laboratorio.css:37,40-46` `vitrine.css:34,123,134-136` |
| `three` | Painel solar em 3D (three) | Malhas, luzes e câmera em WebGL. | `laboratorio.js:83-88` | `laboratorio.js:3-17,20-22,190-212` | `laboratorio.css:49-51` |
| `matter` | Etiquetas com gravidade (matter) | Corpos rígidos com gravidade, atrito e colisão. | `laboratorio.js:89-93` | `laboratorio.js:3-17,20-22,41,214-231` | `laboratorio.css:8-9,54-55` `vitrine.css:155-158` |
| `zdog` | Ícone pseudo-3D (zdog) | Formas redondas e planas com profundidade, desenhadas em SVG. | `laboratorio.js:94-97` | `laboratorio.js:3-17,20-22,233-242` | `laboratorio.css:58` |
| `rough` | Anotações à mão (rough) | Sublinhado, marca-texto, círculo e caixa desenhados em SVG com traço irregular, um depois do outro. | `laboratorio.js:98-100` | `laboratorio.js:3-17,20-22,244-250` | `laboratorio.css:61` |
