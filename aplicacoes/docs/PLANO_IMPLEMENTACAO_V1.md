# AdvogadoJá Plus — Plano de implementação V1 funcional

## Aplicação no Projeto 19
A correção B00-R foi aplicada antes das jornadas. Frontend → Backend → MongoDB é o padrão, e o Mock simula integrações externas. J01–J11 e H01 integram o escopo. Nesta tarefa, etapas de teste, build, servidor, homologação e deploy descritas abaixo permanecem critérios de validação futura; não executá-las nem marcar aceite funcional. Consulte o contexto físico em planejamento/CONTEXTO_EXECUCAO.md para o estado escrito. Não repetir inventário global.


Fonte de referência: `AdvogadoJa_Centrais_V9.zip`, especialmente `data/dados/jornadas.json` e `data/telas/compartilhadas/consents.json`. Este plano é proposta de execução, não implementação nem homologação. Os roteiros são cenários independentes, não prova de transições consecutivas.

## Protocolo de economia de contexto e cota

- B00: inventariar o repositório uma vez e registrar caminhos, contratos, componentes e comandos em `CONTEXTO_EXECUCAO.md`.
- A cada retomada, ler primeiro o contexto operacional, o checklist e apenas a seção do plano correspondente ao bloco ativo. Consultar decisões por ID e fontes específicas quando necessário; não reler integralmente ZIPs ou visualizadores.
- Reutilizar componentes, rotas, serviços, DTOs, fixtures e testes existentes; implementar telas compartilhadas uma única vez.
- Executar testes proporcionais ao impacto, incluindo regressão de dependências compartilhadas; reservar a suíte integral para marcos de integração e BF. Não omitir critérios obrigatórios por economia.
- Atualizar projeções e Centrais incrementalmente, usando geradores existentes. Evitar auditorias integrais repetidas e relatórios extensos.
- Registrar evidências por caminho/comando/commit, sem reproduzir logs completos; atualizar contexto ao concluir ou interromper cada bloco.
- Executar blocos consecutivos quando houver capacidade, sem reiniciar sessão por obrigação. Não marcar tarefas sem evidência; bloquear regras indefinidas e registrar próximo passo.
- Adiar refinamentos cosméticos não essenciais, preservando acessibilidade, padrões aprovados e funcionamento.

## B00 — Fundação compartilhada

- Inspecionar repositório e AGENTS; preservar aplicações existentes, stacks, IDs, contratos e decisões; resolver divergências antes de alterar regras.
- Frontend Next.js: shell e componentes existentes, tokens CSS centralizados, Main por família, acessibilidade, estados loading/erro/vazio, rotas e guards. Proposta inicial: padding horizontal 16/24/32 px mobile/tablet/desktop, vertical 20/24/32, gap seção 24, interno 12/16, cards 16/24, controles mínimos 48; larguras 640/800/960/1120 por formulário/detalhe/lista/dashboard. Conferir padrões aprovados antes de consolidar; splash/welcome e mapas preservados.
- Backend: manter stack existente, módulos por domínio com interfaces de serviço/repositório; não exigir deploy independente de cada microsserviço. MongoDB configurável por ambiente, índices e migrações, seed fictício, health/readiness, falha explícita sem fallback silencioso. Segredos fora do Git.
- Mock: serviço HTTP independente para integrações externas, incluindo Google; fixtures determinísticas, cenários de sucesso/erro/timeout, reset local protegido, logs sem dados sensíveis. Backend usa adaptadores configuráveis apontados ao Mock; frontend chama backend para negócio e nunca Google real. Leaflet/OSM permanece cartografia externa de apresentação, sem chave, com atribuição e fallback de indisponibilidade; não confundir tiles com APIs Google.
- Contratos versionados (OpenAPI ou padrão vigente), DTOs, erros, autenticação, autorização, correlação, testes de contrato e comandos locais documentados. Não inventar endpoints definitivos sem confrontar contratos.
- Critério de saída: três aplicações iniciam localmente, frontend→backend→mock e backend→Mongo verificados com teste real; sem credenciais externas. Se Mongo indisponível, registrar bloqueio, não marcar integração aprovada.

## Método obrigatório por bloco

