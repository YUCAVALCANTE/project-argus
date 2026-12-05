# ADR 0004: Referência só com dados anteriores ao corte

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Usar compras ou publicações posteriores infla o desempenho e não seria possível na prática.

## Decisão

Toda referência de preço, atributo de grafo e modelo usa só registros com observed_at anterior à data de corte; testes de CI detectam vazamento temporal. Sem histórico de publicação, o experimento é rotulado como retrospectivo.

## Consequências

Avaliações mais honestas, possivelmente com resultados piores.
