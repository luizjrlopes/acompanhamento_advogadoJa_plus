# Decisões — AdvogadoJá Plus V1

Fonte: `AdvogadoJa_Centrais_V9.zip`. Transcrição dos 108 registros da Central de Decisões, seguida dos 19 registros de estudo e instruções AGENTS. Preservar status, ressalvas e histórico; registros provisórios não são homologação. Em divergência, aplicar a última decisão comprovadamente aprovada; se incerto, bloquear e consultar. A proposta atual de backend ativo com Mongo e integrações via Mock deve ser conciliada com instruções históricas; não apagar histórico.

**Regra crítica: DEC-CAD-009 — J01 sem aceites; J03 e J05 com aceites separados obrigatórios.**

## Central de Decisões

### DEC-AUTH-001 — Intervalo de reenvio da confirmação

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q001
- C01-D13

**scopes:** 
- geral

**decision:** Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail.

**rules:** 
- Apresentar a espera antes de disponibilizar novo reenvio.
- Preservar as demais regras de confirmação existentes.

**acceptance:** 
- Verificar intervalo de 60 segundos e que a nova tentativa respeita os demais limites.

**notes:** Detalhes de armazenamento do controle e contador devem ser conciliados com C01-D13; não implicam aprovação de schema.


### DEC-AUTH-002 — Limite de reenvios por conta

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q002
- C01-D13

**scopes:** 
- node
- firebase

**decision:** Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase.

**rules:** 
- Controle por conta no Node.
- Preservar cotas e mecanismos nativos do Firebase.

**acceptance:** 
- Verificar o bloqueio da sexta tentativa no período e respeito às cotas do provedor.

**notes:** A janela, atomicidade e persistência do limite são detalhes técnicos a definir.


### DEC-AUTH-003 — Validade do link de confirmação

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q003
- C01-D10
- C01-D13

**scopes:** 
- node

**decision:** Link de confirmação de e-mail válido por 24 horas no Node.

**rules:** 
- Separar confirmação de e-mail da recuperação de senha.
- Não liberar acesso protegido sem confirmação válida.
- Confirmação obrigatória antes do primeiro acesso, inclusive onboarding e Home. Após confirmar o e-mail, retornar ao Login e autenticar normalmente, sem login automático ou escolha de perfil adicional.

**acceptance:** 
- Conferir o tratamento de links válidos e expirados.

**notes:** O prazo nativo do Firebase não é redefinido aqui.


### DEC-AUTH-004 — Feedback do reenvio

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q004
- C01-D13
- C01-D11

**scopes:** 
- geral

**decision:** Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa.

**rules:** 
- Não afirmar entrega efetiva do e-mail apenas pela aceitação da solicitação.
- Nova tentativa respeita intervalo e limite.
- Preservar formulário e mensagens aprovadas: e-mail vazio “Informe seu e-mail.”; e-mail inválido “Informe um e-mail válido.”; senha vazia “Informe sua senha.”; credenciais incorretas “E-mail ou senha incorretos.”; conta não confirmada após credenciais válidas “Confirme seu e-mail para acessar sua conta.”; falha de conexão “Não foi possível conectar. Tente novamente.”; carregamento bloqueia cliques repetidos. Não revelar existência da conta; permitir reenvio após credenciais válidas.

**acceptance:** 
- Simular sucesso, falha e nova tentativa.

**notes:** 


### DEC-AUTH-005 — Links expirados, inválidos ou já confirmados

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q005
- C01-D13

**scopes:** 
- geral

**decision:** Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login.

**rules:** 
- Não liberar acesso a partir de link inválido.
- Reenvio condicionado a credenciais válidas e limites aplicáveis.

**acceptance:** 
- Conferir os três cenários de link.

**notes:** Redação final e proteção contra enumeração de contas devem ser conciliadas com as regras de segurança.


### DEC-AUTH-006 — Validade da recuperação de senha

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q006
- C01-D09

**scopes:** 
- node
- firebase

**decision:** Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions.

**rules:** 
- Não forçar 60 minutos no Firebase.
- Preservar as regras de recuperação existentes.

**acceptance:** 
- Verificar expiração de 60 minutos no Node e comportamento nativo no Firebase.

**notes:** Nenhuma ativação de serviço pago; prazo nativo exato não foi auditado.


### DEC-ID-001 — Identidade única e perfis simultâneos

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q007

**scopes:** 
- geral

**decision:** Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo.

**rules:** 
- Uma conta, uma sessão, sem duplicação de identidade ou credenciais.
- Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso.
- Ativar outro perfil não altera a identidade.

**acceptance:** 
- Conta com Cliente, Advogado ou ambos; acesso a Escritório e Estudante conforme elegibilidade.

**notes:** Campos obrigatórios DEC-CAD-001 a DEC-CAD-010. Permissões de escritório: DEC-ESC-005 a 008; catálogo e IA: DEC-PLA-001/007 e DEC-IA-001 a 006 (provisórias).

**visual:** identity


### DEC-JOR-001 — Onboarding independente por perfil

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q007.1
- Q007

**scopes:** 
- geral

**decision:** Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis.

**rules:** 
- Vale tanto Cliente → Advogado quanto Advogado → Cliente.
- Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la.
- A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado.
- Interromper o onboarding adicional não bloqueia áreas concluídas.

**acceptance:** 
- Novo Cliente; novo Advogado; ativação nos dois sentidos; interrupção; tentativa de cadastro duplicado.

**notes:** Retomada definida em DEC-JOR-002; escritório opcional em DEC-ESC-001. Destino imediato após conclusão adicional ainda não fechado.

**visual:** onboard


### DEC-NAV-001 — Configurações independentes e segregadas

**category:** design

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q007.2

**scopes:** 
- geral

**decision:** Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados.

**rules:** 
- Configurações da conta e Perfis e áreas são permanentes.
- Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas.
- Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.

**acceptance:** 
- Simular só Cliente, só Advogado e ambos.

**notes:** Conteúdo exato das configurações comuns e de Escritório, centralização de Planos/Meu perfil e novos identificadores não foram aprovados.

**visual:** menu


### DEC-NAV-002 — Home inicial pelo primeiro perfil

**category:** design

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Discussão posterior à Q007.2

**scopes:** 
- geral

**decision:** A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão.

**rules:** 
- Cliente inicial → Home Cliente; Advogado inicial → Home Advogado.
- A área corrente é independente do perfil inicial.

**acceptance:** 
- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.

**notes:** Não define contingência para perfil inicial indisponível nem deep links.

**visual:** home


### DEC-NAV-003 — Header contextual, sem soma de perfis

**category:** design

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Discussão posterior à Q007.2
- C01-D03

**scopes:** 
- geral

**decision:** O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.

**rules:** 
- Menu representa todos os acessos autorizados; header representa a tela corrente.
- Estudante não aparece no onboarding de Cliente/Advogado.
- Preservar cores, fundos, marca, ícones e componentes visuais existentes.
- Reutilizar os headers oficiais e o Plus do componente oficial; Splash e Boas-vindas sem header de navegação. Onboarding Cliente usa variante autenticada sem menu/notificações e faixa de título; não repetir o título da faixa em localização manual e conclusão.

**acceptance:** 
- Navegar pelas três áreas, mantendo a mesma conta e Home inicial; conferir a mudança do subtítulo.

**notes:** Escritório e telas compartilhadas ainda não têm rótulo aprovado. A preferência discutida para onboarding é exibir somente o perfil em ativação; não promover essa preferência a regra fechada.

**visual:** header


### DEC-SEG-001 — Permissões independentes por área

**category:** seguranca

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Discussão posterior à Q007.2

**scopes:** 
- geral

**decision:** O acesso e as operações dependem das permissões da respectiva área; possuir um perfil não concede todos os direitos de outra área ou de administração de escritório.

**rules:** 
- Distinguir identidade, perfil inicial, contexto atual, vínculo, plano e permissão.
- Menu/header não substituem autorização da operação no sistema.

**acceptance:** 
- Verificar acesso direto não autorizado e restrição de operações internas de escritório.

**notes:** Matriz sem OAB: DEC-OAB-002; vínculo exclusivo: DEC-ESC-003; gestão e permissões: DEC-ESC-005 a 008. Endpoints e regras físicas pendentes.


### DEC-CAD-001 — Identificação pessoal no cadastro comum

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q008
- C01-P05

**scopes:** 
- geral

**decision:** Nome, sobrenome, CPF e nascimento obrigatórios; nome do meio, nome social, gênero, foto, nacionalidade e estado civil opcionais.

**rules:** 
- Nome e sobrenome aceitam termos compostos. Nome completo é derivado, sem campo independente.
- RG não é solicitado no cadastro comum.

**acceptance:** 
- Cadastrar com campos mínimos; aceitar nome composto e ausência dos opcionais.

**notes:** Campos adicionais de perfis não são automaticamente obrigatórios.


### DEC-CAD-002 — Identificador de acesso sem username

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q009
- C01-P05

**scopes:** 
- geral

**decision:** Remover nome de usuário do cadastro; utilizar e-mail para login e ID interno para referência da conta.

**rules:** 


**acceptance:** 
- Não exigir nem exibir campo username no cadastro.

**notes:** 


### DEC-CAD-003 — CPF obrigatório, único e validado matematicamente

**category:** seguranca

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q010
- C01-P05

**scopes:** 
- geral

**decision:** CPF único por identidade, normalizado e validado por dígitos verificadores, sem consulta oficial paga nem prova de titularidade na V1.

**rules:** 
- Compartilhar CPF entre os perfis de uma conta.
- Validação matemática não comprova titularidade; tratar duplicidade sem vincular contas automaticamente.

**acceptance:** 
- Rejeitar CPF inválido e duplicado inclusive em criação concorrente.

**notes:** Controles de risco antes do lançamento; evolução em docs/AdvogadoJa_Q010_Validacao_CPF_Evolucao_Pos_V1.md.


### DEC-CAD-004 — Idade mínima de 18 anos

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q011
- C01-P05

**scopes:** 
- geral

**decision:** Na V1, todos os perfis exigem idade mínima de 18 anos.

**rules:** 


**acceptance:** 
- Bloquear cadastro de menor de 18 anos e aceitar a partir do aniversário de 18 anos.

**notes:** 


### DEC-CAD-005 — Telefone com DDI sem verificação SMS

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q012
- C01-P05

**scopes:** 
- geral

**decision:** Celular obrigatório, Brasil como padrão, formato internacional E.164; sem autenticação ou verificação por SMS na V1.

**rules:** 
- Validação de formato por biblioteca gratuita; permitir outros DDIs.
- Confirmação de e-mail permanece independente.

**acceptance:** 
- Validar números nacionais e internacionais; fluxo sem SMS.

**notes:** Bibliotecas discutidas, sem dependência instalada: libphonenumber-js e alternativas Flutter phone_form_field/phone_numbers_parser.


### DEC-CAD-006 — Endereço residencial e reaproveitamento independente

**category:** dados

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q013
- C01-P05
- Q013.1
- Q013.2
- Q013.3

**scopes:** 
- geral

**decision:** Endereço residencial obrigatório e privado, com estrutura internacional; reutilização de endereço em outros contextos depende de confirmação e gera cópia independente.

**rules:** 
- País, CEP/código postal, logradouro, número ou S/N, complemento, bairro/distrito, região/UF e cidade conforme contexto do país.
- ViaCEP no Brasil com preenchimento manual quando indisponível.
- Endereço residencial não é automaticamente localização de busca, profissional, escritório ou fiscal.

**acceptance:** 
- Alterar uma cópia sem alterar as demais; confirmar reutilização e testar fallback manual.

**notes:** 


### DEC-CAD-007 — Foto única da conta

**category:** identidade

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q014
- C01-P05

**scopes:** 
- geral

**decision:** Foto pessoal opcional e compartilhada entre áreas; iniciais quando ausente. Imagem institucional do escritório independente.

**rules:** 


**acceptance:** 
- Trocar foto da conta e verificar reflexo em Cliente e Advogado sem alterar logo do escritório.

**notes:** 


### DEC-CAD-008 — Política de senha V1

**category:** seguranca

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q015
- C01-P05
- C01-D12

**scopes:** 
- geral

**decision:** Mínimo de oito caracteres, sem exigências de composição e sem troca periódica obrigatória; 2FA fora da V1.

**rules:** 
- Permitir colar, mostrar/ocultar, usar gerenciadores e confirmar a senha.
- Manter recuperação por e-mail conforme decisões de autenticação.
- V1 somente e-mail e senha; preservar botões Google e Apple, separador, textos e layout, desabilitados e sem chamadas externas. Login social adiado, não autorizado nesta versão.

**acceptance:** 
- Validar limite mínimo e confirmação; não bloquear senha válida por ausência de símbolos.

**notes:** 


### DEC-CAD-009 — Aceites obrigatórios e versionados

**category:** seguranca

**status:** approved

**date:** 2026-12-14

**sourceRefs:** 
- Q016
- C01-P05

**scopes:** 
- geral

**decision:** Os Termos de Uso e a ciência da Política de Privacidade são obrigatórios no onboarding especializado (J03 Cliente e J05 Advogado), após autenticação e antes de concluir o onboarding. O cadastro comum J01 não exige esses aceites. Exibir os documentos específicos do perfil e registrar os aceites separadamente.

**rules:** 
- Botão de aceite disponível sem exigir rolagem; marcar checkbox ao aceitar.
- Registrar versão, data/hora e conta para cada documento.
- Sem marketing, notícias ou ofertas na V1.
- Aplicar após login, no onboarding correspondente ao perfil; não bloquear criação da conta.

**acceptance:** 
- Permitir criar a conta sem aceites dos documentos do onboarding.
- Impedir conclusão do onboarding sem ambos os aceites do perfil; verificar versões e registros separados.

**notes:** Alteração expressa do usuário em 2026-12-14: os aceites foram transferidos do cadastro comum para o onboarding especializado. Preservados versionamento, registro individual e ausência de marketing na V1. Aviso de tratamento inicial de dados no cadastro permanece a detalhar; não pressupõe aceite obrigatório dos documentos. Minutas jurídicas não vigentes; implementação funcional ainda pendente.

**historico_anterior:** {
  "date": "2026-12-08",
  "decision": "Termos e Política de Privacidade obrigatórios; exibir cada documento em modal e registrar aceites separadamente.",
  "rules": [
    "Botão de aceite disponível sem exigir rolagem; marcar checkbox ao aceitar.",
    "Registrar versão, data/hora e conta para cada documento.",
    "Sem marketing, notícias ou ofertas na V1."
  ],
  "acceptance": [
    "Impedir conclusão sem ambos os aceites; verificar versões e registros separados."
  ],
  "notes": ""
}

**questionJourneys:** 
- J03
- J05
- J04
- J06
- J07


### DEC-CAD-010 — Documentos legais sob responsabilidade do responsável pelo produto

**category:** produto

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q017
- C01-P05

**scopes:** 
- geral

**decision:** Dispensar uma definição funcional adicional para autoria/publicação de documentos legais: o responsável pelo produto escreverá e alterará os textos.

**rules:** 
- A aplicação exibe os documentos e registra os aceites conforme DEC-CAD-009.

**acceptance:** 
- Confirmar disponibilidade dos textos oficiais antes da publicação.

**notes:** Q017 dispensada como pergunta adicional, não como obrigação legal; textos não foram produzidos nem publicados.


### DEC-CAD-011 — Editar bloco e retornar à revisão

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q018
- C01-P05

**scopes:** 
- geral

**decision:** Abrir a tela original do bloco escolhido na revisão; ao continuar com dados válidos, retornar diretamente à revisão.

**rules:** 
- Preservar os demais blocos. Aplicar também na revisão profissional.