Inventariar telas/estados/ações/decisões → contratos e dados → Mock e backend → frontend → integração e testes → evidências e atualização das Centrais. Reutilizar telas compartilhadas; não duplicar implementação por jornada. Cada roteiro deve ter teste próprio com condição inicial, ações reais e saída; navegação guiada não substitui fluxo funcional. Testar 360, 390, 768, 1280 e 1440 px, teclado, foco, overflow, erros e permissões. Registrar refinamentos cosméticos não bloqueantes; falhas de segurança, regras, navegação ou persistência bloqueiam aceite. Sem deploy ou Flutter. J10 real permanece fora do escopo.

## J01 — Inicialização e cadastro

**Dependências:** B00; nenhuma jornada.

**Entrada:** Sem sessão; cadastro pendente. **Saída:** Cadastro concluído; confirmação de e-mail conforme cenário.

**Frontend:** implementar/reutilizar 7 telas referenciadas, com estados e ações do inventário abaixo. Cadastro, sessão e confirmação de e-mail.

**Backend/Mongo:** Conta, credenciais, sessão e token de confirmação; unicidade e hash de senha.

**Mock:** E-mail de confirmação e cenários de falha/reenvio. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** J01 sem aceite; testar ambos os perfis, e-mail pendente e reenvio.

### Inventário de roteiros (4)

- **principal-cad — Cadastro Cliente**: `splash:0` → `welcome:0` → `login:0` → `account_type:0` → `identification:0` → `registration_review:0` → `registration_complete:0`
- **reenvio-confirmacao-sucesso — Reenvio de confirmação · sucesso**: `login:1` → `login:2` → `login:3`
- **reenvio-confirmacao-falha — Reenvio de confirmação · falha**: `login:1` → `login:4` → `login:3`
- **A01.01-cad — Cadastro Advogado**: `splash:0` → `welcome:0` → `login:0` → `account_type:0` → `identification:0` → `registration_review:0` → `registration_complete:0`

## J02 — Recuperação e redefinição de senha

**Dependências:** B00; J01.

**Entrada:** Conta existente, sem sessão. **Saída:** Retorno ao Login após redefinição.

**Frontend:** implementar/reutilizar 3 telas referenciadas, com estados e ações do inventário abaixo. Recuperação de acesso.

**Backend/Mongo:** Token de recuperação expirável e de uso único; revogação conforme política.

**Mock:** E-mail de recuperação, link simulado e falhas. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Resposta sem revelar existência de conta; testar token inválido/expirado e retorno ao login.

### Inventário de roteiros (2)

- **recuperacao-senha — Subjornada — recuperação de senha**: `login:0` → `password_recovery:0` → `password_reset:0` → `login:0`
- **C03.01 — Recuperação → redefinição → login**: `login:0` → `password_recovery:0` → `password_reset:0` → `login:0`

## J03 — Onboarding até Home

**Dependências:** B00; J01.

**Entrada:** Cadastro confirmado; onboarding pendente. **Saída:** Primeira Home Cliente.

**Frontend:** implementar/reutilizar 10 telas referenciadas, com estados e ações do inventário abaixo. Onboarding cliente.

**Backend/Mongo:** Perfil, localização, preferências e registros legais versionados; conclusão condicionada aos dois aceites.

**Mock:** Google/localização conforme contratos, sucesso, negativa, indisponibilidade. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Localização manual e automática; documentos cliente estados 0 e 1; bloquear conclusão sem ambos os aceites.

### Inventário de roteiros (6)

- **principal-onb — Cadastro + localização automática**: `login:0` → `client_onboarding_location:0` → `client_location_confirm:0` → `client_contact_preferences:0` → `consents:0` → `client_onboarding_complete:0` → `client_home:0`
- **manual-onb — Localização manual**: `login:0` → `client_onboarding_location:0` → `client_location_manual:0` → `client_location_confirm:0` → `client_contact_preferences:0` → `consents:0` → `client_onboarding_complete:0` → `client_home:0`
- **negada-onb — Permissão negada / caminho manual**: `login:0` → `client_onboarding_location:0` → `client_location_unavailable:0` → `client_location_manual:0` → `client_location_confirm:0` → `client_contact_preferences:0` → `consents:0` → `client_onboarding_complete:0` → `client_home:0`
- **alterar-onb — Alterar cidade detectada**: `login:0` → `client_onboarding_location:0` → `client_location_confirm:0` → `client_location_manual:0` → `client_location_confirm:0` → `client_contact_preferences:0` → `consents:0` → `client_onboarding_complete:0` → `client_home:0`
- **C01.04 — Termos de uso**: `consents:0` → `registration_legal_document:1`
- **C01.05 — Política de privacidade**: `consents:0` → `registration_legal_document:0`

