# Duas APIs — incremento de arquitetura

Diretriz mais recente do responsável: Next.js consome Mock ou backend real diretamente, com Mock padrão. Substitui a topologia intermediária histórica descrita em FRONTEIRAS.md e INCREMENTO_NEXT_MOCK.md apenas quanto à seleção da API. O contrato anterior é preservado como referência; conciliação formal com governança principal ainda pendente. Nenhuma autorização administrativa é exposta ao frontend comercial.

- Frontend: Axios único, gateways tipados existentes, NEXT_PUBLIC_API_MODE=mock|backend, URLs explícitas, sem fallback. Trocar modo exige reiniciar/recompilar Next. Cookie mock e cookie backend distintos. Ambos usam a mesma origem frontend local; CORS com credenciais e verificação de origem em mutações. Replit/publicação não homologados.
- Mock: aplicação Express na raiz mock/, JSON persistido atomicamente, painel central e rotas administrativas segregadas por chave. A referência HTML anterior continua separada. Operações de domínio e testes preservados. Sessões em memória; somente loopback. Migração manual de runtime anterior com backup.
- Backend: Express/CommonJS, Mongoose, JWT HS256 com sessão revogável persistida, bcryptjs, configuração MongoDB, controllers e models por domínio, middleware e routes. Sem importação ou proxy do Mock; banco sem seeds artificiais. Estrutura inspirada no padrão STACK-001. Não é uma API real completa nem homologada para produção.

| Contrato | Mock | Backend real |
|---|---|---|
| session/login/logout | código existente | implementado, requer conta real previamente provisionada |
| register/resend/recover/reset | código existente, e-mail fictício | 503 (provedor e fluxo pendentes) |
| preferences/agenda | código existente | leitura/escrita MongoDB |
| profile | leitura e edição parcial | leitura; edição 503 (reautenticação pendente) |
| notifications | leitura e marcação | leitura e marcação MongoDB |
| support | pendência simulada | 503 |
| professionals | filtro existente | consulta candidata com limite de 200 e distância local; índice geoespacial/paginação definitiva pendentes |
| requests | criação/transições existentes | leitura isolada por titular; criação e transições 503 |
| availability | código existente | leitura e atualização com OAB/plano |
| subscriptions/checkout | consulta e pagamento simulado | consulta; checkout 503 |
| courses | consulta; acesso não integrado | consulta; acesso 503; progresso não integrado |
| office | consulta/convite parcial | consulta; convite 503 |

Limitações adicionais: operador ainda não responde solicitações em nome de advogado pelo painel conectado; o fluxo existente exige login do advogado. OAB, acadêmico, mapas, escritório, cursos e demais jornadas não concluídos. Cadastro de foto bloqueado no gateway. Contratos e segurança (limites de login, reautenticação, geolocalização, atualização concorrente, testes de paridade, implantação HTTPS) requerem evolução. Não usar produção. Nenhum novo estado visual criado. Versões express/cors/mongoose/bcryptjs candidatas, lockfile backend/mock a gerar no ambiente autorizado. Os seis testes puros do Mock passaram; antigos testes de proxy de saúde foram arquivados, pois o proxy foi removido. Sem testes HTTP ou MongoDB nesta execução.
