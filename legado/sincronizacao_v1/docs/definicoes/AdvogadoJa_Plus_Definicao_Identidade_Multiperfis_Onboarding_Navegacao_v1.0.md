# AdvogadoJá Plus — Identidade única, múltiplos perfis, onboarding e navegação contextual

| Identificação | Valor |
|---|---|
| Documento | AJ-MULTIPERFIS-001 |
| Versão | 1.0 |
| Data | 08/12/2026 |
| Projeto | AdvogadoJá Plus — revisão funcional do Projeto 14, sobre a base do Projeto 13 |
| Origem | Q007, desdobramentos Q007.1 e Q007.2 e discussão posterior de Home, header e permissões |
| Status | Consolidação para revisão: decisões aprovadas, diretrizes discutidas e pendências identificadas separadamente |
| Destino sugerido | `docs/AdvogadoJa_Plus_Definicao_Identidade_Multiperfis_Onboarding_Navegacao_v1.0.md` |

> **Escopo desta entrega:** documento de definição funcional e orientação arquitetural. Não altera os HTMLs, contratos JSON, código, banco de dados ou questionário original. As regras novas devem ser validadas antes de sua incorporação ao contrato canônico e à implementação. Este documento é a referência proposta para a próxima revisão dos menus e headers, sem substituir silenciosamente as definições anteriores.

## 1. Objetivo

Permitir que uma mesma pessoa utilize o AdvogadoJá Plus como Cliente e Advogado, inclusive com acesso a Escritório e Área Estudante, sem criar contas independentes, repetir os dados pessoais ou realizar um novo login a cada mudança de área.

A experiência deve preservar as Homes e os fluxos específicos existentes. O menu apresenta os acessos disponíveis para a conta; o header identifica somente a área da tela atual; a Home de entrada é determinada pelo primeiro perfil cadastrado; e as permissões são verificadas separadamente para cada área e operação.

A evolução é funcional e estrutural, não uma reformulação da identidade visual.

## 2. Conceitos que não devem ser confundidos

| Conceito | Responsabilidade | Exemplo |
|---|---|---|
| Identidade | Identificar uma pessoa e sua conta de autenticação | ID da conta, CPF, e-mail e credenciais |
| Perfil inicial | Registrar o primeiro tipo de conta escolhido no cadastro | Cliente |
| Perfis habilitados | Indicar quais papéis de negócio a identidade possui | Cliente e Advogado |
| Onboarding por perfil | Controlar o preenchimento e a conclusão das exigências específicas | Cliente concluído; Advogado em andamento |
| Contexto de navegação | Identificar a área à qual pertence a tela corrente | Advogado, mesmo tendo iniciado como Cliente |
| Plano/benefício | Conceder acesso conforme direito contratado e vigente | Plano Estudante ativo |
| Vínculo | Representar a relação efetiva entre advogado e escritório | Integrante de um escritório |
| Permissões | Determinar se uma operação é autorizada | Visualizar equipe, editar dados ou distribuir solicitações |

O perfil inicial não se transforma no perfil da última tela visitada. O contexto atual não altera a identidade. Um plano não cria um segundo usuário. Um vínculo não concede automaticamente todas as permissões de administração.

### 2.1. Visão conceitual

```text
Identidade única / autenticação comum
├── Perfil inicial: Cliente OU Advogado
├── Perfil Cliente (quando habilitado)
│   ├── Onboarding Cliente
│   └── Permissões e dados próprios
├── Perfil Advogado (quando habilitado)
│   ├── Onboarding Advogado
│   ├── Validação da OAB e disponibilidade
│   ├── Permissões e dados profissionais
│   └── Escritório (vínculo e permissões próprias)
├── Área Estudante (direito de acesso por plano)
├── Benefícios contratados (ex.: IA Jurídica)
└── Configurações comuns e específicas por perfil

Contexto da tela corrente → subtítulo do header
Primeiro perfil cadastrado → Home padrão de entrada
Perfis + direitos + vínculos → composição do menu
Permissões verificadas → autorização efetiva de cada operação
```

