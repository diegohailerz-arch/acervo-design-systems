# Os seis filmes

Para cada um: a ideia, a linha do tempo, os movimentos e o que aprender. Use para escolher estrutura e para não repetir a mesma ideia.

| Filme | Duração | Ideia visual | Som |
|---|---|---|---|
| CMMS: do ticket à OS concluída | 25 s | um só objeto muda de papel | o pulso é a usina |
| Ecossistema: uma falha, três sistemas | 32 s | o mesmo objeto passa por três softwares | o pulso para e volta |
| O custo de uma hora parada | 18 s | cada quadrado é uma hora | cada tique é uma hora perdida |
| Um dia na usina | 30 s | o caminho do sol é a curva de geração | o tom sobe com o sol |
| Armazenamento: o sol do meio-dia, à noite | 25 s | a sobra vira blocos que voltam depois | cada nota é energia guardada |
| SCADA Monitoring: do portfólio à string | 27 s | uma câmera só mergulha do mapa ao detalhe | o tom desce com a câmera |

O que têm em comum: começam pelo normal funcionando, surge um problema, o produto resolve, volta o normal e a marca fecha com uma frase. Em quatro deles o problema aparece até os 3 s; no dia na usina ele espera a manhã passar, e no de armazenamento é uma sobra de energia, não uma falha. Nos outros cinco quem falha é sempre o Inversor 3, o que faz os filmes parecerem da mesma família.

## 1. CMMS: do ticket à OS concluída

`falha 0–2 · queda 2–5 · triagem 5–9 · a caminho 9–12 · em campo 12–17 · gerando 17–21 · marca 21–25`

- Um módulo da grade fica vermelho e **o mesmo retângulo** vira cartão com a curva do dia, linha da triagem, rota no mapa, celular do técnico, OS concluída e, no fim, o detalhe verde do logo.
- O clique em "Converter em OS" solta uma linha que vira a estrada: a ação da interface causa a cena seguinte.
- Peças: `W.forma`, `W.riscar`, `W.trilho`, `W.clique`, `W.seta`.
- Serve para: fluxo de um item por várias etapas ou telas.

## 2. Ecossistema: uma falha, três sistemas

`SCADA 0–4,2 · Performance 4,2–9,6 · triagem 9,6–12,1 · rota 12,1–14,6 · campo 14,6–21,6 · religa 21,6–24,9 · relatório 24,9–28 · ecossistema 28–32,2`

- Cada sistema tem um verbo: um vê, outro mede, outro resolve. O filme é a frase "vê, mede, resolve" contada com um inversor.
- O painel escuro do SCADA **se deita e vira o terreno** do gêmeo digital, e os inversores voam para o lugar. A primeira versão passava por um quadrado vermelho sozinho num fundo vazio e foi rejeitada ("essa transição tá ruim").
- O cartão da OS ficou 2 s a mais depois de "essa parte tá muito rápida". Tela com texto para ler pede tempo.
- No fecho, os três sistemas aparecem num único controle segmentado; três pílulas apertadas ficaram feias.
- Reaproveitou cenas do filme 1 por um mapa de tempo (`W.old(t)`: segundo deste filme → segundo do outro).
- Peças: `W.camera` com `alt` de 90 a 48 (a cena "terreno").
- Serve para: família de produtos, integração.

## 3. O custo de uma hora parada

`uma hora 0–2,5 · a semana 2,5–6,7 · com o CMMS 6,7–10,9 · a diferença 10,9–15,1 · marca 15,1–17,8`

- A tela é a semana: 88 células, uma por hora de sol, com a cor mais forte onde a hora vale mais. A câmera abre de uma célula para a semana inteira enquanto a conta em reais dispara.
- **O tempo volta** e a mesma falha acontece com o produto: a comparação fica justa porque o ponto de partida é o mesmo.
- As células viram duas barras cuja **largura é proporcional ao valor**. O número na tela sai da mesma conta que pinta as células, nunca digitado à parte.
- A premissa (potência, horas de sol, preço da energia) aparece no rodapé.
- Peças: a cena "células", `W.num`.
- Serve para: custo, economia, retorno, qualquer antes e depois com número.

## 4. Um dia na usina

`amanhecer 0–3,2 · preventiva 3,2–8 · manhã 8–10,4 · falha 10,4–12,6 · técnico 12,6–17,4 · religa 17,4–20,6 · fecha o dia 20,6–26 · marca 26–30`

- Um mapa segundo → hora do dia governa tudo: céu, altura do sol, inclinação dos rastreadores, sombra, relógio, luzes. Acelerar a manhã é mudar uma chave desse mapa.
- O sol anda sobre a geração esperada e deixa a linha verde da geração real: quando algo para, abre-se um degrau entre os dois.
- Cartões ficam presos por uma haste ao equipamento de que falam.
- Fecha com o relatório montado sobre a curva que o dia desenhou.
- Peças: `W.dia`, `W.relogio`.
- Serve para: rotina, jornada de uso, "tudo num dia".

## 5. Armazenamento: o sol do meio-dia, à noite

`amanhece 0–3,2 · a sobra 3,2–7,2 · guarda 7,2–11,2 · à noite 11,2–16 · no painel 16–21,4 · marca 21,4–25,4`

- O que passa do limite da curva vira bloquinhos; **os mesmos** caem na bateria e, à noite, sobem e acendem as janelas da cidade. A porcentagem de carga é calculada contando blocos.
- Um conceito abstrato vira coisa que se conta. O painel do produto só entra depois de a ideia estar entendida.
- Função em lançamento: levou "em breve" na tela.
- Peças: `W.voa`, `W.dia`.
- Serve para: explicar um conceito técnico (guardar, deslocar, transferir, consolidar).

## 6. SCADA Monitoring: do portfólio à string

`mapa 0–5 · mergulho 5–9,8 · inversor 9,8–14 · string 14–19,4 · volta 19,4–23 · marca 23–26,6`

- Um único zoom contínuo de 1 a 745 vezes, do país a uma fileira de módulos. O zoom é exponencial (`W.zoom`); interpolado direto, parece frear e disparar.
- O detalhe aparece por faixa de zoom: colunas, blocos, mesas, módulos, células. Cada faixa começa a entrar antes de a anterior sair.
- Na troca de escala, o que chega **pousa em cima** do que sai (a usina sobre a coluna vermelha). Quando apenas surgia, a emenda aparecia.
- Um trilho à esquerda diz em que nível a pessoa está. Sem ele, o mergulho desorienta.
- A volta leva um terço do tempo da ida: o caminho já é conhecido.
- Peças: `W.camera`, `W.zoom`, `W.hexa`.
- Serve para: hierarquia, busca da causa, escala.
