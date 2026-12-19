# AdvogadoJá Plus V9 — Consolidação das 15 definições aprovadas

**Destinatário:** Codex — implementação e homologação  
**Status:** deliberação concluída; implementação pendente; registros V9 atualizados no patch.  
**Escopo:** decisões da conversa, incluindo revisões posteriores. Este documento substitui a exportação parcial das questões 01 a 06 no que diz respeito às deliberações.

## 1. Diretriz de execução

O objetivo é disponibilizar uma aplicação funcional, com experiência equivalente à de um produto real, e uma ferramenta auxiliar de homologação separada. Não confundir protótipo visual, aplicação funcional e ferramenta de testes. Não introduzir regras artificiais no produto para facilitar testes.

Antes de modificar o código, inventariar as rotas, contratos, componentes, decisões e dados existentes. Comparar as fontes e registrar divergências. As definições abaixo prevalecem sobre respostas anteriores do questionário quando expressamente revisadas. Não interpretar este documento como autorização para alterar regras não discutidas.

## 2. Definições aprovadas

### 01 — Conciliação individual das fontes (D)

Comparar planejamento, decisões, catálogo HTML/JSON e implementação existente, discutindo a melhor solução entre as disponíveis. Nenhuma fonte tem precedência absoluta por padrão. Preservar decisões expressamente mantidas neste documento.

**Execução:** identificar divergências por ID de decisão, componente, tela e jornada; apresentar evidências e impactos; registrar a solução aprovada e sincronizar as representações correspondentes. Não promover uma divergência de código a decisão oficial automaticamente.

**Aceitação:** cada divergência resolvida possui origem, justificativa, solução e referências rastreáveis; pendências permanecem explícitas.

### 02 — Arquitetura definitiva e ambientes isolados (C)

Frontend Next.js, Backend Node.js e MongoDB com persistência real constituem a arquitetura preparada para produção. O Mock é uma aplicação auxiliar temporária para integrações externas, operações administrativas e assistência aos testes. Separar homologação e produção, incluindo configuração, credenciais e dados.

O usuário que recebe o endereço do Frontend deve poder utilizar o produto normalmente, sem conhecer o Mock. Cadastro, autenticação, onboarding, validações, interações e persistência devem seguir os fluxos normais. A substituição futura das integrações externas e da interface administrativa não deve exigir reconstrução do produto.

**Aceitação:** um novo usuário consegue percorrer as jornadas aplicáveis sem atalhos de teste; controles de homologação não aparecem no Frontend; dados e credenciais dos ambientes não se misturam.

### 03 — População inicial fictícia e realista (definição personalizada)

Criar uma população coerente de usuários e entidades persistidos no MongoDB. Não limitar a base às contas usadas pelo responsável pelos testes. Aproveitar preferencialmente os nomes e personagens já apresentados nas telas, inclusive os advogados da Home do Cliente. Preservar registros existentes adequados e substituir ou complementar os demais conforme necessário.

- Utilizar nomes e sobrenomes plausíveis, sem rótulos visíveis como “Advogado Teste 01”.
- Todos os profissionais exibidos devem possuir registros reais no banco de homologação, mesmo que nunca façam login.
- Preencher perfis, fotos adequadas, OAB fictícia, especialidades, localização, disponibilidade e demais atributos previstos.
- Manter relações coerentes entre clientes, advogados, escritórios, planos, solicitações, atendimentos, avaliações e históricos, conforme o modelo aprovado.
- Dados pessoais devem ser fictícios; não copiar dados pessoais reais para simular realismo. Credenciais e chaves continuam protegidas.
- Frontend consulta o Backend; não manter listas paralelas fixas de profissionais.
- Identificar inequivocamente os integrantes da população inicial para permitir o reset restrito da questão 06. Novos cadastros não integram automaticamente essa população.

**Aceitação:** abrir um profissional da Home apresenta seu perfil persistido e permite interações reais; as relações são consistentes; nomes e dados visíveis parecem naturais; usuários novos coexistem com a população inicial.

