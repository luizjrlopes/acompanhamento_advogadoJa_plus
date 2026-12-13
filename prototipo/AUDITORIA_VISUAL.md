# Auditoria visual e estrutural — Projeto 16

Data da execução: 11/12/2026 (America/Sao_Paulo).

## Escopo e resultado

A solicitação foi direcionada às telas adicionadas. O inventário vigente tem **130 telas e 344 estados**; 24 telas já constavam do registro anterior e **106 telas / 309 estados foram acrescentados à matriz**. Há 108 roteiros, 6 componentes compartilhados e 17 assets. A auditoria preserva o contrato de oito blocos, identificadores, identidade visual e os dois motores independentes.

A matriz contém 344 × 8 = **2.752 combinações** (320, 360, 390, 540, 720, 1024, 1280 px e largura disponível). `V` significa que a combinação foi aberta e observada, inclusive quando foi encontrado um problema; `C` indica comparação visual antes/depois documentada; `—` não foi percorrido. O registro visual atual é amostral e **não homologa o conjunto completo**. A combinação `adaptar` ainda não foi amostrada. Alturas e interações também não foram percorridas integralmente.

Nas novas telas, os estados sem marcação permanecem explicitamente pendentes. Os registros com `V`/`C` são inspeções manuais da versão que constava no navegador. A mudança recém-aplicada ao valor padrão do ícone do header requer nova confirmação visual no HTML regenerado.

## Referências normativas consultadas

Foram lidos os contratos de `docs/01_Contrato_Canonico.md`, `03_Padrao_Visual_e_Design_System.md`, `04_Macro_Layout_e_Componentes.md`, `05_Motor_de_Telas.md`, `06_Motor_do_Visualizador.md`, `07_Padrao_de_Construcao_de_Telas.md`, `08_Interacoes_Servicos_e_Navegacao.md`, `09_Responsividade.md`, `10_Auditoria_e_Prevencao_de_Regressoes.md`, `11_Decisoes_de_Arquitetura.md` e `12_Processo_de_Exportacao.md`. O registro de auditoria segue uma linha por estado e viewport. A matriz atual usa as sete larguras explícitas e largura disponível (`adaptar`), totalizando 2.752 combinações.

Inventário estrutural atualizado: 130 telas, 344 estados, 108 roteiros, 6 componentes declarados e 17 assets. A matriz lista os oito viewports solicitados por estado. `V` indica que a combinação foi aberta e observada; `C` indica comparação visual antes/depois registrada; `—` significa não percorrida. A observação não certifica todas as interações ou conteúdos.

Não foi executada uma varredura exaustiva de 344 × 8 combinações, nem navegação de todos os estados/interações. Portanto, esta entrega não declara homologação visual integral.

As larguras foram escolhidas no seletor do visualizador, que controla o viewport lógico do iframe. A escala externa ficou em “Ajustar à área” nas amostras; a revisão sistemática também em escala 100% e a comparação entre execução modular e HTML offline não foram executadas.

Inventário estrutural recalculado dos JSONs modulares: 130 telas, 344 estados, 108 roteiros, 6 componentes e 17 assets. A matriz preserva as marcas históricas disponíveis e acrescenta as telas adicionadas; não converte combinações sem evidência em aprovadas. As larguras lógicas do iframe são independentes da escala externa do visualizador. Medidas derivadas de capturas foram interpretadas na resolução de origem; dimensões fixas foram mantidas quando faziam parte da composição visual aprovada.

## Matriz por tela, estado e largura

