# Frontend Next.js — AdvogadoJá Plus V1

App Router mantém page.tsx como Server Component que renderiza main.tsx. Layouts de área compõem AreaGuard, gate de onboarding quando aplicável e CommercialShell. Cada Main usa MainContainer com variante explícita; título pertence à tela. Header e menu ficam em components/Headers e components/navigation. PublicPage usa estilos em styles/layouts.ts.

Onboarding Cliente usa gate, hook e componentes de etapas; Advogado usa componente e hook próprios. Leitura e seleção de documentos jurídicos são separadas. services/onboarding.ts concentra o transporte das jornadas. services/gateways.ts mantém os contratos comuns e Axios é o único cliente HTTP. LocationMap é o mapa Leaflet compartilhado.

NEXT_PUBLIC_API_MODE=backend é o padrão, com NEXT_PUBLIC_BACKEND_API_URL. Modo mock exige NEXT_PUBLIC_MOCK_API_URL e NEXT_PUBLIC_APP_ENV=homologation quando compilado para homologação. Não há fallback nem fixtures operacionais no cliente. Google/Apple simulados passam pelo Backend. Código escrito sem testes, build, servidor ou homologação nesta tarefa.


## B00-R2
MainContainer é a origem única de Title e main; PublicPage conserva apenas header e Frame. As variantes semânticas de Main são independentes da aparência de entrada. O fluxo jurídico compartilha leitura em tela própria, seleção e estados de carregamento; a rota existente cadastro/documento-legal reutiliza o leitor. O domínio auth/onboarding concentra as operações HTTP. O mapa mantém a instância ao atualizar seleção e camadas. EntryIntro/EntryActions permanecem exportados por PublicPage a partir dos estilos compartilhados. Splash e boas-vindas preservam composição integral própria.

## Fluxos funcionais escritos nesta etapa
A navegação usa MainContainer, CommercialShell, AreaGuard, ConfirmAction e Axios compartilhados. Perfil agora contém nome, nascimento, troca confirmada de e-mail/telefone e pedido de exclusão. Planos apresentam checkout, operações e assinaturas; IA Jurídica em /advogado/ia informa que todos os julgados do Mock são fictícios. O fluxo educacional atual segue a DEC-EDU-005 descrita abaixo.

## Telas concluídas em escrita
A tela existente de escritório reutiliza OfficeAddressFields, OfficeDataForm, OfficeContactForm, OfficeOwnership e OfficeRequests para cadastro, contato, equipe, distribuição e titularidade. Disponibilidade inclui atendimento presencial. Perfil apresenta prazo de exclusão e exigência de resolver titularidade. Todos consomem Backend por padrão. Código não executado nesta etapa.

## Main das telas após as Homes

`MainContainer` usa `postHome` nas 24 rotas secundárias de Cliente, Advogado, Escritório, Estudante, Conta e Planos. `styles/post-home.ts` concentra o eixo, a hierarquia tipográfica dos cartões, as abas com seleção visível, o agrupamento de ações e a grade de horários. As Homes, entrada e onboarding continuam com suas composições próprias. Agenda, Planos, Notificações, IA Jurídica, Perfil e Escritório receberam ajustes internos para reduzir sobreposição e separar conteúdo por finalidade; dados, ações, textos e rotas permanecem os mesmos. A referência é `sv_pos_home_20261222` na Central de Padrões Visuais.

Em Planos, a sessão Cliente vê Cliente Essencial e Estudante; a sessão Advogado vê os quatro planos profissionais e Estudante. Uma conta com ambos os perfis pode ver ambos os conjuntos. A mesma regra vale ao abrir diretamente `/planos/contratar`; a elegibilidade final continua validada pelo Backend ou Mock. Referência: DEC-PLA-001 e DEC-EDU-006.

