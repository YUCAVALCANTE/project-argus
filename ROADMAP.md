# Roadmap

Plano de desenvolvimento individual em tempo parcial, de **janeiro a dezembro de 2030**, depois dos projetos Daedalus (2027),
Veritas (2028) e Horizon (2029). Os prazos são estimativas, não promessa: dependem dos dados, da revisão especializada e dos
resultados anteriores. O cronograma não pressupõe financiamento nem equipe.

<p align="center"><img src="docs/figuras/cronograma.png" alt="Cronograma de 12 meses: pesquisa e dados, identidade e preços, grafo e indicadores, validação humana, API e Workbench, release científico" width="85%"></p>

| Mês do projeto (proposta) | Calendário | Foco |
|---|---|---|
| M1–M3 | jan – mar 2030 | Dados reais, legislação, mapeamento e qualidade |
| M3–M5 | mar – mai 2030 | Identidade e comparabilidade |
| M5–M7 | mai – jul 2030 | Grafos e regras |
| M6–M9 | jun – set 2030 | Anotação e validação, com especialistas |
| M8–M11 | ago – nov 2030 | API e Workbench |
| M11–M12 | nov – dez 2030 | Release científico |

## Releases

### v0.1 Foundation · jan – fev 2030

**Critério de aceite:** Catálogo de fontes, conectores e snapshots com manifesto.

- [ ] Catálogo de fontes, campos, termos e versões (PNCP, Compras.gov.br, TCU, Portal da Transparência)
- [ ] Mapa da legislação aplicável (Lei 14.133/2021, IN SEGES 65/2021) e revisão de escopo
- [ ] Conectores com paginação, retries com backoff, fila de exceções e manifesto (URL, parâmetros, SHA-256, schema_version)
- [ ] Verificação de completude: contagens por período, registros únicos e totais

### v0.2 Data Engine · fev – mar 2030

**Critério de aceite:** Modelo canônico, qualidade e identidade.

- [ ] Medallion: Bronze imutável, Silver canônico, Gold comparáveis/grafos/evidências
- [ ] Bitemporalidade (valid_from, valid_to, observed_at) e reconciliação PNCP × Compras.gov.br
- [ ] Regras de qualidade com quarentena e relatório de cobertura
- [ ] ERE: identificadores oficiais como texto (CNPJ alfanumérico), aliases e casos ambíguos sem vínculo

### v0.3 Semantic Matching · mar – mai 2030

**Critério de aceite:** Motor de comparáveis com razões de inclusão, exclusão e abstenção.

- [ ] Normalização de descrições preservando dimensões, gramatura, embalagem e quantidade
- [ ] Candidatos por CATMAT, unidade e período; BM25 + embeddings com RRF
- [ ] Reranker com filtro de compatibilidade que não reintroduz candidatos incompatíveis
- [ ] Protocolo de anotação comparável / incompatível / indeterminado

### v0.4 Price Reference · abr – mai 2030

**Critério de aceite:** Referências robustas, só com compras anteriores ao corte.

- [ ] Preço por unidade canônica com Decimal e fator de conversão
- [ ] Mediana, MAD e escore robusto, com alternativa documentada ou abstenção quando MAD = 0
- [ ] Regressão quantílica (Q10/Q50/Q90) e avaliação de cobertura fora da amostra
- [ ] IPCA só como análise de sensibilidade

### v0.5 Temporal Graph · mai – jul 2030

**Critério de aceite:** Grafo temporal e indicadores com denominadores claros.

- [ ] Arestas tipadas em Parquet com tempo, origem e peso; índices e CSR
- [ ] Janela de observação aplicada antes de graus, pesos e centralidades
- [ ] HHI e recorrência por mercado (objeto, região, período)
- [ ] Comparação com indicadores equivalentes do Cardinal

### v0.6 Evidence Engine · jun – jul 2030

**Critério de aceite:** Regras versionadas e pacotes de evidência reproduzíveis.

- [ ] Status por regra: calculado, não aplicável, desconhecido, revisão necessária
- [ ] Contrato do alerta: fatos observados, estimativas, comparáveis, limitações, fontes e checksum
- [ ] Revisão humana: pendente, inconclusivo, descartado ou encaminhado, com histórico
- [ ] Pesos explícitos e análise de sensibilidade do ranking