| Tela | Estado | 320 | 360 | 390 | 540 | 720 | 1024 | 1280 | adaptar |
|---|---|---|---|---|---|---|---|---|---|
| academic_edit | Advogado · Dados acadêmicos · estado 0 | — | — | — | — | — | — | — | — |
| accepted | Advogado · Aceitar solicitação · estado 0 | — | — | — | — | — | — | — | — |
| availability_ok | Advogado · Atendimento presencial · estado 0 | — | — | — | — | — | — | — | — |
| close_lawyer | Advogado · Encerrar atendimento · estado 0 | — | — | — | — | — | — | — | — |
| closed_lawyer | Advogado · Encerrar atendimento · estado 0 | — | — | — | — | — | — | — | — |
| consents_saved | Advogado · Consentimentos · estado 0 | — | — | — | — | — | — | — | — |
| contact_external | Advogado · Aceitar solicitação · estado 0 | — | — | — | — | — | — | — | — |
| home_empty | Advogado · Nenhuma solicitação · estado 0 | — | — | — | — | — | — | — | — |
| law_support | Advogado · Meus chamados · estado 0 | — | — | — | — | — | — | — | — |
| lawyer_aceitar_contato | Aceitar contato | — | — | — | — | — | — | — | — |
| lawyer_agenda_semanal | Agenda semanal | — | — | — | — | — | — | — | — |
| lawyer_agenda_semanal | Advogado · Agenda semanal · estado 1 | — | — | — | — | — | — | — | — |
| lawyer_analise_da_solicitacao | Análise da solicitação | — | — | — | — | — | — | — | — |
| lawyer_assinatura | Assinatura | — | — | — | — | — | — | — | — |
| lawyer_atendimentos | Atendimentos | — | — | — | — | — | — | — | — |
| lawyer_configuracoes | Configurações | — | — | — | — | — | — | — | — |
| lawyer_consentimentos | Consentimentos | — | — | — | — | — | — | — | — |
| lawyer_contato_liberado | Contato liberado | — | — | — | — | — | — | — | — |
| lawyer_disponibilidade | Disponibilidade | — | — | — | — | — | — | — | — |
| lawyer_historico_de_assinatura | Histórico de assinatura | — | — | — | — | — | — | — | — |
| lawyer_home | OAB validada · Online | — | — | V | — | — | — | — | — |
| lawyer_home | OAB validada · Offline | — | — | V | — | — | — | — | — |
| lawyer_home | OAB pendente · Acesso restrito | — | — | — | — | — | — | — | — |
| lawyer_home | Sem notificações não lidas | — | — | — | — | — | — | — | — |
| lawyer_meu_perfil | Meu perfil | — | — | — | — | — | — | — | — |
| lawyer_onboarding_complete | Advogado · Criar escritório · estado 0 | — | — | — | — | — | — | — | — |
| lawyer_pagamento | Pagamento | — | — | — | — | — | — | — | — |
| lawyer_preferencias_de_atendimento | Preferências de atendimento | — | — | — | — | — | — | — | — |
| lawyer_professional | Inicial | — | — | — | — | — | — | — | — |
| lawyer_recusar_solicitacao | Recusar solicitação | — | — | — | — | — | — | — | — |
| lawyer_review | Advogado · Criar escritório · estado 0 | — | — | C | — | — | — | — | — |
| lawyer_solicitacoes_recebidas | Solicitações recebidas | — | — | — | — | — | — | — | — |
| lawyer_termos_e_privacidade | Termos e privacidade | — | — | — | — | — | — | — | — |
| lawyer_validacao_da_oab | Validação da OAB | — | — | V | — | — | — | — | — |
| no_attend | Advogado · Lista vazia · estado 0 | — | — | — | — | — | — | — | — |
| oab_fix | Advogado · Corrigir documentação · estado 0 | — | — | — | — | — | — | — | — |
| oab_ok | Advogado · OAB validada · estado 0 | — | — | — | — | — | — | — | — |
| oab_review | Advogado · Corrigir documentação · estado 0 | — | — | — | — | — | — | — | — |
| office_create_onboarding | Advogado · Criar escritório · estado 0 | — | — | — | — | — | — | — | — |
| office_intent | Advogado · Criar escritório · estado 0 | — | — | — | — | — | — | — | — |
| ongoing | Advogado · Em andamento · estado 0 | — | — | — | — | — | — | — | — |
| professional_edit | Advogado · Dados profissionais · estado 0 | — | — | — | — | — | — | — | — |
| profile_ok | Advogado · Dados profissionais · estado 0 | — | — | — | — | — | — | — | — |
| radius | Advogado · Atendimento presencial · estado 0 | — | — | — | — | — | — | — | — |
| refused | Advogado · Recusar solicitação · estado 0 | — | — | — | — | — | — | — | — |
| requests_accepted | Advogado · Aceitas · estado 0 | — | — | — | — | — | — | — | — |
| requests_refused | Advogado · Recusadas · estado 0 | — | — | — | — | — | — | — | — |
| call_confirm | Cliente · Ligação · estado 0 | — | — | V | — | — | — | — | — |
| cancel_confirm | Cliente · Cancelar solicitação · estado 0 | — | — | V | — | — | — | — | — |
| client_contact_preferences | Inicial | V | — | C | — | — | — | — | — |
| client_contacts | Contatos liberados · Coleção integrada · 3 contatos aceitos | — | — | V | — | — | — | — | — |
| client_contacts | Contatos liberados · 2 contatos liberados | — | — | — | — | — | — | — | — |
| client_contacts | Contatos liberados · Nenhum contato | — | — | — | — | — | — | — | — |
| client_contacts | Contatos liberados · Menu aberto | — | — | — | — | — | — | — | — |
| client_home | Inicial | C | — | C | C | — | C | — | — |
| client_home | Sem plano | — | — | — | — | — | — | — | — |
| client_home | Pagamento pendente | — | — | — | — | — | — | — | — |
| client_home | Plano ativo | — | — | — | — | — | — | — | — |
| client_home | Plano vencido | — | — | — | — | — | — | — | — |
| client_location_confirm | Inicial | — | — | — | — | — | — | — | — |
| client_location_manual | Inicial | — | — | — | — | — | — | — | — |
| client_location_unavailable | Inicial | — | — | — | — | — | — | — | — |
| client_onboarding_complete | Inicial | — | — | — | — | — | — | — | — |
| client_onboarding_location | Inicial | — | — | — | — | — | — | — | — |
| client_profile | Meu perfil | — | — | — | — | — | — | — | — |
| client_profile | Meu perfil · Menu aberto | — | — | — | — | — | — | — | — |
| client_request_detail | Detalhe da solicitação · Pendente | — | — | V | — | — | — | — | — |
| client_request_detail | Detalhe da solicitação · Aceita | — | — | — | — | — | — | — | — |
| client_request_detail | Detalhe da solicitação · Recusada | — | — | — | — | — | — | — | — |
| client_request_detail | Detalhe da solicitação · Cancelada | — | — | — | — | — | — | — | — |
| client_request_detail | Detalhe da solicitação · Encerrada | — | — | — | — | — | — | — | — |
| client_request_detail | Detalhe da solicitação · Avaliada | — | — | — | — | — | — | — | — |
| client_request_detail | Detalhe da solicitação · Sem seleção | — | — | — | — | — | — | — | — |
| client_requests | Minhas solicitações · Coleção integrada · 6 registros | C | — | V | — | — | — | V | — |
| client_requests | Minhas solicitações · 4 solicitações | — | — | — | — | — | — | — | — |
| client_requests | Minhas solicitações · Lista vazia | — | — | — | — | — | — | — | — |
| client_requests | Minhas solicitações · Menu aberto | — | — | — | — | — | — | — | — |
| client_settings | Configurações | — | — | — | — | — | — | — | — |
| client_settings | Configurações · Menu aberto | — | — | — | — | — | — | — | — |
| contact_confirm | Cliente · Buscar profissional · estado 0 | — | — | V | — | — | — | — | — |
| delete_confirm | Cliente · Excluir conta · estado 0 | — | — | — | — | — | — | — | — |
| delete_done | Cliente · Excluir conta · estado 0 | — | — | — | — | — | — | — | — |
| experience_review | Avaliar experiência · Solicitação encerrada · exemplo | — | — | V | — | — | — | — | — |
| external_contact_notice | Aviso antes do WhatsApp · Solicitação aceita · exemplo | — | — | V | — | — | — | — | — |
| external_return | Cliente · Ligação · estado 0 | — | — | V | — | — | — | — | — |
| map_empty | Cliente · Nenhum resultado · estado 0 | — | — | V | — | — | — | — | — |
| professional_profile | Perfil público do profissional · Não solicitado | — | — | V | — | — | — | — | — |
| professional_profile | Perfil público do profissional · Pendente | — | — | — | — | — | — | — | — |
| professional_profile | Perfil público do profissional · Aceita | — | — | — | — | — | — | — | — |
| professional_profile | Perfil público do profissional · Recusada | — | — | — | — | — | — | — | — |
| professional_profile | Perfil público do profissional · Cancelada | — | — | — | — | — | — | — | — |
| professional_profile | Perfil público do profissional · Encerrada | — | — | — | — | — | — | — | — |
| professional_profile | Perfil público do profissional · Avaliada | — | — | — | — | — | — | — | — |
| profile_edit | Cliente · Editar perfil · estado 0 | — | — | — | — | — | — | — | — |
| profile_saved | Cliente · Editar perfil · estado 0 | — | — | — | — | — | — | — | — |
| request_close | Encerrar solicitação · Solicitação aceita · exemplo | — | — | V | — | — | — | — | — |
| settings_saved | Cliente · Preferências salvas · estado 0 | — | — | — | — | — | — | — | — |
| account_type | Inicial | — | — | — | — | — | — | — | — |
| client_support | Suporte | — | — | — | — | — | — | — | — |
| client_support | Suporte | — | — | — | — | — | — | — | — |
| consents | Inicial | — | — | — | — | — | — | — | — |
| exit_confirm | Cliente · Encerrar sessão · estado 0 | — | — | — | — | — | — | — | — |
| exit_confirm | Advogado · Encerrar sessão · estado 0 | — | — | — | — | — | — | — | — |
| identification | Inicial | — | — | — | — | V | — | — | — |
| legal_document | Documento legal · Termos de uso | — | — | — | — | — | — | — | — |
| legal_document | Documento legal · Política de privacidade | — | — | — | — | — | — | — | — |
| legal_document | Termos de uso | — | — | — | — | — | — | — | — |
| legal_document | Política de privacidade | — | — | — | — | — | — | — | — |
| login | Inicial | C | — | C | — | — | — | — | — |
| login | Credenciais válidas · e-mail não confirmado | — | — | — | — | — | — | — | — |
| login | Reenvio simulado · sucesso e intervalo | — | — | — | — | — | — | — | — |
| login | Intervalo concluído · novo pedido disponível | — | — | — | — | — | — | — | — |
| login | Reenvio simulado · falha e intervalo | — | — | — | — | — | — | — | — |
| notifications | Notificações · Com notificações | — | — | — | — | — | — | — | — |
| notifications | Notificações · Nenhuma notificação | — | — | — | — | — | — | — | — |
| notifications | Notificações | — | — | — | — | — | — | — | — |
| password_recovery | Inicial | — | — | — | — | — | — | — | — |
| password_reset | Inicial | — | — | — | — | — | — | — | — |
| plans | Cliente · Disponíveis | — | — | V | — | — | — | — | — |
| plans | Cliente · Meus planos · vazio | — | — | — | — | — | — | — | — |
| plans | Cliente · Adicionais | — | — | — | — | — | — | — | — |
| plans | Cliente · Histórico · vazio | — | — | — | — | — | — | — | — |
| plans | Cliente · Comparação de planos | — | — | — | — | — | — | — | — |
| plans | Cliente · Detalhes · Cliente Essencial | — | — | — | — | — | — | — | — |
| plans | Cliente · Contratação simulada · Cliente Essencial | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · registro simulado · Cliente Essencial | — | — | — | — | — | — | — | — |
| plans | Cliente · Gerenciar plano · Cliente Essencial | — | — | — | — | — | — | — | — |
| plans | Cliente · Confirmar cancelamento · Cliente Essencial | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · cancelado · Cliente Essencial | — | — | — | — | — | — | — | — |
| plans | Cliente · Histórico · registro simulado · Cliente Essencial | — | — | — | — | — | — | — | — |
| plans | Cliente · Detalhes · Cliente Plus | — | — | — | — | — | — | — | — |
| plans | Cliente · Contratação simulada · Cliente Plus | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · registro simulado · Cliente Plus | — | — | — | — | — | — | — | — |
| plans | Cliente · Gerenciar plano · Cliente Plus | — | — | — | — | — | — | — | — |
| plans | Cliente · Confirmar cancelamento · Cliente Plus | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · cancelado · Cliente Plus | — | — | — | — | — | — | — | — |
| plans | Cliente · Histórico · registro simulado · Cliente Plus | — | — | — | — | — | — | — | — |
| plans | Cliente · Detalhes · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Cliente · Contratação simulada · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · registro simulado · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Cliente · Gerenciar plano · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Cliente · Confirmar cancelamento · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · cancelado · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Cliente · Histórico · registro simulado · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · validação simulada · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Cliente · Detalhes · Documentos básicos | — | — | — | — | — | — | — | — |
| plans | Cliente · Contratação simulada · Documentos básicos | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · registro simulado · Documentos básicos | — | — | — | — | — | — | — | — |
| plans | Cliente · Gerenciar plano · Documentos básicos | — | — | — | — | — | — | — | — |
| plans | Cliente · Confirmar cancelamento · Documentos básicos | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · cancelado · Documentos básicos | — | — | — | — | — | — | — | — |
| plans | Cliente · Histórico · registro simulado · Documentos básicos | — | — | — | — | — | — | — | — |
| plans | Cliente · Detalhes · IA informativa | — | — | — | — | — | — | — | — |
| plans | Cliente · Contratação simulada · IA informativa | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · registro simulado · IA informativa | — | — | — | — | — | — | — | — |
| plans | Cliente · Gerenciar plano · IA informativa | — | — | — | — | — | — | — | — |
| plans | Cliente · Confirmar cancelamento · IA informativa | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · cancelado · IA informativa | — | — | — | — | — | — | — | — |
| plans | Cliente · Histórico · registro simulado · IA informativa | — | — | — | — | — | — | — | — |
| plans | Cliente · Detalhes · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Cliente · Contratação simulada · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · registro simulado · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Cliente · Gerenciar plano · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Cliente · Confirmar cancelamento · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Cliente · Meus planos · cancelado · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Cliente · Histórico · registro simulado · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Advogado · Disponíveis | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · vazio | — | — | — | — | — | — | — | — |
| plans | Advogado · Adicionais | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · vazio | — | — | — | — | — | — | — | — |
| plans | Advogado · Comparação de planos | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Advogado Essencial | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Advogado Essencial | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Advogado Essencial | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Advogado Essencial | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Advogado Essencial | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Advogado Essencial | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Advogado Essencial | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Ouro / Executivo | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Ouro / Executivo | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Ouro / Executivo | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Ouro / Executivo | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Ouro / Executivo | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Ouro / Executivo | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Ouro / Executivo | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Advogado Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Advogado Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Advogado Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Advogado Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Advogado Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Advogado Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Advogado Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Ouro / Sociedade | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Ouro / Sociedade | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Ouro / Sociedade | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Ouro / Sociedade | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Ouro / Sociedade | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Ouro / Sociedade | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Ouro / Sociedade | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Sociedade Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Sociedade Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Sociedade Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Sociedade Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Sociedade Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Sociedade Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Sociedade Plus | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · validação simulada · Plano Estudante | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Créditos de inteligência artificial | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Créditos de inteligência artificial | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Créditos de inteligência artificial | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Créditos de inteligência artificial | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Créditos de inteligência artificial | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Créditos de inteligência artificial | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Créditos de inteligência artificial | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Pesquisa de jurisprudências | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Pesquisa de jurisprudências | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Pesquisa de jurisprudências | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Pesquisa de jurisprudências | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Pesquisa de jurisprudências | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Pesquisa de jurisprudências | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Pesquisa de jurisprudências | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Documentos e contratos | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Documentos e contratos | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Documentos e contratos | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Documentos e contratos | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Documentos e contratos | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Documentos e contratos | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Documentos e contratos | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Biblioteca jurídica premium | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Biblioteca jurídica premium | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Biblioteca jurídica premium | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Biblioteca jurídica premium | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Biblioteca jurídica premium | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Biblioteca jurídica premium | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Biblioteca jurídica premium | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Cursos especializados | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Advogados adicionais | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Advogados adicionais | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Advogados adicionais | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Advogados adicionais | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Advogados adicionais | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Advogados adicionais | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Advogados adicionais | — | — | — | — | — | — | — | — |
| plans | Advogado · Detalhes · Benefícios e seguros | — | — | — | — | — | — | — | — |
| plans | Advogado · Contratação simulada · Benefícios e seguros | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · registro simulado · Benefícios e seguros | — | — | — | — | — | — | — | — |
| plans | Advogado · Gerenciar plano · Benefícios e seguros | — | — | — | — | — | — | — | — |
| plans | Advogado · Confirmar cancelamento · Benefícios e seguros | — | — | — | — | — | — | — | — |
| plans | Advogado · Meus planos · cancelado · Benefícios e seguros | — | — | — | — | — | — | — | — |
| plans | Advogado · Histórico · registro simulado · Benefícios e seguros | — | — | — | — | — | — | — | — |
| registration_complete | Inicial | — | — | — | — | — | — | — | — |
| registration_legal_document | Cliente · Política de privacidade · estado 0 | — | — | V | — | — | — | — | — |
| registration_review | Inicial | — | — | C | — | — | — | — | — |
| splash | Inicial | — | — | V | — | — | — | — | — |
| support_contact | Falar com o suporte | — | — | — | — | — | — | — | — |
| support_contact | Falar com o suporte | — | — | — | — | — | — | — | — |
| support_help | Central de ajuda | — | — | — | — | — | — | — | — |
| support_help | Central de ajuda | — | — | — | — | — | — | — | — |
| support_tickets | Meus chamados · Chamados de exemplo | — | — | — | — | — | — | — | — |
| support_tickets | Meus chamados · Nenhum chamado | — | — | — | — | — | — | — | — |
| support_tickets | Meus chamados · Chamado encerrado | — | — | — | — | — | — | — | — |
| support_tickets | Meus chamados | — | — | — | — | — | — | — | — |
| ticket_detail | Cliente · Protocolo SUP-1042 · estado 0 | — | — | — | — | — | — | — | — |
| ticket_detail | Advogado · Meus chamados · estado 0 | — | — | — | — | — | — | — | — |
| ticket_sent | Cliente · Chamado enviado · estado 0 | — | — | — | — | — | — | — | — |
| ticket_sent | Advogado · Suporte · estado 0 | — | — | — | — | — | — | — | — |
| welcome | Inicial | — | — | V | — | — | — | — | — |
| distribution_saved | Advogado · Distribuição interna · estado 0 | — | — | — | — | — | — | — | — |
| office_adicionar_advogado | Adicionar advogado | — | — | — | — | — | — | — | — |
| office_create | Área profissional · Criar escritório | — | — | — | — | — | — | — | — |
| office_created | Advogado · Criar escritório · estado 0 | — | — | — | — | — | — | — | — |
| office_data | Dados do escritório | — | — | — | — | — | — | — | — |
| office_data | Dados do escritório · menu aberto | — | — | — | — | — | — | — | — |
| office_distribuicao_interna | Distribuição interna | — | — | — | — | — | — | — | — |
| office_edit | Advogado · Editar escritório · estado 0 | — | — | — | — | — | — | — | — |
| office_equipe_juridica | Equipe jurídica | — | — | V | — | — | — | — | — |
| office_home | Sem escritório | — | — | — | — | — | — | — | — |
| office_home | Convite pendente | — | — | — | — | — | — | — | — |
| office_home | Vínculo ativo | — | — | — | — | — | — | — | — |
| office_home | Vínculo suspenso | — | — | — | — | — | — | — | — |
| office_home | Escritório · apresentação alternativa | — | — | — | — | — | — | — | — |
| office_invitation | Convite de escritório | — | — | — | — | — | — | — | — |
| office_invited | Advogado · Equipe jurídica · estado 0 | — | — | — | — | — | — | — | — |
| office_invites | Convites | — | — | — | — | — | — | — | — |
| office_invites | Convites · menu aberto | — | — | — | — | — | — | — | — |
| office_link | Vínculo com escritório | — | — | — | — | — | — | — | — |
| office_member | Advogado · Dados do integrante · estado 0 | — | — | — | — | — | — | — | — |
| office_overview_distribution | Distribuição interna | — | — | — | — | — | — | — | — |
| office_overview_distribution | Distribuição interna · menu aberto | — | — | — | — | — | — | — | — |
| office_overview_team | Equipe jurídica | — | — | — | — | — | — | — | — |
| office_overview_team | Equipe jurídica · menu aberto | — | — | — | — | — | — | — | — |
| office_rejected | Advogado · Recusar convite · estado 0 | — | — | — | — | — | — | — | — |
| office_saved | Advogado · Editar escritório · estado 0 | — | — | — | — | — | — | — | — |
| office_team_full | Advogado · Integrantes · estado 0 | — | — | — | — | — | — | — | — |
| course_external | Cliente · Início e catálogo · estado 0 | — | — | — | — | — | — | — | — |
| course_external | Advogado · Início e catálogo · estado 0 | — | — | — | — | — | — | — | — |
| student_academic | Documentação não enviada | — | — | — | — | — | — | — | — |
| student_academic | Em análise | — | — | — | — | — | — | — | — |
| student_academic | Documentação recusada | — | — | — | — | — | — | — | — |
| student_academic | Documentação aprovada | — | — | — | — | — | — | — | — |
| student_access | Aviso de acesso restrito | — | — | — | — | — | — | — | — |
| student_catalog | Catálogo · Sem plano | — | — | — | — | — | — | — | — |
| student_catalog | Catálogo · Plano ativo | — | — | — | — | — | — | — | — |
| student_checkout | Revisão da contratação | — | — | — | — | — | — | — | — |
| student_checkout | Pagamento pendente | — | — | — | — | — | — | — | — |
| student_complete | Plano ativo · Confirmação | — | — | — | — | — | — | — | — |
| student_course | Sem plano · Lista visível, conteúdo protegido | — | — | — | — | — | — | — | — |
| student_course | Plano ativo · Curso autorizado | — | — | — | — | — | — | — | — |
| student_courses | Plano ativo · Cursos autorizados | — | — | — | — | — | — | — | — |
| student_courses | Plano ativo · Nenhum curso liberado | — | — | — | — | — | — | — | — |
| student_courses | Sem plano · Acesso restrito | — | — | — | — | — | — | — | — |
| student_history | Histórico vazio | — | — | — | — | — | — | — | — |
| student_history | Histórico · Exemplo | — | — | — | — | — | — | — | — |
| student_home | Sem plano | — | — | V | — | — | — | — | — |
| student_home | Pagamento pendente | — | — | — | — | — | — | — | — |
| student_home | Plano ativo | — | — | — | — | — | — | — | — |
| student_home | Plano vencido | — | — | — | — | — | — | — | — |
| student_plan | Plano Estudante · Oferta | — | — | — | — | — | — | — | — |
| student_subscription | Sem plano | — | — | — | — | — | — | — | — |
| student_subscription | Pagamento pendente | — | — | — | — | — | — | — | — |
| student_subscription | Plano ativo | — | — | — | — | — | — | — | — |
| student_subscription | Plano vencido | — | — | — | — | — | — | — | — |
| ia_credits | Advogado · Créditos · estado 0 | — | — | — | — | — | — | — | — |
| ia_empty | Advogado · Sem resultados · estado 0 | — | — | — | — | — | — | — | — |
| ia_history | Advogado · Histórico · estado 0 | — | — | — | — | — | — | — | — |
| ia_home | Advogado · Créditos · estado 0 | — | — | V | — | — | — | — | — |
| ia_limit | Advogado · Limite atingido · estado 0 | — | — | — | — | — | — | — | — |
| ia_read_1 | Advogado · Julgados salvos · estado 0 | — | — | — | — | — | — | — | — |
| ia_read_2 | Advogado · REsp 1.937.821/SP · Tema 1113 · estado 0 | — | — | — | — | — | — | — | — |
| ia_results | Advogado · Histórico · estado 0 | — | — | — | — | — | — | — | — |
| ia_saved | Advogado · Julgados salvos · estado 0 | — | — | — | — | — | — | — | — |