A árvore descreve relações funcionais, não a estrutura física de coleções do MongoDB nem uma definição de endpoints.

## 3. Cadastro único e ativação dos perfis

### 3.1. Cadastro inicial

A pessoa escolhe o perfil com o qual deseja começar: Cliente ou Advogado. O cadastro comum cria uma única identidade. O perfil inicial deve ser conservado mesmo que outro perfil seja habilitado depois.

Preservar a confirmação de e-mail antes do primeiro acesso, inclusive onboarding, conforme C01-D10. Após confirmação, o retorno ocorre pelo Login, sem login automático. Preservar também as decisões Q001–Q006 sobre reenvio, expiração, tratamento de links e recuperação de senha. O conteúdo obrigatório dos dados pessoais permanece em discussão na Q008.

A seleção de perfil não deve ser repetida no Login de uma conta existente. A sessão e o contexto autorizado devem ser obtidos de fonte confiável, conforme C01-D01.

### 3.2. Ativação posterior

Uma conta autenticada pode iniciar a habilitação de um segundo perfil por:

```text
Menu → Configurações → Perfis e áreas → Habilitar Cliente/Advogado
```

Essa ação conduz ao onboarding específico do novo perfil, reutilizando os dados comuns já existentes e solicitando somente os complementos pertinentes. Não criar novo CPF, nova identidade ou nova senha. Não repetir a confirmação de e-mail se o endereço já estiver confirmado e não tiver sido alterado.

Se o perfil estiver em andamento, a interface deve permitir retornar ao processo. A forma exata de retomada (última etapa ou primeira etapa com dados reaproveitados) continua pendente na Q020/C01-P04. Não presumir persistência intermediária no banco: a decisão anterior de não persistir etapas intermediárias deve ser preservada até revisão explícita.

### 3.3. Tentativa de cadastro novamente

O usuário pode desconhecer a opção Perfis e áreas e tentar criar conta novamente, começando pelo outro tipo de perfil. A regra vale nos dois sentidos.

- Identidade já existente: não criar segunda conta com o mesmo CPF ou e-mail.
- Orientar o usuário a entrar na conta existente e habilitar o perfil pretendido em Perfis e áreas.
- Não associar um novo perfil apenas porque alguém informou CPF ou e-mail de uma conta existente. Exigir autenticação válida para confirmar a titularidade e efetivar a ativação.
- Em fluxos públicos, preservar mensagens que evitem a exposição indevida da existência e dos dados da conta; a redação exata e a resolução de divergência entre CPF e e-mail ficam para detalhamento da Q010.

Exemplo de texto para contexto em que a existência da conta possa ser comunicada com segurança: “Acesse sua conta existente para habilitar novas áreas em Configurações > Perfis e áreas.”

## 4. Onboardings independentes (Q007.1)

A conclusão deve ser controlada por perfil, não por uma única flag global que possa bloquear toda a conta durante uma nova habilitação.

### 4.1. Cliente

Reutilizar a jornada C01 e suas decisões aprovadas: localização de referência, confirmação da localização, preferências de contato opcionais e conclusão. Preservar os caminhos manual/automático e o tratamento dos estados de localização do contrato.

A conclusão deve ocorrer mediante sucesso da gravação final, conforme C01-D08. Um cliente já concluído não repete esse onboarding quando habilita Advogado.

### 4.2. Advogado

Reutilizar a jornada A01: dados da OAB, dados profissionais e acadêmicos, áreas de atuação, perfil profissional, disponibilidade inicial, escolha de escritório (opcional), revisão e conclusão, respeitando a ordem e as ramificações do contrato existente. Esta enumeração não redefine a sequência canônica de telas.

Conclusão do onboarding e validação da OAB são estados distintos. A disponibilidade de operações profissionais continua condicionada às regras existentes de validação. Sem OAB validada, manter a composição profissional restrita prevista nos menus anteriores; os detalhes de conclusão e liberação do perfil são objeto da Q051.

### 4.3. Primeiro acesso versus inclusão de outro perfil

