# Catálogo: Interações

38 elementos · rota `#interacoes` · gerado por `scripts/catalogo.mjs` em cada build (não edite à mão).
Caminhos relativos a `src/secoes/`. Abra só as faixas indicadas (`arquivo:início-fim`, linhas contadas a partir de 1).

## Vale para todos

- Cada elemento é um objeto `def({id, titulo, desc, mola, dur, html, init(el)})`: o HTML e o comportamento ficam juntos na mesma faixa. `init` devolve `{demo(t), reset()}` (usados só pela gravação de GIF: pode descartar).
- Montagem da grade e ligação de cada `init` em `interacoes.js`: `interacoes.js:288-298`
- Montagem da grade e ligação de cada `init` em `interacoes-mais.js`: `interacoes-mais.js:194-196`
- Montagem da grade e ligação de cada `init` em `interacoes-detalhes.js`: `interacoes-detalhes.js:148-150`
- CSS compartilhado (moldura do card e classes usadas por vários elementos: `.an-again` `.an-card` `.an-grid` `.an-hint` `.an-meta` `.an-stage` `.vt-btn`): `interacoes.css:1-3` `interacoes-mais.css:56,108` `interacoes-detalhes.css:24,52,59,90,136` `animacoes.css:2-10,298-299` `vitrine.css:155-158`
- Tokens de cor e de movimento, `Mola` e `$`: seção "Kit compartilhado" do `README.md`.

## Elementos

