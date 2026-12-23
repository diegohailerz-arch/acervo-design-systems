# Exportar e publicar

## MP4

`filme.py exportar` faz som, vídeo a 60 qps, junção, medição e uma folha tirada do **arquivo final**. Abra essa folha antes de enviar. Envie o MP4 na conversa com `SendUserFile`; o nome do arquivo descreve o filme, sem "final" nem "v3" quando for a primeira entrega.

Ao corrigir um trecho, corrija e exporte de novo na mesma pasta: leva perto de quatro vezes a duração do filme.

## Artifact editável (tipo Motion)

Só quando a sessão tem as ferramentas de artifact. Os documentos já saem prontos em `.saida/<idioma>/docs/`.

1. `list_types` e ache o tipo Motion; `create_from_type` com o título (uma vez). Leia as instruções que voltam: elas valem sobre esta página se tiverem mudado.
2. `upload_asset` do logo com o mesmo nome usado em `kit.assets.url('logo.svg')`. Com o `url` recebido, grave `docs/assets/logo.svg.json`: `{"ref": "<url>", "mime": "image/svg+xml", "w": 500, "h": 110}`. Repita para cada imagem.
3. `db_write_files`, tudo numa chamada: `film/meta`, `film/script`, `assets/<arquivo>` e um `modules/<arquivo>` para cada item de `docs/modules` (o caminho no banco é o nome sem o `.json` final). Em documento que já existe, passe `ifVersion`.
4. Para conferir como o player desenhou, grave `look/ask` com `{"n": <6 dígitos>, "sheets": 2}` e leia `look/seen`. Só responde com a página aberta na tela dele. Sem resposta, diga que não conferiu no player.

O artifact nasce privado. Só compartilhe se ele pedir.

## A resposta de entrega

- Onde está o MP4 e o link do editável.
- O que o filme mostra, um trecho por linha.
- **Confirme antes de publicar:** nome do produto na tela, função que você supôs existir, premissas de conta.
- O som foi medido, não ouvido.
- Créditos gastos em serviço externo, se houve.