| Situação | Comportamento esperado |
|---|---|
| Conta nova, onboarding obrigatório inicial incompleto | Conduzir ao onboarding correspondente; não liberar funcionalidades pós-Home protegidas desse perfil |
| Cliente concluído inicia onboarding Advogado | Cliente continua disponível; apenas acesso ao novo perfil segue suas exigências |
| Advogado concluído inicia onboarding Cliente | Profissional continua disponível conforme suas permissões; apenas acesso ao novo perfil segue suas exigências |
| Usuário interrompe onboarding adicional | Não revogar áreas anteriormente habilitadas; permitir retorno ao processo |
| Usuário conclui onboarding adicional | Incorporar o novo perfil à composição autorizada do menu, sem mudar a identidade nem o perfil inicial |

A revisão de C01-D01 deve tornar o guard específico por perfil/área. Uma pendência no onboarding adicional não pode ser interpretada como pendência global da conta. Isso não elimina as verificações comuns de sessão e e-mail confirmado.

**Proposta de navegação a validar:** após concluir uma ativação adicional, abrir a Home do perfil recém-habilitado naquela sessão, mas conservar a Home inicial nos acessos futuros. O caminho de saída do onboarding adicional para uma área já liberada também precisa de definição visual; não adicionar um novo botão ao HTML sem aprovação.

## 5. Home padrão e contexto corrente

Diretriz expressa pelo responsável após Q007.2: a primeira Home após o Login deve corresponder ao primeiro perfil cadastrado, mesmo quando a conta já tiver ambos os perfis.

| Perfil inicial | Perfis habilitados hoje | Home padrão |
|---|---|---|
| Cliente | Cliente | `client_home` |
| Cliente | Cliente + Advogado | `client_home` |
| Advogado | Advogado | `lawyer_home` |
| Advogado | Advogado + Cliente | `lawyer_home` |

A contratação de Estudante ou o vínculo com Escritório não altera a Home padrão. A navegação anterior também não a altera. Não criar Home híbrida nem nova tela de seleção de perfil após Login.

A Splash com sessão válida e o Login devem compartilhar a política de entrada de C01-D01, respeitando o primeiro perfil e seus estados autorizativos. Não exibir a Home transitoriamente antes de verificar a sessão. A navegação normal para outras Homes acontece pelo menu da mesma sessão.

**Exceção a definir:** o destino de entrada quando o perfil inicial estiver desativado, bloqueado ou não mais disponível. Não escolher automaticamente outra Home sem aprovação da regra de contingência. Uma política de deep link após autenticação também permanece aberta.

## 6. Header contextual: uma área por vez

### 6.1. Regra principal

O subtítulo do header representa o contexto da tela atual, e não a lista de perfis habilitados. Por isso, a proposta H3-CA (“Cliente + Advogado”) da definição de header v1.2 deve ser retirada na próxima revisão. Não confundir a identificação geral da conta no drawer com o subtítulo do componente `brand`.

Exemplo: uma pessoa que começou como Cliente e posteriormente habilitou Advogado entra pela Home Cliente. Ao abrir Atendimentos profissionais, o subtítulo muda para Advogado. Ao abrir Meus cursos, muda para Estudante. A mudança não cria nova sessão nem altera a Home de entrada dos próximos acessos.

### 6.2. Matriz funcional

| Situação / tela | Composição | Subtítulo | Menu e sino | Barra de título |
|---|---|---|---|---|
| Splash e Boas-vindas | H0 existente | Ausente | Não | Ausente |
| Login, cadastro comum, recuperação, redefinição | H1 existente | Ausente | Não | Título próprio da tela |
| Onboarding Cliente, inicial ou adicional | H2-C existente | Cliente | Não, padrão H2 | Título da etapa |
| Onboarding Advogado, inicial ou adicional | H2-A existente | Advogado | Não, padrão H2 | Título da etapa |
| Home e telas Cliente | H3-C existente | Cliente | Sim | Título da tela |
| Home e telas Advogado | H3-A existente | Advogado | Sim | Título da tela |
| Home e telas Estudante | H3, variante contextual proposta H3-E | Estudante | Sim | Título da tela |
| Home e telas Escritório | H3, variante proposta H3-O | Escritório (a confirmar) | Sim | Título da tela |
| Configurações de Cliente | H3-C | Cliente | Sim | Título da tela |
| Configurações de Advogado | H3-A | Advogado | Sim | Título da tela |
| Configurações da conta, Perfis e áreas e telas comuns | H3 | Regra a definir | Sim | Título da tela |
| IA Jurídica | H3 se adotado na revisão do módulo | Regra a definir | A confirmar no contrato | Título próprio |