## J04 — Jornada principal autenticada — menu completo

**Dependências:** B00; J03; contrato compartilhado com J07.

**Entrada:** Conta cliente com onboarding concluído. **Saída:** Sair ou alternativa terminal.

**Frontend:** implementar/reutilizar 35 telas referenciadas, com estados e ações do inventário abaixo. Cliente autenticado.

**Backend/Mongo:** Busca, solicitações, contatos, perfil, planos, suporte, configurações e avaliações; autorização e transições.

**Mock:** Google, pagamentos, e-mail e notificações conforme contratos; sem envio real. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Mapa Leaflet, busca vazia, estados alternativos de solicitação, contato somente autorizado, exclusão conforme decisão.

### Inventário de roteiros (29)

- **C02.01 — Login com conta existente → Home**: `splash:0` → `welcome:0` → `login:0` → `client_home:0`
- **C04.01 — Buscar profissional**: `client_home:0` → `professional_profile:0` → `contact_confirm:0` → `client_request_detail:0`
- **C04.02 — Nenhum resultado**: `map_empty:0`
- **C05.01 — Lista e detalhe**: `client_requests:0` → `client_request_detail:0`
- **C05.02 — Lista vazia**: `client_requests:2`
- **C06.01 — Contato já aceito**: `client_home:0` → `professional_profile:2` → `external_contact_notice:0`
- **C06.02 — WhatsApp**: `client_contacts:0` → `client_request_detail:1` → `external_contact_notice:0`
- **C06.03 — Ligação**: `client_contacts:0` → `client_request_detail:1` → `call_confirm:0` → `external_return:0`
- **C06.04 — Sem contatos**: `client_contacts:2`
- **C07.01 — Cancelar solicitação**: `client_requests:0` → `client_request_detail:0` → `cancel_confirm:0` → `client_request_detail:3`
- **C07.02 — Recusada**: `client_request_detail:2`
- **C08.01 — Encerrar e avaliar**: `client_requests:0` → `client_request_detail:1` → `request_close:0` → `client_request_detail:4` → `experience_review:0` → `client_request_detail:5`
- **C09.01 — Editar perfil**: `client_profile:0` → `profile_edit:0` → `profile_saved:0`
- **C10.01 — Ofertas e assinaturas**: `plans:0`
- **C10.02 — Contratar plano**: `plans:0` → `plans:0` → `plans:0`
- **C10.03 — Assinatura ativa e cancelamento**: `plans:0` → `plans:0`
- **C10.04 — Plano Estudante**: `plans:0` → `student_checkout:0` → `plans:0` → `student_subscription:0` → `student_academic:0`
- **C10.05 — Contratação concluída**: `student_complete:0`
- **C12.01 — Preferências**: `client_settings:0`
- **C12.02 — Termos de uso**: `client_settings:0` → `legal_document:0`
- **C12.03 — Política de privacidade**: `client_settings:0` → `legal_document:1`
- **C12.04 — Suporte por e-mail — abertura e confirmação**: `client_settings:0` → `client_support:0` → `support_contact:0` → `ticket_sent:0`
- **C12.06 — Central de ajuda**: `client_support:0` → `support_help:0`
- **C12.07 — Notificações recebidas**: `notifications:0`
- **C12.08 — Sem notificações**: `notifications:1`
- **C12.09 — Preferências salvas**: `settings_saved:0`
- **C12.11 — Confirmação de envio ao suporte**: `ticket_sent:0`
- **C13.01 — Encerrar sessão**: `exit_confirm:0`
- **C13.02 — Excluir conta**: `client_profile:0` → `delete_confirm:0` → `delete_done:0`

## J05 — Onboarding até Home

**Dependências:** B00; J01.

**Entrada:** Cadastro confirmado; onboarding profissional pendente. **Saída:** Primeira Home profissional.

**Frontend:** implementar/reutilizar 9 telas referenciadas, com estados e ações do inventário abaixo. Onboarding advogado.

**Backend/Mongo:** Perfil profissional, intenção de escritório, revisão e aceites versionados; status OAB independente.

**Mock:** Consultas externas previstas, e-mail e notificações simulados. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Documentos advogado estados 2 e 3; dois aceites obrigatórios; primeira Home sem presumir OAB validada.