### 04 — Mock ampliado (B)

O Mock simula serviços externos (por exemplo, pagamentos, e-mails e Google), executa operações administrativas temporárias e permite representar participantes de jornadas para facilitar testes. A assistência não substitui a homologação completa entre usuários reais do Frontend.

A ampliação não autoriza duplicar o produto dentro do Mock, criar regras de negócio alternativas ou falsificar resultados locais. As ações que afetam o produto devem passar pelo Backend.

**Aceitação:** uma ação assistida produz o mesmo efeito de negócio e persistência que a ação equivalente normal, respeitando autorização e validação.

### 05 — Mock como consumidor das APIs do Backend (definição personalizada)

A camada de assistência fica no Mock. Ele consulta registros existentes, permite escolher o participante representado e executa requisições necessárias às jornadas usando as APIs normais do Backend. Não acessa diretamente o MongoDB, não mantém uma base operacional paralela e não exige rotas exclusivas para simular ações dos usuários.

Exemplo:
1. Um cliente entra normalmente no Frontend e solicita contato a um advogado da Home.
2. O Backend persiste a solicitação.
3. O Mock consulta a solicitação pela API e permite representar o advogado.
4. O operador aceita a solicitação pelo Mock usando a operação normal correspondente.
5. O Backend aplica as regras, persiste a mudança e o Frontend apresenta o novo estado e os contatos conforme as permissões aprovadas.

Não presumir que a atualização precisa ser por WebSocket: verificar o mecanismo existente e a necessidade real. A autenticação e a representação do participante devem respeitar os contratos e permissões do Backend; não contornar autorização.

**Aceitação:** o fluxo funciona com registros existentes e novos usuários; o Mock não precisa reproduzir todas as telas do produto; a mudança é observável no Frontend e no banco.

### 06 — Restauração individual coordenada pelo Mock (definição personalizada)

Cada integrante da população inicial terá no Mock um botão “Restaurar estado inicial”. O Mock preserva uma referência dos dados originais e coordena consultas e atualizações pelas APIs normais do Backend. Para o Backend, são operações usuais de atualização, não uma nova regra de negócio.

- Restaurar os valores originais, mantendo os IDs dos registros quando suportado pelos contratos.
- Estado inicial não significa necessariamente vazio: preservar o histórico e os relacionamentos que já existiam na referência original.
- Tratar os relacionamentos afetados sem sobrescrever indiscriminadamente dados de terceiros.
- Somente usuários da população inicial podem ser resetados. Usuários cadastrados posteriormente podem aparecer no Mock e participar de operações, mas não recebem essa funcionalidade.
- Não criar endpoint de reset, estados artificiais, acesso direto ao banco ou lógica específica de restauração no Backend.
- Não foi aprovada uma restauração geral da base.

**Limite técnico:** atualizações comuns podem não permitir desfazer transições irreversíveis, recriar registros com o mesmo ID ou remover relações posteriores. Inventariar a cobertura das APIs e relatar impedimentos antes de executar restaurações parciais ou destrutivas. Não contornar validações nem prometer restauração integral sem comprovação.

**Aceitação:** restaurar um usuário elegível por operações normais, verificar os valores e relações resultantes e comprovar que novos usuários e seus dados não foram indevidamente alterados.

### 07 — Cobertura das etapas de cadastro e validação (C)

Combinar população inicial posicionada em diferentes etapas das jornadas existentes com cadastros novos realizados pelo Frontend. Distinguir cadastro incompleto, onboarding pendente, validação profissional pendente, aprovada ou rejeitada e demais estados efetivamente previstos. Não criar estados exclusivos de homologação.

**Aceitação:** testar etapas isoladas com usuários preparados e percorrer jornadas completas a partir de um cadastro novo, inclusive o onboarding do advogado antes da validação da OAB.

### 08 — Duas modalidades de homologação (C)

