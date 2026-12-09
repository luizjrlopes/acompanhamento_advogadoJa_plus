# Precedência V1

A fonte normativa é `modulo_10/decisoes/registro.json` (45 registros; 40/93 questões). M3 histórico; M9 acompanha implementação sem redefinir decisões. Menu M2 canônico, espelhado por prepare-central.cjs no Front; não editar cópias geradas. `docs/` é vigente, `legado/` é obsoleto, `pendentes_revisao/` não é normativa. Não usar histórico como requisito. Q024/Q075 e demais questões pendentes não foram decididas. Preserve assets, cores e catálogo existente. Consulte RELATORIO_SINCRONIZACAO.md para limites da implementação.

# Projeto 14 — contrato de conclusão

## Regra vigente — revisão pelo Estúdio (prioridade sobre instruções anteriores)

O Estúdio M10 (`modulo_10/estudo.json`) é a fonte de trabalho das novas definições de telas e blocos. Front vigente e Telas e Jornadas M1 são a referência do comportamento atual. M3 está obsoleto e permanece histórico, sem autoridade e sem sincronização obrigatória. M2 fornece componentes compartilhados. Leia `modulo_10/AGENTS.md` antes de revisar. A revisão começa pelas Sequências propostas do Estúdio, atualmente C01/João; M5 conserva planejamento e evidências, M9 conserva execução/decisões consolidadas, sem reaprovação nem duplicação de regra. Durante revisão, editar apenas o JSON do Estúdio. Quando autorizado, aplicar decisões em lote às fontes afetadas; não usar o Mapa antigo para contradizer as definições novas. As instruções anteriores abaixo valem somente quando compatíveis com esta regra.

O Projeto 13 está congelado no ZIP de origem. Trabalhe somente nesta árvore. O Front atual é a referência visual e funcional observável; o catálogo de jornadas é uma projeção dele, não uma segunda especificação.

1. **Obrigatório:** ler `docs/PROTOCOLO_CONCLUSAO.md` e `modulo_10/AGENTS.md`. Retomar a sequência e bloco em revisão no Estúdio. O plano anterior C01–C13, A01–A15, H01–H02 permanece referência de cobertura, não cursor obrigatório. Abrir a prévia exata e a rota real da etapa; consultar Módulo 9 para decisões e impactos. Reutilizar definições já resolvidas; testar apenas novas condições e transições, sem nova aprovação visual geral.
2. Registrar a decisão uma única vez com ID, regra, rotas, entidades/campos e critério/evidência. Distinguir pendente, decidido, implementado e validado.
3. Sincronizar Banco (associações lógicas), Cronograma, Tarefas, Entregas e catálogo de planos quando afetados. O Mapa M3 é histórico; não exigir sua atualização. A transação legada pode tocar o M3: verificar e reconciliar antes de aplicar, não executar automaticamente. Não executar DDL nem alterar código automaticamente.
4. Implementar no Front/Mock apenas os efeitos necessários, mantendo a interface de produto, e testar condições positivas, negativas e persistência. Nunca marcar validado sem evidência.
5. Atualizar as jornadas a partir do Front quando houver mudança de código, usando os mesmos componentes. O inventário lista as rotas do catálogo v4, não prova cobertura integral.
6. Registrar integrações externas não concluídas como pendências específicas. Não inventar preço, políticas, permissões, contratos ou resultado de teste.
7. Para mudanças físicas do banco e operações novas, definir campos, tipos, restrições e migração explicitamente; não confundir vínculo conceitual com schema implantado.

Referências: `docs/auxiliar/`, `aplicacoes/front/docs/`, `dados/modulo_9/`, `docs/PROJETO_14.md`.

## Controle de conclusão

As instruções do protocolo são parte obrigatória deste contrato. Registrar uma decisão única por regra no Estúdio e referenciar seu ID nos checklists pertinentes. Nenhuma aprovação automática por repetição de tela, nenhum avanço que oculte pendências. Manter evidências no cronograma e no registro de decisões, exportar/reconciliar arquivos locais. Não criar cronograma paralelo; blocos do Estúdio agrupam regras compartilhadas e complementam as sequências de usuário.

### Execução de jornadas no Estúdio (M10)
O estudo e a simulação compartilham `modulo_10/estudo.json`. Os laboratórios internos do Estúdio não substituem os laboratórios técnicos do M8. Em revisão normal, manter o motor e alterar somente o contrato JSON, incluindo ações de laboratório declarativas e fixtures sintéticas quando necessário. Nunca considerar um caminho simulado como implementação/homologação do Front ou Mock. Consulte `modulo_10/AGENTS.md` para o contrato do executor.

## Regeneração das prévias de Telas e Jornadas (M1)
Após alterar fontes do Front, Mock, dados ou assets, execute `node scripts/gerar-previas-m1.cjs` e `node scripts/teste-previas-m1.cjs`. O bundle de `modulo_1/front-atual.html` é gerado, não uma segunda implementação a editar manualmente. A execução pelo servidor estático usa a versão gerada; um contrato JSON atualizado sozinho não atualiza o bundle. O manifesto comprova sincronização de fontes, não homologação visual ou build Next.js.
