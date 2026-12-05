<p align="center"><img src="docs/figuras/capa.png" alt="Grafo de uma compra pública: órgão, processo, fornecedor e item; o item é comparado a compras de mesma especificação e mesmo período, uma compra em outra unidade é descartada, e as comparações válidas viram evidência" width="100%"></p>

<h1 align="center">Project Argus</h1>

<p align="center"><b>Open Algorithmic Public Procurement Audit Engine</b><br>
Infraestrutura aberta para analisar compras públicas com dados oficiais: integrar processos, encontrar itens realmente comparáveis, calcular indicadores estatísticos e relacionais e gerar pacotes de evidência para revisão humana.</p>

<p align="center">
<img alt="status" src="https://img.shields.io/badge/status-proposta%20de%20pesquisa-5856d6">
<img alt="início" src="https://img.shields.io/badge/in%C3%ADcio-jan%2F2030-007aff">
<img alt="v1.0" src="https://img.shields.io/badge/v1.0-dez%2F2030-34c759">
<img alt="licença" src="https://img.shields.io/badge/licen%C3%A7a-Apache%202.0-8e8e93">
</p>

<p align="center"><a href="https://yucavalcante.com/project-argus/"><b>Página do projeto</b></a> · <a href="ROADMAP.md">Roadmap</a> · <a href="ARCHITECTURE.md">Arquitetura</a> · <a href="research/proposta/Project_Argus_v0.1.docx">Proposta técnica (v0.1)</a></p>

> **Status: proposta de pesquisa (v0.1, dez/2026).** Este repositório guarda a concepção, a arquitetura e o plano. Ainda não há implementação nem resultado experimental. **Indicadores do Argus não são prova de ilícito, sobrepreço ou dano ao erário.** O desenvolvimento começa em **janeiro de 2030**.

---

## O problema

Uma contratação pública passa por planejamento, seleção, adjudicação, contrato e execução, e cada etapa tem dados e níveis de publicidade diferentes. Um processo tem vários itens, resultados e contratos; uma ata de registro de preços não é uma compra efetivada. Somar sem cuidado valores estimados, homologados e contratados produz números errados.

E uma diferença de preço pode ter explicação legítima: especificação, embalagem, escala, local, data, condição de entrega. Um fornecedor recorrente pode ser só um mercado pequeno. A dificuldade de examinar um universo enorme de processos é real (a CGU atribui ao robô ALICE R$ 257,25 milhões de economia em auditorias concluídas em 2024), mas o problema científico do Argus é outro: **a triagem é confiável quando os dados são heterogêneos, incompletos e mudam depois?**

> **Princípio central:** o Argus prioriza processos e itens para análise humana. Não classifica fornecedores como honestos ou desonestos, não estima prejuízo, não publica ranking de empresas e não transforma correlação em acusação.

## Pergunta central

> Em que medida a integração de **resolução de entidades**, **recuperação semântica de itens**, **estatística robusta** e **grafos temporais** melhora a identificação de contratações que merecem revisão humana, usando só registros reais e preservando a rastreabilidade?

| Hipótese | O que testar |
|---|---|
| **H1 · semântica** | Catálogo + atributos semânticos identificam itens comparáveis com mais precisão que similaridade de texto isolada |
| **H2 · contexto** | Referências condicionadas por quantidade, região e período geram menos alertas injustificados que a mediana global |
| **H3 · grafo** | Atributos de grafo acrescentam informação à triagem tabular quando há dados suficientes |
| **H4 · evidência** | Evidências versionadas tornam decisões mais reproduzíveis e revisáveis que uma saída só com score |

Cada hipótese pode ser rejeitada. As seis perguntas secundárias (RQ01–RQ06) estão em [research/perguntas-e-hipoteses.md](research/perguntas-e-hipoteses.md).

## Os quatro pilares

<p align="center"><img src="docs/figuras/arquitetura.png" alt="Arquitetura: PNCP, Compras.gov.br e TCU/CGU alimentam ingestão versionada; daí saem identidade e grafo temporal e índice semântico de itens, que alimentam referência de preços e indicadores de rede; tudo converge no motor de evidências e priorização, exposto por API/SDK e Audit Workbench" width="80%"></p>