Permitir tanto sessões independentes do Frontend (por exemplo, navegador normal e anônimo) quanto testes assistidos pelo Mock. Ambas utilizam o mesmo Backend, MongoDB e regras de negócio.

Qualquer pessoa que receba o endereço da aplicação deve conseguir utilizá-la normalmente, sem instruções sobre o Mock. Novos usuários podem ser consultados pelo Mock, mas nunca resetados. A população inicial serve para facilitar os testes, não para limitar o produto.

**Aceitação:** executar solicitação e resposta entre duas sessões reais e repetir em modalidade assistida; verificar persistência, permissões e atualização das telas de ambos os participantes.

### 09 — Justificativa obrigatória de rejeição da OAB (B, resposta final)

A resposta inicial A foi substituída por B. Atualizar DEC-OAB-003 para tornar a justificativa obrigatória, mantendo a regra auditada do Backend (3 a 500 caracteres) e apresentando o motivo ao advogado. O Mock deve respeitar o mesmo contrato.

**Aceitação:** rejeição sem justificativa válida não é concluída; rejeição válida é persistida e o motivo é apresentado ao advogado. Verificar os limites e mensagens efetivamente implementados.

### 10 — Revalidação e revogação administrativa manual da OAB (B)

Permitir à administração solicitar nova validação ou revogar uma aprovação anterior mediante justificativa. A operação será disponibilizada temporariamente pelo Mock e posteriormente pela aplicação administrativa definitiva. Atualizar ou complementar DEC-OAB-004 conforme a decisão aprovada.

Não foi aprovada revalidação periódica automática. As consequências sobre disponibilidade, acesso e atendimentos devem respeitar as regras já aprovadas; lacunas devem ser submetidas à deliberação.

**Aceitação:** testar solicitação de revalidação e revogação com justificativa, persistência, autorização administrativa e reflexos nos acessos aplicáveis.

### 11 — Operações administrativas necessárias às jornadas (B)

Disponibilizar no Mock as operações administrativas previstas nas jornadas aprovadas, não apenas aprovação/rejeição de OAB e validação acadêmica. A aplicação administrativa definitiva será desenvolvida posteriormente.

Distinguir operações administrativas legítimas do produto, que devem existir no Backend quando necessárias, de endpoints artificiais de teste, que não foram autorizados. Se uma operação legítima ainda não existir, identificar o contrato e a decisão que a fundamentam antes de implementar. Não inventar funcionalidades administrativas fora das jornadas aprovadas.

**Aceitação:** inventário das intervenções administrativas por jornada, cobertura das APIs correspondentes e execução pelo Mock com permissões adequadas.

### 12 — Conciliação visual e estrutural HTML/JSON e Next.js (D)

Não escolher antecipadamente uma versão como superior. O HTML/JSON possui soluções visuais aprovadas; o Next.js possui organização funcional e componentes reutilizáveis. A correspondência estrutural entre eles ainda precisa ser auditada.

Processo aprovado:
1. Inventariar componentes, variantes e telas das duas representações.
2. Comparar primeiro componentes compartilhados e depois telas individuais, usando renderização real do Next.js.
3. Apresentar diferenças visuais, estruturais e funcionais para escolha do usuário, permitindo combinar soluções.
4. Consolidar componentes e padrões aprovados, evitando ajustes repetidos por tela.
5. Reorganizar progressivamente o HTML/JSON conforme a estrutura conceitual consolidada e sincronizar o Next.js, preservando o caráter autocontido do visualizador.

Não substituir o design do HTML pelo Next.js nem reconstruir o Next.js a partir do HTML sem análise. Preservar versões de referência até a aprovação da conciliação.

**Aceitação:** comparações rastreáveis, escolhas aprovadas, componentes equivalentes documentados e uma referência visual consolidada, sem versões finais concorrentes.

### 13 — Componentes compartilhados com variantes (C)

