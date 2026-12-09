# Estúdio de Jornadas — revisão V1 02

**137 telas, 192 estados, 29 jornadas, 118 caminhos e 439 etapas.** Central: 45 registros, 40/93 questões resolvidas. A fonte de regras é `decisoes/registro.json`; `estudo.json` é o contrato declarativo conciliado. Questionário original permanece como referência histórica, sem importação de respostas locais.

## Abrir e atualizar

Substitua a pasta `modulo_10/` após backup, preservando a estrutura do projeto e usando o Live Server habitual. O `index.html` da raiz integra o Estúdio e seus submódulos via árvore gerada pelo JSON. O `index.html` interno também funciona isoladamente com menu próprio, ou em modo arquivo selecionando `estudo.json`. Não há dependência nova.

- **Sequências propostas:** jornadas, estados, regras, rotas de referência, dados, dependências, JSON e revisão. Em C01 há caminho `Menu unificado · estados de perfis e OAB (prévia)` com cinco exemplos de visibilidade.
- **Laboratórios de jornadas:** nos fluxos reconstruídos, use Avançar etapa e Etapa anterior. Os controles são demonstrativos; operações de negócio, validações, edição com retorno direto e persistência entre telas ainda não executam a regra real. Recuperação/reenvio existentes não foram reescritos.
- **Central de decisões:** [decisoes/index.html](decisoes/index.html), regras e critérios de aceite, [progresso](decisoes/PROGRESSO.md) e [conciliação](decisoes/CONCILIACAO.md).
- **Questionário:** [questionario/index.html](questionario/index.html), dados originais preservados; respostas locais continuam independentes. Não usar alternativas antigas para substituir decisões aprovadas.

## Fontes e implementação

Front e M1 descrevem implementação existente; M2 fornece os componentes compartilhados. O override de `menu_drawer` em `study.componentOverrides` é explícito e não altera M2. `study.journeys` controla árvore de estudo; `study.blocks` referencia regras; `study.pageMeta` contém regras e transições; `study.variables` descreve estados. M3 é histórico. Documentação raiz `docs/` é distribuída no mesmo pacote.

A próxima fase é propagar as decisões a M1, M2, M4, Front/Mock e ao planejamento/evidências (M5–M7/M9). Nenhum aplicativo ou serviço foi alterado. As demais perguntas permanecem pendentes; próxima Q024 ou Q075 conforme escolha do responsável. Consulte `AGENTS.md` e `decisoes/VALIDACAO.md`.

## Separação documental obrigatória

`docs/` contém somente referências vigentes conciliadas; `legado/` contém versões superadas e evidências históricas; `pendentes_revisao/` contém materiais ainda não conciliados. Não indexar, importar ou usar os dois últimos como requisitos ativos. Não manter conteúdo obsoleto anexado a documentos vigentes. Ao substituir uma versão, arquivar a anterior em `legado/` e atualizar o índice vigente. Materiais pendentes só retornam a `docs/` após revisão explícita. O questionário permanece como instrumento de levantamento, não regra normativa.