| Pilar | O que faz | Pasta |
|---|---|---|
| **ERE** · Entity Resolution Engine | Resolve órgãos, unidades compradoras e fornecedores; CNPJ (inclusive alfanumérico) como texto; casos ambíguos ficam sem vínculo | [`identity/`](src/argus/identity) |
| **SPME** · Semantic Price Matching Engine | Encontra itens economicamente equivalentes: CATMAT, unidade e período, BM25 + embeddings, reranker e filtro de compatibilidade | [`matching/`](src/argus/matching) |
| **TGAE** · Temporal Graph Analytics Engine | Grafo tipado de órgãos, processos, itens e fornecedores com tempo e origem; concentração e recorrência por mercado | [`graph/`](src/argus/graph) |
| **EREE** · Explainable Risk & Evidence Engine | Fila de análise com fatos, estimativas, premissas e lacunas separados; revisão humana obrigatória | [`evidence/`](src/argus/evidence) |

A estatística de preços (mediana, MAD, regressão quantílica) fica em [`price/`](src/argus/price). A matemática está em [docs/mathematical_models/](docs/mathematical_models) e as decisões de arquitetura em [docs/adr/](docs/adr).

## Roadmap e prazos

Desenvolvimento individual em tempo parcial, de **janeiro a dezembro de 2030**, com apoio de especialistas na anotação e validação. Cada release só fecha quando cumpre o critério de aceite.

| Período | Release | Critério de aceite |
|---|---|---|
| jan – fev 2030 | **v0.1 Foundation** | Catálogo de fontes, conectores e snapshots com manifesto |
| fev – mar 2030 | **v0.2 Data Engine** | Modelo canônico, qualidade e identidade (ERE) |
| mar – mai 2030 | **v0.3 Semantic Matching** | Motor de comparáveis (SPME) com abstenção |
| abr – mai 2030 | **v0.4 Price Reference** | Referências robustas com corte temporal |
| mai – jul 2030 | **v0.5 Temporal Graph** | Grafo temporal e indicadores com cobertura (TGAE) |
| jun – jul 2030 | **v0.6 Evidence Engine** | Regras versionadas e pacotes de evidência (EREE) |
| jun – set 2030 | **v0.7 Independent Benchmark** | Anotação, revisão independente e ablações |
| ago – out 2030 | **v0.8 Developer Platform** | CLI e API versionadas |
| set – nov 2030 | **v0.9 Audit Workbench** | Interface de revisão |
| nov – dez 2030 | **v1.0 Research Release** | Benchmark integrado e relatório |

Detalhes e o primeiro sprint em [ROADMAP.md](ROADMAP.md). Cada release é um *milestone* no GitHub.

### Primeira entrega (Research Sprint 01, jan–fev 2030)

> Catálogo + atributos + busca semântica selecionam compras de **papel A4 75 g/m²** realmente comparáveis melhor que o CATMAT sozinho?

Um recorte real de 12 meses do Compras.gov.br, conferido no PNCP, uma amostra anotada de pares e a comparação CATMAT × BM25 × busca híbrida. Nenhuma economia ou irregularidade será anunciada.

## Dados

