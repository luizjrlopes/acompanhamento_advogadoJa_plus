# AdvogadoJá Plus — Checklist de implementação V1

## Aplicação no Projeto 19
B00-R estrutural foi escrito e conferido estaticamente. Os itens de teste, build, servidor e homologação abaixo ficam pendentes por determinação expressa do responsável; não executar nesta tarefa. O estado efetivo das jornadas está em planejamento/CHECKLIST_GERAL.md da raiz física. Frontend → Backend → MongoDB é o padrão, com integrações simuladas no Mock.


Companheiro do `PLANO_IMPLEMENTACAO_V1.md`. Todos os itens começam pendentes. Marcar somente com evidência (commit, teste, log ou captura); registrar bloqueio, responsável e próximo passo. Não confundir simulação com integração real.

## Controle de eficiência (recorrente)
- [ ] Ler contexto e seção ativa; consultar decisões por ID.
- [ ] Reutilizar implementação existente e limitar alterações ao escopo.
- [ ] Executar testes proporcionais sem omitir critérios obrigatórios.
- [ ] Atualizar contexto, evidências e projeções afetadas ao encerrar ou interromper o bloco.

## B00 — Fundação
- [ ] Inventariar aplicações, contratos, AGENTS e decisões vigentes
- [ ] Consolidar tokens Main, componentes e shell; validar cinco larguras
- [ ] Configurar contratos, erros, autenticação e autorização
- [ ] Configurar Mongo, índices, seed, health e teste de persistência
- [ ] Configurar Mock HTTP, Google e demais adaptadores sem chamadas reais
- [ ] Executar três aplicações e testar comunicação ponta a ponta
- [ ] Documentar comandos, variáveis e evidências

## J01 — Inicialização e cadastro

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Conta, credenciais, sessão e token de confirmação; unicidade e hash de senha.
- [ ] Mock: E-mail de confirmação e cenários de falha/reenvio. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: J01 sem aceite; testar ambos os perfis, e-mail pendente e reenvio.

### Roteiros ponta a ponta

- [ ] `principal-cad` — Cadastro Cliente
- [ ] `reenvio-confirmacao-sucesso` — Reenvio de confirmação · sucesso
- [ ] `reenvio-confirmacao-falha` — Reenvio de confirmação · falha
- [ ] `A01.01-cad` — Cadastro Advogado

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J02 — Recuperação e redefinição de senha

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Token de recuperação expirável e de uso único; revogação conforme política.
- [ ] Mock: E-mail de recuperação, link simulado e falhas. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Resposta sem revelar existência de conta; testar token inválido/expirado e retorno ao login.

### Roteiros ponta a ponta

- [ ] `recuperacao-senha` — Subjornada — recuperação de senha
- [ ] `C03.01` — Recuperação → redefinição → login

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J03 — Onboarding até Home

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Perfil, localização, preferências e registros legais versionados; conclusão condicionada aos dois aceites.
- [ ] Mock: Google/localização conforme contratos, sucesso, negativa, indisponibilidade. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Localização manual e automática; documentos cliente estados 0 e 1; bloquear conclusão sem ambos os aceites.

### Roteiros ponta a ponta

- [ ] `principal-onb` — Cadastro + localização automática
- [ ] `manual-onb` — Localização manual
- [ ] `negada-onb` — Permissão negada / caminho manual
- [ ] `alterar-onb` — Alterar cidade detectada
- [ ] `C01.04` — Termos de uso
- [ ] `C01.05` — Política de privacidade

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J04 — Jornada principal autenticada — menu completo

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Busca, solicitações, contatos, perfil, planos, suporte, configurações e avaliações; autorização e transições.
- [ ] Mock: Google, pagamentos, e-mail e notificações conforme contratos; sem envio real. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Mapa Leaflet, busca vazia, estados alternativos de solicitação, contato somente autorizado, exclusão conforme decisão.

### Roteiros ponta a ponta

- [ ] `C02.01` — Login com conta existente → Home
- [ ] `C04.01` — Buscar profissional
- [ ] `C04.02` — Nenhum resultado
- [ ] `C05.01` — Lista e detalhe
- [ ] `C05.02` — Lista vazia
- [ ] `C06.01` — Contato já aceito
- [ ] `C06.02` — WhatsApp
- [ ] `C06.03` — Ligação
- [ ] `C06.04` — Sem contatos
- [ ] `C07.01` — Cancelar solicitação
- [ ] `C07.02` — Recusada
- [ ] `C08.01` — Encerrar e avaliar
- [ ] `C09.01` — Editar perfil
- [ ] `C10.01` — Ofertas e assinaturas
- [ ] `C10.02` — Contratar plano
- [ ] `C10.03` — Assinatura ativa e cancelamento
- [ ] `C10.04` — Plano Estudante
- [ ] `C10.05` — Contratação concluída
- [ ] `C12.01` — Preferências
- [ ] `C12.02` — Termos de uso
- [ ] `C12.03` — Política de privacidade
- [ ] `C12.04` — Suporte por e-mail — abertura e confirmação
- [ ] `C12.06` — Central de ajuda
- [ ] `C12.07` — Notificações recebidas
- [ ] `C12.08` — Sem notificações
- [ ] `C12.09` — Preferências salvas
- [ ] `C12.11` — Confirmação de envio ao suporte
- [ ] `C13.01` — Encerrar sessão
- [ ] `C13.02` — Excluir conta

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J05 — Onboarding até Home

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Perfil profissional, intenção de escritório, revisão e aceites versionados; status OAB independente.
- [ ] Mock: Consultas externas previstas, e-mail e notificações simulados. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Documentos advogado estados 2 e 3; dois aceites obrigatórios; primeira Home sem presumir OAB validada.

