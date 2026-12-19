# Execução por tela ou jornada — fase Mock
1. Conferir git status e preservar trabalho local. Consultar AGENTS.md gerais e locais, README, JORNADAS.json e tarefas AJ pertinentes.
2. Selecionar escopo solicitado. Reaproveitar decisões aprovadas; suspender desenvolvimento se regra de negócio indefinida.
3. Aplicar padrões aprovados; apresentar uma única proposta quando composição nova exigir aprovação. Após aprovação, seguir ordem visual da raiz e propagar automaticamente. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso.
4. Testar protótipo, frontend, Mock, fluxos e regressões proporcionais ao impacto. Não usar serviços reais. Registrar limitações, evidências e pendências; não declarar testes não executados.
5. Concluir somente com visual aprovado, fluxo completo sem gaps, ambientes ativos sincronizados e testes aplicáveis. Atualizar JORNADAS.json e tarefas pertinentes sem impor a fila anterior. Conclusão Mock não equivale à integração real.
6. Revisar diff, preservar arquivos alheios, não fazer force push, entregar incremento conforme solicitado.
