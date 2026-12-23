# PDF comercial

Vem depois do filme e usa a mesma história, com as telas reais. O que o Diego corrigiu na primeira versão: "quero mais curto e mais condizente com a id visual".

- **Seis páginas**, 1920 x 1080: capa, visão geral do fluxo, planejamento, campo, resultado, como começar.
- Uma mensagem por página: título de até 8 palavras, uma tela grande, no máximo três pontos curtos.
- Capa forte: ele pediu "evolua a primeira página". Use a imagem central do filme, não só logo e título.
- Telas de verdade, principalmente do aplicativo no celular, grandes o bastante para ler.
- Cores, cantos, fonte e botões do próprio produto.
- Sem preço, prazo, cliente ou número de resultado que ele não tenha passado. Última página com o próximo passo e o contato que ele indicar.
- Nota "Telas com dados de demonstração" em toda página com tela.

## Gerar

Um HTML com uma `<section>` de 1920 x 1080 por página (`break-after: page`), fontes embutidas, `data-caixa` em toda caixa de texto. Depois:

```bash
python3 <skill>/scripts/filme.py montar <qualquer filme>   # garante as ferramentas instaladas
node ~/.cache/filme-de-produto/pdf.mjs deck.html saida.pdf
pdftoppm -r 60 -png saida.pdf pagina                       # olhe todas as páginas
```

O `pdf.mjs` acusa texto que estourou a caixa. Isso acontece sobretudo no francês e no espanhol.

Para outros idiomas, um dicionário de textos e o mesmo HTML. Traduza também o que está dentro das telas: fotografe a tela de novo com os textos trocados.