| id | Elemento | O que é | Mola | Código (HTML + JS + apoio) | CSS |
|---|---|---|---|---|---|
| `mag` | Botão magnético | Chegue perto: o botão é atraído pelo ponteiro e o texto acompanha com profundidade. | follow 900/50 · settle 280/22 | `interacoes.js:23-38` | `interacoes.css:4-6,11-13` |
| `hold` | Segurar para confirmar | Mantenha pressionado (ou a barra de espaço). | soft 260/24 · pop 520/16 | `interacoes.js:8,39-55` | `interacoes.css:16-20` |
| `copy` | Copiar link | O ícone troca para um check e o texto para Copiado, com blur e mola. | soft 260/24 | `interacoes.js:8,56-68` | `interacoes.css:23-27` |
| `goo` | Menu gosmento | Os botões saem do principal como gotas, com filtro SVG de metaball e molas em cascata. | settle 280/22 · stagger 40ms | `interacoes.js:69-83` | `interacoes.css:30-35` |
| `tt` | Tooltip que desliza | Um tooltip só, que viaja entre os botões mudando de largura, em vez de sumir e reaparecer. | soft 260/24 · fade 420/32 | `interacoes.js:84-97` | `interacoes.css:38-41` |
| `jelly` | Slider gelatina | Arraste: o botão estica na direção do movimento conforme a velocidade e volta ao formato ao parar. | follow 900/50 · settle 280/22 | `interacoes.js:98-114` | `interacoes.css:44-48` |
| `cord` | Cordinha de luz | Puxe a cordinha para baixo e solte: ela balança com mola e acende a luz. | mola subamortecida 180/7 | `interacoes.js:115-130` | `interacoes.css:51-54` |
| `step` | Stepper com odômetro | Os dígitos rolam como um odômetro e o conjunto dá um empurrãozinho na direção da mudança. | spring por tempo ζ≈0,55 | `interacoes.js:7,13-20,131-143` | `interacoes.css:57-63,129` |
| `men` | Menção com @ | Digite @ no campo: a lista entra em cascata e o destaque segue as setas com mola. | soft 260/24 · stagger 40ms | `interacoes.js:144-161` | `interacoes.css:3,7-8,66-71,77,81` |
| `otp` | Código de verificação | Digite 246810: cada dígito pula ao entrar e o código certo faz uma onda verde. | pop 520/16 · stagger 35ms | `interacoes.js:162-177` | `interacoes.css:74-84` |
| `pw` | Força da senha | A barra enche por segmentos e cada regra cumprida desenha o seu check. | 500ms ease-smooth-out | `interacoes.js:178-193` | `interacoes.css:7-8,87-93` |
| `lim` | Limite de caracteres | O anel enche conforme você digita, fica âmbar perto do limite, vermelho ao passar e treme. | settle 280/22 | `interacoes.js:194-204` | `interacoes.css:7-8,96-101` |
| `inv` | Convidar pessoas | Digite um e-mail e Enter: o chip entra com mola. | pop 520/16 · 350ms ease-smooth-out | `interacoes.js:6,205-219` | `interacoes.css:7-8,104-111,121` |
| `drop` | Soltar arquivos | Arraste arquivos para a área (ou clique): ela cresce, as miniaturas se abrem em leque e o upload aparece em lista. | settle 280/22 | `interacoes.js:6-7,220-237` | `interacoes.css:108,114-123` |
| `plan` | Troca de plano | A pílula desliza entre Mensal e Anual, o preço rola como odômetro e o selo de desconto pula. | lead 620/36 · trail 190/19 · pop | `interacoes.js:7,13-20,238-249` | `interacoes.css:60-63,126-131` `vitrine.css:42-51` |
| `focus` | Modo foco | Ligue o foco: o resto escurece e desfoca, e o cartão ativo cresce um pouco. | 400ms ease-smooth-out | `interacoes.js:250-261` | `interacoes.css:134-138` `vitrine.css:127-130` |
| `cookie` | Mordida no cookie | Clique no biscoito: a mordida abre com mola, as migalhas voam e ele dá uma tremida. | pop 520/16 | `interacoes.js:262-275` | `interacoes.css:141-142` |
| `dock` | Dock com lupa | Passe o mouse sobre o dock: os ícones perto do ponteiro crescem, com queda suave para os vizinhos. | follow 900/50 · settle 280/22 | `interacoes.js:276-286` | `interacoes.css:4-6,145-146` |
| `like` | Curtir | O coração encolhe, volta cheio e solta faíscas em anel, e o contador rola. | pop 520/16 · faíscas 650ms | `interacoes-mais.js:6,13-18,21-41` | `interacoes.css:60-63,129` `interacoes-mais.css:4-14` |
| `swipe` | Deslizar para arquivar | Arraste uma linha para a direita: o ícone cresce e fica verde ao passar do ponto. | settle 280/22 · soft 260/24 | `interacoes-mais.js:42-64` | `interacoes-mais.css:17-24` |
| `pull` | Puxar para atualizar | Arraste a lista para baixo: ela resiste como elástico e o indicador se desenha com o puxão. | settle 280/22 · elástico exponencial | `interacoes-mais.js:6,65-82` | `interacoes-mais.css:27-34` |
| `tilt` | Cartão com inclinação 3D | Mova o ponteiro sobre o cartão: ele inclina em perspectiva e um brilho acompanha. | follow 900/50 · settle 280/22 | `interacoes-mais.js:83-98` | `interacoes.css:4-6` `interacoes-mais.css:37-42` |
| `stars` | Avaliação por estrelas | Passe por cima para pré-visualizar e clique para dar a nota: as estrelas acendem em cascata e a nota aparece escrita. | pop 520/16 · cascata 45ms | `interacoes-mais.js:99-114` | `interacoes-mais.css:45-53` |
| `acc` | Acordeão | Um item aberto por vez: a altura abre com mola, a seta gira e o texto entra logo depois. | soft 260/24 abre · lead 620/36 fecha | `interacoes-mais.js:115-128` | `interacoes-mais.css:56-62` |
| `toast` | Avisos empilhados | Cada aviso novo entra por baixo e empurra os antigos para trás, menores. | settle 280/22 | `interacoes-mais.js:129-147` | `interacoes-mais.css:65-72` |
| `sheet` | Painel com degraus | Arraste a alça: o painel para no degrau mais perto, contando com a velocidade do gesto. | settle 280/22 · projeção de velocidade | `interacoes-mais.js:148-164` | `interacoes-mais.css:75-86` |
| `send` | Botão com estados | Clique em Enviar: o botão encolhe num círculo que carrega e depois abre verde com um check. | lead 620/36 · pop 520/16 | `interacoes-mais.js:7,165-179` | `interacoes-mais.css:89-97` |
| `cart` | Adicionar ao carrinho | O produto voa em arco até o carrinho, que balança ao receber; o número no selo pula a cada item. | voo 600ms · carrinho 300/8 · pop 520/16 | `interacoes-mais.js:6,11,180-192` | `interacoes-mais.css:100-108` |
| `dt-icone` | Troca de ícone com desfoque | Copiar vira check: os dois ícones ocupam a mesma célula e trocam com opacidade, escala 0,25 e desfoque de 4 px, e o rótulo troca junto. | 350ms · ease-smooth-out | `interacoes-detalhes.js:9-10,14,17-27` | `interacoes-detalhes.css:4-15,40-41,148` |
| `dt-cascata` | Entrada em cascata dividida | Em vez de um bloco inteiro surgindo, o título entra palavra por palavra e depois o texto e os botões, cada um subindo 8 px e saindo de um desfoque de 8 px. | 900ms · passo 60ms | `interacoes-detalhes.js:28-38` | `interacoes-detalhes.css:19-28,148` |
| `dt-raio` | Raio concêntrico | Caixa dentro de caixa com o mesmo raio parece apertada nos cantos. | settle 280/22 | `interacoes-detalhes.js:39-52` | `interacoes.css:127` `interacoes-detalhes.css:32-41` `vitrine.css:42-51` |
| `dt-tabular` | Números tabulares | Na esquerda os dígitos têm larguras diferentes e o texto treme a cada segundo. | nenhuma, a largura é reservada | `interacoes-detalhes.js:8,53-61` | `interacoes-detalhes.css:44-52` |
| `dt-menu` | Menu que nasce do botão | O menu cresce de 0,97 a partir do canto que encosta no botão: para baixo no de cima, para cima no de baixo. | 250ms abre · 150ms fecha | `interacoes-detalhes.js:62-75` | `interacoes-detalhes.css:55-69,148` |
| `dt-dica` | Dicas agrupadas | A primeira dica espera meio segundo; enquanto uma está aberta, as vizinhas aparecem na hora e a caixa desliza até o próximo botão. | atraso 500ms · desliza 160ms | `interacoes-detalhes.js:9,76-94` | `interacoes.css:4-6` `interacoes-detalhes.css:73-81,148` |
| `dt-tremer` | Erro com tremida | Mande sem um e-mail válido: o campo treme 6 px de um lado para o outro, a borda fica vermelha e a mensagem diz o que corrigir, ligada ao campo por aria-describedby. | tremida 320ms · volta em 3s | `interacoes-detalhes.js:8,95-107` | `interacoes-detalhes.css:85-94` |
| `dt-espera` | Botão que espera do jeito certo | Resposta rápida não mostra carregando nenhum: o botão vai direto para Salvo. | atraso 200ms · mínimo 400ms | `interacoes-detalhes.js:9,14,108-124` | `interacoes.css:127` `interacoes-detalhes.css:97-104,148` `vitrine.css:42-51` |
| `dt-tabela` | Tabela que vira cartões | Arraste a borda direita: quando as colunas deixam de caber (o ponto vem da soma das larguras mínimas, não do aparelho), cada linha vira um cartão com nome, valor e status, na mesma ordem. | container query a 20rem | `interacoes-detalhes.js:7,125-139` | `interacoes-detalhes.css:108-128` |
| `dt-interromper` | Transição x keyframes | Clique várias vezes seguidas. | 500ms · ease-smooth-out | `interacoes-detalhes.js:140-146` | `interacoes-detalhes.css:131-145,148` |
