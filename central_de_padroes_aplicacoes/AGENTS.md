# Padrões das Aplicações — instruções locais

Leia [../AGENTS.md](../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Manter documentação técnica de frontend, backend, dados, contratos e Mock no mesmo ciclo das respectivas implementações. Distinguir preparação de backend de integração real homologada; Flutter suspenso. Não duplicar padrões compartilhados.

Registrar evidências e pendências em `../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.


## Vigencia V9
Consultar `data/controle/03_Central_de_Decisoes/data.json` (DEC-V9-01 a 15) e `aplicacoes/docs/DEFINICOES_V9_APROVADAS.md`. As deliberações expressas prevalecem sobre instruções anteriores conflitantes; não inferir implementação ou aprovação visual. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso.