## Ajuste visual da área autenticada
CommercialShell apresenta o menu como painel lateral sobreposto, com fechamento pelo fundo e pela tecla Escape. CommercialHeader mantém marca, perfil e notificações alinhados à esquerda e à direita. A Home Cliente agrupa filtros e resultados conforme a tela canônica `client_home`, com controles compactos, mapa e lista responsiva. RequestList compartilha filtros por situação, cartões e estado vazio entre cliente e advogado. O menu e o cabeçalho são compartilhados pelas áreas autenticadas; os dados continuam vindo do Backend.

## Área Estudante · DEC-EDU-005

O plano Estudante é contratado em `/planos` no aplicativo. `/estudante` apresenta a jornada; `/estudante/catalogo` lista cursos; `/estudante/meus-cursos` lista cursos acessíveis; `/estudante/curso` mostra detalhes e prepara o acesso externo. Vídeos, materiais, módulos e progresso pertencem à The Members e não são apresentados nem gravados pelo frontend. `styles/education.ts` concentra a composição responsiva. A URL externa só aparece quando o serviço retorna um endereço HTTPS válido; sem configuração, a tela informa que a simulação confirmou o acesso, mas não há destino para abrir. O acesso exige validação acadêmica e plano ativo. O frontend compilou e as telas principais foram inspecionadas em desktop e celular; integração real com The Members e aceite visual final permanecem pendentes.

## Menu e plano Estudante · DEC-EDU-006

Estudante é uma área liberada por plano ativo para contas Cliente ou Advogado. A sessão fornece `studentAccess`; o menu mantém todas as seções dos perfis da conta e acrescenta Estudante somente com esse acesso. Antes da ativação, Planos oferece o caminho para dados acadêmicos. As rotas de estudo exigem o plano, enquanto dados acadêmicos continuam acessíveis para solicitar validação. A Home inicial segue o perfil base; o onboarding Cliente continua próprio.

## Sessão em áreas protegidas

`AreaGuard` reutiliza o layout público aprovado durante a verificação da sessão e em falhas de disponibilidade. Quando a sessão é anônima, pendente ou não confirmada, encaminha ao Login sem deixar uma mensagem solta na página. Uma resposta HTTP 401 de uma operação protegida solicita atualização da sessão; a rota protegida então encaminha ao Login. Falha de rede mantém uma ação de nova tentativa. Acesso a outro perfil e ausência de área autorizada também usam o layout compartilhado.

## Home Cliente · DEC-VIS-J03-001

A Home mantém `Início` como title header e apresenta uma introdução curta antes dos filtros. A barra de raio vai de 0 a 4.178 km, com maior precisão nos primeiros 20 km e um campo numérico para valor inteiro exato; inicia em 10 km. O indicador de filtros aplicados, a consulta de profissionais e o círculo do mapa recebem o mesmo valor. A lista e os marcadores são derivados da mesma resposta da API, com `mapPoint` por profissional. Tipo, área e disponibilidade continuam usando `Aplicar filtro`. A composição segue os padrões compartilhados de Home e foi aprovada pelo responsável.

Os cartões da lista seguem a referência do protótipo: iniciais em quadrado, nome profissional, OAB, áreas, distância, estado Online/Offline e acesso ao perfil. O nome seleciona o marcador no mapa. Resultados distantes mostram cidade/UF; distâncias e raio usam formatação pt-BR. A lista é ordenada pela distância devolvida pela API e inclui todos os profissionais elegíveis retornados, inclusive cadastros posteriores; não há catálogo fixo no cliente.

## Home Advogado · DEC-VIS-J05-001

`/advogado` apresenta `Início` como título. A main segue a estrutura já existente de `lawyer_home`: saudação, disponibilidade Online ou Offline e resumo de até três solicitações pendentes com acesso aos detalhes. A lista completa permanece em `/advogado/atendimentos`. O estado de OAB não validada encaminha para Dados profissionais. A prévia do Markdown usa dados demonstrativos; o Next.js consulta as APIs normais de verificação, disponibilidade e solicitações.

