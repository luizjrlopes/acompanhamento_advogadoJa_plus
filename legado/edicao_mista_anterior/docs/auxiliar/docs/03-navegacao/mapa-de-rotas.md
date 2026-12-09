# Revisão V1 — navegação

**Vigente:** identidade única, perfis independentes, Home inicial pelo primeiro perfil, header pela área corrente, Configurações independente. Sem OAB validada, bloquear operações profissionais; ingresso automático apenas por convite válido em 72h. Rotas novas de Configurações da conta e Perfis e áreas ainda a definir.

Abaixo: mapa ou convenções históricas de referência; não aplicar guard, estado ou fluxo que conflite com `modulo_10/decisoes/registro.json`.

# Mapa de rotas funcionais

[Convenções](convencoes.md) · `{perfil}` é Cliente ou Advogado. Os endereços são uma nomenclatura funcional definida para este pacote.

| ID | Tela | Rota | Área |
|---|---|---|---|
| `lawyer_assinatura` | [Assinatura](../04-telas/advogado/assinatura/assinatura.md) | `/advogado/assinatura/assinatura` | advogado |
| `lawyer_historico_de_assinatura` | [Histórico de assinatura](../04-telas/advogado/assinatura/historico-de-assinatura.md) | `/advogado/assinatura/historico-de-assinatura` | advogado |
| `lawyer_pagamento` | [Pagamento](../04-telas/advogado/assinatura/pagamento.md) | `/advogado/assinatura/pagamento` | advogado |
| `accepted` | [Contato aceito](../04-telas/advogado/atendimentos/contato-aceito.md) | `/advogado/atendimentos/contato-aceito` | advogado |
| `close_lawyer` | [Confirmar encerramento](../04-telas/advogado/atendimentos/confirmar-encerramento.md) | `/advogado/atendimentos/confirmar-encerramento` | advogado |
| `closed_lawyer` | [Encerrado](../04-telas/advogado/atendimentos/encerrado.md) | `/advogado/atendimentos/encerrado` | advogado |
| `contact_external` | [Continuar atendimento fora do aplicativo](../04-telas/advogado/atendimentos/continuar-atendimento-fora-do-aplicativo.md) | `/advogado/atendimentos/continuar-atendimento-fora-do-aplicativo` | advogado |
| `lawyer_aceitar_contato` | [Aceitar contato](../04-telas/advogado/atendimentos/aceitar-contato.md) | `/advogado/atendimentos/aceitar-contato` | advogado |
| `lawyer_analise_da_solicitacao` | [Análise da solicitação](../04-telas/advogado/atendimentos/analise-da-solicitacao.md) | `/advogado/atendimentos/analise-da-solicitacao` | advogado |
| `lawyer_atendimentos` | [Atendimentos](../04-telas/advogado/atendimentos/atendimentos.md) | `/advogado/atendimentos/atendimentos` | advogado |
| `lawyer_contato_liberado` | [Contato liberado](../04-telas/advogado/atendimentos/contato-liberado.md) | `/advogado/atendimentos/contato-liberado` | advogado |
| `lawyer_recusar_solicitacao` | [Recusar solicitação](../04-telas/advogado/atendimentos/recusar-solicitacao.md) | `/advogado/atendimentos/recusar-solicitacao` | advogado |
| `lawyer_solicitacoes_recebidas` | [Solicitações recebidas](../04-telas/advogado/atendimentos/solicitacoes-recebidas.md) | `/advogado/atendimentos/solicitacoes-recebidas` | advogado |
| `no_attend` | [Nenhum atendimento](../04-telas/advogado/atendimentos/nenhum-atendimento.md) | `/advogado/atendimentos/nenhum-atendimento` | advogado |
| `ongoing` | [Em andamento](../04-telas/advogado/atendimentos/em-andamento.md) | `/advogado/atendimentos/em-andamento` | advogado |
| `refused` | [Recusa registrada](../04-telas/advogado/atendimentos/recusa-registrada.md) | `/advogado/atendimentos/recusa-registrada` | advogado |
| `requests_accepted` | [Aceitas](../04-telas/advogado/atendimentos/aceitas.md) | `/advogado/atendimentos/aceitas` | advogado |
| `requests_refused` | [Recusadas](../04-telas/advogado/atendimentos/recusadas.md) | `/advogado/atendimentos/recusadas` | advogado |
| `consents_saved` | [Preferências salvas](../04-telas/advogado/configuracoes/preferencias-salvas.md) | `/advogado/configuracoes/preferencias-salvas` | advogado |
| `law_support` | [Central de suporte](../04-telas/advogado/configuracoes/central-de-suporte.md) | `/advogado/configuracoes/central-de-suporte` | advogado |
| `lawyer_configuracoes` | [Configurações](../04-telas/advogado/configuracoes/configuracoes.md) | `/advogado/configuracoes/configuracoes` | advogado |
| `lawyer_consentimentos` | [Consentimentos](../04-telas/advogado/configuracoes/consentimentos.md) | `/advogado/configuracoes/consentimentos` | advogado |
| `lawyer_termos_e_privacidade` | [Termos e privacidade](../04-telas/advogado/configuracoes/termos-e-privacidade.md) | `/advogado/configuracoes/termos-e-privacidade` | advogado |
| `availability_ok` | [Preferências salvas](../04-telas/advogado/disponibilidade/preferencias-salvas.md) | `/advogado/disponibilidade/preferencias-salvas` | advogado |
| `lawyer_agenda_semanal` | [Agenda semanal](../04-telas/advogado/disponibilidade/agenda-semanal.md) | `/advogado/disponibilidade/agenda-semanal` | advogado |
| `lawyer_disponibilidade` | [Disponibilidade](../04-telas/advogado/disponibilidade/disponibilidade.md) | `/advogado/disponibilidade/disponibilidade` | advogado |
| `lawyer_preferencias_de_atendimento` | [Preferências de atendimento](../04-telas/advogado/disponibilidade/preferencias-de-atendimento.md) | `/advogado/disponibilidade/preferencias-de-atendimento` | advogado |
| `radius` | [Atendimento presencial](../04-telas/advogado/disponibilidade/atendimento-presencial.md) | `/advogado/disponibilidade/atendimento-presencial` | advogado |
| `home_empty` | [Nenhuma nova solicitação](../04-telas/advogado/inicio/sem-solicitacoes.md) | `/advogado/inicio/sem-solicitacoes` | advogado |
| `lawyer_home` | [Home Advogado](../04-telas/advogado/inicio/home-advogado.md) | `/advogado/home` | advogado |
| `academic_edit` | [Acadêmico](../04-telas/advogado/perfil/academico.md) | `/advogado/perfil/academico` | advogado |
| `lawyer_meu_perfil` | [Meu perfil](../04-telas/advogado/perfil/meu-perfil.md) | `/advogado/perfil/meu-perfil` | advogado |
| `professional_edit` | [Profissional](../04-telas/advogado/perfil/profissional.md) | `/advogado/perfil/profissional` | advogado |
| `profile_ok` | [Alterações salvas](../04-telas/advogado/perfil/alteracoes-salvas.md) | `/advogado/perfil/alteracoes-salvas` | advogado |
| `lawyer_validacao_da_oab` | [Validação da OAB](../04-telas/advogado/validacao-oab/validacao-da-oab.md) | `/advogado/validacao-oab/validacao-da-oab` | advogado |
| `oab_fix` | [Correção necessária](../04-telas/advogado/validacao-oab/correcao-necessaria.md) | `/advogado/validacao-oab/correcao-necessaria` | advogado |
| `oab_ok` | [OAB validada](../04-telas/advogado/validacao-oab/oab-validada.md) | `/advogado/validacao-oab/oab-validada` | advogado |
| `oab_review` | [Em análise](../04-telas/advogado/validacao-oab/em-analise.md) | `/advogado/validacao-oab/em-analise` | advogado |
| `login` | [Login](../04-telas/auth/acesso/login.md) | `/auth/login` | auth |
| `password_recovery` | [Recuperação de senha](../04-telas/auth/acesso/recuperar-senha.md) | `/auth/acesso/recuperar-senha` | auth |
| `password_reset` | [Redefinição de senha](../04-telas/auth/acesso/redefinir-senha.md) | `/auth/acesso/redefinir-senha` | auth |
| `account_type` | [Criar conta](../04-telas/auth/cadastro/tipo-de-conta.md) | `/auth/cadastro/tipo-de-conta` | auth |
| `consents` | [Termos e privacidade](../04-telas/auth/cadastro/termos-e-privacidade.md) | `/auth/cadastro/termos-e-privacidade` | auth |
| `identification` | [Dados pessoais](../04-telas/auth/cadastro/dados-pessoais.md) | `/auth/cadastro/dados-pessoais` | auth |
| `registration_complete` | [Cadastro concluído](../04-telas/auth/cadastro/cadastro-concluido.md) | `/auth/cadastro/cadastro-concluido` | auth |
| `registration_legal_document` | [Leitura de documentos legais](../04-telas/auth/cadastro/leitura-documento-legal.md) | `/auth/cadastro/leitura-documento-legal` | auth |
| `registration_review` | [Revisão do cadastro](../04-telas/auth/cadastro/revisao-cadastro.md) | `/auth/cadastro/revisao-cadastro` | auth |
| `client_settings` | [Configurações](../04-telas/cliente/configuracoes/configuracoes.md) | `/cliente/configuracoes/configuracoes` | cliente |
| `client_support` | [Suporte](../04-telas/cliente/configuracoes/suporte.md) | `/cliente/configuracoes/suporte` | cliente |
| `settings_saved` | [Preferências salvas](../04-telas/cliente/configuracoes/preferencias-salvas.md) | `/cliente/configuracoes/preferencias-salvas` | cliente |
| `call_confirm` | [Confirmar contato](../04-telas/cliente/contatos-liberados/confirmar-contato.md) | `/cliente/contatos-liberados/confirmar-contato` | cliente |
| `client_contacts` | [Contatos liberados](../04-telas/cliente/contatos-liberados/contatos-liberados.md) | `/cliente/contatos-liberados/contatos-liberados` | cliente |
| `external_contact_notice` | [Aviso antes do WhatsApp](../04-telas/cliente/contatos-liberados/aviso-antes-do-whatsapp.md) | `/cliente/contatos-liberados/aviso-antes-do-whatsapp` | cliente |
| `external_return` | [Retorno ao AdvogadoJá](../04-telas/cliente/contatos-liberados/retorno-ao-advogadoja.md) | `/cliente/contatos-liberados/retorno-ao-advogadoja` | cliente |
| `client_home` | [Home Cliente](../04-telas/cliente/inicio/home-cliente.md) | `/cliente/home` | cliente |
| `contact_confirm` | [Confirme sua solicitação](../04-telas/cliente/inicio/confirme-sua-solicitacao.md) | `/cliente/inicio/confirme-sua-solicitacao` | cliente |
| `map_empty` | [Nenhum profissional encontrado](../04-telas/cliente/inicio/nenhum-profissional-encontrado.md) | `/cliente/inicio/nenhum-profissional-encontrado` | cliente |
| `professional_profile` | [Perfil público do profissional](../04-telas/cliente/inicio/perfil-publico-do-profissional.md) | `/cliente/inicio/perfil-publico-do-profissional` | cliente |
| `client_profile` | [Meu perfil](../04-telas/cliente/perfil/meu-perfil.md) | `/cliente/perfil/meu-perfil` | cliente |
| `delete_confirm` | [Confirmar exclusão](../04-telas/cliente/perfil/confirmar-exclusao.md) | `/cliente/perfil/confirmar-exclusao` | cliente |
| `delete_done` | [Solicitação registrada](../04-telas/cliente/perfil/solicitacao-registrada.md) | `/cliente/perfil/solicitacao-registrada` | cliente |
| `profile_edit` | [Dados pessoais](../04-telas/cliente/perfil/dados-pessoais.md) | `/cliente/perfil/dados-pessoais` | cliente |
| `profile_saved` | [Alterações salvas](../04-telas/cliente/perfil/alteracoes-salvas.md) | `/cliente/perfil/alteracoes-salvas` | cliente |
| `cancel_confirm` | [Confirmar cancelamento](../04-telas/cliente/solicitacoes/confirmar-cancelamento.md) | `/cliente/solicitacoes/confirmar-cancelamento` | cliente |
| `client_request_detail` | [Detalhe da solicitação](../04-telas/cliente/solicitacoes/detalhe-da-solicitacao.md) | `/cliente/solicitacoes/detalhe-da-solicitacao` | cliente |
| `client_requests` | [Minhas solicitações](../04-telas/cliente/solicitacoes/minhas-solicitacoes.md) | `/cliente/solicitacoes/minhas-solicitacoes` | cliente |
| `experience_review` | [Avaliar experiência](../04-telas/cliente/solicitacoes/avaliar-experiencia.md) | `/cliente/solicitacoes/avaliar-experiencia` | cliente |
| `request_close` | [Encerrar solicitação](../04-telas/cliente/solicitacoes/encerrar-solicitacao.md) | `/cliente/solicitacoes/encerrar-solicitacao` | cliente |
| `exit_confirm` | [Encerrar sessão](../04-telas/compartilhadas/conta/confirmar-saida.md) | `/{perfil}/conta/confirmar-saida` | compartilhadas |
| `legal_document` | [Documento legal](../04-telas/compartilhadas/conta/documento-legal.md) | `/{perfil}/conta/documento-legal` | compartilhadas |
| `notifications` | [Notificações](../04-telas/compartilhadas/conta/notificacoes.md) | `/{perfil}/conta/notificacoes` | compartilhadas |
| `plans` | [Planos e benefícios](../04-telas/compartilhadas/planos/planos-e-beneficios.md) | `/{perfil}/planos` | compartilhadas |
| `support_contact` | [Falar com o suporte](../04-telas/compartilhadas/suporte/falar-com-o-suporte.md) | `/{perfil}/suporte/falar-com-o-suporte` | compartilhadas |
| `support_help` | [Central de ajuda](../04-telas/compartilhadas/suporte/central-de-ajuda.md) | `/{perfil}/suporte/central-de-ajuda` | compartilhadas |
| `support_tickets` | [Meus chamados](../04-telas/compartilhadas/suporte/meus-chamados.md) | `/{perfil}/suporte/meus-chamados` | compartilhadas |
| `ticket_detail` | [Protocolo SUP-1042](../04-telas/compartilhadas/suporte/protocolo-sup-1042.md) | `/{perfil}/suporte/protocolo-sup-1042` | compartilhadas |
| `ticket_sent` | [Chamado enviado](../04-telas/compartilhadas/suporte/chamado-enviado.md) | `/{perfil}/suporte/chamado-enviado` | compartilhadas |
| `office_invited` | [Convite enviado](../04-telas/escritorio/convites/convite-enviado.md) | `/advogado/escritorio/convites/convite-enviado` | escritorio |
| `office_invites` | [Convites](../04-telas/escritorio/convites/convites.md) | `/advogado/escritorio/convites/convites` | escritorio |
| `office_data` | [Dados do escritório](../04-telas/escritorio/dados/dados-do-escritorio.md) | `/advogado/escritorio/dados/dados-do-escritorio` | escritorio |
| `office_edit` | [Editar dados](../04-telas/escritorio/dados/editar-dados.md) | `/advogado/escritorio/dados/editar-dados` | escritorio |
| `office_saved` | [Dados salvos](../04-telas/escritorio/dados/dados-salvos.md) | `/advogado/escritorio/dados/dados-salvos` | escritorio |
| `distribution_saved` | [Regra salva](../04-telas/escritorio/distribuicao/regra-salva.md) | `/advogado/escritorio/distribuicao/regra-salva` | escritorio |
| `office_distribuicao_interna` | [Distribuição interna](../04-telas/escritorio/distribuicao/distribuicao-interna.md) | `/advogado/escritorio/distribuicao/distribuicao-interna` | escritorio |
| `office_overview_distribution` | [Visão da distribuição](../04-telas/escritorio/distribuicao/visao-da-distribuicao.md) | `/advogado/escritorio/distribuicao/visao-da-distribuicao` | escritorio |
| `office_adicionar_advogado` | [Adicionar advogado](../04-telas/escritorio/equipe/adicionar-advogado.md) | `/advogado/escritorio/equipe/adicionar-advogado` | escritorio |
| `office_equipe_juridica` | [Equipe jurídica](../04-telas/escritorio/equipe/equipe-juridica.md) | `/advogado/escritorio/equipe/equipe-juridica` | escritorio |
| `office_member` | [Dados do integrante](../04-telas/escritorio/equipe/dados-do-integrante.md) | `/advogado/escritorio/equipe/dados-do-integrante` | escritorio |
| `office_overview_team` | [Visão da equipe](../04-telas/escritorio/equipe/visao-da-equipe.md) | `/advogado/escritorio/equipe/visao-da-equipe` | escritorio |
| `office_team_full` | [Integrantes](../04-telas/escritorio/equipe/integrantes.md) | `/advogado/escritorio/equipe/integrantes` | escritorio |
| `office_home` | [Escritório](../04-telas/escritorio/inicio/home-escritorio.md) | `/advogado/escritorio/home` | escritorio |
| `office_create` | [Dados do escritório (opcional)](../04-telas/escritorio/vinculo/criar-escritorio.md) | `/advogado/escritorio/vinculo/criar-escritorio` | escritorio |
| `office_created` | [Escritório criado](../04-telas/escritorio/vinculo/escritorio-criado.md) | `/advogado/escritorio/vinculo/escritorio-criado` | escritorio |
| `office_invitation` | [Convite de escritório](../04-telas/escritorio/vinculo/convite-de-escritorio.md) | `/advogado/escritorio/vinculo/convite-de-escritorio` | escritorio |
| `office_link` | [Vínculo com escritório](../04-telas/escritorio/vinculo/vinculo-com-escritorio.md) | `/advogado/escritorio/vinculo/vinculo-com-escritorio` | escritorio |
| `office_rejected` | [Convite recusado](../04-telas/escritorio/vinculo/convite-recusado.md) | `/advogado/escritorio/vinculo/convite-recusado` | escritorio |
| `student_checkout` | [Checkout do Plano Estudante](../04-telas/estudante/assinatura/checkout-do-plano-estudante.md) | `/{perfil}/estudante/assinatura/checkout-do-plano-estudante` | estudante |
| `student_complete` | [Contratação concluída](../04-telas/estudante/assinatura/contratacao-concluida.md) | `/{perfil}/estudante/assinatura/contratacao-concluida` | estudante |
| `student_history` | [Histórico do Plano Estudante](../04-telas/estudante/assinatura/historico-do-plano-estudante.md) | `/{perfil}/estudante/assinatura/historico-do-plano-estudante` | estudante |
| `student_plan` | [Planos Estudante](../04-telas/estudante/assinatura/planos-estudante.md) | `/{perfil}/estudante/assinatura/planos-estudante` | estudante |
| `student_subscription` | [Minha assinatura](../04-telas/estudante/assinatura/minha-assinatura.md) | `/{perfil}/estudante/assinatura/minha-assinatura` | estudante |
| `course_external` | [Acessar na The Members](../04-telas/estudante/cursos/acessar-na-the-members.md) | `/{perfil}/estudante/cursos/acessar-na-the-members` | estudante |
| `student_catalog` | [Catálogo de cursos](../04-telas/estudante/cursos/catalogo-de-cursos.md) | `/{perfil}/estudante/cursos/catalogo-de-cursos` | estudante |
| `student_course` | [Módulos do curso](../04-telas/estudante/cursos/modulos-do-curso.md) | `/{perfil}/estudante/cursos/modulos-do-curso` | estudante |
| `student_courses` | [Meus cursos](../04-telas/estudante/cursos/meus-cursos.md) | `/{perfil}/estudante/cursos/meus-cursos` | estudante |
| `student_academic` | [Dados acadêmicos](../04-telas/estudante/dados/dados-academicos.md) | `/{perfil}/estudante/dados/dados-academicos` | estudante |
| `student_access` | [Aviso de acesso restrito](../04-telas/estudante/inicio/aviso-de-acesso-restrito.md) | `/{perfil}/estudante/inicio/aviso-de-acesso-restrito` | estudante |
| `student_home` | [Home Estudante](../04-telas/estudante/inicio/home-estudante.md) | `/{perfil}/estudante/home` | estudante |
| `ia_history` | [Histórico de pesquisas](../04-telas/ia-juridica/biblioteca/historico.md) | `/advogado/ia-juridica/biblioteca/historico` | ia-juridica |
| `ia_saved` | [Julgados salvos](../04-telas/ia-juridica/biblioteca/julgados-salvos.md) | `/advogado/ia-juridica/biblioteca/julgados-salvos` | ia-juridica |
| `ia_credits` | [Meus créditos](../04-telas/ia-juridica/consumo/meus-creditos.md) | `/advogado/ia-juridica/consumo/meus-creditos` | ia-juridica |
| `ia_limit` | [Limite atingido](../04-telas/ia-juridica/consumo/limite-atingido.md) | `/advogado/ia-juridica/consumo/limite-atingido` | ia-juridica |
| `ia_empty` | [Nenhum resultado na base](../04-telas/ia-juridica/pesquisa/sem-resultados.md) | `/advogado/ia-juridica/pesquisa/sem-resultados` | ia-juridica |
| `ia_home` | [O que você quer descobrir?](../04-telas/ia-juridica/pesquisa/nova-pesquisa.md) | `/advogado/ia-juridica` | ia-juridica |
| `ia_read_1` | [Leitura do julgado](../04-telas/ia-juridica/pesquisa/leitura-julgado.md) | `/advogado/ia-juridica/julgado/:id` | ia-juridica |
| `ia_results` | [Resultados da pesquisa](../04-telas/ia-juridica/pesquisa/resultados.md) | `/advogado/ia-juridica/pesquisa/resultados` | ia-juridica |

