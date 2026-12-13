# Incremento de endpoints e jornadas
Base: projeto_16.zip mais alterações de trabalho da retomada anterior. Escopo: aplicações, sem modificar protótipo, governança principal ou Flutter.

## Implementação
- Backend: transições de solicitações, verificação OAB/acadêmica (registro pendente), localização, cancelamento de renovação, avaliação, criação/configuração de escritório e registro de convite. Models Mongoose e rotas correspondentes. Verificação e convite reais ainda exigem processamento autorizado; não há aprovação automática.
- Mock: endpoints de verificação, localização, avaliação, cancelamento e escritório, persistência JSON; avaliação privada retornada apenas ao cliente.
- Next: páginas de dados profissionais, acadêmicos, localização e criação de escritório, formulário de avaliação após encerramento, cancelamento da renovação e edição de escritório. Mantidos adaptadores existentes e modo mock padrão. Formulários nativos, sem conversor de protótipo. IA futura.

## Evidências
- `node --test mock/test/*.cjs`: 8/8 passaram (inclui avaliação privada e cancelamento sem perda de vigência).
- `node --check` nos arquivos JS/CJS de backend e mock: passou.
- `tsc --noEmit --incremental false` no frontend com dependências da base local: passou.
- Sem novo build, integração HTTP executada, MongoDB conectado ou comparação visual.

## Ainda pendente
- Backend: cadastro, confirmação e recuperação por e-mail, edição pessoal com reautenticação, suporte, Stripe e The Members, processamento de validações e convites; operação de cancelamento registra intenção local, não cancela cobrança externa. Não utilizar em produção.
- Mock: curso/acesso externo, gestão completa de equipe, distribuição efetiva, exclusão de conta, documentos comprobatórios, regras completas de renovação e notificações. Cancelamento e avaliação têm cobertura parcial. Falta paridade completa, concorrência de operações e testes HTTP.
- Frontend: 37 rotas nativas; não cobre integralmente catálogo e jornadas do protótipo. Faltam mapas reais, jornadas completas de equipe/cursos/conta e revisão visual. Não se trata de entrega final homologada.
- Governança principal: registrar incremento no projeto após aplicar o pacote. Não incluídos caches, dependências, credenciais ou dados de execução.
