# ADR 0007: LLM e MCP somente leitura e fora do cálculo

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Modelos de linguagem podem inventar números e obedecer instruções escondidas em documentos.

## Decisão

A LLM não calcula valores nem decide ilicitude; só explica resultados estruturados com citação. Ferramentas MCP são de leitura e validam escopo e permissão; publicar ou mudar status fica fora da autonomia do agente.

## Consequências

Explicações opcionais sem risco para os resultados.