### v0.7 Independent Benchmark · jun – set 2030

**Critério de aceite:** Anotação, revisão independente e ablações.

- [ ] Amostra estratificada por CATMAT, unidade, preço, região e período
- [ ] Revisão cega de casos ranqueados e aleatórios
- [ ] E01–E07 com intervalos de confiança por bootstrap (reamostragem por processo)
- [ ] Isolation Forest, LightGBM e GNN só contra baselines fortes

### v0.8 Developer Platform · ago – out 2030

**Critério de aceite:** CLI e API versionadas.

- [ ] CLI para ingestão, validação, índices e experimentos
- [ ] API FastAPI: procurements, comparables, price-reference, indicators, evidence, reviews
- [ ] Assistente opcional (RAG + MCP) somente leitura
- [ ] E08: lexical × vetorial × híbrido em escala (100 mil a 10 milhões de registros reais)

### v0.9 Audit Workbench · set – nov 2030

**Critério de aceite:** Interface de revisão.

- [ ] Processos elegíveis, filtros, comparação de preços com justificativa e relações documentais
- [ ] Acesso às evidências originais; sem semáforo de culpa nem ranking público
- [ ] Área de revisão com observações, correções e razões de encerramento
- [ ] Tabelas navegáveis, contraste e alternativas textuais aos grafos

### v1.0 Research Release · nov – dez 2030

**Critério de aceite:** Benchmark integrado e relatório.

- [ ] Relatório com métricas estratificadas, erros por categoria e resultados negativos
- [ ] Snapshots, configurações e instruções de reprodução
- [ ] Revisão de linguagem, privacidade e segurança antes de qualquer interface pública
- [ ] Artigo candidato: Argus, arquitetura aberta e benchmark integrado

## Research Sprint 01 (jan – fev 2030)

**Pergunta:** a combinação de catálogo, atributos e busca semântica melhora a seleção de compras de papel A4 efetivamente
comparáveis frente à seleção por CATMAT isolado?

| ID | Tarefa | Entregável verificável |
|---|---|---|
| S01 | Catalogar fontes | Fontes, campos, termos e versões |
| S02 | Obter recorte real | Recorte de 12 meses (2025) com manifestos preservados |
| S03 | Perfilar o recorte | Cobertura, unidades e resultados |
| S04 | Construir pares | Pares candidatos e protocolo de anotação |
| S05 | Rodar baselines | CATMAT, BM25 e busca híbrida |
| S06 | Avaliar | Precisão/recall, abstenção e análise de erros |
| S07 | Publicar | Método, código, limitações e decisão go/no-go |

**Critério de avanço:** ao menos uma categoria com resultados válidos suficientes para estimar a precisão da correspondência,
chaves reproduzíveis e unidade verificável. Se não houver, publicar o diagnóstico de qualidade e trocar de categoria antes de
treinar modelos. Nenhuma economia ou irregularidade será anunciada.

## Publicações previstas

1. A engenharia dos dados públicos: reconciliação PNCP e Compras.gov.br.
2. A geometria dos objetos contratados: embeddings e equivalência de especificação.
3. Estatística robusta de preços: comparabilidade e incerteza.
4. Grafos temporais de contratações: relações documentais e cobertura.
5. Auditoria reproduzível com IA: evidências, abstenção e revisão.
6. Argus: arquitetura aberta e benchmark integrado.

## Riscos e decisões de avanço

| Risco | Prob. / impacto | Mitigação |
|---|---|---|
| Unidade ou embalagem errada | alta / alto | Regras e anotação |
| Dados incompletos | alta / alto | Cobertura e abstenção |
| Duplicidade entre portais | alta / alto | Reconciliar identidade |
| Vazamento temporal | alta / crítico | Snapshots e testes |
| Falso alerta reputacional | alta / crítico | Revisão e restrição de publicação |
| Rótulos de controle enviesados | alta / alto | Amostra aleatória revisada |
| Mudança de API / CNPJ | média / alto | Contratos versionados |
| Licença e privacidade | média / crítico | Análise prévia |

Um módulo que não supera o baseline pode ser publicado como resultado negativo, sem virar componente operacional. Não haverá
lançamento de ranking de fornecedores.