### Inventário de roteiros (4)

- **A01.01-onb — Onboarding profissional**: `login:0` → `lawyer_professional:0` → `office_intent:0` → `lawyer_review:0` → `consents:0` → `lawyer_onboarding_complete:0` → `lawyer_home:2`
- **A01.02 — Criar escritório**: `lawyer_professional:0` → `office_intent:0` → `office_create_onboarding:0` → `lawyer_review:0` → `consents:0` → `lawyer_onboarding_complete:0`
- **J05-documento-1 — Termos de uso**: `consents:0` → `registration_legal_document:2`
- **J05-documento-2 — Política de privacidade**: `consents:0` → `registration_legal_document:3`

## J06 — Jornada principal — OAB não validada

**Dependências:** B00; J05.

**Entrada:** Onboarding concluído; OAB não validada. **Saída:** Sair ou mudança confirmada de OAB.

**Frontend:** implementar/reutilizar 34 telas referenciadas, com estados e ações do inventário abaixo. Advogado OAB não validada.

**Backend/Mongo:** Validação OAB, perfil, agenda, raio, planos e configurações; restrições no servidor.

**Mock:** Consulta OAB, pagamentos e notificações simulados conforme contrato. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Menu restrito e acesso direto negado; validar correção e transição para J07.

### Inventário de roteiros (23)

- **A02.01 — Enviar documentação**: `lawyer_validacao_da_oab:0` → `oab_review:0`
- **A02.02 — Corrigir documentação**: `oab_fix:0` → `lawyer_validacao_da_oab:0` → `oab_review:0`
- **A02.03 — OAB validada**: `oab_ok:0`
- **A02.04 — OAB pendente**: `lawyer_home:2` → `lawyer_validacao_da_oab:0`
- **A08.01-restrito — Dados acadêmicos · contexto restrito (homologar)**: `lawyer_meu_perfil:0` → `academic_edit:0` → `profile_ok:0`
- **A08.02-restrito — Dados profissionais · contexto restrito (homologar)**: `lawyer_meu_perfil:0` → `professional_edit:0` → `profile_ok:0`
- **A04.01-restrito — Agenda semanal · contexto restrito (homologar)**: `lawyer_disponibilidade:0` → `lawyer_agenda_semanal:0` → `lawyer_agenda_semanal:1`
- **A04.02-restrito — Preferências · contexto restrito (homologar)**: `lawyer_disponibilidade:0` → `lawyer_preferencias_de_atendimento:0` → `availability_ok:0`
- **A04.03-restrito — Atendimento presencial · contexto restrito (homologar)**: `lawyer_disponibilidade:0` → `radius:0` → `availability_ok:0`
- **A09.01-restrito — Ofertas e assinaturas · contexto restrito (homologar)**: `plans:48`
- **A09.02-restrito — Contratar plano · contexto restrito (homologar)**: `plans:48` → `lawyer_pagamento:0` → `lawyer_pagamento:0`
- **A09.03-restrito — Assinatura ativa e cancelamento · contexto restrito (homologar)**: `lawyer_assinatura:0` → `lawyer_assinatura:0`
- **A09.04-restrito — Plano Estudante · contexto restrito (homologar)**: `plans:48` → `student_checkout:0` → `lawyer_pagamento:0` → `student_subscription:0` → `student_academic:0`
- **A09.05-restrito — Histórico de assinatura · contexto restrito (homologar)**: `lawyer_assinatura:0` → `lawyer_historico_de_assinatura:0`
- **A09.06-restrito — Contratar acesso à IA · contexto restrito (homologar)**: `plans:48` → `lawyer_pagamento:0` → `lawyer_pagamento:0` → `lawyer_assinatura:0`
- **A09.07-restrito — Contratação concluída · contexto restrito (homologar)**: `student_complete:0`
- **A14.01-restrito — Consentimentos · contexto restrito (homologar)**: `lawyer_configuracoes:0` → `lawyer_consentimentos:0` → `consents_saved:0`
- **A14.02-restrito — Termos de uso · contexto restrito (homologar)**: `lawyer_configuracoes:0` → `lawyer_termos_e_privacidade:0` → `legal_document:2`
- **A14.03-restrito — Política de privacidade · contexto restrito (homologar)**: `lawyer_configuracoes:0` → `lawyer_termos_e_privacidade:0` → `legal_document:3`
- **A14.04-restrito — Suporte por e-mail — abertura e confirmação · contexto restrito (homologar)**: `lawyer_configuracoes:0` → `law_support:0` → `support_help:0` → `support_contact:0` → `ticket_sent:100`
- **A14.06-restrito — Notificações recebidas · contexto restrito (homologar)**: `notifications:0` → `lawyer_analise_da_solicitacao:0`
- **A14.07-restrito — Sem notificações · contexto restrito (homologar)**: `notifications:1`
- **A15.01-restrito — Encerrar sessão · contexto restrito (homologar)**: `exit_confirm:100`

