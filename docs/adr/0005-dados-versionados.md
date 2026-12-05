# ADR 0005: Snapshots imutáveis com manifesto

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

As APIs públicas mudam de esquema, sofrem correções e não garantem completude por ausência de erro HTTP.

## Decisão

Cada resposta original é guardada com URL, parâmetros, instante, status, SHA-256, schema_version, run_id, nota de licença e escopo de acesso. Dados ficam fora do Git; se a fonte mudar, o benchmark declara indisponibilidade em vez de fingir reprodução.

## Consequências

Reprodução exata e auditoria do pipeline.
