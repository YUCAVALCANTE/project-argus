# Perguntas e hipóteses

## Pergunta central

Em que medida a integração de resolução de entidades, recuperação semântica de itens, estatística robusta e grafos temporais
melhora a identificação de contratações que merecem revisão humana, usando exclusivamente registros reais e preservando a
rastreabilidade dos resultados?

## Hipóteses

| ID | Hipótese |
|---|---|
| H1 | Catálogo + atributos semânticos identificam itens comparáveis com mais precisão que similaridade textual isolada |
| H2 | Referências condicionadas por quantidade, região e período diminuem alertas injustificados em relação à mediana global |
| H3 | Atributos de grafo acrescentam informação à triagem tabular quando há dados suficientes |
| H4 | Evidências versionadas aumentam a capacidade de reproduzir e revisar decisões, comparadas a uma saída só com score |

O valor do projeto não depende de mostrar que deep learning supera estatística tradicional.

## Perguntas secundárias

| ID | Pergunta |
|---|---|
| RQ01 | Qual a cobertura e precisão da integração entre fontes? |
| RQ02 | Quais atributos são indispensáveis para comparabilidade de preços? |
| RQ03 | Qual o ganho de busca híbrida sobre catálogo e BM25? |
| RQ04 | Como a falta de propostas afeta indicadores de competição? |
| RQ05 | O ranking melhora a seleção de casos para revisão independente? |
| RQ06 | Como calibração e versionamento afetam a reprodutibilidade? |

## Experimentos

| ID | Experimento | Métrica principal |
|---|---|---|
| E01 | Identidade exata × híbrida | Precisão, recall e taxa sem vínculo |
| E02 | Catálogo × BM25 × embeddings | Recall@K e precisão de comparáveis |
| E03 | Mediana global × condicional | Erro absoluto e cobertura do intervalo |
| E04 | Regras × ML tabular | Precision@K de relevância revisada |
| E05 | Tabular × atributos de grafo | Ganho incremental e intervalo de confiança |
| E06 | Com / sem abstenção | Risco seletivo e cobertura |
| E07 | Pacote de evidências | Tempo de revisão e concordância |
| E08 | Índice lexical × vetorial × híbrido | p95, throughput, memória e qualidade |

## Protocolo

2023–2025 para construção e calibração; recorte fechado de 2026 para teste, se cobertura e temporalidade permitirem, com embargo
entre processos sobrepostos. Anotação em três categorias com concordância medida. Revisão cega de casos ranqueados e aleatórios.
Intervalos de confiança por bootstrap com reamostragem por processo. Resultados estratificados por categoria, órgão, região,
modalidade e cobertura; casos inconclusivos reportados à parte. Acórdãos e sanções não são amostra representativa: caso não
fiscalizado não é negativo confirmado.