**acceptance:** 
- Editar bloco sem percorrer novamente todas as etapas.

**notes:** 


### DEC-CAD-012 — Falha e duplicidade no cadastro

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q019
- C01-P05

**scopes:** 
- geral

**decision:** Preservar dados preenchidos em falha e permitir nova tentativa segura, sem duplicar conta.

**rules:** 
- Erros de campo retornam ao bloco afetado; duplicidade orienta login ou recuperação.
- Bloquear envios concorrentes e permitir continuidade segura.

**acceptance:** 
- Simular falha transitória, erro de campo e envio duplo.

**notes:** 


### DEC-JOR-002 — Retomada por etapas concluídas

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q020
- C01-P04

**scopes:** 
- geral

**decision:** Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional.

**rules:** 
- Etapa incompleta pode precisar ser preenchida novamente.
- Outro perfil já habilitado continua utilizável.

**acceptance:** 
- Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

**notes:** Substitui a premissa anterior de rascunho local e gravação apenas ao final; persistência física e mecanismo de retomada a conciliar com C01-D02/D08.


### DEC-LOC-001 — Localização de busca obrigatória com GPS opcional

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q021
- C01-P01

**scopes:** 
- geral

**decision:** Para concluir o onboarding Cliente, escolher referência de busca por GPS, endereço residencial confirmado ou outro endereço manual.

**rules:** 
- Não exigir GPS; se negado ou indisponível, usar uma opção manual.

**acceptance:** 
- Concluir com GPS negado, endereço residencial ou endereço distinto.

**notes:** 


### DEC-LOC-002 — Geocodificação de endereço completo na V1

**category:** arquitetura

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q022
- C01-P02
- Q022.1

**scopes:** 
- geral

**decision:** Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão.

**rules:** 
- ViaCEP para apoio ao endereço brasileiro e Geoapify na camada de geocodificação, com prioridade ao plano gratuito.
- Reutilizar coordenadas até alteração do endereço; permitir ajuste do ponto no mapa se impreciso.

**acceptance:** 
- Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor.

**notes:** Cotas, chaves, privacidade e condições vigentes devem ser verificadas antes de integrar; sem contratação automática.


### DEC-CLI-001 — Preferências de contato opcionais sem seleção inicial

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q023
- C01-P03

**scopes:** 
- geral

**decision:** WhatsApp, ligação e e-mail opcionais, múltipla escolha, sem canal selecionado por padrão.

**rules:** 
- Não autoriza marketing nem exposição automática do contato.

**acceptance:** 
- Concluir sem canais e com múltiplos canais.

**notes:** 


### DEC-PRO-001 — Formação acadêmica opcional no onboarding

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q047
- A01

**scopes:** 
- geral

**decision:** Todos os dados acadêmicos do advogado são opcionais na V1; podem ser preenchidos posteriormente.

**rules:** 


**acceptance:** 
- Concluir onboarding sem formação preenchida.

**notes:** Não define obrigatoriedade interna de campos de uma formação adicionada.


### DEC-PRO-002 — Dados e apresentação profissional

**category:** produto

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q048
- A01

**scopes:** 
- geral

**decision:** Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento.

**rules:** 
- Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais.

**acceptance:** 
- Concluir com os mínimos e sem foto ou biografia.

**notes:** Seleção e catálogo de áreas permanecem conforme implementação existente (DEC-PRO-004).


### DEC-PRO-003 — Inscrições OAB principal e suplementares

**category:** seguranca

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q049
- A01/A02

**scopes:** 
- geral

**decision:** A inscrição principal é necessária para validar e habilitar operações profissionais, mas pode ser informada após onboarding. Inscrições suplementares são opcionais, múltiplas e validadas individualmente.

**rules:** 
- Número e UF identificam a inscrição; impedir duplicidade; status controlado pelo sistema.
- Comprovação adicional quando necessária; sem inscrição principal validada não criar nem receber atendimentos.

**acceptance:** 
- Onboarding sem OAB; validação independente de suplementares; impedir inscrição duplicada.

**notes:** 


### DEC-PRO-004 — Preservar áreas e especialidades implementadas

**category:** produto

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q050
- A01

**scopes:** 
- geral

**decision:** Preservar o catálogo, a seleção de áreas de atuação e as especialidades já implementadas; não substituir por catálogo do HTML cadastral auxiliar.

**rules:** 


**acceptance:** 
- Comparar catálogo e regras existentes antes e depois da futura implementação.

**notes:** Não aprova novos limites, área principal ou subáreas; implementação existente não foi auditada neste lote.


### DEC-PRO-005 — Conclusão profissional independente da OAB

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q051
- A01

**scopes:** 
- geral

**decision:** Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito.

**rules:** 
- Editar dados e acompanhar validação; revisão conforme DEC-CAD-011.
- Criar ou ingressar em escritório somente com OAB validada.

**acceptance:** 
- Concluir sem OAB e verificar bloqueios, mantendo perfil Cliente utilizável.

**notes:** 


### DEC-ESC-001 — Escritório opcional e ingresso somente por convite

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q052
- A01/A10/A11

**scopes:** 
- geral

**decision:** No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite.

**rules:** 
- Sem solicitação espontânea de ingresso.
- Mostrar módulo Escritório apenas após criação ou vínculo efetivo.
- OAB validada obrigatória para ambos.

**acceptance:** 
- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.

**notes:** 


### DEC-OAB-001 — Validação manual da OAB na V1

**category:** seguranca

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q053
- A02

**scopes:** 
- geral

**decision:** Administração realiza validação manual por fonte oficial gratuita, sem contratação de serviços pagos na V1.

**rules:** 
- Conferir dados e situação da inscrição; solicitar comprovação adicional quando necessária.
- Consulta cadastral isolada não comprova titularidade.

**acceptance:** 
- Registrar análise e resultado manual; verificar comprovação quando exigida.