## Achados, origem e ação

| ID | Tela/escopo | Origem | Evidência e ação | Situação |
|---|---|---|---|---|
| A01 | Login — cinco estruturas de estado | Estilo / contrato JSON | O link “Esqueci minha senha” era inline; margens verticais declaradas não criavam o espaçamento esperado antes de “Entrar”. `style_20.block = true` aplicado nas cinco estruturas. | Corrigido e comparado visualmente em 320 e 390 px. |
| A02 | `client_home` — filtros | Contrato JSON / estilo | Larguras capturadas comprimiam chips; largura fixa substituída por grade responsiva e rótulos sem quebra. | Corrigido nas amostras indicadas; composição desktop ampla continua em A08. |
| A03 | `client_contact_preferences` | Contrato JSON / estilo | Largura de 57 px no botão “E-mail” não acomodava texto, padding e borda; largura fixa removida. | Corrigido e comparado em 320 e 390 px. |
| A04 | `lawyer_review` | Contrato JSON / estilo | Status inline ignorava a separação vertical; larguras capturadas comprimiam a ação. | Corrigido nas amostras indicadas. |
| A05 | `registration_review` | Estilo e dados de prévia | “Editar” tinha largura menor que o conteúdo. Traços nos campos representam dados de prévia ausentes e foram preservados. | Ação corrigida; conteúdo de dados ainda precisa de confirmação. |
| A06 | `registration_legal_document` | Dados/conteúdo ausentes | A tela antes exibia apenas o header. O corpo agora usa as minutas fornecidas, com complementos para Cliente e Advogado, e oferece retorno à seleção. | Preenchido e testado no protótipo. A versão jurídica oficial ainda depende de aprovação. |
| A07 | `welcome` | Macro layout / rolagem | Inspeção em 390 px identificou rolagem aninhada na composição do hero/CTA. | Aberto para comparar alturas e determinar a região responsável antes de alterar. |
| A08 | Desktop/tablet — inclusive `client_home` e conteúdo de formulários | Macro layout / contrato JSON | Amostra em 1280 px mantém conteúdo de `client_requests` e filtros/cards muito largos; falta decisão de largura máxima e composição desktop. | Aberto; requer decisão de design para não inventar breakpoint ou limite visual. |
| A09 | Tela legal | Dados/asset ausente | O vazio no corpo decorre da ausência de conteúdo declarado no JSON, não de falha de renderização. | Vinculado a A06. |
| A10 | `client_requests` — filtros/status | Contrato JSON / precedência responsiva | Em 320 px, três colunas e quebra dentro de palavras faziam chips e identificadores ficarem ilegíveis. A regra responsiva posterior sobrescrevia a regra anterior. Aplicada grade de duas colunas até 359 px, `nowrap` aos chips e identificadores. | Correção observada em 320, 390 e 1280 px; em 1280 px a largura excessiva dos cards continua em A08. |
| A11 | `header` compartilhado — 55 instâncias | Componente compartilhado / motor de telas | `notificationIcon` é parâmetro opcional; sem ele, a imagem do sino não carrega e o botão fica como quadrado vazio. Adicionado fallback declarativo na referência do componente e suporte a `default` no resolvedor, preservando override explícito. | Fallback implementado e HTML regenerado; botão de notificações apareceu na árvore acessível em `ia_home` a 390 px. Captura indisponível, então desenho do sino segue sem confirmação visual. |
| A12 | `ia_home` — ação “Histórico” | Estilo / contrato JSON | Largura capturada permitia quebra do chevron para outra linha. Ação parametrizada para uma linha. | Corrigido e observado em 390 px. |
| A13 | `lawyer_validacao_da_oab` — “Voltar” | Estilo / contrato JSON | Largura fixa inferior ao texto quebrava o ícone e o rótulo. Ajustada para largura intrínseca, sem quebra e sem encolhimento. | Corrigido e observado em 390 px. |
| A14 | `experience_review` | Macro layout / estilo | Foi observada possível rolagem aninhada no formulário/área de revisão. | Aberto; requer inspeção com viewport e altura controlados para identificar a região correta. |

