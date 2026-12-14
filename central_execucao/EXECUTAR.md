# Entrada única do Codex
1. Na raiz do repositório, conferir `git status --short` e `git rev-parse HEAD`. Não descartar trabalho local. Base de planejamento: commit 26fc3e68; se código mudou, conferir somente arquivos afetados. Ler AGENTS aplicáveis e os manuais por seção necessária, não repetir análise global.
2. Abrir `central_execucao/FILA.json`, selecionar o primeiro item aberto/em execução em ordem e ler somente seu `spec`, `referencias` e `evidencia`. Se bloqueado, verificar se há atividade independente no item seguinte. Não executar tarefas em paralelo que escrevam nos mesmos arquivos.
3. Implementar os passos da tarefa sobre o código atual. Preservar comportamento correto; não reescrever módulos por estética. Frontend nativo Next App Router + TypeScript + Styled Components + Axios único; backend Express/CommonJS/Mongoose; Mock Express/JSON central, painel HTTP. API Mock padrão ou backend real direto, sem fallback/proxy. Ler `aplicacoes/docs/API_DUPLA.md` para topologia e `CONTRATO_MOCK.md` para domínio/painel; tabelas antigas não são status atual.
4. Rodar teste alvo e corrigir. Se ambiente/credenciais faltarem, registrar precisamente e executar testes independentes. Não iniciar integração paga, não usar dados reais. Ao finalizar bloco, rodar gates gerais. Não repetir build por arquivo.
5. Preencher evidência curta e checklist mestre. Atualizar FILA com estado real, próxima ação e item selecionado. `codigo_implementado_homologacao_pendente` exige todo código do escopo pronto; `homologado` exige todos gates aplicáveis. Se código falta, `aberto`/`em_execucao`/`bloqueado`. Não aprovar decisões provisórias.
6. Revisar diff, rodar governança conforme AGENTS raiz, commitar alterações pertinentes (sem arquivos alheios); não fazer force push. Se ambiente Codex exigir PR, deixar branch pronta para revisão. Prosseguir item seguinte enquanto houver orçamento; ao interromper, salvar evidência e próxima ação. Não prometer execução futura.

## Prompt único
Execute a fila central_execucao/FILA.json conforme central_execucao/EXECUTAR.md. Comece pelo primeiro item pendente, implemente, teste, registre commit e prossiga quando possível. Não faça análise global nem explicações extensas. Se necessário parar, registre exatamente a próxima ação.

## Limites
Esta central é uma especificação orientadora, não código pronto nem aprovação de schema novo. Não substitui inspeção localizada dos handlers, referência visual ou testes. O custo do Codex depende da execução; economia por contexto seletivo, sem garantia de consumo.
