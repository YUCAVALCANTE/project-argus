# ERE: resolução de entidades

<p align="center"><img src="../figuras/resolucao-entidades.png" alt="Identificador oficial e nome e contexto de cadastro passam por normalização e validação, bloqueio e geração de candidatos, correspondência exata ou probabilística, e terminam em vínculo confirmado ou fila de revisão sem vínculo" width="70%"></p>

1. **Exato:** identificadores oficiais (CNPJ, código de órgão/UASG) validados por formato. CNPJ alfanumérico armazenado como texto.
2. **Probabilístico (opcional):** só onde falta identificador. Bloqueio por nome e contexto reduz a comparação todos-contra-todos;
   regras probabilísticas devolvem decisão, confiança calibrada, campos usados e justificativa.

**Tabela de aliases:** `source_id`, `canonical_id`, `method`, `confidence`, `valid_from`, `observed_at`.

**Regras:** correspondência aproximada não é transitiva; dois nomes parecidos não provam identidade, controle societário ou
relação ilícita; casos ambíguos ficam sem vínculo; conflitos de CNPJ nunca são resolvidos por similaridade de nome.

**Avaliação (E01):** precisão, recall e taxa sem vínculo, amostrando também candidatos rejeitados para estimar falsos negativos.
