# TGAE: grafo temporal de contratações

<p align="center"><img src="../figuras/grafo-relacoes.png" alt="Órgão A e órgão B ligados a processos 1 e 2, ambos com o item X, adjudicados aos fornecedores A e B" width="70%"></p>

Nós tipados (órgãos, processos, itens, fornecedores, resultados) e arestas com tipo, tempo, origem e peso com semântica definida.
**Uma conexão indica só uma relação documental do tipo indicado, nunca conluio.** O grafo de resultados observados não é o grafo
completo de participantes: propostas não vencedoras só entram quando publicadas de forma consistente.

**Implementação:** arestas em Parquet ordenadas por entidade e tempo, índices por origem e destino, CSR para vizinhança. A janela
de observação é aplicada **antes** de calcular graus, pesos ou centralidades. Snapshot sem arestas não é ausência de relação no
mundo: pode ser falta de publicação.

**Concentração (HHI)** por mercado $M$ (objeto, região, período) e janela, com base de valor ou quantidade explícita:

$$HHI_M = \sum_{f \in M} s_f^2$$

Concentração pode ser legítima em mercados especializados.

| Indicador candidato | Pré-condição e interpretação |
|---|---|
| Desvio de preço | Comparáveis válidos; diferença pode ser legítima |
| Concentração HHI | Mercado delimitado, resultados completos |
| Recorrência de adjudicações | Janela e participação histórica conhecida |
| Proposta única | Número real de propostas disponível (ausência de dado não é licitante único) |
| Prazo de publicidade | Regime, datas e regras aplicáveis |
| Divergência de dados | Versões e grandezas economicamente equivalentes |
| Sanção vigente | Identidade, data, alcance e tipo verificados |

**Avaliação (E05):** ganho incremental de atributos de grafo sobre o modelo tabular, com intervalo de confiança.