H3-E e H3-O são nomes sugeridos para documentar variantes do mesmo componente, não IDs canônicos já existentes nem componentes novos.

Durante onboarding, a identificação é do perfil em ativação, inclusive quando o usuário já possui outro perfil. Essa é a interpretação preferida pelo responsável na discussão, a ratificar na revisão do documento. Não usar “Cliente + Advogado” e não exibir Estudante no onboarding de Cliente/Advogado. O cadastro comum permanece sem subtítulo.

Preservar a exceção de `office_create`: no estado 0, criação opcional dentro do onboarding, manter H2-A e subtítulo Advogado. No estado 1, entrada pela área profissional pós-Home, manter H3 e decidir seu subtítulo conforme a regra de contexto aplicável ao fluxo de Escritório. O rótulo Escritório foi sugerido, mas não houve confirmação explícita. Não alterar a composição dos estados nem a regra do badge sem decisão.

Para telas comuns, há duas alternativas a decidir: conservar o contexto de origem ou usar uma apresentação neutra sem subtítulo. Não inferir o contexto pela quantidade de perfis nem pelo último valor arbitrário em armazenamento local.

### 6.3. Separação da barra de título

O nome da tela continua pertencendo ao `title_header`. Exemplo: subtítulo Advogado no `brand` e título Atendimentos na faixa branca. O header não deve receber nome do escritório, status da OAB, saldo, papéis administrativos ou dados adicionais como parte desta revisão.

O badge do sino mantém suas regras próprias e não depende da quantidade de perfis. A eventual segmentação de notificações por área não está decidida.

## 7. Menu lateral unificado

O componente `menu_drawer` reúne todas as áreas autorizadas, independentemente da tela atual. Deve ser um único componente compartilhado e contextual, não uma cópia diferente por combinação de perfis.

### 7.1. Hierarquia de referência: Cliente + Advogado + Escritório + Estudante

Exemplo com OAB validada, vínculo ativo e Plano Estudante ativo. Os itens abaixo preservam a nomenclatura das definições anteriores e a reorganização discutida.

```text
Identificação da conta
├── Área Cliente
│   ├── Início
│   ├── Minhas solicitações
│   ├── Contatos liberados
│   ├── Meu perfil
│   └── Planos
├── Área Profissional
│   ├── Início
│   ├── Atendimentos
│   ├── Meu perfil
│   ├── Disponibilidade
│   ├── Planos
│   ├── Escritório
│   │   ├── Início Escritório
│   │   ├── Equipe jurídica
│   │   ├── Convites
│   │   ├── Distribuição interna
│   │   └── Dados do escritório
│   └── IA Jurídica [somente se benefício contratado estiver ativo]
├── Área Estudante
│   ├── Início Estudante
│   ├── Catálogo de cursos
│   ├── Meus cursos
│   └── Dados acadêmicos
├── Configurações
│   ├── Configurações da conta
│   ├── Perfis e áreas
│   ├── Configurações de Cliente
│   └── Configurações de Advogado
└── Rodapé
    ├── Sair
    ├── Versão da aplicação
    └── Disque 190
```

O cartão Online/Offline permanece condicionado à OAB validada e à existência do perfil Advogado. No simulador v03 foi colocado dentro da Área Profissional; esta localização visual ainda deve ser ratificada. Sem OAB validada, ocultar cartão e Atendimentos, exibir Validar OAB e manter o item Disponibilidade, conforme definição AJ-MENU-ADV-001.

IA Jurídica não é automaticamente concedida pelo Plano Estudante nem pelo vínculo com Escritório. Sua posição dentro da Área Profissional reproduz a proposta v03; a posição definitiva ainda deve ser validada.

