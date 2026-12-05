# Arquitetura

<p align="center"><img src="docs/figuras/arquitetura.png" alt="Arquitetura lógica" width="80%"></p>

A primeira implementação é um **monólito modular em Python**. Os componentes compartilham contratos de dados, não implementações:
o motor de extração não decide se um preço é anômalo, o motor de preço não classifica fornecedores e o motor de evidências não
inventa fatos ausentes. Um plano de controle transversal mantém versões de regras, autorização, qualidade, logs e métricas. A
camada de LLM é opcional e separada do cálculo. Sem microsserviços, Kafka ou Kubernetes até que um benchmark mostre necessidade.

## Camadas de dados (Medallion)

<p align="center"><img src="docs/figuras/medallion.png" alt="Bronze, silver, gold e pacotes de evidência" width="60%"></p>

| Camada | Conteúdo |
|---|---|
| **Bronze** | Respostas originais e snapshots imutáveis, com URL, parâmetros, instante, status HTTP e SHA-256 |
| **Silver** | Entidades canônicas (processo, item, resultado, contrato, organização), valores normalizados, duplicidade controlada |
| **Gold** | Grupos comparáveis, atributos, grafos e pacotes de evidência |

Dados brutos nunca são substituídos em silêncio. Cada registro tem validade no mundo (`valid_from`, `valid_to`) e instante de
observação (`observed_at`); sem histórico de publicação, o experimento é classificado como retrospectivo. Quando PNCP e
Compras.gov.br descrevem o mesmo evento, ambos os identificadores ficam preservados e divergências seguem regra de autoridade e
revisão, nunca média.

## Módulos (`src/argus/`)

| Módulo | Responsabilidade |
|---|---|
| `domain` | Modelo canônico inspirado no OCDS: procurement, item, award, contract, organization, document, evidence |
| `ingestion` | Conectores PNCP, Compras.gov.br, TCU e Portal da Transparência com manifesto e fila de exceções |
| `quality` | Unicidade, integridade, reconciliação de totais e quarentena |
| `identity` | **ERE**: identificadores oficiais, aliases, bloqueio e correspondência probabilística com abstenção |
| `matching` | **SPME**: normalização, BM25, embeddings, RRF, reranker e filtro de compatibilidade |
| `price` | Preço por unidade canônica, mediana, MAD, regressão quantílica |
| `graph` | **TGAE**: arestas tipadas e temporais, HHI, recorrência |
| `evidence` | **EREE**: regras versionadas, pacotes de evidência e revisão |
| `evaluation` | Anotação, benchmarks E01–E08 e métricas |
| `api` / `cli` | Interfaces versionadas |
| `assistant` | RAG e MCP opcionais, somente leitura |

## API proposta

| Endpoint | Resposta / controle |
|---|---|
| `GET /procurements/{id}` | Registro canônico e fontes |
| `GET /items/{id}/comparables` | Candidatos, critérios e exclusões |
| `GET /items/{id}/price-reference` | Estimativa, intervalo e cobertura |
| `GET /indicators/{id}` | Definição, versão e elegibilidade |
| `GET /evidence/{id}` | Pacote reproduzível, com autorização |
| `POST /reviews` | Decisão humana autenticada e versionada |

## Camada auxiliar: LLM, RAG e MCP

<p align="center"><img src="docs/figuras/assistente.png" alt="Analista, interface com autorização, RAG de normas e metodologia, MCP de ferramentas de leitura, motor Argus de cálculos e evidências, resposta com fontes e limites" width="55%"></p>

A LLM ajuda na pesquisa documental e explica resultados estruturados. **Não faz cálculo monetário nem decide se há ilícito.**
Textos recuperados são dados, nunca instruções. Ferramentas MCP previstas, todas de leitura: `get_procurement`,
`find_comparable_items`, `get_indicator_definition`, `export_evidence_package`. Sem evidência suficiente, a resposta é "não sei".

## Stack

| Camada | Tecnologias candidatas |
|---|---|
| Dados | Python, Polars, DuckDB, PyArrow, Parquet, Pandera |
| Busca | BM25, sentence-transformers, FAISS ou pgvector |
| Modelos | scikit-learn, LightGBM, PyTorch Geometric |
| Grafos | NetworkX, SciPy CSR; Neo4j opcional |
| Serviço | FastAPI, PostgreSQL, Pydantic |
| Interface | TypeScript, React |
| Qualidade | pytest, MLflow, OpenTelemetry, Docker, GitHub Actions |
