# ADR 0003: Compatibilidade de especificação vence similaridade

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Itens com texto parecido podem ter unidade, embalagem ou especificação incompatíveis.

## Decisão

Restrições de incompatibilidade (unidade, embalagem, especificação) têm precedência sobre a similaridade vetorial; o reranker não reintroduz candidatos excluídos. Toda inclusão e exclusão guarda o motivo.

## Consequências

Menos comparáveis por item e mais abstenções, com comparações defensáveis.