Planos e Meu perfil foram mantidos em cada bloco para evitar excluir funcionalidades definidas anteriormente. Sua eventual centralização é pendente. A expansão inicial dos macroitens e o texto de identificação de uma conta multiperfil no drawer também permanecem abertos. O veto ao subtítulo combinado no header não decide esse rótulo de identificação do drawer.

### 7.2. Configurações como área independente (Q007.2)

Configurações aparece uma única vez no menu. Retirar os acessos duplicados de Configurações da Área Cliente e da Área Profissional. Preservar as páginas específicas já definidas (`client_settings` e `lawyer_configuracoes`) e direcionar a elas pelos novos subitens.

| Item | Somente Cliente | Somente Advogado | Ambos |
|---|:---:|:---:|:---:|
| Configurações da conta | Sim | Sim | Sim |
| Perfis e áreas | Sim | Sim | Sim |
| Configurações de Cliente | Sim | Não | Sim |
| Configurações de Advogado | Não | Sim | Sim |

Configurações da conta reúne assuntos comuns da identidade; Perfis e áreas é a entrada de habilitação dos perfis. O conteúdo exato desses destinos, a separação de preferências e os identificadores/rotas novos ainda precisam de definição. Não duplicar credenciais ou preferências comuns sem necessidade. As configurações de um escritório ainda não foram reposicionadas: Dados do escritório permanece no próprio módulo, como no v03, até decisão.

### 7.3. Condições de composição

| Item ou área | Condição |
|---|---|
| Área Cliente | Perfil Cliente habilitado, respeitando conclusão e permissões próprias |
| Área Profissional | Perfil Advogado habilitado, respeitando conclusão e permissões próprias |
| Escritório | Perfil Advogado e vínculo ativo/efetivado; convites ou pedidos pendentes não habilitam o macroitem |
| Área Estudante | Direito vigente ao Plano Estudante, uma única entrada para a conta |
| IA Jurídica | Benefício vigente e elegibilidade do módulo; não basta um plano qualquer |
| Configurações específicas | Perfil correspondente habilitado |

Um módulo opcional sem direito confirmado deve ficar oculto, preservando o padrão visual dos menus anteriores. As ofertas comerciais continuam acessíveis pelos caminhos de Planos pertinentes. Não confundir cancelamento agendado com perda imediata do direito vigente; respeitar as regras de cobrança existentes. Esgotamento de créditos da IA não implica ocultar a área quando o benefício permanece ativo.

## 8. Escritório e Estudante

### 8.1. Escritório

Escritório é subordinado à Área Profissional e não um terceiro perfil da identidade. O fluxo existente de escolha/criação de escritório pode ocorrer no onboarding de Advogado, inclusive quando esse é o primeiro perfil ou quando um Cliente habilita Advogado posteriormente. A etapa é opcional no contrato atual; a confirmação da opcionalidade, retomada e regras de criação/vínculo será tratada na Q052 e nas questões de Escritório (Q072–Q078).

Após o onboarding, a conta profissional deve dispor de caminho para estabelecer vínculo, conforme as jornadas A10/A11. O macroitem só aparece com vínculo efetivo e vigente. A capacidade de criar, convidar, distribuir solicitações ou editar dados depende de autorização própria; pertencer a um escritório não equivale a administrá-lo. A participação em vários escritórios e a seleção do contexto de escritório não estão decididas (Q073).

### 8.2. Área Estudante

É uma área independente, habilitada pelo plano ativo, conforme Q007. Não exige refazer o onboarding de Cliente ou Advogado e não cria uma identidade adicional. Dados acadêmicos próprios continuam pertencendo à área acadêmica; não se presume que os dados acadêmicos profissionais sejam equivalentes. Qualquer fluxo acadêmico complementar deve seguir as definições específicas do módulo.

O header mostra Estudante ao navegar em telas acadêmicas autorizadas, seja qual for o perfil inicial. A Área Estudante não muda a Home inicial, não aparece no onboarding dos perfis e não habilita automaticamente a IA Jurídica.