`ia_read_2` utiliza a mesma rota/documento de `ia_read_1`, variando o identificador do julgado.


## Onboarding (novas telas)

| ID | Tela | Rota | Área |
|---|---|---|---|
| `client_onboarding_location` | [Localização](../04-telas/cliente/onboarding/localizacao.md) | `/cliente/onboarding/localizacao` | cliente |
| `client_contact_preferences` | [Preferências de contato (opcional)](../04-telas/cliente/onboarding/preferencias-de-contato-opcional.md) | `/cliente/onboarding/preferencias-de-contato-opcional` | cliente |
| `client_onboarding_complete` | [Onboarding concluído](../04-telas/cliente/onboarding/onboarding-concluido.md) | `/cliente/onboarding/onboarding-concluido` | cliente |
| `lawyer_academic` | [Dados acadêmicos](../04-telas/advogado/onboarding/dados-academicos.md) | `/advogado/onboarding/dados-academicos` | advogado |
| `lawyer_professional` | [Dados profissionais](../04-telas/advogado/onboarding/dados-profissionais.md) | `/advogado/onboarding/dados-profissionais` | advogado |
| `lawyer_oab` | [Dados da OAB](../04-telas/advogado/onboarding/dados-da-oab.md) | `/advogado/onboarding/dados-da-oab` | advogado |
| `lawyer_areas` | [Áreas de atuação](../04-telas/advogado/onboarding/areas-de-atuacao.md) | `/advogado/onboarding/areas-de-atuacao` | advogado |
| `lawyer_public` | [Perfil profissional](../04-telas/advogado/onboarding/perfil-profissional.md) | `/advogado/onboarding/perfil-profissional` | advogado |
| `lawyer_availability` | [Disponibilidade inicial](../04-telas/advogado/onboarding/disponibilidade-inicial.md) | `/advogado/onboarding/disponibilidade-inicial` | advogado |
| `office_intent` | [Escolha de escritório (opcional)](../04-telas/advogado/onboarding/escolha-de-escritorio-opcional.md) | `/advogado/onboarding/escolha-de-escritorio-opcional` | advogado |
| `lawyer_review` | [Revisão profissional](../04-telas/advogado/onboarding/revisao-profissional.md) | `/advogado/onboarding/revisao-profissional` | advogado |
| `client_location_manual` | [Informe sua localização](../04-telas/cliente/onboarding/informe-sua-localizacao.md) | `/cliente/onboarding/informe-sua-localizacao` | cliente |
| `client_location_confirm` | [Confirme sua localização](../04-telas/cliente/onboarding/confirme-sua-localizacao.md) | `/cliente/onboarding/confirme-sua-localizacao` | cliente |
| `client_location_unavailable` | [Localização indisponível](../04-telas/cliente/onboarding/localizacao-indisponivel.md) | `/cliente/onboarding/localizacao-indisponivel` | cliente |
| `lawyer_onboarding_complete` | [Cadastro profissional concluído](../04-telas/advogado/onboarding/cadastro-profissional-concluido.md) | `/advogado/onboarding/cadastro-profissional-concluido` | advogado |
