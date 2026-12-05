# Estatística de preços e incerteza

O preço unitário comparável é calculado na unidade canônica a partir da quantidade e do valor do resultado. O grupo de referência
contém **só observações anteriores à data de corte**, com especificações compatíveis e excluindo a observação-alvo.

| Medida | Definição e cuidado |
|---|---|
| $p = V / q$ | Preço por unidade canônica, se $V$ e $q$ forem compatíveis |
| $m = \text{mediana}(p_{ref})$ | Exclui a observação-alvo e registros futuros |
| $d = p/m - 1$ | Desvio relativo; $m > 0$ |
| $MAD = \text{mediana}(\lvert p - m \rvert)$ | Dispersão robusta; tratamento documentado se $MAD = 0$ |
| $z = 0{,}6745\,(p - m)/MAD$ | Escore de triagem, **não** probabilidade de fraude |
| $Q_{10}, Q_{50}, Q_{90}$ | Intervalo condicional, avaliado por cobertura |

**Grupos pequenos ou MAD = 0:** método alternativo documentado ou abstenção.

**Expansão:** regressão quantílica de $\log(p)$ em função de log da quantidade, mês, região, modalidade e condições de entrega,
com perda *pinball*; quantis cruzados são rejeitados ou corrigidos por método declarado. Cobertura avaliada fora da amostra e por
categoria. IPCA apenas como análise de sensibilidade (inflação geral não é índice do objeto).

O desvio relativo **não é sobrepreço jurídico** e o procedimento não substitui a pesquisa de preços da Lei 14.133/2021 e da IN
SEGES 65/2021.

**Avaliação (E03):** mediana global × condicional; erro absoluto, pinball loss e cobertura do intervalo.