## 9. Permissões, sessão e isolamento das áreas

A distinção discutida pelo responsável entre área e permissão é fundamental: o contexto determina quais regras se aplicam; a autorização efetiva depende da identidade autenticada, do perfil, dos direitos vigentes e das permissões da operação.

| Área | Verificações necessárias, em nível conceitual |
|---|---|
| Cliente | Sessão válida, perfil concluído/habilitado e acesso aos próprios dados e solicitações |
| Advogado | Sessão, perfil profissional, requisitos da operação, situação da OAB e elegibilidade aplicável |
| Escritório | Perfil profissional, vínculo vigente com o escritório correto e permissão específica da operação |
| Estudante | Sessão e direito vigente ao benefício acadêmico; autorizações de conteúdo quando aplicáveis |
| IA Jurídica | Elegibilidade, benefício vigente e controle de créditos para operações que os consomem |
| Configurações | Titularidade da conta e permissões do contexto específico quando houver |

O menu e o header não são mecanismos de segurança. Uma URL direta, alteração do DOM, mudança de subtítulo ou edição de estado local não concede acesso. Next.js deve apresentar somente a navegação pertinente e aplicar os guards adequados; o Node/backend deve conferir a autorização na operação protegida, com dados confiáveis da conta e do vínculo. A autenticação Firebase/Node segue as decisões existentes; não se introduz nova autenticação por área.

Ao perder acesso a uma área, recalcular o menu e impedir operações protegidas também nas telas já abertas, sem retirar acessos independentes que continuam válidos. O destino visual após revogação precisa ser definido. As permissões granulares de cada módulo permanecem nas respectivas especificações.

### 9.1. Contrato lógico sugerido para revisão técnica

| Informação lógica | Responsabilidade |
|---|---|
| `accountId` | Referência estável à identidade única |
| `initialProfile` | Primeiro perfil cadastrado; política de entrada |
| `profiles.client` / `profiles.lawyer` | Estado e conclusão por perfil, separadamente |
| `currentArea` | Contexto da tela corrente, resolvido pela navegação autorizada |
| OAB, disponibilidade, vínculos | Estado profissional confirmado |
| Direitos de planos e benefícios | Elegibilidade atual para módulos |
| Permissões | Autorizações específicas de recurso e operação |

São nomes conceituais sugeridos. Não substituir mecanicamente `accountType`, `onboardingComplete`, `context.profileLabel` ou `menuContext` sem revisar consumidores e compatibilidade. Em especial, `context.profileLabel` hoje é usado pelo header e não deve continuar derivado apenas do perfil de origem quando a regra contextual for incorporada. O banco, os DTOs, a migração de contas existentes e o código não foram auditados nesta entrega.

## 10. Cenários para revisão e homologação futura

| ID | Cenário | Resultado esperado |
|---|---|---|
| MP-01 | Nova conta inicia como Cliente | Cadastro único, onboarding Cliente; entrada pela Home Cliente |
| MP-02 | Nova conta inicia como Advogado | Cadastro único, onboarding profissional; entrada pela Home Advogado |
| MP-03 | Cliente habilita Advogado em Perfis e áreas | Apenas onboarding profissional; Cliente não é removido |
| MP-04 | Advogado habilita Cliente | Apenas onboarding Cliente; Profissional não é removido |
| MP-05 | Tentativa de cadastro com identidade existente | Não duplicar; orientar autenticação e ativação segura do perfil |
| MP-06 | Abandonar onboarding adicional | Áreas previamente habilitadas permanecem utilizáveis |
| MP-07 | Cliente inicial, ambos habilitados, novo Login | Home Cliente, header Cliente |
| MP-08 | Advogado inicial, ambos habilitados, novo Login | Home Advogado, header Advogado |
| MP-09 | Navegar de Cliente a Atendimentos autorizados | Header Advogado, mesma identidade e sessão |
| MP-10 | Ambos os perfis e Estudante ativo | Um único macroitem Estudante; header Estudante em suas telas |
| MP-11 | Vínculo ativo com Escritório | Macroitem subordinado à Área Profissional; operações limitadas por permissão |
| MP-12 | Convite pendente ou vínculo suspenso | Escritório não habilitado no menu |
| MP-13 | OAB pendente | Validar OAB no lugar de Atendimentos; sem switch Online/Offline |
| MP-14 | Configurações com um perfil | Somente a configuração específica correspondente, além das comuns |
| MP-15 | Configurações com os dois perfis | Configurações de Cliente e Advogado disponíveis, sem duplicar macroitem |
| MP-16 | Onboarding adicional em conta multiperfil | Subtítulo referente ao perfil em ativação, conforme diretriz a ratificar |
| MP-17 | Plano Estudante perde vigência | Ocultar módulo; impedir uso de conteúdo protegido; demais áreas continuam |
| MP-18 | Tentativa de URL direta não autorizada | Negar acesso independentemente do menu/header |
| MP-19 | Alterar área atual | Não alterar perfil inicial, dados pessoais ou credenciais |
| MP-20 | Criação de escritório dentro do onboarding | Preservar H2-A, título/estado canônico e opcionalidade vigente |
| MP-21 | Abrir configuração específica de outro perfil habilitado | Contexto da configuração selecionada, não do perfil inicial |
| MP-22 | Comparação visual com referências originais | Mesma identidade visual, marca, cores, fundo, tipografia e controles compartilhados |