A regra de dimensões aplicada considera a resolução lógica de origem da captura: tamanho fixo permanece quando corresponde à composição aprovada; quando o elemento depende do espaço disponível, a regra é responsiva. Nenhum limite desktop ou conteúdo de negócio foi inventado.

## Alterações e arquivos

Fontes alteradas nesta continuação:
- `componentes/header.json` e `motores/motor_tela.js`: fallback de ícone opcional no componente compartilhado, mantendo overrides.
- `docs/01_Contrato_Canonico.md`: documentação do fallback declarativo `default`.
- `telas/advogado/lawyer_validacao_da_oab.json`, `telas/cliente/client_requests.json`, `telas/cliente/contact_confirm.json`, `telas/cliente/map_empty.json`, `telas/cliente/request_close.json`, `telas/ia_juridica/ia_home.json`: correções locais registradas nos achados e histórico.
- `AUDITORIA_VISUAL.md`, `testes/VALIDACAO.md`: matriz atualizada e resultados com limites de cobertura explícitos.
- `dist/contrato_aplicacao.json` e `dist/Visualizador_Autocontido.html`: saídas regeneradas após mudanças em fontes, pendentes de confirmação visual final do fallback do header.

## Verificações e testes

- `python testes/validar.py`: passou — 130 telas, 108 roteiros, 6 componentes e 17 assets.
- `python docs/gerar_contrato.py`: passou; `dist/contrato_aplicacao.json` regenerado com 130 páginas.
- `python docs/gerar_contrato.py --check --schema`: passou; contrato montado equivalente às fontes e schema válido.
- `node --check motores/motor_tela.js` e `node --check motores/motor_visualizador.js`: passaram.
- `python exportar.py`: passou; `dist/Visualizador_Autocontido.html` regenerado (6.250.837 bytes).
- Na matriz: 344 linhas de estado; 35 combinações têm inspeção/comparação registrada (`V`/`C`), sem representar homologação. Nas 106 telas adicionadas, 19 combinações foram observadas; o restante está `—`.
- CUA: abriu `ia_home` (tela 112/130) no viewport 390 px; árvore acessível mostrou header, botão de notificações, título, campos e ações. O serviço não entregou captura de screenshot, então o ícone não foi confirmado visualmente nesta execução.
- A barra inferior externa e os seletores de tela, jornada, formato e estado permaneceram fora do iframe na inspeção. Interações funcionais e seções colapsáveis não foram testadas exaustivamente; somente a expansão de “Contato” do histórico consta como observada.
- Não foram percorridas todas as 2.752 combinações, nem todas as jornadas, interações, estados, resoluções tablet/desktop ou largura `adaptar`.

## Lacunas e decisões necessárias

1. Percorrer os 2.752 pares tela/estado/largura, inclusive `adaptar`, e testar interações/estados colapsáveis pendentes.
2. Validar e substituir as minutas de leitura legal quando as versões oficiais forem aprovadas.
3. Definir composição tablet/desktop (largura máxima, grids e distribuição de formulários/cards) antes de corrigir A08.
4. Confirmar se os valores vazios em `registration_review` são placeholders intencionais ou dados representativos obrigatórios.
5. Confirmar em execução o fallback do sino na versão autocontida e na modular.
6. Reavaliar rolagem aninhada em `welcome` e `experience_review` com alturas iguais e escala real.
