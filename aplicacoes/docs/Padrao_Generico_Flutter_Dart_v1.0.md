# Padrão genérico de desenvolvimento de aplicações Flutter + Dart

**ID:** FLUTTER-STACK-001  
**Versão:** 1.0 — proposta normativa reutilizável  
**Data:** 12/12/2026  
**Escopo:** aplicações Flutter para Android, iOS e Web, com integração opcional a Firebase/Firestore/Cloud Functions ou API externa. Outras plataformas exigem avaliação própria.  
**Natureza:** manual único em Markdown, independente de domínio; não é um aplicativo executável nem uma homologação de dependências.

**Base estrutural:** `advogadoja_arvore_prod_limpa_v2.html`, especialmente os ramos propostos `lib/` e `functions/`. O próprio HTML identifica os demais ramos como produção legada e não disponibiliza o conteúdo dos arquivos. A organização do manual e a política COMP-001/002 derivam do `Padrao_Generico_NextJS_Node_MongoDB_v1.1.md`. As regras novas de Flutter, exemplos e extensões são propostas desta edição, não transcrições de código existente. As fontes oficiais da seção 5 complementam a referência estrutural.

**Decisões desta edição:** preservar `core/`, `features/`, `shared/`, `main.dart`, `app.dart` e `functions/src/` por domínio; adotar separação de tela e lógica com MVVM pragmático; utilizar Provider/ChangeNotifier e go_router como referências preferenciais, sujeitos à avaliação; tornar Firebase e Cloud Functions condicionais; permitir API REST com backend independente sem impor MongoDB ao aplicativo. Não fixar versões numéricas de SDKs ou bibliotecas. Não copiar dados, credenciais, funcionalidades jurídicas ou arquivos legados da referência.

## Índice