Estes são critérios de aceite propostos, não resultados de testes executados.

## 11. Preservação do design na próxima revisão HTML

Manter a base dos HTMLs existentes e alterar somente as estruturas necessárias. Não substituir os SVGs originais, redesenhar a marca ou alterar o tema para representar os novos perfis.

| Elemento | Referência a preservar |
|---|---|
| Fundo do header | `#10233f` |
| Fundo do menu lateral | `#394675` |
| Fundo externo dos simuladores | `#eef2f6` |
| Texto do header/menu | `#ffffff` |
| Sufixo Plus e badge do header | `#d9b65b` |
| Subtítulo do header | `#dbe3ee`, 10 px, peso 600 |
| Ícones do menu | Assets originais, traço `#bcccec` |
| Rótulos/chevrons | `#b8c8e8` e `#bfd4f4`, conforme região |
| Barra de título | Fundo branco, texto `#10233f`, divisor `#dbe3ee` |
| Header compartilhado | Altura mínima 64 px, padding 10 px / 18 px; logo original 28 px; botões 40 × 40 px |
| Menu | Recuos, divisores, realces, avatar, rodapé e expansão conforme v01/v03 |

Preservar responsividade, foco visível, acessibilidade de expansão e navegação, comportamento do overlay, menu/sino e badge condicional. A mudança de subtítulo não deve alterar as dimensões estruturais das faixas.

Na próxima revisão, o simulador deve permitir variar independentemente: primeiro perfil, perfis habilitados, contexto de tela, onboarding, OAB, vínculo e benefícios. As opções do simulador são fictícias; não são controles do produto nem autorizações reais. Deve ser possível demonstrar as transições entre as áreas mantendo o mesmo menu de acessos, além de comparar os exemplos originais. Não alterar os arquivos v01 históricos.

## 12. Registro de decisões e pendências

| Referência | Estado | Síntese |
|---|---|---|
| Q007 | Aprovada explicitamente | Identidade única; Cliente e Advogado simultâneos; menu dinâmico; Escritório dentro da Área Profissional; Estudante independente por plano ativo |
| Q007.1 | Aprovada em conversa | Cadastro único; onboarding por perfil; ativação posterior nos dois sentidos; evitar duplicidade; áreas existentes continuam disponíveis |
| Q007.2 | Aceita com ajuste em conversa | Perfis e áreas dentro de Configurações; Configurações independente, subitens específicos conforme perfis |
| Home inicial | Diretriz expressa | Primeiro perfil define a Home padrão, mesmo após adicionar outro perfil |
| Header pós-Home | Diretriz expressa | Subtítulo da área corrente; Cliente, Advogado e Estudante separadamente; não usar combinação Cliente + Advogado |
| Header onboarding | Preferência discutida, a ratificar | Subtítulo do perfil em ativação; não usar soma de perfis nem Estudante |
| Permissões por área | Diretriz discutida | Acesso e operações sujeitos às regras e permissões da respectiva área |