## J07 — Jornada principal — OAB validada

**Dependências:** B00; J06; contrato compartilhado com J04.

**Entrada:** Onboarding concluído; OAB validada. **Saída:** Sair ou alternativa terminal.

**Frontend:** implementar/reutilizar 48 telas referenciadas, com estados e ações do inventário abaixo. Advogado OAB validada.

**Backend/Mongo:** Atendimentos, aceite/recusa, liberação de contato, encerramento e disponibilidade; concorrência e autorização.

**Mock:** Notificações, pagamentos e serviços externos previstos. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Testar online/offline, aceite/recusa alternativos e estados compartilhados com J04.

### Inventário de roteiros (29)

- **A03.01 — Acesso profissional → Home**: `splash:0` → `welcome:0` → `login:0` → `lawyer_home:0`
- **A03.02 — Online**: `lawyer_home:0` → `lawyer_atendimentos:0`
- **A03.04 — Nenhuma solicitação**: `home_empty:0`
- **A05.01 — Aceitar solicitação**: `lawyer_atendimentos:0` → `lawyer_solicitacoes_recebidas:0` → `lawyer_analise_da_solicitacao:0` → `lawyer_aceitar_contato:0` → `accepted:0` → `lawyer_contato_liberado:0` → `contact_external:0`
- **A05.02 — Aceitas**: `lawyer_atendimentos:0` → `requests_accepted:0`
- **A06.01 — Encerrar atendimento**: `requests_accepted:0` → `lawyer_analise_da_solicitacao:0` → `close_lawyer:0` → `closed_lawyer:0`
- **A06.02 — Lista vazia**: `no_attend:0`
- **A06.03 — Em andamento**: `ongoing:0`
- **A07.01 — Recusar solicitação**: `lawyer_atendimentos:0` → `lawyer_solicitacoes_recebidas:0` → `lawyer_analise_da_solicitacao:0` → `lawyer_recusar_solicitacao:0` → `refused:0`
- **A07.02 — Recusadas**: `lawyer_atendimentos:0` → `requests_refused:0`
- **A08.01 — Dados acadêmicos**: `lawyer_meu_perfil:0` → `academic_edit:0` → `profile_ok:0`
- **A08.02 — Dados profissionais**: `lawyer_meu_perfil:0` → `professional_edit:0` → `profile_ok:0`
- **A04.01 — Agenda semanal**: `lawyer_disponibilidade:0` → `lawyer_agenda_semanal:0` → `lawyer_agenda_semanal:1`
- **A04.02 — Preferências**: `lawyer_disponibilidade:0` → `lawyer_preferencias_de_atendimento:0` → `availability_ok:0`
- **A04.03 — Atendimento presencial**: `lawyer_disponibilidade:0` → `radius:0` → `availability_ok:0`
- **A09.01 — Ofertas e assinaturas**: `plans:48`
- **A09.02 — Contratar plano**: `plans:48` → `lawyer_pagamento:0` → `lawyer_pagamento:0`
- **A09.03 — Assinatura ativa e cancelamento**: `lawyer_assinatura:0` → `lawyer_assinatura:0`
- **A09.04 — Plano Estudante**: `plans:48` → `student_checkout:0` → `lawyer_pagamento:0` → `student_subscription:0` → `student_academic:0`
- **A09.05 — Histórico de assinatura**: `lawyer_assinatura:0` → `lawyer_historico_de_assinatura:0`
- **A09.06 — Contratar acesso à IA**: `plans:48` → `lawyer_pagamento:0` → `lawyer_pagamento:0` → `lawyer_assinatura:0`
- **A09.07 — Contratação concluída**: `student_complete:0`
- **A14.01 — Consentimentos**: `lawyer_configuracoes:0` → `lawyer_consentimentos:0` → `consents_saved:0`
- **A14.02 — Termos de uso**: `lawyer_configuracoes:0` → `lawyer_termos_e_privacidade:0` → `legal_document:2`
- **A14.03 — Política de privacidade**: `lawyer_configuracoes:0` → `lawyer_termos_e_privacidade:0` → `legal_document:3`
- **A14.04 — Suporte por e-mail — abertura e confirmação**: `lawyer_configuracoes:0` → `law_support:0` → `support_help:0` → `support_contact:0` → `ticket_sent:100`
- **A14.06 — Notificações recebidas**: `notifications:0` → `lawyer_analise_da_solicitacao:0`
- **A14.07 — Sem notificações**: `notifications:1`
- **A15.01 — Encerrar sessão**: `exit_confirm:100`

