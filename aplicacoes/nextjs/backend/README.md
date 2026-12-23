# Backend Node/MongoDB — AdvogadoJá Plus V1

## Homologação integrada preparada

`scripts/homologacao.cjs` implementa seed idempotente, verificação, status e restauração por jornada ou total no banco Atlas `advogadoja` já usado pelo Backend. O script recusa outro banco e preserva registros alheios. `src/routes/homologacao.js` expõe decisões OAB/acadêmicas apenas ao Mock autenticado por chave de serviço separada. Consulte [manual operacional](../../docs/HOMOLOGACAO_OPERACIONAL.md). O seed local foi executado em 19/12/2026; os fluxos da aplicação não foram homologados.

Para popular o Atlas atual sem copiar credenciais para `.env`, execute `npm run seed:local` e use a página temporária em `127.0.0.1:3039`. A rota local recebe o comando e chama o seed com a URI e a senha de teste somente em memória; encerra após sucesso. O Frontend não participa desse processo. Na máquina local com inspeção TLS, o processo filho usa os certificados confiáveis do sistema via `--use-system-ca`; a validação TLS permanece ativa. O campo `externalIds` não recebe array vazio por padrão porque o índice único esparso da coleção impede múltiplos usuários sem vínculo social nesse formato.

API Express/CommonJS /v1 com persistência MongoDB/Mongoose. routes/index.js monta usuários públicos, aplica autenticação e monta conta e comércio. controller/usuarios separa sessão, cadastro/recuperação e autenticação social. controller/comercial separa recursos. Preserve autorização, propriedade, transições condicionais e ordem das rotas.

Google/Apple são simulados pelo Mock somente em ambientes autorizados; o Backend valida respostas privadas e persiste vínculos provider + subject. Contas podem iniciar sem senha. config/legal-content.json guarda os textos v0.1 aprovados; utils/legal.js publica e consulta legal_documents e user_consents.

Configure MongoDB e segredos privados por .env.example antes de operar. Integrações externas usam chave privada do Mock. Implementação sem testes, build, servidor ou homologação nesta tarefa.

## Domínios funcionais escritos
controller/comercial/paymentEvents.js recebe eventos simulados com HMAC antes da autenticação de usuário; checkout apenas cria operação, e o evento autenticado ativa assinatura idempotentemente. billingReconcile.js prepara renovação mensal de cartão; Pix requer nova operação. AI usa operações e aiQueryIds na assinatura para créditos individuais/compartilhados. O contrato atual de cursos segue a DEC-EDU-005 descrita abaixo. profileChanges.js implementa confirmação de contato e pedido de exclusão; deletionReconcile.js conclui após sete dias com anonimização e preservação de registros de terceiros e financeiros. Rotas continuam em /v1.

## Contrato educacional · DEC-EDU-005

`GET /v1/courses` e `GET /v1/courses/:id` devolvem apenas `id`, `name`, `description` e `accessible`. `POST /v1/courses/:id/access` verifica validação acadêmica e assinatura Estudante ativa para contas Cliente ou Advogado antes de consultar o simulador externo; o endpoint de conclusão de módulos foi removido. O modelo e os dados iniciais novos não criam módulos nem progresso. Dados legados no MongoDB não são apagados por esta mudança. A URL HTTPS da The Members ainda depende de integração e configuração futuras; não houve homologação com MongoDB real nesta alteração.

## Acesso Estudante pelo plano · DEC-EDU-006

`roles` aceita Cliente e Advogado. A sessão inclui `studentAccess`, calculado a partir da vigência da assinatura Estudante. Validação acadêmica e contratação estão disponíveis para ambos os perfis. As contas fictícias novas de homologação usam somente os perfis base; registros antigos com `roles: ["Estudante"]` requerem migração de dados antes de uso no Backend real.

## Profissionais na Home Cliente

`/v1/professionals` filtra os registros persistidos pela distância geográfica entre a localização do Cliente e a do profissional, aceitando raio inteiro de 0 a 4.178 km. Cada item da lista contém seu próprio `mapPoint` derivado da mesma localização, arredondado a cinco casas decimais para manter a posição visual próxima da distância calculada. A alteração de raio no frontend consulta esta API novamente. O seed foi aplicado no MongoDB Atlas de homologação em 22/12/2026; a verificação geral ainda aponta uma solicitação histórica vencida.

O seed de homologação acrescenta os dez participantes fictícios da Home do protótipo e seis em São Paulo, Rio de Janeiro e Minas Gerais, com OAB aprovada, plano ativo, áreas, disponibilidade e coordenadas simuladas. Preserva as contas anteriores. `displayName` aplica Dr./Dra. quando o registro possui `professionalTitle`; cadastros posteriores sem título continuam usando o nome. A API consulta os usuários elegíveis persistidos no MongoDB, sem lista fixa.

## Escritório e disponibilidade
Office usa a collection existente com campos institucionais, equipe e datas de ingresso. officeFields valida endereço e CNPJ; officeContacts confirma e-mail/telefone/WhatsApp via adaptadores privados do Mock; distribution aplica fila Manual, Especialidade por área, Disponibilidade por presença online e tipo, Rodízio por elegíveis, OAB validada, menor carga ativa e ingresso mais antigo. Proprietário pode transferir titularidade ou encerrar com reautenticação. Availability persiste modalidade, raio, cidade e UF. Código não executado nesta etapa.

## Publicação de homologação no Render
Use Web Service Node no diretório `aplicacoes/nextjs/backend`, build `npm ci`, início `npm start`, plano Free e health check `/health`. Defina `HOST=0.0.0.0`, `NODE_ENV=development` para os fluxos simulados autorizados, `FRONTEND_ORIGIN` com a origem HTTPS exata do Netlify, `BACKEND_CROSS_SITE_COOKIES=true`, `MONGODB_URI` do Atlas, `JWT_SECRET` aleatório (mínimo 32 caracteres), `MOCK_INTEGRATION_URL` e `MOCK_INTEGRATION_KEY` correspondentes ao Mock. Pagamento simulado exige `MOCK_PAYMENT_ENABLED=true` nos dois serviços e URL de webhook do Backend no Mock. Sem Atlas, o serviço não fica saudável.

## Contato do Cliente · DEC-CLI-002

As preferências persistem `periods`, `whatsappNumber` e `contactEmail` opcionais. O onboarding Cliente não exige canais ou horários. Na solicitação aceita, a liberação bilateral usa contato alternativo do Cliente quando informado e recorre ao telefone ou e-mail da conta quando vazio. E-mail alternativo não exige confirmação.
