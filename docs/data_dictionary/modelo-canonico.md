# Modelo canônico

O processo é um agregado com entidades subordinadas e versões, inspirado no [OCDS](https://standard.open-contracting.org/latest/en/schema/)
(sem afirmar conformidade plena antes de validar contra o esquema). Resultados de itens têm relação própria com fornecedores e
valores; contratos, aditivos e pagamentos são entidades distintas.

| Entidade / chave | Atributos essenciais |
|---|---|
| `procurement_id` | Fonte, chave de origem, órgão, modalidade, publicação |
| `item_id` | Processo, número do item, catálogo, descrição, unidade |
| `award_id` | Item, resultado, fornecedor, quantidade, valor e status |
| `contract_id` | Processo vinculado, valor contratado, vigência, versão |
| `organization_id` | Identificador oficial, nome, tipo, validade temporal |
| `document_id` | Fonte, hash, data, tipo, localizador |
| `evidence_id` | Regra, versão, referências, cálculo, status de revisão |

**Convenções:** identificadores originais como texto; valores monetários em `Decimal` com moeda e escala declaradas; quantidades
com unidade original, fator de conversão e quantidade normalizada; dados ausentes com motivo explícito quando identificável.

## Manifesto de aquisição

| Campo | Finalidade |
|---|---|
| `source` / `endpoint` / `params` | Reproduzir a consulta sem expor segredos |
| `retrieved_at` / `schema_version` | Versão e tempo observado |
| `sha256` / `bytes` / `row_count` | Detectar alteração e reconciliar volumes |
| `partition` / `run_id` | Rastrear processamento e reexecução |
| `status` / `error_class` | Distinguir falha de resposta vazia |
| `license_note` / `access_scope` | Restrições e autorização |

## Qualidade

| Teste | Tratamento de falha |
|---|---|
| Chave natural duplicada | Resolver versão ou manter conflito auditável |
| Unidade ausente | Excluir do preço comparável; pedir revisão |
| Preço × quantidade divergente | Marcar conflito, não ajustar em silêncio |
| Vínculo de resultado ausente | Não atribuir fornecedor automaticamente |
| Data de publicação ausente | Não usar em avaliação point-in-time |
| Cobertura irregular | Publicar denominador e limitar inferência |

Cancelamentos e desclassificações não entram no grupo de preços adjudicados. A deduplicação não elimina compras independentes só
por terem valores iguais.