## J08 — Escritório — criação, convite e vínculo

**Dependências:** B00; J05 e permissões vigentes.

**Entrada:** Sem vínculo ativo ou convite pendente; elegibilidade conforme decisões. **Saída:** Vínculo ativo ou alternativa sem vínculo.

**Frontend:** implementar/reutilizar 7 telas referenciadas, com estados e ações do inventário abaixo. Criação e vínculo de escritório.

**Backend/Mongo:** Escritório, convite, vínculo e transições; unicidade e autorização.

**Mock:** Convites e notificações simulados. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Criação, convite, recusa e vínculo ativo; não conceder permissões por suposição.

### Inventário de roteiros (5)

- **A10.01 — Criar escritório**: `office_link:0` → `office_create:1` → `office_created:0` → `office_home:2`
- **A11.01 — Aceitar convite**: `office_link:0` → `office_home:0`
- **A11.02 — Recusar convite**: `office_link:0` → `office_rejected:0`
- **A11.03 — Vínculo com escritório**: `lawyer_configuracoes:0` → `office_link:0`
- **A11.04 — Convite de escritório**: `office_invitation:0`

## J09 — Escritório — gestão com vínculo ativo

**Dependências:** B00; J08.

**Entrada:** Vínculo ativo; papel autorizado. **Saída:** Retorno à área profissional.

**Frontend:** implementar/reutilizar 14 telas referenciadas, com estados e ações do inventário abaixo. Gestão de escritório.

**Backend/Mongo:** Equipe, convites, distribuição e dados; isolamento por escritório e permissões.

**Mock:** Convites/notificações e falhas previstas. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Testar acesso por papel, equipe cheia e distribuição; homologar matriz de permissões.

### Inventário de roteiros (8)

- **A10.02 — Equipe jurídica**: `office_home:2` → `office_equipe_juridica:0` → `office_adicionar_advogado:0` → `office_invited:0`
- **A10.03 — Dados do integrante**: `office_home:2` → `office_equipe_juridica:0` → `office_member:0`
- **A10.04 — Convites**: `office_home:2` → `office_invites:0`
- **A10.05 — Distribuição interna**: `office_home:2` → `office_distribuicao_interna:0` → `distribution_saved:0`
- **A10.06 — Editar escritório**: `office_home:2` → `office_data:0` → `office_edit:0` → `office_saved:0`
- **A10.07 — Visão da distribuição**: `office_overview_distribution:0`
- **A10.08 — Visão da equipe**: `office_overview_team:0`
- **A10.09 — Integrantes**: `office_team_full:0`

## J10 — IA Jurídica

**Dependências:** B00; J07 e elegibilidade vigente.

**Entrada:** Benefício IA vigente. **Saída:** Consulta concluída ou retorno permitido.

**Frontend:** implementar/reutilizar 9 telas referenciadas, com estados e ações do inventário abaixo. IA jurídica.

**Backend/Mongo:** Contratos, histórico, salvos e créditos; limites e autorização; sem integração real nesta etapa.

**Mock:** Respostas determinísticas fictícias, vazio, limite e erro. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Telas e navegação implementadas; IA real e ponto de entrada não homologado ficam explicitamente pendentes.

### Inventário de roteiros (7)

- **A13.01 — Pesquisar e ler julgado**: `ia_home:0` → `ia_results:0` → `ia_read_1:0`
- **A13.02 — Sem resultados**: `ia_home:0` → `ia_empty:0`
- **A13.03 — Histórico**: `ia_home:0` → `ia_history:0` → `ia_results:0`
- **A13.04 — Julgados salvos**: `ia_home:0` → `ia_saved:0` → `ia_read_1:0`
- **A13.05 — Créditos**: `ia_home:0` → `ia_credits:0`
- **A13.06 — Limite atingido**: `ia_limit:0`
- **A13.07 — REsp 1.937.821/SP · Tema 1113**: `ia_read_2:0`