1. [Instruções para agentes — AGENTS](#agentes)
2. [Arquitetura e desenvolvimento — FL-ARQ-001](#arquitetura)
3. [Criação e expansão incremental — FL-CRI-001](#criacao)
4. [Mocks, emuladores e integrações — FL-MOCK-001](#mock)
5. [Implementação nativa do Flutter — FL-NATIVE-001](#flutter)

---
<a id="agentes"></a>

## 1. Instruções para agentes — AGENTS

### 1.1. Missão, escopo e precedência [AG-01]

O agente DEVE ler as cinco seções deste manual, README, árvore real, contratos, requisitos e decisões antes de alterar código. A solicitação vigente determina o incremento autorizado. O manual define convenções reutilizáveis; os exemplos não autorizam criar funcionalidades não solicitadas.

- **DEVE:** obrigatório. **PODE:** condicionado a necessidade. **NÃO DEVE:** proibido. **PENDENTE/BLOQUEADO:** falta decisão ou evidência.
- Preservar Flutter/Dart e a organização por funcionalidades. Não substituir a biblioteca de navegação, gerenciamento de estado ou provedor aprovado sem avaliação de impacto e decisão documentada.
- Não misturar regras de negócio, nomes, arquivos privados ou infraestrutura de projetos diferentes.
- Não inventar contratos, coleções, perfis, regras de acesso, rotas ou integrações. Registrar lacunas e implementar apenas o escopo autorizado.
- Não apagar dados, reescrever histórico, sobrescrever alterações locais, fazer push, publicar apps, ativar cobrança ou conectar ambientes produtivos sem autorização.
- Nunca tratar a ausência de um arquivo numa árvore de referência como evidência de que uma funcionalidade inexiste ou foi implementada.

### 1.2. Portão obrigatório de compatibilidade [COMP-001 / COMP-002]

Antes de instalar dependências, gerar o projeto definitivo ou implementar funcionalidades, o agente DEVE consultar as fontes oficiais atuais, selecionar conjuntamente versões estáveis e suportadas e validar a combinação para as plataformas-alvo. A versão mais nova isoladamente não é necessariamente a melhor. Flutter e a versão de Dart que acompanha seu SDK devem ser avaliados como um conjunto; não substituir Dart independentemente dentro desse SDK.

Avaliar também dependências diretas, transitivas, restrições `environment`, plataformas de plugins, SDKs nativos, ferramentas de compilação, provedores e requisitos de publicação. Preferir versões estáveis seguras e mantidas, evitando pré-releases sem autorização. Uma versão anterior estável é aceitável quando a compatibilidade e o suporte justificarem.

Registrar `docs/MATRIZ_COMPATIBILIDADE.md` e `docs/HISTORICO_DEPENDENCIAS.md`. Criar, se necessário, um projeto mínimo descartável para provar instalação, análise, compilação e integração. Somente aprovar a baseline depois dos testes aplicáveis. Não usar `dependency_overrides`, `pubspec_overrides.yaml`, exclusões de validações nativas, `npm --force` ou `--legacy-peer-deps` como meio de mascarar conflitos. Exceções temporárias de diagnóstico devem ser isoladas, registradas, removidas antes de aprovar a baseline ou formalmente avaliadas quando indispensáveis.

Em aplicações existentes, inventariar e preservar a baseline aprovada quando continuar adequada. Revisar compatibilidade a cada incremento; repetir a validação das camadas afetadas sempre que adicionar, substituir ou atualizar dependências. O procedimento completo está em 2.8–2.10.

### 1.3. Inventário e planejamento [AG-02]

Identificar plataformas, Flutter/Dart, manifestos, lockfiles, configuração de IDE/CI, SDKs nativos, ambientes, serviços, rotas, regras de autorização e testes existentes. Ler o fluxo completo da funcionalidade: atores, origem, destino, parâmetros, estado, mensagens, ações, persistência, falhas e comportamento offline.

Classificar cada recurso em **CRIAR**, **ATUALIZAR**, **REUTILIZAR**, **NÃO APLICÁVEL** ou **PENDENTE**. Registrar caminho, requisito, ação, justificativa, impacto e teste. Não criar camadas ou dependências sem consumidor real. Não criar diretórios vazios apenas para cumprir a árvore de referência.

### 1.4. Implementação e responsabilidades [AG-03]

A entrada global `lib/main.dart` inicializa o ambiente e executa `runApp`; `lib/app.dart` monta o aplicativo, tema, navegação e dependências compartilhadas. Não concentrar telas nesses arquivos.

Cada tela navegável deve possuir um arquivo próprio `*_screen.dart` e estar registrada no roteador central. Para telas com estado de aplicação, requisições ou fluxos de interação, manter a lógica em `*_view_model.dart` (ou mecanismo equivalente já aprovado), separado da tela. Estado puramente visual e efêmero pode ficar no widget. Não criar ViewModels vazios para telas estáticas. Extrair `*_content.dart` e widgets locais quando necessário; Flutter não usa Server Components/Client Components do Next.js.

Widgets consomem estado e acionam comandos. ViewModels consomem contratos de repositories; repositories coordenam dados e serviços; serviços encapsulam SDKs, transporte e APIs. Não acessar Firestore, HTTP ou integrações privilegiadas diretamente na UI. Manter dependências injetáveis e reutilizáveis. Regras de segurança e autoridade permanecem no servidor ou nas regras do provedor, nunca apenas nos guards da UI.

### 1.5. Implementação incremental, execução e entrega [AG-04]

Para fluxos persistentes: contrato → modelo e validação → repository → service/adapter → autorização/backend quando aplicável → ViewModel → tela → rota → testes. Para telas exclusivamente visuais, não inventar API ou armazenamento.

Executar em ambiente local ou de teste isolado. Iniciar emuladores/mock ou backend de teste antes do aplicativo. Verificar a integração efetiva, não apenas inicialização. Não usar produção como ambiente padrão.

Entregar registro de arquivos criados/alterados/reutilizados, dependências, contratos, variáveis por nome (sem valores secretos), comandos, resultados, testes, mudanças de esquema, pendências e instruções de execução. Não afirmar que houve build, teste em dispositivo ou homologação sem evidência. Se faltar SDK, host macOS, dispositivo, credenciais ou serviço, marcar a validação como BLOQUEADA, sem substituir por suposição.

---
<a id="arquitetura"></a>

## 2. Arquitetura e desenvolvimento — FL-ARQ-001

### 2.1. Arquitetura geral [ARQ-01]

A arquitetura agrupa funcionalidades em `features/`, infraestrutura transversal em `core/` e contratos/utilitários compartilhados em `shared/`. A organização é feature-first com separação de responsabilidades, não uma imposição de Clean Architecture completa. MVVM pragmático orienta a fronteira entre UI e estado. Uma camada de domínio adicional só existe quando a complexidade justificar.

```mermaid
flowchart TD
  Boot[main.dart] --> App[app.dart]
  App --> Router[core/routing]
  App --> Theme[core/theme]
  App --> DI[Injeção de dependências]
  Router --> View[features / screens]
  View --> VM[ViewModel]
  VM --> Repo[Repository / contrato]
  Repo --> Service[Service / adapter]
  Service --> Local[Fake ou armazenamento local]
  Service --> Firebase[Firebase / emuladores]
  Service --> API[API REST / backend externo]
  Firebase --> Functions[Cloud Functions quando necessárias]
```

Os três destinos de dados são alternativas ou integrações deliberadamente combinadas, não três requisitos simultâneos. O aplicativo não deve acessar MongoDB diretamente nem carregar credenciais administrativas. Para Flutter + Node.js + MongoDB, adotar o backend Express da norma web e consumir sua API autenticada, usando o mesmo contrato para clientes web e móveis.

### 2.2. Árvore geral de referência [ARQ-02]

Legenda: `[C]` condicional; `[G]` gerado por ferramenta; demais itens representam a baseline para um app novo. Exemplos de domínios são ilustrativos e não obrigam criar telas.

```text
aplicacao_flutter/
├── AGENTS.md                          # Entrada curta que aponta para este manual
├── README.md
├── .gitignore
├── pubspec.yaml
├── pubspec.lock                       # Versionado para aplicação
├── analysis_options.yaml
├── android/                           # [C/G] alvo Android
├── ios/                               # [C/G] alvo iOS
├── web/                               # [C/G] alvo Web
├── assets/                            # [C] recursos efetivamente utilizados
│   ├── brand/
│   ├── images/
│   └── fonts/
├── config/                            # Modelos públicos por ambiente
│   ├── dart_defines.dev.example.json
│   ├── dart_defines.staging.example.json
│   └── dart_defines.prod.example.json
├── lib/
│   ├── main.dart
│   ├── app.dart
│   ├── core/
│   │   ├── config/
│   │   ├── theme/
│   │   ├── routing/
│   │   ├── services/
│   │   └── widgets/
│   ├── features/
│   │   └── [funcionalidade]/
│   └── shared/
│       ├── models/
│       ├── providers/
│       └── utils/
├── functions/                         # [C] Cloud Functions TypeScript
├── firebase.json                      # [C]
├── firestore.rules                    # [C]
├── firestore.indexes.json             # [C]
├── storage.rules                      # [C]
├── remoteconfig.template.json         # [C]
├── data/                              # [C] fixtures sintéticas / schemas
├── test/                              # Unidade e widget
├── integration_test/                  # [C] jornadas integradas
├── tool/                              # [C] scripts auxiliares e verificadores
└── docs/
    ├── Padrao_Generico_Flutter_Dart_v1.0.md
    ├── MATRIZ_COMPATIBILIDADE.md
    ├── HISTORICO_DEPENDENCIAS.md
    └── architecture/                  # [C] decisões e contratos do projeto
```

A estrutura nativa de cada plataforma deve vir de ferramentas Flutter aprovadas e ser mantida conforme o template da versão escolhida, não reproduzida a partir de arquivos históricos. Se backend externo for necessário, `backend/` e `mock/` podem ser projetos irmãos ou repositórios independentes; não misturar código servidor em `lib/`. `functions/` é um backend independente quanto a runtime e dependências, mesmo quando no mesmo repositório.

### 2.3. Árvore detalhada de lib/ [ARQ-03]

```text
lib/
├── main.dart
├── app.dart
├── core/
│   ├── config/
│   │   ├── app_config.dart
│   │   └── environment.dart
│   ├── theme/
│   │   ├── app_theme.dart
│   │   └── app_colors.dart
│   ├── routing/
│   │   ├── app_router.dart
│   │   └── route_guards.dart         # quando houver acesso condicionado
│   ├── services/
│   │   ├── firebase_service.dart     # [C]
│   │   ├── api_service.dart          # [C]
│   │   ├── location_service.dart     # [C]
│   │   └── notification_service.dart # [C]
│   └── widgets/
│       ├── app_header.dart           # [C]
│       ├── app_drawer.dart           # [C]
│       └── app_dialog.dart           # [C]
├── features/
│   ├── auth/                         # exemplo condicional
│   │   ├── data/
│   │   │   └── auth_repository.dart
│   │   ├── screens/
│   │   │   ├── login_screen.dart
│   │   │   └── register_screen.dart
│   │   └── view_models/              # extensão proposta
│   │       ├── login_view_model.dart
│   │       └── register_view_model.dart
│   └── [feature]/
│       ├── data/
│       │   ├── [feature]_repository.dart
│       │   ├── [feature]_remote_repository.dart # [C]
│       │   ├── [feature]_fake_repository.dart   # [C]
│       │   └── [feature]_service.dart           # [C] serviço específico
│       ├── domain/                  # [C] modelo/regras/caso de uso puro
│       │   └── [feature]_model.dart
│       ├── screens/
│       │   ├── [feature]_screen.dart
│       │   └── [subfluxo]/            # [C] agrupamento de telas relacionadas
│       ├── view_models/
│       │   └── [feature]_view_model.dart # para estado de aplicação
│       └── widgets/                  # [C] widgets locais
└── shared/
    ├── models/                       # contratos usados por várias features
    ├── providers/                    # composição e estado transversal
    └── utils/                        # funções puras reutilizadas
```

**Origem e diferenças:** `core/config`, `theme`, `routing`, `services`, `widgets`, `features/*/data`, `domain`, `screens` e `shared/models`, `providers`, `utils` são caminhos identificados no HTML. A subpasta `view_models/`, widgets por feature, adapter de API e repositories fakes são extensões propostas neste manual. A referência lista testes legados de ViewModels, mas isso não prova que tais classes estejam no ramo `lib/` proposto.

| Caminho | Responsabilidade | Não deve conter |
|---|---|---|
| `main.dart` | Bootstrap e inicialização | Telas e regras de negócio |
| `app.dart` | Aplicativo, router, tema, composição | Fluxos específicos de tela |
| `core/config/` | Ambiente e validação de configuração | Segredos de servidor |
| `core/theme/` | ThemeData, cores, tipografia e tokens | Regras de negócio |
| `core/routing/` | Rotas, parâmetros, guards e deep links | Acesso direto ao banco |
| `core/services/` | SDKs e serviços transversais | Interface visual |
| `core/widgets/` | Componentes globais de UI | Dependência de feature específica |
| `features/*/screens/` | Composição da interface e eventos | Transporte e persistência diretos |
| `features/*/view_models/` | Estado, comandos e coordenação | BuildContext persistente, widgets |
| `features/*/domain/` | Modelos/regras independentes | Flutter UI, SDK Firebase/HTTP |
| `features/*/data/` | Contratos, repositories, DTOs, serviços locais | Navegação e widgets |
| `features/*/widgets/` | Componentes de uma funcionalidade | Infraestrutura global |
| `shared/models/` | Modelos realmente transversais | Duplicatas dos modelos de domínio |
| `shared/providers/` | DI e estado compartilhado | Estado de cada campo de formulário |
| `shared/utils/` | Funções auxiliares puras | Repositories disfarçados |

### 2.4. Convenção de tela e estado [FL-PAGE-001]

Uma tela interativa normalmente é composta por dois arquivos fundamentais: `produto_screen.dart` (View) e `produto_view_model.dart` (lógica e estado). O roteador instancia a tela e resolve/injeta suas dependências; a tela apresenta dados e interações, sem regras de persistência. Se a UI for extensa, `produto_content.dart` pode ser extraído em `widgets/` para que a tela funcione como composição. Não é necessário forçar `screen` + `main` para todas as telas; isso não corresponde ao runtime do Flutter.

| Responsabilidade | Screen | ViewModel | Repository | Service |
|---|---|---|---|---|
| Layout, semântica, controles | Sim | Não | Não | Não |
| Estado visual efêmero (foco/animação) | Sim | Não | Não | Não |
| Estado de fluxo e comandos | Consome | Sim | Não | Não |
| Validação de apresentação | Exibe | Coordena | Não | Não |
| Cache e consistência de dados | Não | Não | Sim | Conforme contrato |
| HTTP, SDK, plugin | Não | Não | Via service | Sim |
| Autorização efetiva | Não | Não | Não substitui servidor | Backend/regras |

Estados obrigatórios quando pertinentes: inicial, carregando, sucesso, vazio, erro recuperável, sessão expirada e offline. Evitar booleanos contraditórios; preferir estado explícito/imutável em fluxos complexos. Proteger ações contra submissão duplicada e respostas fora de ordem; cancelar ou descartar resultados após descarte do objeto.

### 2.5. Dependências entre camadas [ARQ-04]

- `screens` → `view_models`, widgets, modelos e tema; nunca importar implementação concreta de Firestore/HTTP para executar I/O.
- `view_models` → contratos de repositories e domínio; não conhecer SDKs externos diretamente.
- `data` → serviços, modelos e contratos; não importar telas ou ViewModels.
- `domain` → Dart puro e contratos de domínio quando necessários; evitar dependência de infraestrutura.
- `core` e `shared` não dependem de uma feature; composição de dependências em `app.dart`/providers ou módulo de composição explícito é exceção controlada.
- Features não importam telas umas das outras para compartilhar dados; utilizar contrato, router ou serviço comum legítimo. Evitar dependências circulares.

Usar injeção por construtor como padrão. Provider/ChangeNotifier é uma opção preferencial desta edição para composição e estado; manter um único mecanismo de estado aprovado. Não instalar Provider, Riverpod, BLoC e GetX simultaneamente sem justificativa arquitetural. Permitir ValueNotifier, StatefulWidget e recursos nativos para estado local quando suficientes.

### 2.6. Catálogo de tecnologias [ARQ-05]

As escolhas abaixo são referências, não uma lista de instalação automática e não uma declaração sobre as dependências reais do HTML.

| Tecnologia ou pacote | Classificação | Finalidade |
|---|---|---|
| Flutter SDK + Dart SDK incluído | Obrigatório | Framework e linguagem |
| Material/Cupertino | Nativo | UI e acessibilidade |
| flutter_test, flutter_lints | Referência de qualidade | Testes e análise |
| integration_test | Condicional ao fluxo | Teste integrado com SDK Flutter |
| provider + ChangeNotifier nativo | Preferencial | DI e estado |
| go_router | Preferencial | Roteamento, redirects e deep links |
| http **ou** dio | Condicional, escolher um | Transporte REST |
| firebase_core | Condicional | Inicialização Firebase |
| firebase_auth | Condicional | Identidade |
| cloud_firestore | Condicional | Dados Firestore |
| cloud_functions | Condicional | Chamadas callable |
| firebase_storage | Condicional | Arquivos |
| firebase_messaging | Condicional | Push |
| firebase_app_check | Condicional | Atestação da aplicação |
| firebase_crashlytics / analytics | Condicional | Observabilidade, consentimento e plataforma |
| shared_preferences | Condicional | Preferências não sensíveis |
| flutter_secure_storage | Condicional | Armazenamento seguro conforme plataforma |
| geolocator, google_maps_flutter | Condicional | Localização e mapas |
| url_launcher, image_picker, file_picker | Condicional | Recursos de plataforma |
| intl, flutter_localizations | Condicional | Internacionalização |
| json_serializable, build_runner, freezed | Condicional | Geração/modelos, se justificar |
| mocktail ou fakes manuais | Condicional | Doubles de teste |
| firebase-admin, firebase-functions | Condicional (servidor) | Cloud Functions |
| TypeScript, Node.js, npm | Condicional (servidor) | Runtime e build das Functions |

Para cada pacote, justificar a necessidade, cobertura de plataformas, manutenção, licença, custo, permissões, impacto de tamanho, segurança e compatibilidade. Preferir recursos nativos quando suficientes. O agente não deve adicionar todas as bibliotecas preventivamente. Dependências transitivas não devem ser promovidas a diretas sem motivo.

### 2.7. Configurações, dados e segurança [ARQ-06]

Separar dev, staging e prod por configuração explícita, projetos Firebase/tenants ou endpoints de teste e identificadores apropriados. Usar modelos `config/dart_defines.*.example.json` sem segredos; valores locais fora do controle de versão quando confidenciais. `--dart-define` e valores compilados não são cofre de segredos: qualquer valor distribuído ao cliente deve ser considerado recuperável.

Arquivos de credenciais privadas, chaves de assinatura, service accounts, tokens, senhas, exportações reais de usuários, logs sensíveis, `.dart_tool/`, `build/`, caches e arquivos locais de máquina não entram no Git. Não copiar `usuarios.json`, arquivos `.jks`, propriedades locais ou logs legados da referência. Configuração Firebase cliente (identificadores/chaves públicas de projeto) é distinta de credenciais administrativas; restringir chaves conforme serviço e plataforma e aplicar regras de acesso. Não depender da ocultação de API keys públicas para autorização.

Registrar política de versionamento de arquivos gerados conforme ferramenta e plataforma. Preservar arquivos nativos fonte, wrappers e lockfiles quando requeridos; não ignorar indiscriminadamente todos os arquivos gerados necessários ao build.

Autorização: validar identidade, titularidade e permissões no backend/rules para cada recurso e operação. App Check complementa, mas não substitui autenticação e autorização. Para pagamentos, webhooks, operações administrativas e integrações secretas, usar servidor e validar assinatura, idempotência e regras de negócio. Não confiar em preço, perfil ou flags fornecidos pelo cliente. Minimizar dados pessoais e definir retenção, exclusão, consentimento e logs sem dados sensíveis.

### 2.8. Avaliação dinâmica de versões [COMP-001]

O manual não determina números de versão permanentes. Antes da criação ou expansão que afete dependências, o agente DEVE:

1. Fixar o escopo de plataformas e ambientes, requisitos mínimos do produto e ferramentas de CI/publicação.
2. Levantar versões estáveis suportadas de Flutter e Dart incluído, plugins e ferramentas nativas; verificar changelogs, requisitos de SDK, versões removidas e avisos de segurança.
3. Formar combinações candidatas de SDK + plugins + ferramentas nativas. Verificar restrições de `pubspec.yaml`, dependências transitivas, plugins federados e suporte a Android/iOS/Web de cada pacote.
4. Para Android, avaliar JDK, Gradle Wrapper, Android Gradle Plugin (AGP), Kotlin (quando aplicável), SDKs, níveis min/compile/target e configurações de build. Considerar o template oficial da versão selecionada e requisitos da loja vigentes.
5. Para iOS, avaliar macOS, Xcode, Swift, deployment target, mecanismo de dependências suportado (CocoaPods ou Swift Package Manager conforme baseline), plugins e requisitos de assinatura/publicação. Usar host macOS apropriado.
6. Para Web, avaliar navegadores suportados, modo de compilação escolhido, APIs web, CORS, redirects e suporte de plugins. Não assumir que todo plugin móvel funciona na Web.
7. Quando houver Firebase, cruzar FlutterFire, SDKs nativos, Firebase CLI, emuladores, Node.js/TypeScript e runtime Cloud Functions suportado. Quando houver API externa, validar contrato, autenticação, TLS e formatos.
8. Comparar candidatos por suporte, estabilidade, segurança, compatibilidade e custo de manutenção. Descartar combinações com conflitos não resolvidos. Registrar razões para selecionar versões anteriores estáveis quando aplicável.
9. Resolver dependências em prova mínima e executar todos os testes de compatibilidade aplicáveis. Um `pub get` bem-sucedido não prova compatibilidade de builds nativos.
10. Registrar baseline aprovada ou status bloqueado. Não avançar para produção com plataforma-alvo não validada.

### 2.9. Matriz obrigatória de compatibilidade [COMP-002]

Criar `docs/MATRIZ_COMPATIBILIDADE.md` antes da implementação funcional. Cada linha deve incluir versão candidata e selecionada, restrições, fonte oficial (URL e data de consulta), justificativa, resultado, evidência e plataforma. Campos sem aplicação devem ser N/A; não preencher versões inventadas.

| Componente | Avaliar em conjunto com | Versão selecionada | Evidência / status |
|---|---|---|---|
| Flutter estável | Dart incluído, plugins, plataformas | Pendente | Pendente |
| Dart | Restrições SDK e código | Pendente | Pendente |
| provider / go_router | Flutter, Dart, navegação/estado | Pendente ou N/A | Pendente |
| Cada dependência direta | SDK, transitivas e plataformas | Pendente | Pendente |
| Dependências transitivas críticas | Resolução pub, SDK, plugins federados | Pendente | Pendente |
| JDK / Gradle Wrapper / AGP | Compatibilidade mútua, Flutter | Pendente ou N/A | Pendente |
| Kotlin / Android SDK | AGP, plugins, min/compile/target | Pendente ou N/A | Pendente |
| macOS / Xcode / Swift | Flutter, iOS SDK e deployment target | Pendente ou N/A | Pendente |
| CocoaPods ou SPM | Xcode, plugins e resolução nativa | Pendente ou N/A | Pendente |
| Navegadores / modo Web | Flutter, APIs e plugins | Pendente ou N/A | Pendente |
| FlutterFire / SDKs nativos | Flutter, Dart, Android/iOS/Web | Pendente ou N/A | Pendente |
| Firebase CLI / emuladores | Java/Node conforme serviço e versão | Pendente ou N/A | Pendente |
| Node/npm/TypeScript/Functions | Runtime de deploy, SDK Admin, CLI | Pendente ou N/A | Pendente |
| API externa | Contrato, autenticação, TLS, CORS | Revisão do contrato | Pendente ou N/A |
| Geradores de código | analyzer, Dart, dependências geradas | Pendente ou N/A | Pendente |

Adicionar linhas individuais por plugin efetivamente usado e por ferramenta necessária. Status: **CANDIDATA**, **APROVADA**, **REPROVADA**, **BLOQUEADA**, **NÃO APLICÁVEL**. Para aprovar, anexar evidências de resolução e execução nas plataformas selecionadas. Revisar licença e segurança, registrar vulnerabilidades e mitigação; nenhum resultado de auditoria garante ausência de vulnerabilidades.

### 2.10. Reprodutibilidade e validação da baseline [COMP-003]

| Local | Registro |
|---|---|
| Este manual | Política dinâmica; sem versões numéricas fixas |
| `pubspec.yaml` | Restrições SDK e dependências aprovadas |
| `pubspec.lock` | Resolução exata; versionar para aplicativos |
| CI/gerenciador de SDK ou manifesto de ferramenta | Versão exata de Flutter, com Dart correspondente |
| `android/gradle/wrapper/` e scripts Gradle | Wrapper e configuração nativa aprovados |
| Configuração iOS/lockfiles aplicáveis | Toolchain, deployment target e dependências nativas |
| `functions/package.json` e `package-lock.json` | Runtime, dependências e resolução npm se aplicável |
| Matriz e histórico | Datas, justificativa, validação e rollback |

Comandos de referência, executados na raiz apropriada e ajustados à versão aprovada:

```bash
flutter --version
flutter doctor -v
flutter pub get
flutter pub deps
flutter pub outdated
flutter analyze
flutter test
```

Em CI, verificar se a resolução respeita o lockfile aprovado; quando suportado, usar `flutter pub get --enforce-lockfile`. Confirmar opções na versão instalada. A análise de `outdated` é diagnóstico, não autorização para atualizar tudo. Para Android, usar `flutter analyze --suggestions` quando disponível e verificar a ferramenta Java realmente usada. Para Functions, `npm ci` com lockfile aprovado, build e testes. Não usar `flutter clean`, excluir lockfiles ou mudar constraints como primeira resposta a qualquer conflito. Diagnosticar o erro, sua origem e o menor ajuste necessário.

A prova mínima deve importar os plugins críticos, inicializar dependências, abrir uma tela, testar navegação e simular pelo menos uma operação de integração relevante. Compilar e executar nas plataformas-alvo, distinguindo build de execução real. Registrar ambiente, comandos, logs sanitizados, versão e commit. Se uma plataforma estiver indisponível, a aprovação dela permanece bloqueada. Após atualização, comparar lockfiles, repetir validações e manter rollback para baseline anterior compatível.

---
<a id="criacao"></a>

## 3. Criação e expansão incremental — FL-CRI-001

### 3.1. Criação de aplicação nova [CRI-01]

1. Definir objetivo, plataformas, requisitos, identidade do app, ambientes, dados e integrações. Não escolher automaticamente Firebase quando a solução já possui API própria.
2. Cumprir COMP-001/002/003 e aprovar a baseline técnica em projeto mínimo. Registrar o SDK selecionado e lockfiles.
3. Criar scaffold Flutter com organização/nome e plataformas autorizadas. Exemplo (para as três plataformas): `flutter create --org com.exemplo --platforms=android,ios,web nome_app`. Ajustar plataformas ao escopo e validar o suporte na versão escolhida.
4. Criar `core/`, `features/` e `shared/` somente com recursos iniciais necessários. Definir `main.dart`, `app.dart`, tema, configuração, roteador e injeção.
5. Configurar manifestos e recursos nativos somente conforme plugins e permissões necessários. Não copiar AndroidManifest, Gradle ou Xcode antigos para um scaffold novo.
6. Implementar primeira jornada vertical: tela, estado, repository, service/adapter e backend ou fake conforme contrato.
7. Validar análise, testes, build e execução. Registrar decisões, comandos, pendências e baseline em docs.

### 3.2. Especificação de entrada para cada tela [CRI-02]

Antes da implementação, definir: identificador e título; feature; rota/parâmetros; atores e acesso; origem e destino; elementos visuais; ações; dados e regras; carregamento/erro/vazio/offline; acessibilidade; integrações; critérios de aceitação. A partir da especificação, identificar arquivos reutilizáveis e evitar duplicar modelos, telas e serviços.

### 3.3. Algoritmo de expansão [CRI-03]

```mermaid
flowchart TD
  A[Receber requisito] --> B[Inventariar árvore e contratos]
  B --> C{Novas dependências ou mudança de toolchain?}
  C -- Sim --> D[Avaliar COMP e validar baseline]
  C -- Não --> E[Reutilizar baseline]
  D --> E
  E --> F[Classificar arquivos e planejar impacto]
  F --> G[Implementar incremento vertical]
  G --> H[Validar jornada e regressões]
  H --> I[Atualizar docs e evidências]
```

| Situação | Ação arquitetural |
|---|---|
| Nova tela de feature existente | Criar screen, registrar rota e teste; adicionar ViewModel se houver estado de aplicação |
| Nova feature | Criar pasta de feature com camadas realmente utilizadas |
| Novo componente exclusivo | Criar em `features/<feature>/widgets/` |
| Componente comum comprovado | Reutilizar ou promover para `core/widgets/` sem quebrar consumidores |
| Novo dado | Evoluir contrato/modelo/repository; validar compatibilidade com consumidores |
| Nova integração | Avaliar dependências e segurança; adicionar serviço e adapter/testes |
| Nova plataforma | Reavaliar toda a toolchain e plugins; testar recursos equivalentes |
| Alteração de rota | Atualizar router, guards, links e testes de navegação |
| Nova permissão | Justificar, solicitar no momento de uso e validar plataforma/recusa |
| Alteração de esquema | Planejar compatibilidade, migração, índices, regras, backup e rollback |

### 3.4. Exemplo de impacto por arquivo [CRI-04]

Cenário ilustrativo: adicionar lista de itens com consulta persistente a um domínio genérico já existente.

| Arquivo | Ação | Aceitação |
|---|---|---|
| `features/itens/screens/itens_screen.dart` | CRIAR | Exibir lista, vazio, loading e erro |
| `features/itens/view_models/itens_view_model.dart` | CRIAR | Gerenciar estados e comandos |
| `features/itens/data/itens_repository.dart` | REUTILIZAR ou ATUALIZAR | Contrato de listagem consistente |
| `core/services/api_service.dart` | REUTILIZAR | Transporte centralizado |
| `core/routing/app_router.dart` | ATUALIZAR | Rota e acesso corretos |
| `test/features/itens/itens_view_model_test.dart` | CRIAR | Sucesso, vazio, falha e concorrência |
| `test/features/itens/itens_screen_test.dart` | CRIAR | Renderização e eventos |
| `pubspec.yaml` | NÃO APLICÁVEL se sem pacote novo | Não instalar desnecessariamente |
| Backend/regras | PENDENTE se contrato não disponível | Não inventar endpoint |

### 3.5. Migração de aplicação legada [CRI-05]

Não reestruturar aplicação em produção por substituição integral. Inventariar rotas, classes, dados, dependências, funções, testes e arquivos gerados. Mapear caminho antigo → novo, preservar comportamento e contratos e mover uma feature por vez. Atualizar imports, DI, router e testes no mesmo incremento; executar regressão antes de remover o caminho antigo. Não confundir proposta de árvore com implementação já homologada. Dados reais exigem plano aprovado, backup, dry run em ambiente isolado e rollback. Nunca realizar migração produtiva automaticamente.

---
<a id="mock"></a>

## 4. Mocks, emuladores e integrações — FL-MOCK-001

### 4.1. Modos de execução [MOCK-01]

| Modo | Uso | Autoridade/dados |
|---|---|---|
| Fake em memória | Unidade e widgets, demonstração local | Fixtures sintéticas, reset controlado |
| Fake persistente | Jornadas locais com recarga | Armazenamento isolado e schema documentado |
| Firebase Emulator Suite | Integração Firebase e testes de rules | Projeto de teste/demo, serviços suportados |
| Mock HTTP independente | Teste de contratos REST | Endpoints simulados, fixtures e cenários |
| Staging real | Homologação autorizada | Projeto isolado, dados de teste |
| Produção | Operação publicada | Provedor aprovado, regras e controle de acesso |

Cada ambiente usa seleção explícita e validação de configuração. Se mock/emulador falhar, não recorrer automaticamente a produção. Preferir fake para testes unitários e emulador ou mock HTTP para verificar contratos. Emulador não substitui todos os serviços reais: pagamentos, push, login externo e outros recursos sem equivalência local devem ser simulados com adapters e homologados separadamente em sandbox autorizada.

### 4.2. Contratos de repository [MOCK-02]

A UI e o ViewModel dependem de um contrato, não de `FakeRepository` ou SDK concreto. O modo de execução define a implementação por DI, sem alterar telas. Preservar formato, semântica, validação e falhas previsíveis entre fake, emulador e real. Não simular sucesso incondicional. Fakes devem incluir lista vazia, erro de autorização, timeout, indisponibilidade e dados inválidos conforme o fluxo. Para persistência simulada, usar IDs determinísticos e fixtures sem dados pessoais reais; registrar como restaurar estado de teste.

```text
features/[feature]/data/
├── [feature]_repository.dart          # contrato
├── [feature]_fake_repository.dart     # [C]
├── [feature]_remote_repository.dart   # [C]
└── [feature]_service.dart             # [C]
```

Fakes usados exclusivamente por testes podem residir em `test/support/`, evitando embarcar código de teste no aplicativo publicado. Caso exista modo demo interno, assegurar que não esteja disponível inadvertidamente em produção.

### 4.3. Firebase e Cloud Functions [MOCK-03]

A árvore enviada inclui `functions/package.json`, `tsconfig.json`, `src/index.ts`, domínios e `shared/firestore.ts`, `shared/errors.ts`. A estrutura genérica preserva a organização por domínio e acrescenta lockfile e testes quando aplicável:

```text
functions/
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
├── src/
│   ├── index.ts                      # exportação de funções
│   ├── auth/                         # [C]
│   ├── [dominio]/
│   │   └── [operacao].ts
│   ├── notifications/                # [C]
│   └── shared/
│       ├── firestore.ts              # [C] inicialização/acesso Admin
│       └── errors.ts
└── test/                             # [C] unidade e integração servidor
```

Não criar diretórios sem funções reais. `index.ts` agrega exports; operações ficam no domínio proprietário. Validar payload, identidade, autorização, limites, erros, idempotência e concorrência. SDK Admin não fica sujeito às regras Firestore do cliente, portanto a função deve fazer sua própria autorização. Definir funções callable ou HTTP conforme contrato; não misturar protocolos silenciosamente. Segredos ficam no ambiente protegido do servidor. Configuração do cliente Firebase é gerada conforme FlutterFire CLI e revisada por ambiente.

Arquivos `firebase.json`, `firestore.rules`, `firestore.indexes.json`, `storage.rules` e templates Remote Config são condicionais ao produto. Regras restritivas por padrão; testar acesso autorizado e negado por identidade, papel, propriedade e validação de campos. Não liberar acesso geral como solução de desenvolvimento. Índices e migrations devem evoluir com as consultas e contratos.

### 4.4. Emuladores e mock externo [MOCK-04]

Configurar hosts/portas explicitamente conforme ambiente e SDK, inclusive diferenças entre emulador Android, dispositivo físico, iOS simulator e navegador. Inicializar endpoints de emulador antes das operações reais; validar projeto selecionado. Usar projeto demo quando viável e regras de rede que evitem chamadas acidentais. Exemplo de comando, após configuração e avaliação da CLI:

```bash
firebase emulators:start --project demo-exemplo --only auth,firestore,functions
```

Incluir apenas serviços utilizados e suportados. Para REST, o Mock Server opcional pode ser estruturado conforme o manual Node.js: `mock/` independente, dados em `seeds/`, `runtime/`, `scenarios/`, `schemas/`, contratos e endpoints equivalentes. O aplicativo não conhece o armazenamento interno do mock. Em testes, fixtures são isoladas por execução e restauráveis; em produção, endpoints mock devem ser rejeitados pela configuração.

### 4.5. Transição ao provedor real [MOCK-05]

Comparar contrato e segurança → configurar staging → validar integração e falhas → testar regras/autorizações e persistência → verificar logs sem segredos e limites de custo → obter aprovação → promover somente por configuração/DI revisada → monitorar e permitir rollback. Não duplicar regras de negócio nos modos fake e real; testes contratuais asseguram equivalência esperada, sem presumir que o fake reproduza todas as propriedades do serviço remoto.

---
<a id="flutter"></a>

## 5. Implementação nativa do Flutter — FL-NATIVE-001

### 5.1. Bootstrap, aplicação e rotas [NATIVE-01]

`main.dart` é único ponto de entrada padrão; entradas alternativas por flavor somente quando justificadas. Inicializar bindings quando houver trabalho antes de `runApp`, validar configuração e inicializar provedores necessários. `app.dart` mantém `MaterialApp.router` ou variante Cupertino aprovada e tema. O router deve ser criado de forma estável no ciclo de vida da aplicação, não recriado a cada build sem motivo. Usar um único mecanismo principal de navegação. Guards tratam sessão e destino; não substituir segurança do servidor por redirects.

Exemplo mínimo nativo sem dependência externa. A aplicação real com roteador declarativo substitui `MaterialApp` pela configuração aprovada.

```dart
// lib/main.dart
import 'package:flutter/material.dart';
import 'app.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const App());
}
```

```dart
// lib/app.dart
import 'package:flutter/material.dart';
import 'features/home/screens/home_screen.dart';

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(useMaterial3: true),
      home: const HomeScreen(),
    );
  }
}
```

```dart
// lib/features/home/screens/home_screen.dart
import 'package:flutter/material.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const Scaffold(
      body: Center(child: Text('Início')),
    );
  }
}
```

Os exemplos são ilustrativos; o scaffold de prova não é o produto final. Em app com várias rotas, centralizar nomes/caminhos, argumentos, redirects, unknown route e deep links em `core/routing/`. Testar retorno, refresh Web, sessão restaurada, redirecionamento seguro e acesso proibido, inclusive links externos.

### 5.2. Exemplo de View e ViewModel [NATIVE-02]

Demonstração autocontida de separação de responsabilidades para uma interação síncrona. Não obriga Provider para estado local; em projeto real, usar repository injetado quando houver dados de aplicação e composição de DI aprovada.

```dart
// lib/features/contador/view_models/contador_view_model.dart
import 'package:flutter/foundation.dart';

class ContadorViewModel extends ChangeNotifier {
  int _valor = 0;
  int get valor => _valor;

  void incrementar() {
    _valor++;
    notifyListeners();
  }
}
```

```dart
// lib/features/contador/screens/contador_screen.dart
import 'package:flutter/material.dart';
import '../view_models/contador_view_model.dart';

class ContadorScreen extends StatefulWidget {
  const ContadorScreen({super.key});

  @override
  State<ContadorScreen> createState() => _ContadorScreenState();
}

class _ContadorScreenState extends State<ContadorScreen> {
  final _vm = ContadorViewModel();

  @override
  void dispose() {
    _vm.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Contador')),
      body: Center(
        child: ListenableBuilder(
          listenable: _vm,
          builder: (context, child) => Text('${_vm.valor}'),
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _vm.incrementar,
        child: const Icon(Icons.add),
      ),
    );
  }
}
```

Quando DI criar o ViewModel, o proprietário do ciclo de vida deve descartá-lo; a tela não deve descartá-lo novamente. Em ações assíncronas, respeitar `mounted` antes de usar contexto após await; não iniciar requisições repetidamente dentro de `build`; tratar cancelamento, subscriptions, controllers e timers. A UI não deve construir repositories dentro de cada renderização.

### 5.3. UI, tema e componentes [NATIVE-03]

Usar widgets Flutter nativos e componentes Dart. Protótipos HTML, JSON e imagens são referência visual, não runtime de produção. WebView só para requisito explícito e com segurança avaliada, não como substituição geral das telas. Centralizar cores, tipografia, espaçamento, estados de foco e componentes comuns no tema. Evitar copiar cabeçalhos, menus, diálogos e botões entre telas. Não impor Material quando o projeto exigir Cupertino ou identidade específica; documentar a decisão.

Validar tamanhos de tela, orientação, área segura, teclado, escala de texto, foco, contraste, leitores de tela, navegação por teclado/Web e mensagens de erro. Usar layouts adaptativos, não coordenadas fixas para todo dispositivo. Separar recursos estáticos em `assets/`, declarar no pubspec apenas caminhos usados, avaliar licenças e tamanho dos arquivos.

### 5.4. Dados, sessão e ciclo de vida [NATIVE-04]

Modelos tipados e null safety; mapear JSON/Firestore nas fronteiras de dados, não usar mapas dinâmicos em toda UI. Definir tratamento de timestamps, timezone, IDs, paginação, campos opcionais, versões de schema e erros. Repositories são fontes de verdade para dados sob sua responsabilidade; coordenar cache e atualização. Offline deve ser explícito: indicar dados antigos, política de sincronização, conflitos e o que pode ser feito sem rede. Não prometer persistência offline onde o provedor/plataforma não a suporta.

Sessão compartilhada via mecanismo aprovado. Para Firebase Auth, preferir ciclo de sessão do SDK e revogação quando necessária; para JWT externo, definir armazenamento, expiração, renovação e logout conforme plataforma. Não armazenar senhas. Preferências comuns não são cofre de tokens. Na Web, avaliar XSS, cookies/CSRF quando aplicáveis e CORS; armazenamento cliente não é equivalente a Keychain/Keystore. Nunca registrar tokens ou payloads sensíveis.

### 5.5. Android, iOS, Web e publicação [NATIVE-05]

| Alvo | Validar | Comandos de referência |
|---|---|---|
| Android | SDK, JDK/Gradle/AGP, plugins, permissões, app ID, assinatura, dispositivo | `flutter build apk`; `flutter build appbundle` para distribuição autorizada |
| iOS | macOS/Xcode, SDK, target, plugins, entitlements, assinatura e dispositivo | `flutter build ios --no-codesign` para prova de compilação; `flutter build ipa` com assinatura aprovada |
| Web | Navegador, plugins, redirects, rotas, CORS e hospedagem | `flutter build web`; `flutter run -d chrome` quando suportado |

Adicionar flavors quando necessários e verificar correspondência entre ambiente, app ID/bundle ID, URLs, configuração Firebase e distribuição. Manter permissões mínimas e justificativas por plataforma; testar recusa, revogação e acesso limitado. Não solicitar localização, câmera, notificações ou contatos sem necessidade real. `--no-codesign` não homologa instalação em iPhone nem publicação. Para release, consultar requisitos atuais das lojas e SDKs; não reutilizar números de API históricos. Não publicar, assinar com chave produtiva ou executar deploy sem autorização.

### 5.6. Testes e aceitação [QA-01]

```text
test/
├── core/routing/                     # redirects, guards e parâmetros
├── features/[feature]/
│   ├── [feature]_view_model_test.dart
│   ├── [feature]_repository_test.dart
│   └── [feature]_screen_test.dart
├── shared/                           # modelos e componentes comuns
└── support/                          # fakes e fixtures de teste
integration_test/
└── [jornada]_test.dart
```

Unidade: testar regras puras, mapeamento de modelos, repository com services fakes, ViewModel com repository fake e estados/falhas. Widget: testar apresentação e ações, sem rede real. Integração: validar jornada completa em plataforma adequada, backend/emulador de teste, sessão, persistência, autorização e retomada. Testes de rules separados quando houver Firebase. Testar efeitos de updates, concorrência, falha de rede, offline e proteção contra submissão dupla conforme requisito.

Comandos de referência:

```bash
dart format --output=none --set-exit-if-changed lib test
flutter analyze
flutter test
flutter devices
flutter test integration_test -d <id_do_dispositivo>
```

O último comando depende de alvo compatível e ambiente configurado; confirmar a estratégia oficial de integração Web para a versão escolhida. Incluir diretórios existentes adicionais no formatter e executar build de cada plataforma-alvo conforme 5.5. Quando houver Functions, executar testes, build e validação de regras no emulador; não substituir por `flutter test` apenas.

| ID | Critério de aceitação |
|---|---|
| QA-001 | Árvore e responsabilidades preservadas; sem dependências circulares |
| QA-002 | Bootstrap separado da aplicação e telas |
| QA-003 | Cada tela possui arquivo próprio; ViewModel separado quando aplicável |
| QA-004 | UI não acessa transporte/banco diretamente |
| QA-005 | Tema, widgets e rotas centralizados sem duplicação |
| QA-006 | Fluxos de loading, vazio, erro, sucesso e offline aplicáveis testados |
| QA-007 | Auth, autorização por recurso, sessão e logout validados |
| QA-008 | Regras/contratos e persistência testados em ambiente isolado |
| QA-009 | Sem segredos privados, dados reais ou logs sensíveis versionados |
| QA-010 | Mock/emulador não conecta produção automaticamente |
| QA-011 | Formatação, análise estática e testes executados com evidência |
| QA-012 | Build e execução nas plataformas-alvo comprovados ou bloqueio explícito |
| QA-013 | Matriz de compatibilidade aprovada e lockfiles reproduzíveis |
| QA-014 | Nenhum conflito mascarado por overrides ou instalações forçadas |
| QA-015 | Acessibilidade, permissões, deep links e regressões avaliados |
| QA-016 | Documentação e histórico atualizados; rollback identificado |
| QA-017 | Publicação e operações externas somente com autorização |

### 5.7. Entrega mínima de cada incremento [NATIVE-06]

Registrar objetivo, baseline anterior e atual, arquivos por classificação, matriz de dependências afetadas, arquitetura, rotas, contratos, regras, evidências, comandos de execução, limitações, resultados por plataforma e pendências. Declarar claramente o que foi implementado, simulado e validado. Não usar número de testes planejados como número de testes executados.

### 5.8. Fontes de referência e manutenção deste manual

Fontes locais: árvore `advogadoja_arvore_prod_limpa_v2.html` (somente nomes e estrutura; lib/functions propostas) e manual `Padrao_Generico_NextJS_Node_MongoDB_v1.1.md` (governança e compatibilidade). Os caminhos de documentos listados no HTML não disponibilizam seus conteúdos. Este manual não afirma reproduzir essas regras internas.

Fontes oficiais consultadas em 12/12/2026; reconsultar antes de selecionar versões em cada projeto:

- Flutter — arquitetura e separação de responsabilidades: https://docs.flutter.dev/app-architecture/guide e https://docs.flutter.dev/app-architecture/recommendations
- Flutter — injeção: https://docs.flutter.dev/app-architecture/case-study/dependency-injection
- Flutter — testes por camada: https://docs.flutter.dev/app-architecture/case-study/testing
- Dart — dependências e constraints: https://dart.dev/tools/pub/dependencies
- Dart — resolução e lockfiles: https://dart.dev/tools/pub/cmd/pub-get e https://dart.dev/tools/pub/versioning
- Dart — diagnóstico de atualizações: https://dart.dev/tools/pub/cmd/pub-outdated
- Flutter — plataformas suportadas: https://docs.flutter.dev/reference/supported-platforms
- Flutter — compatibilidade Android: https://docs.flutter.dev/release/breaking-changes/android-java-gradle-migration-guide
- Flutter — builds e publicação: https://docs.flutter.dev/deployment
- Firebase — configuração Flutter: https://firebase.google.com/docs/flutter/setup
- Firebase — emuladores e regras: https://firebase.google.com/docs/rules/emulator-setup
- Firebase — Cloud Functions: https://firebase.google.com/docs/functions/get-started

**Limitações e aprovação:** este manual é uma proposta de padrão genérico baseada em uma árvore sem código-fonte e na política já definida para a stack web. Não foram inspecionadas as versões reais do pubspec, nem executados Flutter, builds Android/iOS/Web, testes ou deploy. As tecnologias preferenciais e a divisão screen/ViewModel são decisões propostas, sujeitas à aprovação. A compatibilidade de versões concretas será comprovada por projeto conforme COMP-001/002/003. Este documento não altera a aplicação de referência nem o manual Next.js.
