# Duas APIs — incremento de arquitetura

## DEC-EDU-006 · contrato de sessão e acesso acadêmico

As duas APIs retornam `user.studentAccess` em `GET /v1/session`, calculado da assinatura Estudante ativa. `roles` representa somente Cliente e Advogado. A validação acadêmica e o checkout Estudante atendem ambos os perfis; acesso a curso exige validação acadêmica e plano ativo. O frontend mostra Estudante no menu apenas com `studentAccess` e mantém dados acadêmicos acessíveis por Planos antes da ativação.

## Projeto 19 — contrato vigente da fase
`NEXT_PUBLIC_API_MODE=backend` é o padrão. `/v1/social/:provider` inicia simulação; `/v1/social/complete` conclui J01; `/v1/social/link` vincula após autenticação da conta existente. Backend usa MongoDB e Mock privado `/integrations/social/:provider`, com `ALLOW_SOCIAL_SIMULATION=true` somente em desenvolvimento/homologação. Produção real rejeita a simulação. O modo Mock direto descrito historicamente abaixo permanece apenas por seleção explícita; não há fallback automático. DEC-V1-AUT-SOC-001 preserva vínculo por `provider + subject`, confirmação do e-mail pelo adaptador e senha inicial opcional.


Diretriz mais recente do responsável: Next.js consome Mock ou backend real diretamente, com Backend padrão no Projeto 19. Substitui a topologia intermediária histórica descrita em FRONTEIRAS.md e INCREMENTO_NEXT_MOCK.md apenas quanto à seleção da API. O contrato anterior é preservado como referência; conciliação formal com governança principal ainda pendente. Nenhuma autorização administrativa é exposta ao frontend comercial.

- Frontend: Axios único, gateways tipados existentes, NEXT_PUBLIC_API_MODE=mock|backend, URLs explícitas, sem fallback. Trocar modo exige reiniciar/recompilar Next. Cookie mock e cookie backend distintos. Ambos usam a mesma origem frontend local; CORS com credenciais e verificação de origem em mutações. Replit/publicação não homologados.
- Mock: aplicação Express na raiz mock/, JSON persistido atomicamente, painel central e rotas administrativas segregadas por chave. A referência HTML anterior continua separada. Operações de domínio e testes preservados. Sessões em memória; somente loopback. Migração manual de runtime anterior com backup.
- Backend: Express/CommonJS, Mongoose, JWT HS256 com sessão revogável persistida, bcryptjs, configuração MongoDB, controllers e models por domínio, middleware e routes. Sem importação ou proxy do Mock; banco sem seeds artificiais. Estrutura inspirada no padrão STACK-001. Não é uma API real completa nem homologada para produção.

| Contrato | Mock | Backend real |
|---|---|---|
| session/login/logout | código existente | contas Mongo; Google/Apple simulados somente em desenvolvimento/homologação |
| register/resend/recover/reset | código existente, e-mail fictício | contas/tokens Mongo e e-mail simulado no Mock; sem homologação |
| preferences/agenda | código existente | leitura/escrita MongoDB |
| profile | leitura e edição parcial | leitura; edição 503 (reautenticação pendente) |
| notifications | leitura e marcação | leitura e marcação MongoDB |
| support | pendência simulada | protocolo Mongo e entrega simulada no Mock |
| professionals | filtro existente | consulta candidata com limite de 200 e distância local; índice geoespacial/paginação definitiva pendentes |
| requests | criação/transições existentes | leitura isolada por titular; criação e transições 503 |
| availability | código existente | leitura e atualização com OAB/plano; OAB simulada no Mock |
| subscriptions/checkout | consulta e pagamento simulado | consulta; checkout 503 |
| courses | consulta; acesso não integrado | consulta; acesso 503; progresso não integrado |
| office | consulta/convite parcial | consulta, criação, convite, aceite/recusa e edição parcial |

Limitações adicionais: operador ainda não responde solicitações em nome de advogado pelo painel conectado; o fluxo existente exige login do advogado. OAB, acadêmico, mapas, escritório, cursos e demais jornadas não concluídos. Cadastro de foto bloqueado no gateway. Contratos e segurança (limites de login, reautenticação, geolocalização, atualização concorrente, testes de paridade, implantação HTTPS) requerem evolução. Não usar produção. Nenhum novo estado visual criado. Versões express/cors/mongoose/bcryptjs candidatas, lockfile backend/mock a gerar no ambiente autorizado. Os seis testes puros do Mock passaram; antigos testes de proxy de saúde foram arquivados, pois o proxy foi removido. Sem testes HTTP ou MongoDB nesta execução.

## DEC-V1-LEGAL-001
DEC-V1-LEGAL-001 — O responsável aprovou em 18/12/2026 o conteúdo atual de Termos de Uso e Política de Privacidade do componente legal_draft para Cliente e Advogado, sem novo envio. A redação das cláusulas foi preservada como versão v0.1; a indicação anterior de minuta não vigente fica superada no Projeto 19. Os aceites continuam separados em J03/J05 e persistidos em user_consents; os textos versionados ficam em legal_documents.