## J11 — Área Estudante

**Dependências:** B00; J04/J07 e contratação aplicável.

**Entrada:** Cliente ou Advogado; plano ativo para conteúdo protegido. **Saída:** Retorno ao contexto de origem.

**Frontend:** implementar/reutilizar 11 telas referenciadas, com estados e ações do inventário abaixo. Área estudante.

**Backend/Mongo:** Acesso por plano, catálogo, cursos, dados acadêmicos e histórico.

**Mock:** Catálogo/serviços acadêmicos e pagamentos externos conforme contrato. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Testar cliente e advogado, plano ativo/inativo e retorno externo.

### Inventário de roteiros (10)

- **C11.01 — Início e catálogo**: `student_home:0` → `student_catalog:0` → `student_course:0` → `course_external:0`
- **C11.02 — Meus cursos**: `student_home:0` → `student_courses:0` → `student_course:0`
- **C11.03 — Dados acadêmicos**: `student_home:0` → `student_academic:0`
- **C11.04 — Assinatura e histórico**: `student_home:0` → `student_subscription:0` → `student_history:0`
- **C11.05 — Acesso restrito**: `student_access:0` → `student_plan:0` → `student_checkout:0`
- **A12.01 — Início e catálogo**: `student_home:0` → `student_catalog:0` → `student_course:0` → `course_external:100`
- **A12.02 — Meus cursos**: `student_home:0` → `student_courses:0` → `student_course:0`
- **A12.03 — Dados acadêmicos**: `student_home:0` → `student_academic:0`
- **A12.04 — Assinatura e histórico**: `student_home:0` → `student_subscription:0` → `student_history:0`
- **A12.05 — Acesso restrito**: `student_access:0` → `student_plan:0` → `student_checkout:0`

## H01 — Homologação cruzada Cliente ↔ Advogado

**Dependências:** B00; J04/J07 e planos aplicáveis.

**Entrada:** Conforme roteiro. **Saída:** Conforme roteiro.

**Frontend:** implementar/reutilizar 22 telas referenciadas, com estados e ações do inventário abaixo. Homologação cruzada.

**Backend/Mongo:** Consistência de solicitação e contato entre contas; transações/idempotência conforme necessidade.

**Mock:** Eventos e pagamentos simulados correlacionáveis. Não criar integração externa que não esteja prevista; se nenhuma for necessária, registrar N/A com justificativa.

**Aceite específico:** Duas sessões independentes, mesma entidade persistida; testar os três roteiros H01.

### Inventário de roteiros (3)

- **H01.01 — Solicitação → aceite → liberação de contato**: `client_home:0` → `professional_profile:0` → `contact_confirm:0` → `client_request_detail:0` → `lawyer_atendimentos:0` → `lawyer_solicitacoes_recebidas:0` → `lawyer_analise_da_solicitacao:0` → `lawyer_aceitar_contato:0` → `accepted:0` → `lawyer_contato_liberado:0` → `contact_external:0` → `client_contacts:0` → `client_request_detail:1` → `external_contact_notice:0`
- **H01.02 — Encerramento e avaliação — verificar consistência entre contas**: `requests_accepted:0` → `lawyer_analise_da_solicitacao:0` → `close_lawyer:0` → `closed_lawyer:0` → `client_requests:0` → `client_request_detail:1` → `request_close:0` → `client_request_detail:4` → `experience_review:0` → `client_request_detail:5`
- **H01.03 — Pagamento, concessão e revogação de benefícios**: `plans:48` → `lawyer_pagamento:0` → `lawyer_pagamento:0` → `lawyer_assinatura:0` → `lawyer_assinatura:0`

## BF — Integração geral

Executar regressão dos 12 blocos de jornada, incluindo H01; conferir cobertura de IDs/estados, excluir legado somente com decisão vigente, testar isolamento de contas, reinício com persistência, falha do Mock/Mongo, ausência de chamadas Google reais, ausência de segredos, consistência dos aceites J03/J05 e ausência em J01. Atualizar Centrais e documentação. Entregar comandos de execução, matriz de cobertura, evidências e backlog cosmético. Não implantar.
