# Outros idiomas

1. Copie `textos.pt-BR.json` para `textos.en.json`, `textos.es.json`, `textos.fr.json` e traduza os valores. O script recusa chave faltando ou sobrando.
2. Opcionais: `"_titulo"` (nome do filme) e `"_cenas": {"id": {"name": "…", "desc": "…"}}` para o player.
3. `folha --idioma en` nos segundos em que cada frase está inteira. Depois `exportar --idioma en`.

Traduza a ideia, no tamanho da tela. Termos usados nos filmes e no PDF:

| pt | en | es | fr |
|---|---|---|---|
| Do ticket à OS concluída | From ticket to completed work order | Del ticket a la OT finalizada | Du ticket à l'OT terminé |
| Ordem de serviço (OS) | Work order (WO) | Orden de trabajo (OT) | Ordre de travail (OT) |
| Usina solar | Solar plant | Planta solar | Centrale solaire |
| Inversor | Inverter | Inversor | Onduleur |
| Disponibilidade | Availability | Disponibilidad | Disponibilité |
| Imagens ilustrativas, com dados de demonstração | Illustrative images with demo data | Imágenes ilustrativas, con datos de demostración | Images d'illustration, avec données de démonstration |

- Número segue o idioma: 82,6% em pt e es, 82.6% em en, 82,6 % em fr (espaço antes de % : ; ? !). Use `W.num` para número calculado.
- Francês e espanhol ficam de 15 a 25% mais longos. Se não couber, encurte a frase; diminuir a letra é o último recurso.
- Troque o que estiver escrito dentro de telas, cartões e botões, não só as legendas.
- Fuso, moeda e preço continuam os do exemplo original, a menos que ele peça outro mercado.
- Nome de arquivo e título também no idioma.
- No artifact, cada idioma pode ser uma versão do mesmo filme; o tipo Motion explica em `v2-versions.md`.
