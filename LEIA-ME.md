# AdvogadoJá Plus — Projeto 14

Central de Engenharia orientada à conclusão. Abra `index.html` pelo Live Server ou servidor estático habitual. Entre em Central de Engenharia → Estúdio de Jornadas → Sequências propostas. O Mapa de Definições M3 é histórico; o Estúdio concentra as novas definições de telas e blocos. Consulte `docs/PROJETO_14.md`.

Front e Mock continuam separados; para executar Next.js, siga `aplicacoes/front/README.md`. O catálogo de jornadas é executável sem instalar o Front.

## Telas e Jornadas

O menu da engenharia voltou a separar áreas e etapas. Use **Todas as telas** para o catálogo com Simulador, Galeria, JSON, Estrutura, Fluxo e Conclusão, ou **Jornadas completas** para as sequências do Front. Veja `RELATORIO_SINCRONIZACAO.md`.

### Simulação das jornadas no Estúdio
No menu **Estúdio de Jornadas → Laboratórios de jornadas → Cliente → João**, selecione um caminho e siga os botões das telas até a Home. O mesmo JSON gera o menu de estudo e o de execução, com dados fictícios em memória. Os laboratórios técnicos originais continuam no M8. Não é necessário Python: utilize o Live Server habitual.

## Revisão V1

A Central M10 é normativa. Menu M2 canônico; M3 histórico. Consulte `docs/LEIA-ME_V1.md`, `RELATORIO_SINCRONIZACAO.md` e `modulo_10/decisoes/`. Abra o menu multiperfis por `index.html#components/menu`.

## Prévia atualizada do M1
O pacote inclui o bundle regenerado das fontes do Front e Mock. Após editar fontes ou dados, use `node scripts/gerar-previas-m1.cjs` e `node scripts/teste-previas-m1.cjs` antes de abrir o Live Server. Consulte as evidências em `evidencias/previas_m1/` e o relatório vigente para o escopo real de testes.