**notes:** Referência discutida: Cadastro Nacional dos Advogados (https://cna.oab.org.br/); sem integração automática.


### DEC-OAB-002 — Matriz de acesso sem OAB validada

**category:** seguranca

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q054
- A02/A03

**scopes:** 
- geral

**decision:** Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório.

**rules:** 
- Perfil Cliente permanece independente.
- Aplicar autorização real, não somente ocultação na interface.

**acceptance:** 
- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.

**notes:** 


### DEC-OAB-003 — Resultado, correção e reenvio da OAB

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q055
- A02

**scopes:** 
- geral

**decision:** Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado.

**rules:** 
- Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding.
- Manter restrições até aprovação.

**acceptance:** 
- Testar aprovação, reprovação com e sem motivo e reenvio.

**notes:** 


### DEC-OAB-004 — Revalidação e revogação da OAB

**category:** seguranca

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q056
- A02/A08

**scopes:** 
- geral

**decision:** Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação.

**rules:** 
- Alterar foto/biografia não exige revalidação.
- Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis.
- Sem consulta automática periódica na V1.

**acceptance:** 
- Testar alterações, suspensão, notificação e restabelecimento.

**notes:** 


### DEC-DISP-001 — Disponibilidade automática e manual

**category:** produto

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q057
- A04

**scopes:** 
- geral

**decision:** Agenda semanal alterna Online no início e Offline no fim; advogado pode mudar manualmente para qualquer estado a qualquer momento, inclusive fora da agenda, até a próxima transição programada.

**rules:** 
- Alteração manual não muda a agenda.
- Sem OAB validada, não fica Online.
- Atendimentos já iniciados continuam; Offline impede novas solicitações.

**acceptance:** 
- Testar mudança manual nos dois sentidos, próxima transição, ausência de validação e atendimento existente.

**notes:** 


### DEC-DISP-002 — Agenda semanal por intervalos e fuso

**category:** produto

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q058
- A04

**scopes:** 
- geral

**decision:** Configurar dias, múltiplos intervalos por dia, horários diferentes, cópia para outros dias e fuso horário.

**rules:** 
- Impedir sobreposição.

**acceptance:** 
- Testar dois turnos, cópia, conflito e transição no fuso configurado.

**notes:** Tratamento técnico de virada do dia e horário de verão a especificar.


### DEC-DISP-003 — Modalidades e raio presencial livre

**category:** produto

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q059
- A04

**scopes:** 
- geral

**decision:** Na V1, raio presencial definido livremente pelo advogado, sem teto de produto; online sem restrição de distância; híbrido aplica raio apenas ao presencial.

**rules:** 
- Preferências editáveis posteriormente.

**acceptance:** 
- Testar raio configurável e busca online sem limitação geográfica.

**notes:** 


### DEC-DISP-004 — Referência de localização profissional

**category:** produto

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q060
- A04

**scopes:** 
- geral

**decision:** Utilizar endereço profissional cadastrado, GPS ou outro endereço manual como referência do raio presencial.

**rules:** 
- Não expor publicamente coordenadas exatas.

**acceptance:** 
- Testar três origens de localização e cálculo do raio.

**notes:** 


### DEC-ESC-002 — Escritório individual, coletivo, físico ou digital

**category:** produto

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q072
- A10/A11

**scopes:** 
- geral

**decision:** Advogado com OAB validada pode criar escritório individual ou coletivo, físico ou exclusivamente digital; criação na plataforma não constitui sociedade formal.

**rules:** 
- Nome e advogado responsável obrigatórios; outros advogados opcionais.
- Endereço de atendimento obrigatório apenas se houver presencial; telefone, e-mail, WhatsApp institucionais opcionais, com possibilidade de reutilizar contatos profissionais.
- CNPJ opcional no cadastro; registro da sociedade na OAB exigido quando cadastrado como sociedade formal; logo e descrição opcionais.

**acceptance:** 
- Criar escritório digital individual sem telefone institucional; exigir endereço para presencial e registro quando sociedade formal.

**notes:** Requisitos jurídicos de uma sociedade formal devem ser verificados antes da implementação.


### DEC-ESC-003 — Vínculo exclusivo e papéis do escritório

**category:** seguranca

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q073
- A10/A11

**scopes:** 
- geral

**decision:** Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada.

**rules:** 
- Encerrar vínculo anterior antes de ingressar em outro.

**acceptance:** 
- Impedir segundo vínculo ativo inclusive em concorrência.

**notes:** Papéis, saída do proprietário e transferência: DEC-ESC-005; acesso a solicitações: DEC-ESC-007.


### DEC-ESC-004 — Convite por OAB e ingresso automático em 72 horas

**category:** jornadas

**status:** approved

**date:** 2026-12-08

**sourceRefs:** 
- Q074
- A10/A11

**scopes:** 
- geral

**decision:** Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo.

**rules:** 
- Aceitar convite a pessoa ainda não cadastrada; encaminhar para cadastro/onboarding. Conta existente pode receber notificação interna.
- Não exigir CPF para convidar; vínculo definitivo referencia ID interno do advogado.
- Exigir inscrição correspondente validada, OAB principal validada para acesso profissional e ausência de outro vínculo ativo.
- Convite expirado ou cancelado não gera vínculo. Reenvio inicia novo prazo de 72 horas; se validação demorar, requer novo convite.
- Sem aceite manual adicional para efetivar ingresso.

**acceptance:** 
- Testar não cadastrado, já validado, inscrição suplementar, expiração, cancelamento, reenvio, inscrição divergente e vínculo concorrente.

**notes:** Envio e gestão: DEC-ESC-005/007. Validar identidade autenticada e correspondência da inscrição; não confiar no e-mail ou número isolado.


### DEC-BUS-001 — Atualização eficiente da Home Cliente

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q024

**scopes:** 
- geral

**decision:** Ao entrar ou retornar à Home, atualizar os resultados conforme necessidade e validade dos dados, mantendo localização e filtros. Enquanto visível, atualizar disponibilidade por consultas leves a cada 30 segundos, intervalo inicial configurável, quando não houver comunicação por eventos.

**rules:** 
- Preservar mapa e lista sincronizados, posição do mapa e interação; não recriar o mapa nem buscar todos os dados em cada atualização. Carregar mapa apenas quando visível e reutilizar a instância quando possível.
- Aplicar filtros imediatamente; reaproveitar coordenadas e dados válidos; suspender consultas periódicas quando em segundo plano. Falha de conexão: conservar últimos resultados e indicar desatualização.
- HTML/JSON/JS: dados fictícios e atualização simulada local, sem serviço pago. React/Node/MongoDB: consulta leve de disponibilidade e busca própria, separadas da renderização do mapa. Flutter/Firebase: cache local e consulta restrita à disponibilidade necessária, sem reler dados estáticos; avaliar custo de consultas versus eventos.
- Não consumir APIs externas por simples renderização ou alteração de marcadores; monitorar consumo e cotas conforme provedor.
- A disponibilidade profissional é derivada da agenda/ação manual (DEC-BUS-004), sem heartbeat do advogado; a consulta leve da Home não mede presença técnica. Referência GPS segue DEC-BUS-005, sem periodicidade de localização.

**acceptance:** 
- Entrar, retornar, aplicar filtros, aguardar intervalo, colocar em segundo plano e simular falha; verificar mapa/lista e filtros preservados.
- Verificar número de consultas, leituras e carregamentos do mapa; comparar alternativas por plataforma antes da produção.

**notes:** Não presume fornecedor de mapas nem adoção de comunicação em tempo real. Implementação e medições pendentes.


### DEC-BUS-002 — Combinação e persistência dos filtros

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q025

**scopes:** 
- geral

**decision:** Combinar áreas jurídicas por OU, tipo de atendimento e raio com os demais critérios por E, preservando filtros durante a sessão.

**rules:** 
- Aplicar filtro atualiza mapa e lista com o mesmo conjunto. Limpar restaura Todas as áreas, Todos os tipos e 10 km. Nova sessão inicia com padrões.
- Exibir disponibilidade online/offline sem excluir automaticamente profissionais offline; envio e alcance conforme DEC-BUS-004 e DEC-DISP-003.
- HTML/JSON/JS: filtrar dados locais. React/Node/MongoDB: filtrar localmente dados válidos quando suficientes; usar consulta própria e indexada quando necessário. Flutter/Firebase: filtrar em Dart dentro da cobertura válida do cache; consultar apenas dados regionais insuficientes ou vencidos.

**acceptance:** 
- Selecionar duas áreas e um tipo; verificar união das áreas e interseção do tipo/raio.
- Navegar e voltar, limpar e iniciar nova sessão; verificar consistência mapa/lista e ausência de consultas redundantes.

**notes:** Não aprova regra de solicitação a profissional offline. Preservar DEC-DISP-003: atendimento online sem limite de distância; não aplicar raio presencial como impedimento de atendimento online.


### DEC-BUS-003 — Raio de busca e distância geográfica

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q026

**scopes:** 
- geral

**decision:** Manter opções 5, 10 e 20 km, com 10 km inicial. Usar distância geográfica em linha reta, sem API de rotas; sugerir ampliação explícita quando não houver resultados, sem modificar automaticamente o raio.

**rules:** 
- Respeitar raio presencial livre do profissional e DEC-DISP-003; atendimento online não tem limite de distância. Exposição e disponibilidade conforme DEC-BUS-004; recuperação de busca conforme DEC-BUS-006.
- HTML/JSON/JS: cálculo local de distância com coordenadas fictícias. React/Node/MongoDB: índice geoespacial 2dsphere para busca regional; reutilizar dados válidos, calcular/ordenar localmente quando suficiente.
- Flutter/Firebase: consultar apenas a região necessária com índices, mantendo cache de cobertura e validade; calcular distância em Dart (Haversine), filtrar e ordenar localmente; consultar novamente somente se insuficiente ou desatualizado. Não baixar toda a coleção para filtrar.
- A estratégia de consulta regional (incluindo eventual Geohash) deve ser validada por volume, falsos positivos e leituras faturáveis; não é obrigatório usar Geohash.

**acceptance:** 
- Testar 5/10/20 km, limites de distância, ausência de resultado e ampliação explícita; validar raio presencial e elegibilidade online sem confundir distância com percurso.
- Comparar resultados de referência entre as três tecnologias; verificar contagem de leituras, transferência e latência em volumes representativos.

**notes:** Cache não substitui verificação de autorização ou disponibilidade atual para operações críticas. Estratégia regional final sujeita a medição.


### DEC-ARQ-001 — Otimização de custo sem perda de qualidade

**category:** arquitetura

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Aprovação em conversa de 2026-12-11

**scopes:** 
- geral

**decision:** Otimizar custos de infraestrutura, APIs externas, processamento e transferência de dados sem comprometer qualidade, segurança ou experiência do usuário.

**rules:** 
- Reutilizar recursos e resultados válidos; evitar renderizações, consultas e transferências redundantes. Monitorar consumo, configurar alertas de orçamento e cotas quando disponíveis.
- HTML/JSON: simulação sem serviços externos pagos. React/Node/MongoDB: consultas eficientes, índices, cache e payloads adequados. Flutter/Firebase: minimizar leituras, escritas, listeners, funções remotas e tráfego desnecessários, sem enfraquecer regras de segurança.

**acceptance:** 
- Registrar operações por jornada, volume estimado, latência, consumo e custo medido quando aplicável; verificar qualidade e segurança antes de adotar otimização.

**notes:** Nenhum orçamento, tarifa ou teto monetário foi aprovado. Não assumir que serviço gratuito ou cache seja sempre mais barato.


### DEC-ARQ-002 — Três implementações e estratégia por tecnologia

**category:** arquitetura

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Aprovação em conversa de 2026-12-11

**scopes:** 
- geral

**decision:** Manter HTML/JSON/JavaScript, React/Node/MongoDB e Flutter/Firebase como implementações independentes, com mesma definição de produto, design e estados; protótipos servirão de base para a produção.

**rules:** 
- Cada nova decisão deve declarar regra comum e estratégia apropriada para cada uma das três tecnologias, considerando custo, desempenho, segurança, escala e manutenção.
- HTML/JSON/JS: contrato declarativo, motores independentes, simulação e dados locais. React/Node/MongoDB: componentes, estado, APIs e persistência próprios. Flutter/Firebase: widgets, estado, serviços e persistência próprios.
- Não duplicar regras comuns nem forçar uma biblioteca ou formato de implementação nas três plataformas.

**acceptance:** 
- Definir critérios de aceite comuns por tela, estado, contexto e resolução; registrar evidência de cada plataforma separadamente.

**notes:** Estratégias de cenários, Mock/API, Firebase e paridade: DEC-ARQ-005 a 008. Biblioteca de estado, fornecedor de mapas, ferramentas e parâmetros técnicos específicos permanecem pendentes.


### DEC-ARQ-003 — Processamento local prioritário

**category:** arquitetura

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Aprovação em conversa de 2026-12-11

**scopes:** 
- geral

**decision:** Priorizar processamento local quando tecnicamente adequado, seguro e economicamente vantajoso; usar serviços remotos apenas quando necessários.

**rules:** 
- Calcular, filtrar, ordenar, formatar, validar preliminarmente e gerenciar estados no código quando possível; reutilizar cache com cobertura, validade e escopo definidos.
- HTML/JSON/JS: simulação local. React: processamento no cliente quando suficiente; Node/MongoDB para consultas seletivas e operações confiáveis. Flutter/Dart: processamento local, Firebase para persistência, consulta seletiva, autenticação e autorização confiável.
- Não baixar dados excessivos nem confiar no cliente para pagamento, permissões e autorização. Validar operações críticas no servidor ou regras/serviços confiáveis do Firebase.

**acceptance:** 
- Comparar volume de leituras, escritas, transferência e tempo de resposta; testar cache vencido, insuficiente e revogação de acesso; verificar impossibilidade de burlar autorização pelo cliente.

**notes:** Não exige remover toda operação remota; medir alternativas e proteger dados.


### DEC-INF-001 — Testes registrados e publicação gradual

**category:** infra

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Aprovação em conversa de 2026-12-11

**scopes:** 
- geral

**decision:** Adotar testes locais, validação pré-publicação, produção de acesso restrito e produção pública, sem exigir duas infraestruturas pagas permanentes.

**rules:** 
- Testes locais: HTML/JSON contrato, estados, navegação e renderização; React/Node/MongoDB componentes, API e banco isolado; Flutter/Firebase Dart, widgets e Firebase Emulator Suite com regras de segurança.
- Antes de publicar funcionalidade real: verificar segurança, permissões, desempenho, dados, falhas, consumo de APIs e equivalência. Medir custo real quando aplicável; emulador não reproduz cobrança e desempenho real.
- Produção restrita: acesso controlado aos clientes convidados, infraestrutura definitiva, monitoramento de falhas e custos, backups. Testes destrutivos e pagamentos simulados permanecem isolados dos dados reais.
- Produção pública: liberar acesso e verificar DNS, HTTPS, autenticação, redirecionamentos e integrações; Flutter nativo exige verificar distribuição além do DNS.
- Cada funcionalidade tem casos, procedimento, resultado esperado/obtido, evidência e situação por tecnologia. Falhas críticas bloqueiam publicação; testes manuais exigem aprovação registrada.

**acceptance:** 
- Executar os casos aplicáveis à finalidade da entrega, registrar evidências, testar bloqueio de falha crítica, verificar acesso restrito e checklist de liberação pública.

**notes:** Produção restrita não substitui testes prévios. A definição de ferramentas de automação e tolerâncias específicas continua na Q097.


### DEC-INF-002 — Distribuição incremental do APK Flutter

**category:** infra

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Aprovação em conversa de 2026-12-11

**scopes:** 
- flutter
- firebase
- infra

**decision:** Permitir APK demonstrativo com dados simulados quando navegável; APK de produção restrita após validações técnicas aplicáveis; versão pública após aprovação dos clientes convidados.

**rules:** 
- APK demonstrativo: avaliar design, telas e jornadas sem depender de infraestrutura definitiva ou funcionalidades críticas reais.
- APK restrito: Firebase real e funcionalidades validadas, acesso por convite. APK público: distribuição ampliada, inclusive Google Play se escolhida.
- Desde a primeira versão de produção restrita, preservar applicationId, assinatura e versionamento, protegendo chaves. Incrementar versão de build para atualização; usar endereço HTTPS estável para APIs próprias quando possível.
- HTML/JSON e React/Node: disponibilizar demonstração e produção restrita conforme finalidade; APK é específico do Flutter/Android.

**acceptance:** 
- Instalar APK demonstrativo em dispositivo de teste e validar fluxos anunciados. Para versão restrita, validar autenticação, autorização e atualização sobre versão anterior assinada; verificar versão, HTTPS e configuração do ambiente.

**notes:** Não implica publicação imediata na loja, nem aprovação de serviços reais não testados.


### DEC-BUS-004 — Disponibilidade para novas solicitações e notificações por evento

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q027

**scopes:** 
- geral

**decision:** Online representa disponibilidade profissional, não conexão do aplicativo. Exibir profissionais elegíveis Online e Offline; Offline impede novas solicitações, mas não interrompe atendimentos iniciados.

**rules:** 
- Aplicar DEC-DISP-001/002 e DEC-OAB-002: agenda semanal alterna estados; ação manual prevalece até próxima transição programada; OAB não validada impede Online e busca. Segundo plano, aplicativo fechado ou perda de conexão não tornam o profissional Offline.
- Notificar solicitações reais por evento, com push (FCM como canal principal quando suportado), notificação interna e e-mail conforme preferências. Envio seguro pelo servidor; entrega não garantida. Não exigir app em execução nem heartbeat de presença.
- HTML/JSON/JS: simular agenda, controle manual e avisos localmente. React/Node/MongoDB: persistir agenda/preferências, calcular disponibilidade sob demanda e disparar eventos. Flutter/Firebase: calcular agenda em Dart para exibição, usar cache e FCM; validar disponibilidade efetiva no ambiente confiável antes de criar solicitação.
- Não gravar estados no banco a cada transição horária, nem fazer polling para detectar conexão do advogado. A atualização leve da Home em DEC-BUS-001 permanece aplicável aos clientes se não houver eventos.

**acceptance:** 
- Testar início/fim de intervalos, fuso, comando manual até próxima transição, OAB inválida, app fechado/em segundo plano, perda de rede, push desativado; verificar elegibilidade da busca e bloqueio de novo pedido Offline sem afetar atendimento existente.
- Verificar que nenhuma escrita periódica ou heartbeat é necessário; medir leituras, execução do disparo e entrega por canal.

**notes:** FCM não cobra por mensagem; funções, banco, infraestrutura e e-mail podem gerar custos. Não confundir disponibilidade declarada com presença técnica.


### DEC-BUS-005 — Atualização da referência de localização do Cliente

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q028

**scopes:** 
- geral

**decision:** Verificar GPS somente ao abrir ou retornar ao aplicativo no contexto Cliente, se modo GPS autorizado e última medição válida tiver idade de pelo menos 5 minutos; nunca monitorar continuamente.

**rules:** 
- Antes de 5 minutos, reutilizar medição. A partir de 5 minutos, tentar obter GPS por até 10 segundos; aceitar precisão de até 100 metros. Em falha, permissão negada, precisão insuficiente ou ausência de internet/GPS, manter última referência válida.
- Comparar coordenadas com referência vigente: deslocamento inferior a 500 m mantém referência; a partir de 500 m, solicitar confirmação antes de mudar. Recusa mantém referência. Validade da medição é distinta da referência confirmada.
- Não verificar periodicamente com app aberto nem em segundo plano. Endereço manual permanece até alteração explícita. Atualização manual sempre disponível, independentemente dos 5 minutos.
- HTML/JSON/JS: Geolocation API quando aplicável, armazenamento local e Haversine; simular permissões. React/Node/MongoDB: localização e comparação no navegador, persistir somente mudança necessária. Flutter/Firebase: GPS e Haversine em Dart, cache local, atualizar Firebase apenas quando referência mudar.
- Não fazer geocodificação nem chamar API de mapas ou Firebase apenas para verificar deslocamento. Reaproveitar coordenadas segundo DEC-LOC-001/002.

**acceptance:** 
- Testar idade 4min59s/5min/5min01s, distância 499/500/501m, precisão 100m e acima, timeout 10s, autorização/negação, ausência de GPS/rede, confirmar/recusar, endereço manual e atualização manual.
- Manter app aberto além de 5min e verificar zero consultas automáticas de GPS; retornar em modo GPS e verificar apenas uma tentativa elegível. Contar chamadas externas e operações no banco; nenhuma para mera comparação.

**notes:** 


### DEC-BUS-006 — Recuperação de busca sem resultados

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q029

**scopes:** 
- geral

**decision:** Oferecer sugestões progressivas sem alterar filtros nem executar nova busca até escolha do Cliente.

**rules:** 
- Raio 5km: sugerir 10km; raio 10km: sugerir 20km; raio 20km: sugerir revisão das áreas ou busca de atendimento online, sem limite geográfico (DEC-DISP-003). Preservar Alterar filtros.
- Busca online paginada em 20 profissionais por página. Não baixar toda a coleção. Nenhum filtro muda automaticamente.
- HTML/JSON/JS: gerar sugestões localmente; React/Node/MongoDB: sugestões no React e consulta indexada quando necessária; Flutter/Firebase: sugestões em Dart, cache e consulta paginada apenas quando necessária.

**acceptance:** 
- Testar resultado vazio em 5/10/20km, escolha e recusa das sugestões, busca online com mais de 20 registros, preservação dos filtros e ausência de chamadas remotas antes de ação explícita.

**notes:** 


### DEC-BUS-007 — Visibilidade do perfil profissional

**category:** seguranca

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q030

**scopes:** 
- geral

**decision:** Separar dados públicos obrigatórios, públicos opcionais e privados; nunca expor contato antes de aceite e autorização bilateral.

**rules:** 
- Públicos obrigatórios: nome profissional, OAB validada, áreas, modalidades, disponibilidade e localização aproximada. OAB não validada não entra na busca.
- Públicos opcionais, conforme escolha do advogado: foto, biografia, formação e experiência. Avaliações seguem Q042. Cadastro e apresentação continuam conforme DEC-CAD-007 e DEC-PRO-002.
- Privados: CPF, endereço residencial, coordenadas exatas, telefone, WhatsApp, e-mail pessoal e documentos de validação. Site e redes sociais restritos até aceite; contatos somente conforme DEC-SOL-006.
- HTML/JSON/JS: dados fictícios separados, permissões simuladas. React/Node/MongoDB: API retorna somente campos autorizados. Flutter/Firebase: documentos públicos e privados separados, regras específicas e cache apenas para dados públicos conforme validade.

**acceptance:** 
- Testar perfil mínimo e sem opcionais, alterações de visibilidade, tentativa direta de obter campos privados antes do aceite e por terceiros, acesso autorizado após aceite e revogação quando aplicável; inspecionar payloads e regras, não apenas UI.

**notes:** Obrigatoriedade de preenchimento anterior preservada. Avaliações: DEC-SOL-010, com revisão jurídica antes de divulgação comercial. Reciprocidade: DEC-SOL-006.


### DEC-SOL-001 — Contato prioritário e Consultoria

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q031

**scopes:** 
- geral

**decision:** Contato prioritário busca contato mais rápido, com prioridade na lista de pendências; Consultoria segue ordem cronológica normal no seu grupo. Nenhum tipo garante resposta imediata.

**rules:** 
- Notificar imediatamente; prazos de expiração conforme DEC-SOL-004. Dados obrigatórios: profissional escolhido, área jurídica, tipo. Descrição opcional até 500 caracteres, sem exigir relato sensível ou detalhado.
- Canais liberados apenas após aceite e autorização bilateral. Não cobrar honorários pelo aplicativo nesse fluxo.
- HTML/JSON/JS: simular solicitação, notificações e ordenação. React/Node/MongoDB: registro, consultas indexadas e eventos. Flutter/Firebase: FCM, ordenar em Dart dados disponíveis e validar criação/permissões em ambiente confiável.

**acceptance:** 
- Testar ambos os tipos, campos mínimos, descrição vazia/500/501 caracteres, prioridade e ausência de cobrança, sigilo e envio de notificação sem duplicidade.

**notes:** 


### DEC-SOL-002 — Uma solicitação ativa por par Cliente–Advogado

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q032

**scopes:** 
- geral

**decision:** Permitir somente uma solicitação ativa por par Cliente–Advogado, independentemente de área ou tipo, com idempotência e proteção contra concorrência.

**rules:** 
- Pendente: acompanhar ou cancelar existente. Aceita: acessar atendimento existente. Recusada, Cancelada, Encerrada ou Expirada: permitir nova solicitação com novo ID, se elegível.
- Impedir cliques repetidos, duplicidade de registros/notificações e nova criação por retry após falha de conexão. Considerar prazo efetivo da pendente (DEC-SOL-004) na operação atômica, mesmo sem tarefa de expiração.
- HTML/JSON/JS: verificação local e bloqueio de repetição. React/Node/MongoDB: índice único parcial para ativas e idempotência; liberar controle de ativa expirada atomicamente. Flutter/Firebase: identificador determinístico para controle da ativa do par, operação atômica e validação segura; não reutilizar ID do histórico.

**acceptance:** 
- Testar clique repetido, duas sessões simultâneas, perda de resposta após gravação e retry, API direta, tipo/área distintos, nova solicitação após cada estado final e expiração sem limpeza agendada. Esperar uma ativa e um evento por criação efetiva.

**notes:** 


### DEC-SOL-003 — Ciclo único de solicitação e atendimento

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q033
- Q040

**scopes:** 
- geral

**decision:** Um registro compartilhado com seis estados: Pendente, Aceita, Recusada, Cancelada, Encerrada e Expirada. Aceita equivale a atendimento em andamento, sem segunda ação.

**rules:** 
- Pendente → Aceita ou Recusada por advogado; Pendente → Cancelada por cliente; Pendente → Expirada ao atingir prazo. Aceita → Encerrada por cliente ou advogado. Estados finais não reabrem; nova solicitação tem novo ID.
- Cancelar somente antes do aceite e dentro do prazo; após aceite utilizar encerramento. Registrar data, horário e responsável de cada mudança (sistema na expiração). Encerrar na plataforma não encerra necessariamente relação jurídica externa.
- HTML/JSON/JS: máquina de estados local e permissões simuladas. React/Node/MongoDB: registro único, atualizações atômicas e índices. Flutter/Firebase: documento único por solicitação, UI em Dart, validação confiável de transições e FCM por evento.
- Expiração complementa Q033 por aprovação da Q034; não criar segundo registro de atendimento nem reabrir estado final. A regra detalhada de motivo/notificação de encerramento segue Q041; conflitos concorrentes seguem Q043.

**acceptance:** 
- Testar matriz completa de transições permitidas/proibidas, papéis, ações concorrentes, contato após aceite, estado final e novo ID; verificar expiração e histórico nas duas áreas.

**notes:** 


### DEC-SOL-004 — Expiração de solicitações sem resposta

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q034
- Q033
- Q040

**scopes:** 
- geral

**decision:** Contato prioritário expira em 30 minutos; Consultoria em 24 horas. Sem aceite dentro do prazo, a solicitação pendente fica Expirada e permite novo envio.

**rules:** 
- Enviar notificação imediata, sem lembretes periódicos. Armazenar horário de expiração a partir da criação confiável. No instante em que agora >= expiresAt, a pendente é efetivamente Expirada; bloquear aceite fora do prazo.
- Contagem regressiva no dispositivo, sem consultas contínuas. Não exigir tarefa a cada minuto; calcular estado efetivo sob demanda e materializar quando necessário, preservando histórico e instante efetivo de expiração. Liberar atomicamente a chave ativa para novo pedido.
- HTML/JSON/JS: relógio simulado e cálculo local. React/Node/MongoDB: React calcula exibição; Node valida prazo pela hora confiável. Flutter/Firebase: Dart calcula exibição; regra/serviço confiável valida prazo e transição, sem confiar no relógio do aparelho.

**acceptance:** 
- Testar 29min59s/30min/30min01s e 23h59min59s/24h/24h01s; tentativa de aceite no limite e depois, app fechado, relógio local alterado e nova criação após expiração; histórico permanece e nenhuma leitura por segundo.

**notes:** Substitui a proposta rejeitada de lembretes sem expiração. Não implica notificação de expiração por tarefa agendada, que não foi aprovada.


### DEC-SOL-005 — Ordenação das pendências do Advogado

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q035

**scopes:** 
- geral

**decision:** Contato prioritário primeiro, depois Consultoria; em cada grupo, mais antigas primeiro. Expiradas saem das pendências e permanecem no histórico.

**rules:** 
- Contagem regressiva atualizada localmente a cada segundo somente enquanto visível; atualizar só elementos afetados, sem recarregar a tela. Ordenação fixa na Home.
- HTML/JSON/JS: ordenar e atualizar componentes localmente. React/Node/MongoDB: consultas indexadas e paginadas em 20 registros por página; atualização pontual. Flutter/Firebase: consultas indexadas e paginadas em 20, cache e cálculo em Dart, sem leituras por segundo.
- A paginação deve manter a prioridade global e excluir pendências efetivamente expiradas, mesmo que o estado persistido ainda não tenha sido materializado.

**acceptance:** 
- Testar mistura de tipos e datas, desempate por antiguidade, mais de 20 registros e continuidade entre páginas, expiração enquanto visível e histórico; contar consultas durante contagem regressiva (nenhuma por tick).

**notes:** 


### DEC-SOL-006 — Autorização bilateral por canal

**category:** seguranca

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q036

**scopes:** 
- geral

**decision:** Somente liberar canais mutuamente autorizados após aceite. Exigir pelo menos um canal em comum tanto no envio quanto no aceite; nunca selecionar automaticamente.

**rules:** 
- WhatsApp, ligação e e-mail permanecem opcionais no cadastro (DEC-CLI-001). Antes do envio, exibir somente os tipos disponibilizados pelo advogado, nunca os dados de contato.
- Sem interseção, informar incompatibilidade e permitir autorização explícita de canal compatível. Revalidar interseção no aceite; disponibilizar às duas partes exclusivamente os dados dos canais em comum.
- HTML/JSON/JS: calcular interseção localmente. React/Node/MongoDB: calcular no React e validar no backend. Flutter/Firebase: calcular em Dart a partir dos dados disponíveis sem leitura por seleção; validar no ambiente confiável antes da liberação, proteger documentos privados.
- Não expor CPF/endereço residencial. A plataforma controla liberação dos dados, não o uso externo de número já conhecido.

**acceptance:** 
- Testar todas as combinações de subconjuntos de WhatsApp/ligação/e-mail para ambas as partes (8 × 8); somente interseção não vazia permite envio/aceite. Testar mudança de autorização antes do aceite, acesso direto por terceiros, ausência de pré-seleção e nenhum dado antes do aceite.

**notes:** Preferências de cadastro não equivalem a autorização automática de atendimento. Não confundir site/redes sociais com os três canais de contato aprovados.


### DEC-SOL-007 — Abertura de canais externos sem alterar atendimento

**category:** produto

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Q037
- Q038

**scopes:** 
- geral

**decision:** Abrir exclusivamente canais autorizados, usando aplicativos externos; abrir, fechar ou retornar não altera o estado do atendimento e não comprova conversa. Não registrar cada clique no banco.

**rules:** 
- WhatsApp: abrir conversa diretamente, sem API comercial. Ligação: abrir discador com número preenchido para confirmação pelo usuário. E-mail: abrir aplicativo com destinatário preenchido.
- Manter aviso de saída: honorários, documentos e condições tratados diretamente pelas partes. Oferecer copiar contato autorizado normalmente e em falha detectada; informar falha quando detectável. Preservar tela e atendimento ao retornar.
- HTML/JSON/JS: simulação local e links externos na versão funcional. React/Node/MongoDB: abrir no navegador sem chamadas adicionais se dados autorizados já estiverem disponíveis e válidos. Flutter/Firebase: abrir externamente por código Flutter, sem operações Firebase exclusivas para abertura.
- Validar autorização segundo DEC-SOL-006; nenhuma API paga de comunicação necessária para este fluxo.

**acceptance:** 
- Testar cada canal autorizado/não autorizado, aplicativos instalados/ausentes, contato inválido, falha detectável, cópia, confirmação do discador, retorno e estado inalterado; contar operações remotas durante abertura/retorno.

**notes:** Nem toda falha de abertura externa é detectável no navegador. Q038 conciliada pela aprovação explícita da Q037.


### DEC-ARQ-004 — Decisões sem parâmetros ou comportamentos indefinidos

**category:** arquitetura

**status:** approved

**date:** 2026-12-11

**sourceRefs:** 
- Aprovação em conversa de 2026-12-11
- Q028

**scopes:** 
- geral

**decision:** Não considerar uma questão concluída enquanto houver parâmetro, limite ou comportamento funcional necessário indefinido.

**rules:** 
- Definir valores iniciais, condições de fronteira e exceções; parâmetros podem ser configuráveis, mas devem possuir valor inicial aprovado. Distinguir decisão de produto de implementação e validação ainda pendentes.
- Aplicar nos três ambientes, com estratégia técnica e testes reproduzíveis conforme DEC-ARQ-001/002/003 e DEC-INF-001. Não reabrir decisões já aprovadas; conciliar perguntas cobertas pela mesma regra.

**acceptance:** 
- Revisar cada nova questão e critérios de aceite: nenhum valor indispensável indefinido ou presumido; identificar claramente decisões efetivamente abertas antes de encerrá-las.

**notes:** 97 questões respondidas não significam especificações integralmente completas. Parâmetros funcionais necessários ainda abertos permanecem pendentes de definição; consultar Central de Evolução. Aprovação não comprova custo ou desempenho.


### DEC-SOL-008 — Recusa privada

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q039
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Motivo obrigatório e privado ao advogado responsável; cliente recebe aviso genérico e pode buscar outro profissional.

**rules:** 
- Opções: Não atuo nesta matéria; Indisponibilidade de agenda; Conflito de interesse; Outro motivo.
- Recusa final distinta da expiração; impedir recusar solicitação expirada.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Recusa sem motivo bloqueada; motivo invisível ao cliente; aviso único; expirada não pode ser recusada.

**notes:** 


### DEC-SOL-009 — Encerramento bilateral independente

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q041
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Qualquer parte encerra atendimento aceito de forma independente, com motivo e observação opcionais e privados.

**rules:** 
- Notificação genérica única à outra parte; mesmo ID e histórico de ambas; encerramento na plataforma não encerra necessariamente contrato jurídico.
- Reutilizar cinco motivos existentes do cliente; no advogado preservar confirmação, seletor opcional com componentes existentes.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Encerramento por cada parte e concorrente; privacidade; histórico único e aviso único.

**notes:** 


### DEC-SOL-010 — Avaliação da experiência

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q042
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Manter avaliações e estrelas do protótipo; avaliação opcional pelo cliente após encerramento de atendimento aceito.

**rules:** 
- Uma por ID; nota geral 1–5 obrigatória para enviar; clareza e tempo de resposta opcionais; comentário privado até 600 caracteres.
- Avaliar depois pelo histórico; editar ou excluir própria avaliação; agregados incrementais sem varredura integral.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Bloquear antes do encerramento e duplicatas; editar/excluir próprias; comentário privado; limite 600; agregação correta.

**notes:** Publicação comercial sujeita a revisão jurídica/TED-OAB; não constitui autorização jurídica. Moderação detalhada não definida.


### DEC-SOL-011 — Concorrência de transições

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q043
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Primeira operação válida confirmada pelo servidor prevalece.

**rules:** 
- Controle otimista de versão; validar prazo/estado no servidor; atualizar interface em conflito com alertas existentes.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Aceite versus cancelamento, expiração no limite e encerramentos concorrentes.

**notes:** 


### DEC-PER-001 — Edição de identidade e perfil

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q044
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Validação inicial da OAB manual e revalidação quando necessária; demais alterações ordinárias automatizadas.

**rules:** 
- CPF não editável diretamente, suporte excepcional; nome civil com reautenticação e revisão somente se divergente da OAB validada; nascimento com reautenticação e validação.
- Telefone/e-mail com confirmação; demais campos automáticos; identidade compartilhada; sem revalidação periódica ou fila administrativa ordinária.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- CPF bloqueado; divergência OAB; confirmação de contato; propagação entre perfis.

**notes:** 


### DEC-PER-002 — Troca segura de e-mail

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q045
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Manter login antigo até novo e-mail confirmado e disponível.

**rules:** 
- Reautenticação e unicidade; link de uso único, 24h no Node, reenvio 60s e cinco/hora; Firebase respeita limites nativos.
- Notificar endereço antigo; revogar outras sessões; expiração preserva endereço antigo; ID, CPF, perfis, permissões, assinaturas e histórico inalterados.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Duplicidade, token expirado/reutilizado, concorrência, sessão revogada, identidade preservada.

**notes:** 


### DEC-PER-003 — Publicação de perfil

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q046
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Publicar automaticamente campos públicos autorizados após salvar; campos validados somente após aprovação.

**rules:** 
- Preservar privacidade Q030; OAB/UF exige revalidação; dados acadêmicos opcionais; atualizar parcialmente e invalidar cache seletivamente.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Alteração pública imediata; campo privado não exposto; OAB pendente não publicada.

**notes:** 


### DEC-PLA-001 — Catálogo comercial aprovado

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q061
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Seis planos definidos; IA exclusiva dos dois Plus profissionais, condicionada à homologação.

**rules:** 
- Cliente Essencial gratuito: busca mapa/lista/proximidade, filtros, disponibilidade, perfis, avaliações, consultoria, contato prioritário, acompanhamento, histórico, WhatsApp/ligação/e-mail após aceite bilateral, avaliação, notificações e suporte.
- Advogado Essencial R$ 29,90/mês: perfil e visibilidade, disponibilidade e agenda, solicitações, gestão de atendimentos, comunicação, avaliações, notificações e suporte básico.
- Advogado Plus R$ 99,90/mês: Essencial + pesquisa jurisprudencial IA, resultados/leitura, histórico, julgados salvos, controle de consumo e créditos.
- Ouro / Sociedade R$ 139,90/mês (referência): Essencial + perfil/visibilidade da equipe, solicitações, atendimentos, gestão escritório/equipe/convites/vínculos, distribuição interna e regras, suporte básico; sem IA.
- Sociedade Plus R$ 199,90/mês (referência): Ouro / Sociedade + funcionalidades IA do Advogado Plus.
- Estudante R$ 19,90/mês, independente e acumulável: catálogo, detalhes/módulos, Meus Cursos e Meus Acessos, plataforma parceira, progresso.
- Excluir Cliente Plus e Ouro/Executivo individual do catálogo inicial. Preservar header original; retirar títulos redundantes da main, comparação somente no advogado.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Conferir seis planos, preços, benefícios, perfil correto, header original e ausência de planos retirados.

**notes:** Complementado por DEC-PLA-007 (limites provisórios); homologação comercial e parâmetros dos adicionais pendentes.


### DEC-PLA-002 — Provedor de pagamentos

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q062
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Stripe Checkout como provedor inicial, cartão recorrente mensal autorizado e Pix manual mensal; sem boleto inicialmente.

**rules:** 
- Não armazenar dados de cartão; webhook; homologação simulada antes de cobrança real; validar taxas e regras das lojas para Flutter.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Aprovado, recusado, pendente, Pix expirado, webhook duplicado e interrupção.

**notes:** Viabilidade comercial e regras das lojas pendentes de homologação.


### DEC-PLA-003 — Confirmação e liberação

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q063
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Benefícios pagos liberados somente após confirmação segura pelo backend; Cliente Essencial gratuito.

**rules:** 
- Validar autenticidade do webhook e idempotência; pendente aguarda; recusado/expirado permite nova tentativa; reconciliar falha automaticamente; retorno do checkout não autoriza.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Webhook falso/duplicado, pendência, recusa, conexão interrompida, liberação indevida.

**notes:** 


### DEC-PLA-004 — Renovação e cancelamento

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q064
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Cancelamento comum a qualquer momento, sem suporte; manter benefícios até fim do período pago.

**rules:** 
- Cartão automático autorizado; Pix manual; reativar após novo pagamento se vencido; preservar dados; estudante e profissional independentes.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Cancelar, renovar, reativar e manter outra assinatura; fim do período.

**notes:** Reembolsos e contestações ainda não definidos.


### DEC-PLA-005 — Vencimento e falha de cobrança

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q065
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Sem tolerância após vencimento; suspender benefícios pagos automaticamente.

**rules:** 
- Notificar antes do vencimento e na falha; permitir regularizar; sem outro direito válido suspender visibilidade profissional e novas solicitações; preservar atendimentos aceitos e histórico.
- Estudante mantém catálogo/progresso e perde conteúdo protegido; pagamento confirmado restaura; preservar OAB, conta e demais assinaturas.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Vencimento exato, falha, outra assinatura válida, continuidade de atendimento, restauração.

**notes:** Antecedência do lembrete não definida na conversa; definir antes de implementar.


### DEC-PLA-006 — Histórico financeiro

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q066
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Histórico automático acessível mesmo após vencimento.

**rules:** 
- Plano, valor, forma, data, vigência, status, comprovante do provedor quando disponível, cancelamentos e reembolsos; guardar dados essenciais e referências, sem duplicar documentos.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Histórico após vencimento, comprovante indisponível, acesso de terceiros bloqueado.

**notes:** Retenção e emissão fiscal pendentes.


### DEC-EDU-001 — Comprovação estudantil inicial

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q068
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Exigir vínculo estudantil comprovado somente antes da primeira contratação; sem revalidação periódica.

**rules:** 
- Instituição, curso, período e comprovante; validação manual inicial antes de cobrar; liberar automaticamente após aprovação e pagamento.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Sem comprovante, análise, recusa, aprovação, renovação sem nova análise.

**notes:** 


### DEC-EDU-002 — Direitos de acesso a cursos

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q069
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Acesso automático a todos os cursos incluídos no plano ativo, sem matrícula individual obrigatória ou limite de quantidade.

**rules:** 
- Catálogo consultável sem assinatura; Meus Cursos contém iniciados; Meus Acessos contém disponibilizados; vencimento bloqueia conteúdo, preserva histórico/progresso; renovar restaura.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Catálogo sem assinatura; acesso ativo, vencido e renovado; sem aprovação por curso.

**notes:** 


### DEC-EDU-003 — Integração The Members

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q070
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** AdvogadoJá Plus controla assinatura, validação, catálogo e direitos; The Members hospeda aulas e materiais.

**rules:** 
- Ativar/suspender/restaurar por eventos de assinatura; priorizar autenticação integrada quando suportada; preservar progresso; evitar duplicar conteúdos.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Homologar concessão/revogação, autenticação, sincronização, falha e repetição de eventos.

**notes:** API, SSO e progresso dependem de homologação; não comprovados.


### DEC-EDU-004 — Preservação de registros acadêmicos

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q071
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Preservar histórico e progresso após cancelamento/vencimento; reativação sem nova comprovação.

**rules:** 
- Catálogo disponível; restringir funcionalidades exclusivas e aulas após vigência; respeitar direitos independentes contratualmente previstos; sem exclusão automática por cancelamento.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Cancelar, vencer, reativar, recuperar progresso e respeitar acesso independente.

**notes:** Recuperação depende da integração.


### DEC-ESC-005 — Hierarquia de escritório

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q075
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Proprietário controla gestão e define administradores; administrador autorizado gerencia equipe, convites e distribuição; integrante gerencia próprios atendimentos e pode sair.

**rules:** 
- Proprietário só sai após transferência para advogado elegível ou encerramento; preservar histórico; operações auditáveis e automatizadas.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Permissões por papel, saída, transferência e encerramento.

**notes:** 


### DEC-ESC-006 — Distribuição interna

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q076
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Quatro estratégias: manual (inicial), especialidade, disponibilidade e rodízio entre elegíveis.

**rules:** 
- Responsável pode mudar estratégia; sem elegível fica na fila do responsável e notifica; impedir atribuições conflitantes; histórico.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Quatro estratégias, ausência de elegível, concorrência e alteração de configuração.

**notes:** Desempates e algoritmo exato não aprovados; definir antes da implementação.


### DEC-ESC-007 — Permissões de solicitações

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q077
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Acesso mínimo por função e responsabilidade, com autorização no backend.

**rules:** 
- Proprietário e administrador autorizado só dados necessários à gestão; integrantes somente próprias solicitações; designado analisa dados necessários; contatos após aceite e autorização bilateral.
- Redistribuição/desligamento revogam permissões correspondentes; preservar histórico pertinente; auditoria de acessos e alterações relevantes.
- Paridade: HTML/JSON/JS simulação local; React/Node/MongoDB validação autoritativa e operações atômicas quando necessárias; Flutter/Firebase validação confiável e cache seguro. Preservar visual, evitar polling e duplicação. Aplicar DEC-ARQ-001/002/003/004 e testes de publicação; implementação e testes funcionais pendentes.

**acceptance:** 
- Acesso direto indevido, antes/depois do aceite, redistribuição, desligamento e auditoria.

**notes:** 


### DEC-PLA-007 — Cotas e capacidade comercial (provisória)

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q061
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** 100 créditos/mês Advogado Plus; 200 compartilhados Sociedade Plus; até cinco advogados por escritório (incluindo responsável, interpretação a confirmar). Demais planos sem IA.

**rules:** 
- Renovação por ciclo, sem acumular franquia mensal; compra manual de créditos adicionais, sem cobrança automática. Limites de processamento e parâmetros no backend; cache público sem dados sigilosos. Valores R$139,90/R$199,90 continuam referência; preço e validade dos adicionais, custo real, limites técnicos e homologação antes de venda.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar saldo individual/coletivo, concorrência, reposição, falha, limite de equipe e ausência de cobrança automática.

**notes:** Aprovação provisória, revisável. Implementação e testes funcionais pendentes.

**provisional:** true


### DEC-ESC-008 — Edição cadastral do escritório

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q078
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Nome, modalidade física/digital e CNPJ opcional: proprietário; contato e endereço: proprietário ou administrador autorizado.

**rules:** 
- Confirmar novo e-mail/telefone; verificar CNPJ quando aplicável, condicionado à homologação; reautenticar alterações sensíveis; autorização backend, auditoria e suporte excepcional.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar autorização por campo, confirmação, falha e auditoria.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-IA-001 — Pesquisa jurídica fundamentada (provisória)

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q079
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Pesquisar jurisprudência em fontes confiáveis e sintetizar com citações verificáveis e acesso à decisão original.

**rules:** 
- Filtros tribunal, período e área conforme cobertura; não inventar precedentes; orientar contra dados pessoais ou sigilosos. Provedor, fontes e custos dependem de homologação.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Validar citações contra documentos recuperados, filtros e ausência de fonte.

**notes:** Aprovação provisória, revisável. Implementação e testes funcionais pendentes.

**provisional:** true


### DEC-IA-002 — Pesquisa sem resultados (provisória)

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q080
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Sugerir termos, filtros e fontes alternativas sem inventar jurisprudência.

**rules:** 
- Não expandir para serviços pagos sem autorização; identificar cobertura e ausência de resultado.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar zero resultados, fonte indisponível e ausência de referências fabricadas.

**notes:** Aprovação provisória, revisável. Implementação e testes funcionais pendentes.

**provisional:** true


### DEC-IA-003 — Leitura e exportação de julgados (provisória)

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q081
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Apresentar fontes oficiais, referências, metadados disponíveis, síntese e opções de exportação.

**rules:** 
- Distinguir síntese de texto original, indicar campos ausentes; texto integral conforme disponibilidade/licença.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Verificar referência, link, metadados ausentes e exportação.

**notes:** Aprovação provisória, revisável. Implementação e testes funcionais pendentes.

**provisional:** true


### DEC-IA-004 — Privacidade de pesquisas (provisória)

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q082
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Histórico privado e opcional; favoritos salvos explicitamente; permitir exclusão.

**rules:** 
- Acesso por conta; não compartilhar cache sigiloso; política de retenção ainda sujeita a revisão jurídica.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar isolamento, desativação do histórico, exclusão individual e geral.

**notes:** Aprovação provisória, revisável. Implementação e testes funcionais pendentes.

**provisional:** true


### DEC-IA-005 — Consumo de créditos (provisória)

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q083
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Uma consulta concluída com sucesso consome crédito; franquia configurável por plano conforme DEC-PLA-007.

**rules:** 
- Controlar saldo e concorrência no backend; falhas não consomem crédito; evitar duplicidade e controlar custo por consulta.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar falhas, repetição idempotente, concorrência, saldo e reposição.

**notes:** Aprovação provisória, revisável. Implementação e testes funcionais pendentes.

**provisional:** true


### DEC-IA-006 — Limite de créditos (provisória)

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q084
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Informar saldo e próxima reposição, oferecer consulta de planos/adicionais e manter histórico e favoritos.

**rules:** 
- Sem contratação automática; acesso aos recursos sem consumo permanece autorizado conforme plano vigente.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar saldo zero, histórico e ausência de cobrança automática.

**notes:** Aprovação provisória, revisável. Implementação e testes funcionais pendentes.

**provisional:** true


### DEC-CFG-001 — Salvamento manual de preferências

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q085
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Alterações locais; Salvar somente quando houver mudanças; enviar campos modificados em uma requisição por salvamento.

**rules:** 
- Avisar ao sair sem salvar; falha preserva rascunho e último valor confirmado; sincronizar após confirmação; preferências comuns compartilhadas e específicas segregadas.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar cinco alterações em um envio, zero gravação sem mudança, falha e sincronização.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-NOT-001 — Eventos e canais de notificação

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q086
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Internas como canal principal; e-mail para eventos essenciais/obrigatórios; preferências para opcionais.

**rules:** 
- Solicitações, OAB, conta, escritório e assinaturas; eventos idempotentes, sem polling desnecessário ou push pago adicional; preservar FCM previsto em DEC-BUS-004. Matriz evento/canal a detalhar.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar eventos, preferências, duplicidade e canais obrigatórios.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-NOT-002 — Leitura de notificações

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q087
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Marcar como lida ao abrir ou individualmente; marcar todas em lote; persistir por conta.

**rules:** 
- Contador local, sincronização entre dispositivos; não regravar lidas; aviso para destino indisponível ou sem permissão. Retenção pendente.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar leitura, lote, contador, destino inválido e isolamento.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-CFG-002 — Autorizações opcionais

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q088
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Usuário controla permissões opcionais e comunicações promocionais; avisos essenciais permanecem.

**rules:** 
- GPS opcional e alternativa manual; revogação interrompe tratamento baseado no consentimento; manter base legal válida; registrar finalidade/data/histórico, salvar preferências manualmente; respeitar revogação nativa do SO. Matriz jurídica pendente.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar revogação, GPS negado, avisos essenciais e auditoria.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-SUP-001 — Suporte humano por e-mail

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q089
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Central de Ajuda e formulário Falar com Suporte encaminhado ao e-mail oficial; respostas por e-mail.

**rules:** 
- Protocolo automático; sem WhatsApp ou telefone inicialmente; dispensar Meus Chamados e sistema interno de acompanhamento. Adequação das telas e jornadas pendente.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar envio, confirmação, continuidade pelo e-mail e ausência de dependência de chamados internos.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-SUP-002 — Fluxo de suporte

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q090
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Assunto e mensagem obrigatórios; nome e e-mail autenticado preenchidos; protocolo único, confirmação imediata por e-mail, primeira resposta em até dois dias úteis.

**rules:** 
- Responder na mesma conversa; histórico no serviço de e-mail sem duplicar mensagens no banco; sem anexos no formulário. Capacidade operacional e serviço de e-mail a homologar.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar campos, envio, falha, protocolo e prazo operacional.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-AUTH-007 — Encerramento seguro de sessão

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q091
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Sair apenas do dispositivo atual; invalidar credenciais renováveis conforme tecnologia; limpar dados sensíveis locais e manter cache público.

**rules:** 
- Avisar alterações não salvas; preservar dados persistidos e outras sessões; opção separada sair de todos; evitar gravações e consultas desnecessárias. Revogação individual Firebase exige validação.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar logout, cache, múltiplos dispositivos e acesso com credencial antiga.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-ACC-001 — Exclusão de conta

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q092
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Reautenticação e confirmação; sete dias de desistência; exclusão automatizada quando elegível, abrangendo todos os perfis.

**rules:** 
- Impedir novas cobranças e cancelar renovações; confirmação por e-mail no pedido e conclusão; retenção legal mínima; suporte excepcional. Critérios jurídicos pendentes.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar desistência, prazo, cobranças, perfis e conclusão.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-ACC-002 — Vínculos na exclusão (provisória)

**category:** produto

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q093
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Cancelar solicitações pendentes, retirar advogado das buscas, notificar partes de atendimentos ativos, preservar registros necessários.

**rules:** 
- Cancelar assinatura e acesso estudante; encerrar vínculo de integrante; proprietário pode transferir titularidade ou encerrar escritório sem impedir indevidamente exclusão; excluir/anonimizar dados sem base legal; não apagar dados de terceiros. Revisão jurídica e casos de sucessão pendentes.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar cada perfil, atendimento em curso, titularidade, retenção e terceiros.

**notes:** Aprovação provisória, revisável. Implementação e testes funcionais pendentes.

**provisional:** true


### DEC-ARQ-005 — Cenários HTML reutilizáveis

**category:** arquitetura

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q094
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Sessão simulada em memória; importação/exportação manual JSON de cenários fictícios; manter reinício de sessão.

**rules:** 
- Validar versão/compatibilidade; sem servidor ou banco; formato versionado a definir.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar round-trip, incompatibilidade, arquivo inválido e reinício.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-ARQ-006 — React Mock e API Node

**category:** arquitetura

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q095
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Aplicação React/Next única; Mock/API por configuração, contratos TypeScript comuns e integração progressiva por módulo.

**rules:** 
- Mock simula regras e ações de outros atores/eventos externos; separar dados, regras, eventos, cenários e painel central exclusivo de desenvolvimento/testes. Selecionar ator, registro e evento; rastrear origem/transição; notificações e estado compartilhado consistentes. Pagamento, OAB, convite, estudante e vencimento simuláveis. Impedir Mock/painel em produção.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar cliente envia e advogado específico aceita/recusa, pagamento, validações, convites, rastreabilidade, troca de adaptador e bloqueio em produção.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-ARQ-007 — Flutter Mock e Firebase

**category:** arquitetura

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q096
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** Aplicação Flutter única com repositórios simulados/reais e integração progressiva Firebase; estado atualiza só componentes afetados.

**rules:** 
- Painel de eventos externos exclusivo de desenvolvimento/testes; mesmos contratos, cenários e aceites; sem listeners permanentes sem finalidade; biblioteca de estado a definir.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Testar cenário multiator, paridade, troca de repositório, cache e bloqueio em produção.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-ARQ-008 — Equivalência automatizada

**category:** arquitetura

**status:** approved

**date:** 2026-12-12

**sourceRefs:** 
- Q097
- Aprovação em conversa de 2026-12-12

**scopes:** 
- geral

**decision:** HTML como referência visual e comportamental; IDs comuns, especificação central e motores independentes.

**rules:** 
- Mesmos cenários fictícios, eventos e jornadas; capturas nas mesmas resoluções, tolerâncias justificadas; evidências, divergências e regressões centralizadas no Controle. Ferramentas e tolerâncias a definir.
- Aplicar DEC-ARQ-001/002/003/004 e política de testes; preservar padrão visual; HTML simulado, React/Node/MongoDB e Flutter/Firebase com validação autoritativa e economia de operações.

**acceptance:** 
- Comparar IDs, resultados funcionais, capturas e evidências; falha de paridade impede homologação.

**notes:** Implementação e testes funcionais pendentes.

**provisional:** false


### DEC-JOR-003 — Estrutura oficial de onze jornadas

**category:** arquitetura

**status:** approved

**date:** 2026-12-14

**sourceRefs:** 
- Aprovação explícita em conversa de 14/12/2026
- AdvogadoJa_Definicao_11_Jornadas.md

**scopes:** 
- geral

**decision:** Adotar J01–J11 como estrutura principal oficial comum aos três ambientes; H01 é homologação transversal, não jornada de navegação.

**rules:** 
- Preservar roteiros válidos, IDs de origem, telas e estados; separar alternativas incompatíveis.
- Manter ordem dos menus, sem repetir login entre funcionalidades na execução contínua; roteiros isolados não comprovam continuidade.
- Mapear pré/pós-condições, eventos externos, Mock multiator e rastreabilidade; manter blocos como visão complementar.

**acceptance:** 
- 11 jornadas oficiais e H01 separado; nenhum par tela/estado anteriormente referenciado perdido.
- Homologar transições, restrições OAB, dois contextos Estudante, entrada IA e equivalência entre ambientes.

**notes:** Organização documental aprovada; execução integral e integração dos protótipos pendentes.


### DEC-VIS-J01-001 — Layouts de apresentação e entrada compacta da J01

**category:** arquitetura

**status:** approved

**date:** 2026-12-14

**sourceRefs:** 
- Definição expressa do responsável para a J01 em 14/12/2026
- Escolha expressa da opção 1 em 15/12/2026
- central_padroes_visuais/data.json#j01_macro_layout

**scopes:** 
- html
- next

**decision:** Boas-vindas utiliza o Layout A. Login, Criar conta e telas compactas da J01 compartilham o Layout B.

**rules:** 
- Apresentação em duas colunas iguais a partir de 768 px. A imagem ocupa a metade esquerda e a mensagem e a ação ocupam a metade direita. Em larguras menores, a imagem precede o conteúdo em uma coluna.
- A Central de Padrões Visuais define o Layout B da J01. O container é fluido e centralizado, com largura máxima de 640 px. A main reserva 18 px de cada lado. O card ocupa toda a largura disponível do container e inclui borda e padding nessa medida.
- Aplicar apenas às telas do Layout B. Preservar Header, Menu, cores, funcionalidades e as demais famílias.

**acceptance:** 
- Verificar duas metades no desktop em Boas-vindas. Em Login e Criar conta, conferir o mesmo início de conteúdo, a largura fluida até 640 px e as margens em telas pequenas.

**notes:** Referência de implementação escolhida em 15/12/2026. A homologação visual permanece pendente.


## Registros de estudo (contexto histórico)

### C01-D01 — Sessão, perfil e entrada

**Aprovada:** a Splash não deve obrigar um usuário já autenticado a passar por Boas-vindas ou Login. A sessão válida leva à Home correspondente ao perfil. Sem sessão, vai a Boas-vindas. Não criar flag de primeira visualização.

**Regra de integração discutida:** `accountType` e `onboardingComplete` devem vir da conta autenticada, e não de escolhas locais ou de inferências do Front. O guard da área autenticada impede a utilização de funcionalidades pós-Home enquanto houver onboarding obrigatório pendente. A Splash e o Login devem reutilizar uma política de entrada comum; não duplicar verificações divergentes. A passagem pela Home é um destino de roteamento, não autorização para usar funcionalidades antes de completar onboarding. Não exibir a Home de forma transitória durante a verificação.

**Pendente de confirmação:** a retomada exata da etapa a partir de rascunho local (mesmo navegador). A decisão de não persistir etapas intermediárias no banco já está aprovada; a retomada automática não foi explicitamente aprovada.

### C01-D02 — Persistência do onboarding

**Aprovada:** os dados intermediários ficam no navegador; o banco recebe os dados definitivos apenas ao concluir o onboarding. Outro navegador sem rascunho local começa o onboarding do início, caso ainda não tenha sido concluído. Conta e dados do cadastro comum são distintos do onboarding e já devem existir para autenticar.

**Critérios técnicos propostos para execução:** rascunho por conta e perfil, não compartilhado com outra conta; não armazenar senha ou token no rascunho de onboarding; preservar rascunho em falha de envio; envio final consistente e idempotente; marcar `onboardingComplete=true` somente após sucesso da gravação definitiva. Limpeza do rascunho após sucesso. A escolha entre retomar última etapa ou começar na primeira com dados locais preenchidos ainda depende da decisão C01-P04.

**Divergência comprovada:** `JourneyScreen.tsx` atualmente envia localização via `/api/mapas/localizacao` antes da confirmação e usa operações de preferências nas etapas intermediárias. A conclusão chama `A.completeOnboarding`. Ajustar Front e Mock para que os dados de onboarding não sejam gravados definitivamente antes do encerramento. Não modificar a persistência normal de preferências pós-Home.

### C01-D03 — Componentes e títulos

**Aprovada:** reutilizar os headers oficiais do projeto; não introduzir outra implementação de marca/header a partir do HTML auxiliar. Corrigir a apresentação do Plus conforme o componente oficial. Manter Splash e Boas-vindas sem header de navegação. Para as telas de onboarding, usar a variante autenticada de onboarding do Cliente, sem menu/notificações, e sua faixa de título, conforme o padrão existente. Não repetir o título da faixa no conteúdo de localização manual e de conclusão. Preservar texto útil e ações.

### C01-D04 — Localização

- ID `client_onboarding_location` | `/cliente/onboarding/localizacao`.
- Remover botões/lista de cidades predefinidas, inclusive exemplos Aracaju ou João Pessoa. Não confundir endereço cadastral com localização atual.
- Exibir somente os dois caminhos de entrada: **Permitir localização e continuar** e **Informar cidade manualmente**.
- Automático: solicitar autorização de geolocalização pelo mecanismo nativo do navegador/dispositivo; se autorizada, obter coordenadas e identificar município/UF; encaminhar para confirmação com os dados obtidos. A autorização não é um modal fictício da aplicação. Quando o navegador já possui autorização, pode não mostrar novo prompt.
- Manual: abrir `/cliente/onboarding/informe-sua-localizacao`.
- Negada, indisponível ou erro de resolução: encaminhar ao tratamento correspondente. Não gravar definitivamente antes da conclusão.

### C01-D05 — Informe sua localização

- ID `client_location_manual` | `/cliente/onboarding/informe-sua-localizacao`.
- Manter título apenas na faixa de título; excluir a repetição no conteúdo.
- Texto de orientação discutido: “Informe a cidade onde deseja buscar o profissional.” A redação final pode ser ajustada à finalidade de localização de referência, sem transformar esta etapa em filtro de busca separado.
- Ordem dos campos: **UF primeiro, Cidade depois**. Após escolher UF, digitar parte do nome da cidade e mostrar opções dos municípios da UF selecionada. Selecionar opção válida. Alteração de UF invalida a escolha anterior de cidade. Não iniciar com cidade fictícia preenchida.
- Avançar após selecionar localização válida → `/cliente/onboarding/confirme-sua-localizacao`. Voltar mantém o rascunho conforme política local.
- Pendente C01-P02: origem das coordenadas de referência para busca por raio quando a localização é manual. Não exigir endereço adicional nem criar uma etapa de raio sem decisão.

### C01-D06 — Confirme sua localização

- ID `client_location_confirm` | `/cliente/onboarding/confirme-sua-localizacao`.
- Mostrar a cidade e UF identificadas automaticamente ou selecionadas manualmente, ambas da mesma origem. Não misturar UF do perfil com cidade da nova localização.
- **Confirmar localização** → `/cliente/onboarding/preferencias-de-contato-opcional`.
- **Alterar cidade** → formulário manual, com seleção de UF e pesquisa de município.
- Confirmar altera somente o rascunho local. A busca de profissionais utilizará a referência de localização/raio conforme regras da Home, a revisar posteriormente.

### C01-D07 — Preferências de contato (opcional)

- ID `client_contact_preferences` | `/cliente/onboarding/preferencias-de-contato-opcional`.
- Manter WhatsApp, Ligação, E-mail, campo Melhor horário e a natureza opcional da etapa.
- Remover **Agora não**. Manter um único botão **Salvar preferências** → `/cliente/onboarding/onboarding-concluido`.
- Não exigir preenchimento de horário; não transformar a etapa em obrigatória por remover o botão de pular. Permitir salvar inclusive sem selecionar canais é a interpretação técnica da opcionalidade; confirmar se houver regra de negócio contrária.
- O responsável sugeriu que uma opção possa iniciar marcada. Pendente C01-P03: definir qual (WhatsApp foi sugerido, mas não confirmado) e se deve haver alguma seleção inicial. Não aplicar um padrão sem registrar a decisão.
- Salvar apenas no rascunho local até concluir. Preferência de canal não equivale à autorização irrestrita de compartilhar contatos.

### C01-D08 — Onboarding concluído

- ID `client_onboarding_complete` | `/cliente/onboarding/onboarding-concluido`.
- Remover repetição de título no conteúdo. Manter comunicação clara de encerramento e botão final existente **Começar** (não criar segundo botão de conclusão).
- A ação final envia os dados acumulados de onboarding e somente após sucesso marca onboarding concluído e abre `/cliente/home`.
- Critério técnico: em falha, manter o rascunho e permitir tentar novamente; não exibir conclusão definitiva antes de a persistência ser confirmada. Ajustar eventual texto de sucesso antecipado sem mudar a sequência aprovada.

### C01-P01 — Negou localização automática: deve informar município obrigatoriamente ou pode seguir sem localização?

Pendente.

### C01-P02 — Referência espacial para escolha manual: usar centro do município para raio inicial ou outra referência?

Centro municipal sugerido, não aprovado.

### C01-P03 — Preferências de contato: iniciar com WhatsApp marcado, outro canal ou nenhum?

Padrão ainda não aprovado.

### C01-P04 — Mesmo navegador e onboarding incompleto: retomar a última etapa ou iniciar a primeira aproveitando o rascunho?

Retomada automática sugerida, não aprovada.

### C01-P05 — Cadastro comum, documentos legais e tratamento de links inválidos/reutilizados

Reenvio, intervalo, sucesso/falha, validade de confirmação por plataforma, limite e bloqueio até confirmação definidos em C01-D13. Permanecem pendentes: campos e regras do cadastro comum; conteúdo/fluxo dos documentos legais; tratamento de link de confirmação inválido ou reutilizado e redação final das mensagens de retorno. Não reabrir a política de reenvio aprovada em C01-D13.

### C01-D09 — Recuperação de senha — padrão Cloud Expert e paralelo multiplataforma

## Definição funcional aprovada
Recuperação de senha compartilhada por todos os perfis, por e-mail e link temporário de uso único, sem exigir sessão. Reutilizar `password_recovery` e `password_reset` do M1 e componentes oficiais. Solicitar e-mail; apresentar resposta genérica, sem revelar existência de conta. O link não precisa expor o e-mail. Verificar validade e uso do código antes de aceitar nova senha; exigir confirmação coincidente e a política de senha comum ao cadastro (ainda em revisão). Invalidar o código após sucesso, revogar sessões anteriores conforme a capacidade da plataforma e retornar ao Login; não autenticar automaticamente. Tratar código inválido, vencido ou consumido, falha de rede e abuso; permitir nova solicitação. A senha não muda no envio do e-mail. Referência aprovada: Cloud Expert, com validade-alvo de 60 minutos e melhorias de segurança. A validade exata no Firebase é uma diferença técnica aberta em C01-P06, não uma alteração silenciosa da decisão.

## Paralelo das três estruturas — HTML, Next/Node/Mongo, Flutter/Firebase
**HTML/CSS/JS — Estúdio:** contrato visual único e simulação declarativa com fixture fictícia, sem e-mail, API, GPS, serviço externo ou banco real. Simular solicitação, abertura do link como ponte sequencial e redefinição; não alegar teste de expiração, envio ou segurança real. O executor atual não simula caixa de e-mail, tempo de validade ou ramificações livres; registrar casos negativos para implementação/homologação futura.

**Next.js + Node.js + MongoDB — referência Cloud Expert:** manter rotas atuais `/esqueceu-senha`, `/redefinir-senha` e serviços POST `/api/usuarios/esqueceu-senha`, POST `/api/usuarios/redefinir-senha`; harmonizar o payload posteriormente. API confiável gera código aleatório criptograficamente seguro, armazena apenas hash e expiração de 60 minutos vinculados à identidade, envia o link com Nodemailer via Gmail/SMTP configurado no servidor. Consulta ao banco no uso verifica hash, expiração e consumo; alteração de hash de senha (bcrypt ou equivalente seguro) e consumo atômico do código, revogação de sessões, limitação de abuso. Não exigir cron, fila, microserviço ou expurgo agendado; expiração verificada na consulta. Credenciais SMTP somente no servidor. Preservar a API e hospedagem existentes; biblioteca gratuita e envio Gmail sujeito a cotas, não garantia de custo zero de hospedagem/banco. No Cloud Expert original, `resetPasswordToken` e `resetPasswordExpires` ficam no usuário e a consulta compara a expiração com a data atual; não copiar o armazenamento do token em claro.

**Flutter + Firebase — proposta técnica preferencial sem cobrança:** `firebase_auth`/Firebase Authentication no plano Spark, `sendPasswordResetEmail`, `verifyPasswordResetCode`, `confirmPasswordReset`; código e credencial controlados pelo Auth, sem escrever senha, hash de senha ou token de recuperação no Firestore/Realtime Database; sem Cloud Functions, extensões, SMS ou serviço SMTP extra. Link nativo abre manipulador de ação; para paridade visual, preferir página estática personalizada com SDK Firebase, reutilizando o contrato visual, ou integração Flutter com links verificados conforme plataforma, a validar. Usar `oobCode` e `mode=resetPassword`; não logar código. Auth revoga tokens de atualização após reset; validar comportamento das sessões/tokens de acesso em homologação. Resposta genérica e proteção de abuso por recursos nativos disponíveis; verificar erros e cotas. Cota oficial consultada em 08/12/2026: 150 e-mails de redefinição por dia no Spark (10.000 no Blaze); não migrar para Blaze automaticamente. SDK não documenta ajuste de validade para 60 minutos; manter prazo gerenciado pelo provedor como alternativa a deliberar, sem criar Function por padrão (C01-P06).

## Modelagem lógica e impactos — para curadoria posterior
PRESERVAR M01 `password_recovery`, `password_reset` e Login; COMPLEMENTAR transições, estados de erro e sucesso; PRESERVAR M02 `header` e `title_header` (sem alteração global); M04 COMPLEMENTAR conceito lógico de recuperação: identidade, verificador protegido, emissão, expiração e consumo/invalidação, não necessariamente uma entidade física; no Mongo pode residir em `users` ou registro dedicado a avaliar; no Firebase responsabilidade exclusiva de Auth, sem coleção duplicada. M10 ATUALIZAR bloco auth e referências; M05–M07/M09 COMPLEMENTAR planejamento, rastreabilidade e testes pelo ID desta decisão. Front/Mock ATUALIZAR somente na fase autorizada; Mock hoje diverge em validade (30 min) e não troca efetivamente credencial individual; simular persistência e uso único por conta. M03 histórico e M08 original PRESERVAR. Flutter/Firebase: implementação futura, não presente como integração homologada neste ZIP.

## Critérios de aceite futuros
Mesmo fluxo e identidade visual nas plataformas; conta existente recebe link, conta inexistente não é revelada; senha anterior permanece até sucesso; confirmar nova senha, validar uso único, prazo aplicável, erro e reenvio; senha antiga falha e nova funciona; sessão anterior revogada conforme plataforma; sem segredo em cliente/logs, sem dependência paga nova. Testar cotas, indisponibilidade e links em dispositivos reais antes de homologar. HTML não comprova integração. Referências técnicas consultadas: https://firebase.google.com/docs/auth/limits ; https://firebase.google.com/docs/auth/flutter/manage-users ; https://firebase.google.com/docs/auth/custom-email-handler ; https://firebase.google.com/docs/auth/admin/manage-sessions ; https://firebase.google.com/docs/projects/billing/firebase-pricing-plans ; https://pub.dev/documentation/firebase_auth/latest/firebase_auth/FirebaseAuth-class.html .

### C01-P06 — Recuperação Firebase: validade nativa versus prazo de 60 minutos

A prioridade explícita é evitar cobrança e Cloud Functions. A API nativa não expõe configuração documentada de validade de 60 minutos. Recomenda-se aceitar o prazo nativo do Firebase para esta plataforma, preservando 60 minutos no Node/Mongo; a exceção ainda não foi aprovada. Não criar Function, mecanismo de autenticação paralelo no banco, serviço pago ou ativar Blaze automaticamente para impor paridade de prazo. Validar cotas e comportamento nativo na implementação. Se houver incompatibilidade de produto, voltar à decisão antes de introduzir infraestrutura.

### C01-D10 — Confirmação obrigatória do e-mail antes do primeiro acesso

## Regra aprovada — confirmação antes do primeiro acesso
A conta é criada pelo cadastro comum, mas seu e-mail deve ser confirmado antes de liberar o primeiro acesso à aplicação, inclusive onboarding e Home. Conta criada não equivale a conta verificada. Após confirmar o e-mail pelo link recebido, João retorna ao Login e utiliza suas credenciais, sem login automático. A checagem de confirmação integra a autenticação comum; não acrescentar escolha de perfil. A regra vale para o cadastro por e-mail; o tratamento de identidades Google/Apple permanece em C01-P05. Não alterar o fluxo de recuperação C01-D09 nem decidir a exceção de validade do Firebase C01-P06.

## Proposta técnica para consolidação (não homologada)
Preservar `registration_complete` e `login`, header/título oficiais. Informar na conclusão que é necessário confirmar o e-mail. Propor reenvio com proteção contra abuso, mensagens sem expor existência de contas, tratamento de link inválido/expirado e falha de envio; texto, prazo, tela/estado de confirmação e mecanismo de reenvio ainda não definidos. Não permitir acesso protegido somente porque o cadastro retornou sucesso. Verificação deve ser vinculada à identidade e ao e-mail atual, com autoridade na camada confiável. Não criar sessão de produto para conta não verificada.

## Paralelo das três estruturas
**HTML/JS:** usar o contrato visual existente e estado fictício `emailVerified`. Os quatro cenários positivos simulam o evento externo de confirmação ao avançar da conclusão ao Login; a passagem é uma ponte declarativa, não comprovação de envio ou abertura de link real. O Login simulado exige o estado verdadeiro. Cenários de reenvio e falha definidos em C01-D13; simulação declarativa não comprova envio real e o contador regressivo dinâmico não é suportado pelo motor atual.

**Next.js / Node.js / MongoDB:** aproveitar infraestrutura de e-mail do C01-D09 (Nodemailer/SMTP Gmail, sujeita a cotas). Propor verificador aleatório de uso único, armazenado como hash e associado à identidade/e-mail, validade conferida na consulta ao banco, confirmação atômica e estado de e-mail verificado na camada de autenticação. Separar finalidade dos tokens de recuperação e de confirmação. API nega sessão protegida antes da verificação; sem cron, fila, Function ou serviço pago adicional. Validade do link de confirmação definida por plataforma em C01-D13; não confundir com C01-D09/C01-P06, que tratam de recuperação de senha. Rotas/payloads e persistência física serão consolidados posteriormente.

**Flutter / Firebase:** priorizar `firebase_auth`, `sendEmailVerification()`, `emailVerified`, atualização do usuário (`reload`) e do ID token quando necessário. Usar confirmação nativa por link, com manipulação visual a definir, sem Cloud Functions nem duplicação de tokens ou status no Firestore. O Firebase Auth pode autenticar tecnicamente uma conta ainda não verificada: bloquear o acesso de produto e aplicar regras de segurança/autorizações confiáveis que exijam o claim `email_verified` nas operações protegidas; não confiar apenas na interface. Tratar reenvio e limites nativos. Sem ativar Blaze ou contratar serviços sem aprovação. Integração e paridade visual serão testadas na fase de implementação.

## Matriz de impacto preliminar
M01 ATUALIZAR estados e transições de cadastro concluído e Login; eventual destino do link a definir. M02 PRESERVAR header/título e padrões oficiais. M04 COMPLEMENTAR estado lógico de verificação do e-mail da identidade (ex.: `emailVerified` booleano inicialmente falso, metadados necessários de confirmação a avaliar); `users.email` existe e não há campo explícito de verificação no modelo atual; Firebase Auth é fonte do estado em sua plataforma. M10 ATUALIZAR blocos auth/signup, metadados e caminhos positivos por esta decisão. Front ATUALIZAR futuramente `aplicacoes/front/src/app/hooks/useScreen.ts`, rotas `/cadastro/concluido` e `/entrar` e serviços/guards afetados; Mock ATUALIZAR futuramente `aplicacoes/mock/runtime.mjs` e operações de autenticação/cadastro relacionadas, simulando verificação por conta. M05–M07/M09 COMPLEMENTAR rastreabilidade pelo ID C01-D10. M03 e M08 PRESERVAR. Não presumir novas rotas ou schema físico aprovados.

## Critérios de aceite futuros
Cadastro cria conta não verificada; login com credenciais corretas mas e-mail não confirmado não libera área protegida; após confirmação válida, Login normal direciona ao onboarding ou Home conforme estado; links inválidos, expirados e reutilizados não concedem acesso; recuperação de senha continua independente; validar reenvio, cotas, regras de autorização e paridade visual. Sem serviço pago novo. Estado: definido, não consolidado, implementado ou homologado.

### C01-D11 — Login — validações, mensagens e estados de autenticação

## Definição funcional aprovada
Preservar o formulário existente. E-mail vazio: “Informe seu e-mail.” E-mail inválido: “Informe um e-mail válido.” Senha vazia: “Informe sua senha.” E-mail ou senha incorretos (inclusive conta inexistente): “E-mail ou senha incorretos.” Credenciais corretas com e-mail não confirmado: “Confirme seu e-mail para acessar sua conta.” Disponibilizar ação de reenvio de confirmação nessa situação. Falha de conexão: “Não foi possível conectar. Tente novamente.” Autenticação em andamento: exibir carregamento e impedir cliques repetidos. Não revelar separadamente a inexistência da conta. Preservar C01-D01, D09 e D10. Reenvio disponível após credenciais válidas e e-mail não confirmado; detalhes operacionais aprovados em C01-D13. O tratamento de link inválido/reutilizado segue pendente em C01-P05. Login social e cadastro comum continuam em C01-P05.

## Paralelo técnico — propostas para consolidação
**HTML/JS:** preservar contrato e executor. Nos quatro retornos positivos ao Login, utilizar mensagem genérica nos checks de credenciais e mensagem aprovada de e-mail não confirmado; não modificar os avanços do Login inicial, que conduzem ao cadastro. Validações de formato, loading, falha de rede e ação de reenvio não são comprovadas pelo executor sequencial; registrar para futura homologação, sem alterar motor.

**Next.js / Node.js / MongoDB:** validação de presença/formato no Front e API; não aplicar política de criação de senha ao Login. A API autentica antes de informar estado de confirmação; resposta genérica para conta inexistente/senha errada, sem divergência reveladora. Reenvio vinculado a prova de credenciais válidas, sem liberar sessão de produto; reaproveitar infraestrutura Nodemailer/SMTP e regras de proteção contra abuso. Mapear falhas de transporte e estado de carregamento no Front, sem novas dependências pagas. A política operacional do reenvio está definida em C01-D13; consolidação e testes permanecem futuros.

**Flutter / Firebase:** usar validação local de presença/formato, `firebase_auth` e `signInWithEmailAndPassword`; mapear erros de credencial, inclusive conta inexistente, à mensagem genérica, e falhas de rede à mensagem aprovada. Após autenticação técnica válida, verificar `emailVerified`; bloquear área protegida e disponibilizar reenvio nativo `sendEmailVerification()` sem Cloud Functions, sem Firestore redundante e sem acesso de produto até confirmação, conforme C01-D10. Manter proteção por regras confiáveis e atualizar estado/token quando necessário. Respeitar cotas e limites nativos, não ativar Blaze. Loading no estado local da interface. Aplicar intervalo visual e limites nativos do provedor conforme C01-D13.

## Curadoria e impactos
M01 COMPLEMENTAR estados de erro/carregamento e reenvio de login; M02 PRESERVAR componentes compartilhados (avaliar variantes existentes antes de criar novas); M04 PRESERVAR modelagem atual nesta decisão, sem persistir estados efêmeros de formulário; ver C01-D10 para verificação. M10 ATUALIZAR metadados, bloco auth e mensagens dos checks existentes. Front/Mock ATUALIZAR posteriormente autenticação, tratamento de erros, estados e reenvio; M05–M07/M09 COMPLEMENTAR rastreabilidade e testes; M03/M08 PRESERVAR. Não criar tela, rota ou serviço pago por antecipação.

## Critérios de aceite futuros
Verificar cada mensagem aprovada, credenciais incorretas sem enumeração de conta, bloqueio de conta não verificada, reenvio sem acesso protegido, falha de conexão com nova tentativa, loading e bloqueio de cliques repetidos; preservar encaminhamento por perfil e onboarding. Validar nas três estruturas conforme suas capacidades. Estado definido, não consolidado, implementado ou homologado.

### C01-D12 — Login social — adiado, botões visíveis e desabilitados

## Decisão aprovada
Versão inicial somente e-mail e senha. Preservar os dois botões Google e Apple, separador, textos e layout; ambos desabilitados, sem clique, autenticação ou chamada externa. Não remover os elementos nem contratar serviços. Implementação futura permanece pendente (P14-001/P14-002); roteiro abaixo é proposta técnica, não implementação autorizada.

# Guia de implementação futura — Login Google e Apple

**AdvogadoJá Plus · C01-D12 · P14-001 / P14-002**

Estado: adiamento definido; implementação futura proposta, não autorizada nem homologada. A versão inicial utiliza exclusivamente e-mail e senha. Os botões Google e Apple e o separador continuam visíveis no Login, desabilitados e sem ações. Este roteiro é o detalhamento técnico da decisão C01-D12, não uma autorização de ativação. Revalidar SDKs, preços e regras das lojas quando a implementação for autorizada.

## 1. Regras comuns e pré-requisitos

1. Preservar a identidade visual, o header, a faixa de título e a composição do Login. Respeitar os requisitos de marca e acessibilidade de cada provedor ao ativar os botões; eventuais diferenças visuais exigem curadoria.
2. Definir previamente o comportamento do primeiro acesso social, o vínculo com conta existente, a verificação do e-mail do provedor, os campos obrigatórios faltantes e a recuperação de acesso de contas sem senha. Não decidir essas questões silenciosamente. O perfil e o onboarding continuam sendo determinados pelo contexto da conta, nunca escolhidos no Login de uma conta existente.
3. Usar a identidade estável do provedor (issuer + subject, ou UID do Firebase com vínculo nativo), não apenas e-mail. Evitar contas duplicadas. Para vincular uma conta existente, exigir prova confiável de posse das identidades conforme política aprovada; não mesclar automaticamente só por coincidência de e-mail. Considerar o comportamento automático de vínculo do Firebase com provedores confiáveis antes de escolher a política.
4. Não usar a autenticação social para contornar confirmação de e-mail, cadastro comum, termos ou autorização do perfil. Tratar o e-mail privado da Apple (relay) e atributos ausentes; não presumir que nome/e-mail sejam sempre retornados.
5. Usar HTTPS, validar credenciais na camada confiável e manter chaves privadas fora do cliente e do repositório. Separar ambientes de teste e produção. Não habilitar serviços pagos, Blaze ou adesão à Apple sem autorização.

## 2. HTML / CSS / JavaScript — Estúdio e laboratório

1. Preservar `pages.login`, nós `n22` (Google) e `n23` (Apple), `properties.disabled: true`, e o separador existente. O motor já interpreta a propriedade como botão nativo desabilitado e não conecta handlers de clique a esses nós.
2. Somente após aprovação do fluxo social, declarar cenários de sucesso, cancelamento, falha, primeiro acesso, vínculo e retorno por referências de tela, estados e eventos fictícios. Não usar SDK real, credenciais, redirecionamentos externos ou banco remoto no laboratório.
3. Avaliar se o executor sequencial suporta os novos cenários; registrar eventual extensão necessária separadamente, sem código executável dentro do JSON. Homologar navegação e paridade visual.

## 3. Next.js / Node.js / MongoDB — Google

1. No Google Cloud Console, configurar a tela de consentimento e o cliente OAuth para Web; cadastrar origens HTTPS autorizadas e redirecionamentos exatos conforme o modo escolhido. Usar apenas escopos de identidade necessários. Configurar usuários de teste e requisitos de publicação.
2. No Next.js, integrar Google Identity Services (`https://accounts.google.com/gsi/client`), inicializar com o Client ID público e renderizar o botão oficial ou solução compatível com a marca. Tratar cancelamento e carregamento. Não usar o antigo Google Sign-In JS como padrão novo.
3. Enviar a credencial ID token à API Node por HTTPS, com proteção CSRF/nonce conforme o fluxo. Proposta: instalar `google-auth-library` e utilizar `OAuth2Client.verifyIdToken({idToken, audience: GOOGLE_CLIENT_ID})`; verificar assinatura, emissor, audiência, validade e nonce quando aplicável. Não confiar em e-mail/nome enviados isoladamente pelo Front.
4. Resolver a identidade por `sub` e emissor, aplicar as políticas aprovadas de vínculo, verificação e cadastro. Em MongoDB, avaliar uma relação de identidades externas com índice único por provedor/emissor e subject; criar somente na consolidação do M04. Não armazenar tokens de acesso se não houver necessidade.
5. Reaproveitar a emissão de sessão, guards e roteamento por perfil/onboarding existentes; erros genéricos e proteção contra abuso. Testar antes de habilitar o botão.

## 4. Next.js / Node.js / MongoDB — Apple

1. Confirmar autorização de custo e pré-requisitos Apple Developer Program. Criar/associar App ID principal com Sign in with Apple, Services ID para Web, domínios e URLs de retorno. Gerar chave privada e guardar Team ID, Key ID, Services ID e chave exclusivamente em configuração segura do servidor (identificadores públicos conforme necessidade).
2. Integrar Sign in with Apple JS no Next.js ou fluxo oficial de autorização; gerar `state` e `nonce` seguros, correlacionados à tentativa. Usar callback HTTPS compatível com a resposta Apple (`form_post` quando aplicável), com validação de state.
3. Na API Node, trocar authorization code pelo endpoint de token da Apple usando client secret JWT assinado ES256 no servidor, conforme documentação vigente. Validar ID token usando chaves públicas oficiais, assinatura, issuer, audience, expiração e nonce; biblioteca JWT/JWKS como `jose` é candidata, não dependência instalada agora. Não logar tokens ou chaves.
4. Identificar pelo subject Apple; tratar retorno inicial de nome, e-mail oculto/relay, conflitos e vínculo conforme política aprovada. Registrar remetentes do relay se forem necessários e tratar revogação/remoção de conta conforme requisitos aplicáveis.
5. Reutilizar sessão, guards e regras de produto. Validar callback, expiração, replay, cancelamento e erros; habilitar apenas após aprovação e testes.

## 5. Flutter / Firebase — Google

1. Configurar projeto Firebase existente e apps Android/iOS/Web conforme alvos, com FlutterFire CLI/configuração gerada, identificadores corretos e arquivos de configuração oficiais. Confirmar que Spark atende ao caso; não habilitar faturamento.
2. Habilitar Google em Authentication > Sign-in method somente na fase autorizada; cadastrar SHA-1/SHA-256 dos certificados Android pertinentes, incluindo assinatura de distribuição, e configurações OAuth/URL schemes no iOS quando necessárias.
3. Integrar `firebase_auth` e `google_sign_in` nas versões compatíveis do projeto. Nas plataformas nativas, obter credencial Google e entregar ao Firebase com `GoogleAuthProvider.credential` e `signInWithCredential`; no Flutter Web, utilizar `GoogleAuthProvider` com popup ou redirect conforme SDK e ambiente. Usar a documentação da versão efetivamente instalada.
4. Para vínculo explícito, usar mecanismos nativos de linking (`linkWithCredential` ou equivalentes suportados), com autenticação prévia e tratamento de conflito; verificar comportamentos automáticos do Auth. Usar UID como identidade de autenticação e reaproveitar perfil existente. Firestore apenas para dados de domínio necessários, nunca para duplicar senhas ou tokens do Auth.
5. Aplicar regras de segurança confiáveis para dados protegidos, verificação de e-mail e autorização conforme decisões consolidadas; não confiar em flags locais. Testar estados e só então habilitar o botão.

## 6. Flutter / Firebase — Apple

1. Após autorização, configurar Apple Developer (App ID, capability Sign in with Apple no iOS/Xcode, Services ID/domínios/retorno e chave quando exigidos pelo alvo). Configurar provedor Apple no Firebase Auth; seguir o callback indicado pelo console para Web/Android. Não embutir chave privada no Flutter.
2. Usar `firebase_auth` com `AppleAuthProvider` e `signInWithProvider` em plataformas nativas compatíveis, ou popup/redirect no Web, conforme documentação vigente. Se o SDK/alvo exigir fluxo nativo separado, avaliar `sign_in_with_apple` com nonce aleatório, hash e credencial Apple entregue ao Auth; não criar Cloud Function por padrão.
3. Resolver UID e vínculo via mecanismos do Firebase Auth. Tratar relay, dados retornados só na primeira autorização, cancelamento, revogação e conflitos. Aplicar regras de cadastro, verificação e autorização de produto; não persistir tokens/senhas no Firestore.
4. Testar em dispositivo e ambientes de distribuição pertinentes; conferir requisitos atuais da App Store, inclusive autenticação equivalente quando aplicável, e habilitar apenas com aceite.

## 7. Custos, impactos e critérios de aceite

- HTML: custo externo zero na simulação. Node: reaproveitar API e banco; bibliotecas candidatas gratuitas, infraestrutura sujeita a custos. Firebase: priorizar Auth nativo no Spark, sem Cloud Functions, sem duplicações no Firestore; confirmar cotas e condições antes de ativar. Apple Developer Program atualmente indica US$ 99/ano (ou valor local; possíveis isenções elegíveis). Nenhum custo ou contratação foi autorizado.
- M01/M02: preservar catálogo e componentes atuais, documentar estado desabilitado; variantes de marca somente se necessárias. M04: preservar modelagem atual, analisar identidade/vínculo futuro. M10: decisão e roteiro. M05–M07/M09: acompanhar pendências P14-001/P14-002 e testes futuros. Front/Mock: preservados agora; atualização seletiva posterior. M03/M08: preservar.
- Agora: botões e separador visíveis, botões sem clique ou foco de ativação, sem chamada externa, e-mail/senha e recuperação intactos. Futuro: testar sucesso, cancelamento, credencial inválida, replay, conta existente, e-mail privado, cadastro incompleto, autorização, erros de rede, regressão e custo. Só habilitar o provedor que estiver autorizado e homologado.

## 8. Referências oficiais para a implementação

- Google Identity Services — validação de token: https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
- Google — boas práticas: https://developers.google.com/identity/siwg/best-practices
- Apple — configuração Web: https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web/
- Apple — configuração do ambiente: https://developer.apple.com/documentation/signinwithapple/configuring-your-environment-for-sign-in-with-apple
- Apple — programa e custos: https://developer.apple.com/help/account/membership/program-enrollment/
- Firebase Flutter — identidade federada: https://firebase.google.com/docs/auth/flutter/federated-auth
- Firebase Flutter — vínculo de contas: https://firebase.google.com/docs/auth/flutter/account-linking
- Firebase Flutter — configuração: https://firebase.google.com/docs/auth/flutter/start


### C01-D13 — Reenvio e validade do link de confirmação de e-mail

## Regra funcional aprovada
No Login (`/entrar`), depois de credenciais válidas e enquanto `emailVerified=false`, disponibilizar o reenvio. Respeitar intervalo de 60 segundos entre solicitações e apresentar contador regressivo na interface. Informar claramente o resultado da solicitação (sucesso ou falha). Se o link de confirmação expirou, permitir solicitar outro. O acesso protegido, inclusive o onboarding, permanece bloqueado até confirmação válida do e-mail. Link inválido ou reutilizado não concede acesso; o tratamento específico desses casos permanece em C01-P05. Esta regra é somente para confirmação de e-mail e não altera o link de recuperação de senha de C01-D09/C01-P06.

## Paralelo técnico aprovado
**HTML/JavaScript (Estúdio):** simular envio e falha, estados, mensagens e intervalo usando fixtures sintéticas e operadores declarativos já existentes (`set`, `checks`, `autoMs`), sem chamar serviço. O laboratório pode aguardar 60 segundos e mostrar estados estáticos antes/depois; o motor atual não expõe contador numérico que decrementa a cada segundo. Preservar o motor; não declarar esse contador visual como validado nem como envio real.

**Next.js / Node.js / MongoDB:** reutilizar Nodemailer e a infraestrutura de envio existente. Link de confirmação válido por 24 horas. Limitar inicialmente a cinco solicitações por conta em cada período de uma hora, com proteção contra abuso na API. Conferir expiração em consulta ao banco, sem cron, tarefa agendada ou fila. Detalhes de armazenamento/atomicidade do limite, token e migração física ficam para consolidação técnica; esta decisão não aprova DDL.

**Flutter / Firebase:** usar Firebase Authentication nativo para enviar/verificar confirmação; respeitar validade dos links e limites de envio aplicados pelo Firebase. Manter o intervalo de 60 segundos na interface, sem tratá-lo como controle suficiente contra abuso. Não usar Cloud Functions, serviço pago ou armazenamento redundante no Firestore.

## Referência de dados e rotas
Rotas: `/entrar` (`login`) e evento externo de confirmação relacionado a `/cadastro/concluido` (`registration_complete`); link expirado retorna à solicitação pelo Login após credenciais válidas. Campos/estados lógicos: identidade/e-mail atual, `emailVerified`, resultado do pedido de reenvio e instante/estado do cooldown. O limite por conta e a validade do token dependem da implementação confiável. Não criar schema físico nesta revisão.

## Impactos futuros (não executar nesta fase)
M01: complementar estados e transições de Login/conclusão, sucesso, falha, cooldown e link expirado, por este ID. M02: preservar componentes existentes; reutilizar padrões de formulário, ação e status. M04: avaliar campos/associações lógicas para confirmação e controle de frequência na consolidação, sem presumir coleções/campos ou implantação. M05/M06/M07/M09: registrar planejamento, tarefa, entrega e evidência futura sob C01-D13, sem nova aprovação. Front: atualizar futuramente Login, guard de acesso e fluxo de confirmação. Mock: simular resultados e limite somente quando autorizado na consolidação. M03 permanece histórico; M08 preservado. Nenhum desses impactos foi implementado aqui.

## Critérios de aceite futuros
Com credenciais válidas e e-mail não confirmado, permitir solicitar e mostrar o estado de sucesso/falha; bloquear novo pedido durante 60 segundos na interface; após expiração, permitir novo pedido; no Node, nunca exceder cinco por conta por hora e conferir expiração sem tarefa agendada; no Firebase, obedecer validade/limites nativos sem Cloud Functions ou duplicação no Firestore; e-mail não confirmado não acessa rotas protegidas. Link de confirmação e link de recuperação devem ser testados separadamente. Estado: definido/aprovado, ainda não consolidado, implementado ou homologado.

## Instruções AGENTS — registro original

# Questionário de instruções — encerrado

01 C — propagação automática após aprovação.
02 C — análise integrada do escopo.
03 C — última definição comprovadamente aprovada.
04 C — aplicar padrões; nova composição exige proposta aprovada.
05 C — herança e particularidades.
06 C — motores independentes e equivalentes.
07 Personalizada — visual textual, definições visuais, Controle, Protótipo, Frontend, Backend quando aplicável, Mock; Flutter suspenso. Ajustada pela 19.
08 C — aprovação por tela, conjunto ou jornada.
09 C — documentação antecipada e refinamento progressivo.
10 C — estrutura padronizada extensível.
11 C — AGENTS e README por ambiente, instruções complementares.
12 C — modularização por responsabilidade.
13 B — suspender desenvolvimento diante de regra de negócio indefinida.
14 B — proposta visual única.
15 C — propagação global por dependência.
16 C — equivalência contratual API/Mock, seleção por configuração; integração real adiada pela 19.
17 C — eficiência desde a implementação.
18 C — testes integrados proporcionais ao impacto; escopo ajustado pela 19.
19 Personalizada — visual aprovado e fluxo completo sem gaps; Protótipo, Frontend e Mock ativos, backend opcional sem integração real até produto pronto, Flutter suspenso. Documentação e Controle acompanham.

20 Não votada: responsável encerrou o questionário e informou que o Mock já está do jeito certo. Preservar estrutura existente, evoluir somente conforme necessidade aprovada.


## Deliberações V9 — 2026-12-19

Consultar `aplicacoes/docs/DEFINICOES_V9_APROVADAS.md` e os registros DEC-V9-01 a DEC-V9-15 na Central de Decisões. As revisões expressas prevalecem sobre o histórico deste documento; não representam implementação concluída.

- 01: Comparar planejamento, decisões, catálogo HTML/JSON e implementação existente, discutindo a melhor solução entre as disponíveis. Nenhuma fonte tem precedência absoluta por padrão. Preservar decisões expressamente mantidas neste documento.
- 02: Frontend Next.js, Backend Node.js e MongoDB com persistência real constituem a arquitetura preparada para produção. O Mock é uma aplicação auxiliar temporária para integrações externas, operações administrativas e assistência aos testes. Separar homologação e produção, incluindo configuração, credenciais e dados.
- 03: Criar uma população coerente de usuários e entidades persistidos no MongoDB. Não limitar a base às contas usadas pelo responsável pelos testes. Aproveitar preferencialmente os nomes e personagens já apresentados nas telas, inclusive os advogados da Home do Cliente. Preservar registros existentes adequados e substituir ou complementar os demais conforme necessário.
- 04: O Mock simula serviços externos (por exemplo, pagamentos, e-mails e Google), executa operações administrativas temporárias e permite representar participantes de jornadas para facilitar testes. A assistência não substitui a homologação completa entre usuários reais do Frontend.
- 05: A camada de assistência fica no Mock. Ele consulta registros existentes, permite escolher o participante representado e executa requisições necessárias às jornadas usando as APIs normais do Backend. Não acessa diretamente o MongoDB, não mantém uma base operacional paralela e não exige rotas exclusivas para simular ações dos usuários.
- 06: Cada integrante da população inicial terá no Mock um botão “Restaurar estado inicial”. O Mock preserva uma referência dos dados originais e coordena consultas e atualizações pelas APIs normais do Backend. Para o Backend, são operações usuais de atualização, não uma nova regra de negócio.
- 07: Combinar população inicial posicionada em diferentes etapas das jornadas existentes com cadastros novos realizados pelo Frontend. Distinguir cadastro incompleto, onboarding pendente, validação profissional pendente, aprovada ou rejeitada e demais estados efetivamente previstos. Não criar estados exclusivos de homologação.
- 08: Permitir tanto sessões independentes do Frontend (por exemplo, navegador normal e anônimo) quanto testes assistidos pelo Mock. Ambas utilizam o mesmo Backend, MongoDB e regras de negócio.
- 09: A resposta inicial A foi substituída por B. Atualizar DEC-OAB-003 para tornar a justificativa obrigatória, mantendo a regra auditada do Backend (3 a 500 caracteres) e apresentando o motivo ao advogado. O Mock deve respeitar o mesmo contrato.
- 10: Permitir à administração solicitar nova validação ou revogar uma aprovação anterior mediante justificativa. A operação será disponibilizada temporariamente pelo Mock e posteriormente pela aplicação administrativa definitiva. Atualizar ou complementar DEC-OAB-004 conforme a decisão aprovada.
- 11: Disponibilizar no Mock as operações administrativas previstas nas jornadas aprovadas, não apenas aprovação/rejeição de OAB e validação acadêmica. A aplicação administrativa definitiva será desenvolvida posteriormente.
- 12: Não escolher antecipadamente uma versão como superior. O HTML/JSON possui soluções visuais aprovadas; o Next.js possui organização funcional e componentes reutilizáveis. A correspondência estrutural entre eles ainda precisa ser auditada.
- 13: Adotar padrões reutilizáveis de tipografia, cores, espaçamento, títulos, containers, formulários, cards, botões, listas e demais elementos. Permitir variantes conforme finalidade: cadastro, listagem, detalhes, dashboard, confirmação e outras existentes.
- 14: Corrigir o Next.js conforme as regras originais aprovadas de menu, ordenação, visibilidade, perfil, validação profissional e benefícios contratados. Não promover o menu atual a referência oficial por conveniência.
- 15: Preservar DEC-CAD-009. Cadastro comum sem aceite obrigatório; após autenticação, durante o onboarding aplicável, exigir separadamente Termos de Uso e Política de Privacidade. Persistir cada aceite individualmente e de forma versionada no MongoDB.

### Revisão vigente DEC-ARQ-002

Next.js/Node/MongoDB constitui a arquitetura funcional preparada para produção, com homologação isolada. HTML/JSON preservado como referência em conciliação; Flutter/Firebase permanece estratégia futura, sem reconstrução obrigatória do produto.

- Cada nova decisão deve declarar regra comum e estratégia apropriada para cada uma das três tecnologias, considerando custo, desempenho, segurança, escala e manutenção.
- HTML/JSON/JS: contrato declarativo, motores independentes, simulação e dados locais. React/Node/MongoDB: componentes, estado, APIs e persistência próprios. Flutter/Firebase: widgets, estado, serviços e persistência próprios.
- Não duplicar regras comuns nem forçar uma biblioteca ou formato de implementação nas três plataformas.
- Priorizar a aplicação funcional e conciliar HTML/JSON conforme DEC-V9-12.

### Revisão vigente DEC-ARQ-006

Frontend Next.js usa Backend Node e MongoDB reais. Mock separado consome APIs normais para assistência multiator e operações administrativas, além de simular serviços externos.

- Não duplicar regras, dados operacionais ou estados do produto no Mock.
- Não acessar MongoDB diretamente nem criar rotas artificiais de teste/reset.
- Impedir acesso ao Mock em produção; respeitar autenticação e autorização.
- Preservar contratos comuns e adaptadores de serviços externos.

### Revisão vigente DEC-ARQ-008

Conciliação progressiva HTML/JSON e Next.js, sem precedência visual automática; IDs comuns e componentes conceitualmente alinhados.

- Comparar componentes compartilhados e telas efetivamente renderizadas antes de aprovar mudanças.
- Preservar referências até aprovação; manter evidências e critérios comuns.
- Ferramentas e tolerâncias permanecem a definir.

### Revisão vigente DEC-OAB-003

Notificar aprovação ou reprovação; justificativa de reprovação obrigatória e exibida ao advogado.

- Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding.
- Manter restrições até aprovação.
- Justificativa de 3 a 500 caracteres, conforme contrato auditado.

### Revisão vigente DEC-OAB-004

Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação. Administração também pode solicitar nova validação manualmente; ambas as operações administrativas exigem justificativa.

- Alterar foto/biografia não exige revalidação.
- Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis.
- Sem consulta automática periódica na V1.
- Mock opera temporariamente via API administrativa legítima.
