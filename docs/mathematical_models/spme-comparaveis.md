# SPME: itens comparáveis

<p align="center"><img src="../figuras/comparaveis.png" alt="Item alvo e atributos estruturados, filtro de unidade, categoria e período, recuperação lexical e vetorial, reranking e checagem de especificações, e saída em comparáveis aceitos ou abstenção" width="70%"></p>

O desafio é estabelecer **equivalência econômica e técnica** antes de estimar uma referência. A descrição é normalizada mantendo
dimensões, gramatura, composição, marca quando relevante, embalagem, quantidade e condições de fornecimento. Um item em caixa não
é comparado diretamente a um item por unidade.

**Pipeline**

1. Candidatos por CATMAT, unidade e período.
2. Recuperação lexical (BM25) e vetorial (embeddings em português ou multilíngues), combinadas por *Reciprocal Rank Fusion*:

$$RRF(d) = \sum_i \frac{1}{k + \text{rank}_i(d)}$$

3. Filtro de compatibilidade (embalagem, unidade, especificação) **depois** da fusão; o reranker não pode reintroduzir
   candidatos incompatíveis.
4. O conjunto final guarda razões de inclusão e exclusão; sem comparáveis suficientes, abstenção.

Embeddings persistidos com hash do texto normalizado, versão do modelo e dimensão. Busca aproximada comparada à exata num recorte
real (E08).

**Avaliação (E02):** Recall@K e precisão de comparáveis contra pares anotados (comparável / incompatível / indeterminado).