### Roteiros ponta a ponta

- [ ] `A01.01-onb` — Onboarding profissional
- [ ] `A01.02` — Criar escritório
- [ ] `J05-documento-1` — Termos de uso
- [ ] `J05-documento-2` — Política de privacidade

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J06 — Jornada principal — OAB não validada

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Validação OAB, perfil, agenda, raio, planos e configurações; restrições no servidor.
- [ ] Mock: Consulta OAB, pagamentos e notificações simulados conforme contrato. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Menu restrito e acesso direto negado; validar correção e transição para J07.

### Roteiros ponta a ponta

- [ ] `A02.01` — Enviar documentação
- [ ] `A02.02` — Corrigir documentação
- [ ] `A02.03` — OAB validada
- [ ] `A02.04` — OAB pendente
- [ ] `A08.01-restrito` — Dados acadêmicos · contexto restrito (homologar)
- [ ] `A08.02-restrito` — Dados profissionais · contexto restrito (homologar)
- [ ] `A04.01-restrito` — Agenda semanal · contexto restrito (homologar)
- [ ] `A04.02-restrito` — Preferências · contexto restrito (homologar)
- [ ] `A04.03-restrito` — Atendimento presencial · contexto restrito (homologar)
- [ ] `A09.01-restrito` — Ofertas e assinaturas · contexto restrito (homologar)
- [ ] `A09.02-restrito` — Contratar plano · contexto restrito (homologar)
- [ ] `A09.03-restrito` — Assinatura ativa e cancelamento · contexto restrito (homologar)
- [ ] `A09.04-restrito` — Plano Estudante · contexto restrito (homologar)
- [ ] `A09.05-restrito` — Histórico de assinatura · contexto restrito (homologar)
- [ ] `A09.06-restrito` — Contratar acesso à IA · contexto restrito (homologar)
- [ ] `A09.07-restrito` — Contratação concluída · contexto restrito (homologar)
- [ ] `A14.01-restrito` — Consentimentos · contexto restrito (homologar)
- [ ] `A14.02-restrito` — Termos de uso · contexto restrito (homologar)
- [ ] `A14.03-restrito` — Política de privacidade · contexto restrito (homologar)
- [ ] `A14.04-restrito` — Suporte por e-mail — abertura e confirmação · contexto restrito (homologar)
- [ ] `A14.06-restrito` — Notificações recebidas · contexto restrito (homologar)
- [ ] `A14.07-restrito` — Sem notificações · contexto restrito (homologar)
- [ ] `A15.01-restrito` — Encerrar sessão · contexto restrito (homologar)

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J07 — Jornada principal — OAB validada

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Atendimentos, aceite/recusa, liberação de contato, encerramento e disponibilidade; concorrência e autorização.
- [ ] Mock: Notificações, pagamentos e serviços externos previstos. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Testar online/offline, aceite/recusa alternativos e estados compartilhados com J04.

### Roteiros ponta a ponta

- [ ] `A03.01` — Acesso profissional → Home
- [ ] `A03.02` — Online
- [ ] `A03.04` — Nenhuma solicitação
- [ ] `A05.01` — Aceitar solicitação
- [ ] `A05.02` — Aceitas
- [ ] `A06.01` — Encerrar atendimento
- [ ] `A06.02` — Lista vazia
- [ ] `A06.03` — Em andamento
- [ ] `A07.01` — Recusar solicitação
- [ ] `A07.02` — Recusadas
- [ ] `A08.01` — Dados acadêmicos
- [ ] `A08.02` — Dados profissionais
- [ ] `A04.01` — Agenda semanal
- [ ] `A04.02` — Preferências
- [ ] `A04.03` — Atendimento presencial
- [ ] `A09.01` — Ofertas e assinaturas
- [ ] `A09.02` — Contratar plano
- [ ] `A09.03` — Assinatura ativa e cancelamento
- [ ] `A09.04` — Plano Estudante
- [ ] `A09.05` — Histórico de assinatura
- [ ] `A09.06` — Contratar acesso à IA
- [ ] `A09.07` — Contratação concluída
- [ ] `A14.01` — Consentimentos
- [ ] `A14.02` — Termos de uso
- [ ] `A14.03` — Política de privacidade
- [ ] `A14.04` — Suporte por e-mail — abertura e confirmação
- [ ] `A14.06` — Notificações recebidas
- [ ] `A14.07` — Sem notificações
- [ ] `A15.01` — Encerrar sessão

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J08 — Escritório — criação, convite e vínculo

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Escritório, convite, vínculo e transições; unicidade e autorização.
- [ ] Mock: Convites e notificações simulados. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Criação, convite, recusa e vínculo ativo; não conceder permissões por suposição.