Adotar padrões reutilizáveis de tipografia, cores, espaçamento, títulos, containers, formulários, cards, botões, listas e demais elementos. Permitir variantes conforme finalidade: cadastro, listagem, detalhes, dashboard, confirmação e outras existentes.

Priorizar a área Main e a organização compartilhada. Preservar Header e Menu aprovados, salvo alterações expressamente deliberadas. Alinhar conceitualmente o catálogo HTML/JSON e o Next.js sem presumir que precisam compartilhar literalmente o mesmo código.

**Aceitação:** alterações de um padrão compartilhado propagam-se às telas correspondentes; variantes têm finalidade definida; verificar responsividade, alinhamento, hierarquia e ausência de regressões funcionais.

### 14 — Preservação das decisões originais de menu e navegação (A)

Corrigir o Next.js conforme as regras originais aprovadas de menu, ordenação, visibilidade, perfil, validação profissional e benefícios contratados. Não promover o menu atual a referência oficial por conveniência.

Recuperar as decisões aplicáveis (incluindo DEC-ID-001, DEC-NAV-003 e DEC-SEG-001) e construir matriz de visibilidade por perfil e condição. Preservar a estrutura visual aprovada. A ocultação de itens não substitui autorização no Backend.

**Aceitação:** comparar menus de cada perfil e condição com a matriz oficial, incluindo validação OAB e benefícios ativos; verificar acesso direto às rotas e permissões de API.

### 15 — Aceites legais durante o onboarding (A)

Preservar DEC-CAD-009. Cadastro comum sem aceite obrigatório; após autenticação, durante o onboarding aplicável, exigir separadamente Termos de Uso e Política de Privacidade. Persistir cada aceite individualmente e de forma versionada no MongoDB.

**Aceitação:** cadastro comum não exige os aceites; onboarding não é concluído sem os aceites exigidos; cada documento possui registro de aceite e versão; verificar jornadas de cliente e advogado e comportamento após novo login.

## 3. Ordem de execução sugerida (não constitui nova decisão)

1. Inventário de decisões, contratos de API, estados e componentes; identificar divergências e lacunas.
2. Verificar isolamento dos ambientes e funcionamento do cadastro normal.
3. Preparar população inicial realista e referência de restauração.
4. Adequar Mock às APIs existentes e validar operações administrativas legítimas.
5. Corrigir regras de OAB, menu e aceites conforme as deliberações.
6. Executar jornadas completas e assistidas, incluindo restauração restrita.
7. Conduzir auditoria visual comparativa e consolidar componentes mediante aprovação.
8. Sincronizar catálogo de decisões, jornadas, telas, documentação e evidências.

## 4. Evidências e controle de entrega

Para cada definição, registrar arquivos alterados, decisões relacionadas, contratos utilizados, testes executados, resultado observado e pendências. Distinguir implementação, teste estático, teste em navegador e validação de persistência. Não declarar uma jornada homologada apenas porque existe uma tela ou endpoint.

Testes mínimos: novo cadastro, onboarding, aceites, validação OAB, menus condicionais, interação entre dois usuários, interação assistida, reset de integrante inicial e impossibilidade de reset de novo usuário. Para a conciliação visual, apresentar evidências comparativas antes de substituir padrões.

## 5. Limitações e assuntos não deliberados

Este documento consolida as 15 questões da conversa; não representa auditoria exaustiva de todas as decisões históricas. Não foram verificados nesta exportação o código atual, os contratos completos de API, o banco implantado ou a equivalência dos componentes HTML/JSON e Next.js. A viabilidade de restauração integral pelas APIs normais permanece condicionada à cobertura real dos contratos.

A escolha de provedores de localização, a restauração geral da base, a política detalhada de revalidação automática e outras divergências não expressamente resolvidas permanecem fora desta aprovação. A ordem de execução e os critérios de aceitação acima são detalhamentos técnicos propostos para operacionalizar as decisões, não novas regras de negócio aprovadas.

O patch atualiza registros documentais; não altera código funcional nem banco.
