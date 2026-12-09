# AdvogadoJá Plus — fase 01

Fonte: `projeto_11(7).zip`, `dados/contrato_aplicacao.json`, primeiras 13 páginas; documentos AJ-ARQ v1.1 e AJ-CRI v1.0 incluídos em docs. Telas convertidas para JSX com CSS do contrato em Styled Components e imagens extraídas. Não há motor de HTML, iframe ou mocks de sessão.

## Execução local (Node 20 ou 22)
1. Extraia os dois repositórios em pastas irmãs.
2. Back-end: copie `.env.example` para `.env`. Configure DATA_URL (MongoDB Atlas, banco exclusivo de desenvolvimento e acesso de rede), AUTH_JWT (gere com `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`), CLIENT_URL e SMTP se testar recuperação. Rode `npm install` e `npm run dev`.
3. Front-end: copie `.env.example` para `.env.local`. Configure NEXT_PUBLIC_API_URL. Rode `npm install` e `npm run dev`. Abra http://localhost:3000. Use localhost em ambos, não misture 127.0.0.1.
4. Para cadastro de teste SOMENTE local com dados fictícios: defina DEV_LEGAL_PREVIEW=true no back e NEXT_PUBLIC_DEV_LEGAL_PREVIEW=true no front. Sem isso, cadastro fica bloqueado até configurar URLs oficiais de termos e privacidade, NEXT_PUBLIC_LEGAL_VERSION e LEGAL_VERSION iguais. Não usar aceite de teste em produção.
5. Para recuperação: SMTP real necessário. O link enviado por e-mail abre /redefinir-senha?token=... . Não exibir token na interface ou nos logs.

## Escopo e diferenças deliberadas
- Splash toque/teclado → boas-vindas → entrar. Cadastro comum em oito etapas → concluído → entrar. Login por perfil confirmado no servidor → /cliente/home ou /advogado/home (ambas somente Em construção). Onboarding e conteúdo das homes excluídos.
- Google/Apple aparecem desabilitados conforme contrato original; credenciais e integração não fornecidas. Foto opcional desabilitada até escolher armazenamento. Azure excluído.
- Termos/privacidade oficiais ausentes na fonte: não inventados. Modo preview local explicitamente opt-in; não é aceite comercial.
- JWT em cookie HttpOnly (Secure em produção), SameSite Lax; validação de origem em operações mutáveis. Topologia prevista mesmo site; implantação entre sites diferentes exige revisão. Sessão 1h sem refresh; logout/redefinição invalidam sessões pelo contador.
- Dados do cadastro apenas em memória durante a navegação; recarregar reinicia o fluxo. Senhas nunca persistidas no browser. Contratos de API nesta fase são implementação proposta, não contrato previamente aprovado. Campos pessoais persistidos no Mongo por schema próprio; não é migração de base legada.
- Validação server-side, hash bcrypt, índices únicos, token de recuperação com hash e expiração. Rate limiting local por processo; produção requer estratégia distribuída, auditoria, privacidade, confirmação de e-mail e testes completos.
- Versões de dependências são faixas propostas compatíveis com a arquitetura, não auditadas. Registro npm inacessível neste ambiente: sem package-lock inicial, sem build Next, sem npm audit ou execução Mongo/SMTP. `npm install` gera lockfile; revisar e versionar. Não distribuir comercialmente sem validação.
- Não altera o ZIP Projeto 11. Sem Tailwind, React Loading ou Azure.

## Verificação
Back: `npm test` (validação unitária sem DB), `npm start`. Front: `npm run typecheck`, `npm run lint`, `npm run build` após instalar. Testar cadastro dos dois perfis, login errado, acesso direto às homes, recuperação SMTP, token expirado e reutilizado. Usar dados fictícios e banco de testes.
