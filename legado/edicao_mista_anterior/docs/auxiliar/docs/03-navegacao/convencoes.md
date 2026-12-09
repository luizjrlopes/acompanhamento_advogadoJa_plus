# Revisão V1 — navegação

**Vigente:** identidade única, perfis independentes, Home inicial pelo primeiro perfil, header pela área corrente, Configurações independente. Sem OAB validada, bloquear operações profissionais; ingresso automático apenas por convite válido em 72h. Rotas novas de Configurações da conta e Perfis e áreas ainda a definir.

Abaixo: mapa ou convenções históricas de referência; não aplicar guard, estado ou fluxo que conflite com `modulo_10/decisoes/registro.json`.

# Navegação, rotas e estados

As rotas deste pacote são endereços funcionais padronizados para identificar cada tela desejada. Não constituem compromisso de implementação. `{perfil}` = `cliente` ou `advogado`, conforme a sessão. `:id` identifica um registro selecionado. Estados da mesma tela não exigem uma rota própria: usar o contexto, o status do objeto e a navegação interna.

- ID de tela permanece estável; variação é indicada pelo número de estado e nome do catálogo. Telas complementares têm estado 0.
- Entrada direta por menu, notificação ou ação da jornada exige o mesmo contexto e acesso da navegação normal.
- Retorno: preservar filtros, entidade selecionada e contexto. Confirmações canceladas não alteram dados. Sessão encerrada retorna a Login.
- Cliente não acessa recursos profissionais; OAB validada habilita Atendimentos e Online/Offline; sem validação, exibir Validar OAB. Escritório só aparece após vínculo ativo. Estudante e IA aparecem somente com a contratação ativa pertinente. Fluxos de aquisição/vínculo e avisos de acesso podem ser acessíveis antes da ativação.
- Papéis internos de escritório, limites comerciais de IA, regras de pagamento e contratos de dados não são especificados além do que as telas mostram.
- Quando o catálogo apresenta uma sequência por botão Próxima, o passo é uma relação de jornada, não necessariamente um botão existente na interface. Os documentos distinguem ações com rótulo e transições de sequência.
