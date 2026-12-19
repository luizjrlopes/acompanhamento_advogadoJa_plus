# Backend Node/MongoDB — AdvogadoJá Plus V1

API Express/CommonJS /v1 com persistência MongoDB/Mongoose. routes/index.js monta usuários públicos, aplica autenticação e monta conta e comércio. controller/usuarios separa sessão, cadastro/recuperação e autenticação social. controller/comercial separa recursos. Preserve autorização, propriedade, transições condicionais e ordem das rotas.

Google/Apple são simulados pelo Mock somente em ambientes autorizados; o Backend valida respostas privadas e persiste vínculos provider + subject. Contas podem iniciar sem senha. config/legal-content.json guarda os textos v0.1 aprovados; utils/legal.js publica e consulta legal_documents e user_consents.

Configure MongoDB e segredos privados por .env.example antes de operar. Integrações externas usam chave privada do Mock. Implementação sem testes, build, servidor ou homologação nesta tarefa.

## Domínios funcionais escritos
controller/comercial/paymentEvents.js recebe eventos simulados com HMAC antes da autenticação de usuário; checkout apenas cria operação, e o evento autenticado ativa assinatura idempotentemente. billingReconcile.js prepara renovação mensal de cartão; Pix requer nova operação. AI usa operações e aiQueryIds na assinatura para créditos individuais/compartilhados. Cursos preservam progresso em Operation. profileChanges.js implementa confirmação de contato e pedido de exclusão; deletionReconcile.js conclui após sete dias com anonimização e preservação de registros de terceiros e financeiros. Rotas continuam em /v1. Sem execução de MongoDB, webhook ou servidor nesta etapa.

## Escritório e disponibilidade
Office usa a collection existente com campos institucionais, equipe e datas de ingresso. officeFields valida endereço e CNPJ; officeContacts confirma e-mail/telefone/WhatsApp via adaptadores privados do Mock; distribution aplica fila Manual, Especialidade por área, Disponibilidade por presença online e tipo, Rodízio por elegíveis, OAB validada, menor carga ativa e ingresso mais antigo. Proprietário pode transferir titularidade ou encerrar com reautenticação. Availability persiste modalidade, raio, cidade e UF. Código não executado nesta etapa.