### Roteiros ponta a ponta

- [ ] `A10.01` — Criar escritório
- [ ] `A11.01` — Aceitar convite
- [ ] `A11.02` — Recusar convite
- [ ] `A11.03` — Vínculo com escritório
- [ ] `A11.04` — Convite de escritório

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J09 — Escritório — gestão com vínculo ativo

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Equipe, convites, distribuição e dados; isolamento por escritório e permissões.
- [ ] Mock: Convites/notificações e falhas previstas. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Testar acesso por papel, equipe cheia e distribuição; homologar matriz de permissões.

### Roteiros ponta a ponta

- [ ] `A10.02` — Equipe jurídica
- [ ] `A10.03` — Dados do integrante
- [ ] `A10.04` — Convites
- [ ] `A10.05` — Distribuição interna
- [ ] `A10.06` — Editar escritório
- [ ] `A10.07` — Visão da distribuição
- [ ] `A10.08` — Visão da equipe
- [ ] `A10.09` — Integrantes

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J10 — IA Jurídica

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Contratos, histórico, salvos e créditos; limites e autorização; sem integração real nesta etapa.
- [ ] Mock: Respostas determinísticas fictícias, vazio, limite e erro. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Telas e navegação implementadas; IA real e ponto de entrada não homologado ficam explicitamente pendentes.

### Roteiros ponta a ponta

- [ ] `A13.01` — Pesquisar e ler julgado
- [ ] `A13.02` — Sem resultados
- [ ] `A13.03` — Histórico
- [ ] `A13.04` — Julgados salvos
- [ ] `A13.05` — Créditos
- [ ] `A13.06` — Limite atingido
- [ ] `A13.07` — REsp 1.937.821/SP · Tema 1113

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## J11 — Área Estudante

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Acesso por plano, catálogo, cursos, dados acadêmicos e histórico.
- [ ] Mock: Catálogo/serviços acadêmicos e pagamentos externos conforme contrato. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Testar cliente e advogado, plano ativo/inativo e retorno externo.

### Roteiros ponta a ponta

- [ ] `C11.01` — Início e catálogo
- [ ] `C11.02` — Meus cursos
- [ ] `C11.03` — Dados acadêmicos
- [ ] `C11.04` — Assinatura e histórico
- [ ] `C11.05` — Acesso restrito
- [ ] `A12.01` — Início e catálogo
- [ ] `A12.02` — Meus cursos
- [ ] `A12.03` — Dados acadêmicos
- [ ] `A12.04` — Assinatura e histórico
- [ ] `A12.05` — Acesso restrito

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## H01 — Homologação cruzada Cliente ↔ Advogado

- [ ] Conferir decisões, dependências e contratos do bloco.
- [ ] Frontend: implementar/reutilizar telas, estados, ações, guards e componentes.
- [ ] Backend: Consistência de solicitação e contato entre contas; transações/idempotência conforme necessidade.
- [ ] Mock: Eventos e pagamentos simulados correlacionáveis. (ou N/A justificado).
- [ ] Testar persistência, autorização, falhas e contratos aplicáveis.
- [ ] Validar Main nas cinco larguras e acessibilidade.
- [ ] Aceite específico: Duas sessões independentes, mesma entidade persistida; testar os três roteiros H01.

### Roteiros ponta a ponta

- [ ] `H01.01` — Solicitação → aceite → liberação de contato
- [ ] `H01.02` — Encerramento e avaliação — verificar consistência entre contas
- [ ] `H01.03` — Pagamento, concessão e revogação de benefícios

- [ ] Atualizar Centrais, registrar evidências e pendências; concluir bloco somente após critérios obrigatórios.

## BF — Integração geral

- [ ] Regressão de todas as jornadas e H01.
- [ ] Conferir cobertura de telas/estados e justificar legado.
- [ ] Verificar Mongo após reinício, falhas do Mock e ausência de Google real.
- [ ] Conferir aceites J03/J05 e ausência em J01.
- [ ] Conferir isolamento, segurança, acessibilidade e responsividade.
- [ ] Sincronizar Centrais e entregar evidências, comandos e backlog.
- [ ] Registrar aceite da V1; sem deploy.
