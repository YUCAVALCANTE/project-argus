# ADR 0006: Identificadores oficiais como texto

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

A Receita Federal começou a emitir CNPJ alfanumérico em 2026; zeros à esquerda e letras são significativos.

## Decisão

Identificadores originais são texto, validados pelas regras oficiais do formato. Filial e matriz continuam distintas. Correspondência aproximada não é transitiva e conflitos de CNPJ não são resolvidos por similaridade de nome.

## Consequências

Menos vínculos automáticos; nenhum vínculo inventado.
