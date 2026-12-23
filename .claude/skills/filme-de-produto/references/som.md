# Som

O motor é o da página Trilha sonora do acervo (`docs/TRILHA.md`): tudo sintetizado, livre de licença. A biblioteca `assets/som/elementos.json` soma a ele os sons criados para os seis filmes.

## Regra principal

**Todo som tem um acontecimento na tela, no mesmo quadro.** A queixa "tem um som aqui nessa parte mas não tem nenhuma transição" veio de um efeito que sobrou depois que a cena mudou. Se mudar o tempo de uma cena, refaça a cue daquele trecho.

## Uma ideia sonora por filme

Dê ao som um papel na história: o pulso é a usina (para com a falha, volta com o conserto); cada tique é uma hora perdida; o tom sobe com o sol; cada nota é um bloco guardado; o tom desce com a câmera. Dela saem quase todos os eventos.

Harmonia em ré: maior no normal (`cama-abre`), sem a terça enquanto há problema (`cama-quinta`), maior de novo na solução (`cama-maior`). É o que faz o final soar resolvido.

## Escolher o som

| Na tela | Elemento |
|---|---|
| abre o filme | `cama-abre`, `varredura` |
| falha, algo fica vermelho | `falha`; `queda` se um gráfico despenca |
| problema em aberto | `cama-quinta` |
| um objeto vira outro | `sopro` |
| chega aviso ou cartão | `sinal` |
| linha entra numa lista | `item` |
| clique | `clique` |
| linha se desenha | `linha` |
| algo encaixa ou pousa | `pouso` |
| conquista em sequência | `passo-re`, `passo-mi`, `passo-la` |
| itens iguais aparecendo | `gota0` a `gota8` |
| contador | `km`, `conta`, `sobe`, `volta` |
| câmera desce / sobe | `mergulho`, `mergulho-curto` / `sobe-voo` |
| amanhece / anoitece / enche | `nascer` / `desce` / `enche` |
| volta a funcionar | `religa` |
| momento máximo | `impacto` + `subdrop` + `brilho-re` + `cama-maior` |
| logo | `motivo-maior` |

Do próprio acervo: `pad pulso tique whoosh reverso riser impacto subdrop braam brilho motivo corte`.

## Escrever a cue

`cue.json`: eventos `[segundo, elemento, ganho]`. Ganhos: camas 0,7 a 1; acontecimentos 0,6 a 0,95; detalhes repetidos 0,3 a 0,5. No máximo dois impactos por filme. Pouco antes do impacto, menos som.

Som novo só para um filme vai em `elementos.json` na pasta dele, no formato de `data/trilha-elementos.json`. Se servir para outros, leve para a biblioteca da skill.

O `exportar` avisa elemento que não existe e som depois do fim, e acerta o volume em -14 LUFS (pico limitado a 0,82).

**Você não ouve o resultado.** Só mede. Diga isso ao Diego em uma frase e peça que ele escute uma vez.

## No player do artifact

O player toca `score.js`, com instrumentos próprios. Traduza a cue: camas → `pad`; notas → `celesta` ou `felt`; `sopro` e mergulho → `whoosh`; `falha` → `error`; `pouso` → `thump`; `tique` → `tick`; pulso → `kick`; `subdrop` → `boom` e `sub`; subida → `riser`; `impacto` → `impact`. Os dois sons ficam parecidos, não iguais: o MP4 é a versão final.
