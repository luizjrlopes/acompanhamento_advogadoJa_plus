# Mock — AdvogadoJá Plus V1

## Operações administrativas do Backend

O painel preservado recebeu **Análises Backend** para OAB e acadêmico reais via API de serviço protegida e **Caixa de testes** para links emitidos pelos adaptadores simulados. O Mock não acessa MongoDB diretamente. Configuração e limitações em [manual operacional](../docs/HOMOLOGACAO_OPERACIONAL.md). Esta entrega não executou testes nem deploy por instrução do usuário.

O Mock simula integrações externas consumidas pelo Backend. src/integrations.cjs aplica chave privada antes de montar identidade, e-mail, mapas e verificações. Google/Apple cobrem primeiro acesso, retorno, e-mail coincidente, atributos ausentes, relay Apple, não verificado, cancelamento e falha. Produção real recusa a identidade simulada.

src/domain.cjs preserva instância única de persistência, sessões e eventos. src/domain/ organiza conta, onboarding, profissionais, solicitações, disponibilidade, faturamento, escritório, cursos e verificações. src/legal-documents.json espelha os textos v0.1 aprovados. O painel existente permanece protegido e usa a API única, preservando IDs e estados.

No modo local, `GET /v1/onboarding/lawyer` expõe os estados `submitted`, `validated` e `complete`. `POST /v1/onboarding/lawyer/complete` conclui o onboarding apenas após o envio profissional e os aceites versionados de Termos e Privacidade, conforme o contrato do Backend. A conclusão fica na mesma base local do Mock.

Modo Mock direto no Frontend exige seleção explícita em desenvolvimento/homologação. Não usar dados produtivos ou credenciais reais. Esta tarefa não executa testes, builds, servidores, homologação nem migração remota.

## Simuladores privados adicionados
src/integrations/{payments,courses,ai}.cjs fica atrás da chave privada existente. Pagamentos entregam evento assinado ao Backend e oferecem cenários approved/pending/rejected/expired. Cursos têm apenas acesso externo simulado; IA retorna apenas decisão fictícia identificada, vazio ou falha. Correio simula confirmação de suporte e telefone. Cenários são configuráveis pelo .env.example; nenhuma integração real foi acionada.

## Cursos no Mock direto · DEC-EDU-005

`GET /v1/courses` e `GET /v1/courses/:id` mostram identificação, descrição e elegibilidade, sem módulos ou progresso. `POST /v1/courses/:id/access` exige validação acadêmica e plano Estudante ativo. Com `MOCK_COURSE_ACCESS_URL` HTTPS configurada, retorna esse destino; sem ela, confirma somente o acesso simulado e retorna `url: null`. A rota de conclusão interna foi removida. `test/courses.test.cjs` cobre contrato, bloqueio e acesso permitido com dados fictícios.

## Acesso pelo plano · DEC-EDU-006

O Mock trata Cliente e Advogado como perfis; Estudante é acesso derivado da assinatura ativa em `studentAccess` na sessão. Validação acadêmica e contratação do plano funcionam com ambos os perfis. O seed fictício Pedro Lima possui perfil Cliente e plano Estudante ativo; o carregamento converte papéis Estudante legados em Cliente quando não há outro perfil. Dados de teste locais anteriores não recebem plano automaticamente.

Na Home Cliente, Carlos Almeida está a cerca de 2,5 km da localização fictícia de Pedro, Caio Santos a cerca de 12,1 km e Helena Martins a cerca de 18,7 km. Os três têm registros profissionais elegíveis e coordenadas simuladas; a API filtra a mesma população por raio inteiro de 0 a 4.178 km, e cada resposta fornece `mapPoint` correspondente ao profissional da lista. O estado local persistido deve conter os novos participantes para reproduzir a ampliação do raio sem restaurar toda a base.

`src/professional-catalog.cjs` acrescenta os dez participantes fictícios da Home do protótipo e seis em São Paulo, Rio e Minas à base local existente sem remover outros usuários. Caio e Helena originais recebem os dados de apresentação da referência apenas quando seus valores de seed ainda estão intactos. O filtro continua consultando todos os profissionais elegíveis da base, incluindo registros cadastrados depois. A lista e os marcadores derivam da mesma resposta.

## Cenários adicionais
O correio simula confirmação de contato institucional e conclusão de exclusão; SMS simula código de telefone/WhatsApp. A disponibilidade direta persiste modalidade, raio, cidade e UF na instância única do Mock. Regras de distribuição e exclusão são processadas no Backend com MongoDB. Código não executado nesta etapa.

## Contato do Cliente · DEC-CLI-002

O Mock aceita canais e períodos opcionais, WhatsApp e e-mail alternativos, e conclusão do onboarding sem preferências. A consulta de solicitação aceita usa o contato alternativo do Cliente quando preenchido; caso contrário, usa o contato da conta.
