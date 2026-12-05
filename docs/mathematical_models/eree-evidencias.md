# EREE: risco explicável e evidências

<p align="center"><img src="../figuras/evidencias.png" alt="Registro original, regra versionada e conjunto comparável geram cálculo reproduzível, pacote de evidências com hashes, triagem humana e contraditório, e terminam em correção/encerramento ou encaminhamento fundamentado" width="70%"></p>

Cada regra produz um status: **calculado**, **não aplicável**, **desconhecido** ou **revisão necessária**. Um ranking de
prioridade pode combinar escores normalizados por indicador, com pesos explícitos e análise de sensibilidade, **nunca
interpretados como probabilidade de crime**. Baixa qualidade de dados não é compensada com pontuação maior.

**Contrato do alerta**

`alert_id`, `item_id`, `snapshot_id`, `rule_id`, `rule_version`, `observed_facts`, `estimates`, `comparables`, `limitations`,
`source_refs`, `review_status`, `checksum`.

Fatos observados, estimativas, premissas e lacunas ficam em campos separados. O cálculo pode ser executado de novo com o mesmo
manifesto e parâmetros. Revisão: pendente, inconclusivo, descartado ou encaminhado. Evidência contraditória ou correção gera nova
versão; a anterior permanece para auditoria.

**Avaliação:** E04 (regras × ML tabular, Precision@K de relevância revisada), E06 (com/sem abstenção, risco seletivo e
cobertura) e E07 (tempo de revisão e concordância com e sem pacote de evidências).
