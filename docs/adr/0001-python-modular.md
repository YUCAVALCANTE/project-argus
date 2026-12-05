# ADR 0001: Monólito modular em Python

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Projeto individual de pesquisa; sistemas distribuídos acrescentariam operação sem ganho medido.

## Decisão

Um pacote Python com contratos de dados entre motores. Rust só onde o perfil mostrar gargalo; nada de microsserviços, Kafka ou Kubernetes no início.

## Consequências

Simplicidade e reprodução; a separação por contratos permite extrair serviços depois.