## Instalação no celular

O frontend oferece um manifesto PWA em `/manifest.webmanifest` e ícones PNG em `/pwa/`, gerados a partir do símbolo existente da marca por `node scripts/generate-pwa-icons.cjs`. Em um domínio HTTPS, o Chrome pode oferecer a instalação na tela inicial com o nome AdvogadoJá Plus e abrir o frontend em modo independente. A instalação não altera a necessidade de rede e autenticação para os fluxos do produto; não há cache de páginas ou dados protegidos em service worker.

## Cadastro pessoal · campos exibidos

A identificação apresenta Nome, Nome do meio opcional e Sobrenome nessa ordem. O endereço apresenta País, CEP ou código postal, logradouro, número, complemento, Bairro, Cidade e UF ou região. Distrito e Nacionalidade não são perguntados no cadastro nem exibidos na revisão. O país permanece no formulário para selecionar as regras de endereço brasileiro ou internacional; a API continua aceitando registros antigos com campos opcionais adicionais.

## Login · provedores e cadastro

Após o separador “ou”, Google e Apple aparecem como dois botões de símbolo lado a lado. Os nomes acessíveis continuam “Continuar com Google” e “Continuar com Apple”; as ações existentes permanecem ligadas aos mesmos provedores. “Criar uma conta” ocupa uma linha própria abaixo de “Ainda não tem conta?”.

## Preferências de contato do Cliente · DEC-CLI-002

Onboarding e Configurações compartilham cartões de WhatsApp, Ligação e E-mail, além de faixas múltiplas Manhã, Tarde e Noite. Todos são opcionais. WhatsApp e e-mail podem usar contatos alternativos; campos vazios usam os dados da conta. O onboarding permite salvar sem escolhas ou usar “Agora não”.

A main da etapa de contato do onboarding Cliente usa uma composição compacta própria: canais com contato contextual, períodos em seleção múltipla e ações agrupadas. A tela de Configurações conserva sua composição anterior.

O WhatsApp alternativo compartilha `InternationalPhoneField` nas duas telas. `react-phone-number-input` fornece os países, DDIs e a máscara nacional progressiva; Brasil é a seleção inicial. O valor enviado continua em E.164. Trocar o país limpa o número anterior para impedir uma combinação inválida de DDI e número.

## Termos e privacidade no onboarding

`OnboardingLegal` compartilha a main de seleção entre Cliente e Advogado. Dois cartões abrem os documentos, e os aceites de Termos de Uso e Política de Privacidade são independentes. A ação final registra as versões vigentes antes de chamar a conclusão do onboarding do perfil. A leitura usa o artigo de `LegalDocumentReading`, separando títulos e parágrafos do texto fornecido pela API, com perfil e versão visíveis. Na leitura há apenas uma seta compacta de retorno; os aceites ficam na tela de seleção. A composição segue `consents` e `registration_legal_document` do protótipo.

## Conclusão do cadastro Cliente

`ClientCompleteStep` apresenta o estado de conclusão em um card branco único, com símbolo de confirmação, título curto, frase de orientação e botão “Ir para início”. O title header mostra “Cadastro concluído”. A main evita a palavra “onboarding” e conserva a ação existente de entrada na Home Cliente.

## Entrada e verificação de sessão

A rota inicial usa Loading enquanto consulta a sessão. Sessões válidas seguem imediatamente para a Home do primeiro perfil cadastrado, conforme DEC-NAV-002. A última área visitada não altera a Home inicial. Visitantes seguem para Boas-vindas. A rota de Boas-vindas também verifica a sessão antes de exibir o conteúdo. A entrada não aplica espera fixa. Falhas de consulta permitem nova tentativa.

A referência aprovada habilita a simulação de Google em homologação e mantém Apple desabilitado. O código atual ainda permite clicar em Apple; a adequação desse controle permanece pendente. O Login mostra Loading durante o envio.