### 12.1. Pontos que ainda exigem decisão

1. Confirmar o rótulo Escritório no header pós-Home e o contexto de `office_create` fora do onboarding.
2. Confirmar a apresentação H2 do onboarding adicional e o controle de saída/retorno às áreas existentes; detalhar retomada sem conflitar com Q020.
3. Definir header de telas comuns (Configurações da conta, Perfis e áreas, Planos compartilhados se adotados, notificações e suporte) e IA Jurídica.
4. Definir se o cadastro inicial permite selecionar ambos os perfis de uma vez; a regra discutida contempla início por um perfil e inclusão posterior, sem fechar essa alternativa.
5. Definir destino imediato após ativação adicional, contingência se o perfil inicial ficar indisponível, e desativação/reativação de perfis.
6. Revisar separação do conteúdo de Configurações, eventual configuração de Escritório, centralização de Planos e Meu perfil, localização do cartão Online/Offline, posição da IA e expansão inicial.
7. Conciliar regras específicas com Q008 (campos pessoais), Q010 (CPF/identidade), Q020 (retomada), Q051/Q052 (onboarding profissional e escritório), Q072–Q078 (escritório), Q085 (preferências pós-Home) e demais questões pertinentes.
8. Detalhar autorização, dados de contexto, migração e impacto nos contratos e rotas após inspeção do Front, Node e MongoDB. Não presumir suporte multiperfil já implementado.

Os desdobramentos da Q007 não devem renumerar as 93 perguntas originais. Q008 permanece pendente. O documento não registra automaticamente respostas no armazenamento local do questionário.

## 13. Rastreabilidade e próximos artefatos

| Fonte conferida | Uso na consolidação |
|---|---|
| `Questionario_AdvogadoJa_Plus_Autocontido.html` (estudo 1.0.4) | Q007 e questões relacionadas; C01-D01/D08/D10 e jornadas C01, A01, A02, A03, A10–A12, C11, C12/A14 |
| `AdvogadoJa_Menu_Home_Cliente_Definicao_v1.0.md` e HTML v01 | Nomes de itens, direitos de acesso, páginas, hierarquia histórica e identidade visual |
| `AdvogadoJa_Menu_Home_Advogado_Definicao_v1.0.md` e HTML v01 | OAB, disponibilidade, Escritório, Estudante, IA, regras de visibilidade e rodapé |
| `AdvogadoJa_Menu_Unificado_Definicao_v03.md` e HTML v03 | Menu multiperfil, Configurações independente e pendências da revisão |
| `AdvogadoJa_Headers_Definicao_v1.2.md` | H0–H3, marca, barra de título, exceção `office_create`, tokens e proposta H3-CA a revisar |
| `REVISAO_MULTIPERFIS_Q007.md` | Registro das alterações documentais anteriores |
| Discussão com o responsável em 08/12/2026 | Aprovações Q007/Q007.1/Q007.2 e diretrizes posteriores |

A definição histórica dos headers v1.2 ainda usa o subtítulo do perfil de origem nas áreas adicionais e acrescenta a proposta H3-CA. Essas regras entram em conflito com a nova diretriz de header contextual e precisam ser revisadas expressamente, incluindo matriz de estados, exemplos e critérios de aceite — não apenas o texto de um seletor. Também é preciso revisar a regra global de onboarding de C01-D01 para acomodar perfis independentes, preservando sua finalidade de proteção de acesso.

**Ordem sugerida de trabalho:** (1) revisar este MD com o responsável e fechar as pendências pertinentes; (2) atualizar a definição e os HTMLs de header e menu unificado, mantendo o design; (3) conciliar as jornadas, decisões do questionário e contratos canônicos; (4) revisar modelagem e implementação; (5) executar testes funcionais e de autorização.

**Limite da entrega:** apenas este arquivo Markdown foi criado. Os HTMLs, os documentos anteriores, o ZIP e o questionário permanecem inalterados.