| Fonte | Papel |
|---|---|
| [PNCP](https://www.gov.br/pncp/pt-br/acesso-a-informacao/copy_of_dados-abertos) | Processos, itens, resultados, atas e contratos ([manual de integração](https://pncp.gov.br/manual/pt-br/latest/singlehtml/)) |
| [Compras.gov.br](https://dadosabertos.compras.gov.br/swagger-ui/index.html) | Catálogo CATMAT/CATSER, compras e preços praticados |
| [TCU](https://sites.tcu.gov.br/dados-abertos/webservices-tcu/) | Acórdãos e decisões (contexto, não rótulo) |
| [Portal da Transparência](https://api.portaldatransparencia.gov.br/) | CEIS/CNEP: sanções com vigência e tipo (contexto, não rótulo) |
| [IBGE](https://www.ibge.gov.br/indicadores/inflacao) | IPCA, só em análise de sensibilidade |

Escopo inicial: **bens comuns padronizáveis comprados por órgãos federais**. Fora do MVP: serviços com mão de obra, obras, medicamentos, pessoas físicas, sanções automáticas, estimativa de prejuízo. Só dados reais; nenhum dado sintético em treino, avaliação ou afirmação de desempenho.

## Validação

<p align="center"><img src="docs/figuras/protocolo-validacao.png" alt="2023–2024 treino e desenho, 2025 calibração, 2026 teste congelado; anotação independente e amostra estratificada; comparação de baselines e ablações; intervalos de confiança e auditoria de erros" width="70%"></p>

* **Divisão temporal**: 2023–2025 para construção e calibração, recorte fechado de 2026 para teste, com embargo entre processos sobrepostos.
* **Anotação independente**: pares comparável / incompatível / indeterminado, com concordância medida antes da adjudicação.
* **Revisão cega**: revisores examinam casos ranqueados e aleatórios sem saber a posição no ranking, quando viável.
* **Oito experimentos (E01–E08)**: identidade, busca de itens, referência de preço, regras × ML, grafo, abstenção, pacote de evidências e escala.
* **Comparadores**: Pesquisa de Preços (MGI) e o [Cardinal](https://github.com/open-contracting/cardinal-rs) da Open Contracting Partnership.

## Princípios

1. **Comparar só o comparável**: caixa não é unidade; especificação incompatível vence similaridade vetorial.
2. **Desvio não é sobrepreço**: escore de triagem, nunca probabilidade de fraude; sem comparáveis suficientes, abstenção.
3. **Sem vazamento temporal**: referência usa só compras anteriores à data de corte.
4. **Fatos, estimativas e lacunas separados** em todo pacote de evidência, reproduzível a partir do snapshot.
5. **Humano decide**: nenhuma sanção, bloqueio ou divulgação individualizada sem revisão especializada e direito de contestação.
6. **Simples antes de complexo**: regras e estatística robusta primeiro; ML e GNN só se superarem os baselines.

## Estrutura

```
project-argus/
├── research/          # pergunta, hipóteses, revisão de literatura, proposta técnica
├── docs/              # arquitetura, ADRs, modelos matemáticos, dicionário, página
├── configs/           # fontes, regras e indicadores (declarativo)
├── src/argus/         # pacote Python, um subpacote por domínio (ainda só a estrutura)
│   ├── domain/  ingestion/  quality/  identity/  matching/  price/
│   └── graph/  evidence/  evaluation/  api/  cli/  assistant/
├── notebooks/  benchmarks/  apps/workbench/
├── tests/
└── data/              # fora do Git; só manifestos
```

## Stack prevista

Python · Polars · DuckDB · PyArrow/Parquet · Pandera · BM25 · sentence-transformers · FAISS/pgvector · scikit-learn · LightGBM · PyTorch Geometric · NetworkX · SciPy (CSR) · FastAPI · PostgreSQL · Pydantic · TypeScript · React · MLflow · OpenTelemetry · Docker · GitHub Actions

## Referências principais

* Open Contracting Partnership. [Red Flags in Public Procurement](https://www.open-contracting.org/resources/red-flags-in-public-procurement-a-guide-to-using-data-to-detect-and-mitigate-risks/) e [Cardinal](https://github.com/open-contracting/cardinal-rs).
* Fazekas e Kocsis. [Uncovering High-Level Corruption](https://www.cambridge.org/core/journals/british-journal-of-political-science/article/uncovering-highlevel-corruption-crossnational-objective-corruption-risk-indicators-using-public-procurement-data/8A1742693965AA92BE4D2BA53EADFDF0). *British Journal of Political Science*.
* Lima e Resende (2021). [Using the Moran's I to detect bid rigging in Brazilian procurement auctions](https://doi.org/10.1007/s00168-020-01018-x). *Annals of Regional Science*.
* OCDE (2021). [Fighting Bid Rigging in Brazil](https://doi.org/10.1787/ea7e1690-en).
* CGU (2024). [Robô ALICE](https://www.gov.br/cgu/pt-br/assuntos/noticias/2024/12/orgaos-federais-economizaram-em-2024-257-milhoes-de-reais-com-apoio-do-robo-alice-da-controladoria-geral-da-uniao/).

Lista completa em [research/revisao-literatura.md](research/revisao-literatura.md).

---

Apache 2.0 (código próprio; dados e dependências têm licenças próprias) · Yury Cavalcante · [yucavalcante.com](https://yucavalcante.com) · [LinkedIn](https://www.linkedin.com/in/yucavalcante/)
