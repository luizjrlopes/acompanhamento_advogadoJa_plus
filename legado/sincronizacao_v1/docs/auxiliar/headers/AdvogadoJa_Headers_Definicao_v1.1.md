# AdvogadoJá Plus — Definição dos headers e barras de título

| Identificação | Valor |
|---|---|
| Documento | AJ-HEADER-001 |
| Versão | 1.1 |
| Data | 06/12/2026 |
| Status funcional e visual | Definido |
| Abrangência | Inicialização, AUTH, Onboarding, Home e Pós-Home |
| Componentes | `header`, `brand`, `title_header` |
| Layout | `base` |
| Fonte | Projeto 13 — telas, jornadas e componentes canônicos; definição de Login confirmada pelo responsável do produto |
| Destino | `docs/AdvogadoJa_Headers_Definicao_v1.1.md` |

> Especificação consolidada a partir do material de telas e jornadas do Projeto 13, com a definição de Login confirmada pelo responsável do produto na revisão 1.1. O Front atual não integra o escopo nem serve como fonte de comparação. Os códigos H0–H3 são identificadores documentais para facilitar a leitura; os IDs canônicos permanecem inalterados. O status definido refere-se à composição visual e às regras registradas no contrato, não à homologação de rotas, serviços ou permissões não descritos nele.

## 1. Objetivo e escopo

O aplicativo reutiliza uma única definição de cabeçalho (`header`) e uma única definição de marca (`brand`). A barra de título (`title_header`) é um componente separado. Cada tela fornece as propriedades adequadas à etapa de sua jornada, sem duplicar a árvore visual dos componentes. A identificação do perfil não é o título da página. A Home não é substituída ao entrar em uma área adicional.

A especificação abrange as telas de abertura, autenticação, cadastro, onboarding Cliente e Advogado, Homes e telas Pós-Home, incluindo Estudante, Escritório e telas comuns. A classificação de jornadas é a organização de apresentação de `jornadas.js`, não uma definição de novas rotas. Não se documentam aqui os conteúdos particulares do Main, a lógica de autenticação ou os itens do menu em detalhe.

## 2. Estrutura hierárquica e regiões

```text
Layout Base (base)
├── header_region [slot header]
│   └── header
│       ├── menu_button [condicional]
│       ├── header_brand → brand
│       │   ├── brand_logo
│       │   └── brand_labels
│       │       ├── brand_name: AdvogadoJá + Plus
│       │       └── subtitle [condicional]
│       ├── header_space
│       └── notifications_button [condicional]
│           ├── bell
│           └── badge [condicional]
├── title_region [slot title]
│   └── title_header → título da página
├── main_region [slot main]
├── footer_region [slot footer]
└── overlay_region [slot overlay]
    └── menu_drawer [quando a página o utiliza e abre]
```

| Região | Definição canônica |
|---|---|
| Base | Largura e altura 100%; mínimos zero; posição relativa; fundo `#eef2f6` |
| Header, título e footer | Largura 100%; mínimo horizontal zero; `flexShrink: 0`; regiões vazias ocultas |
| Main | Área flexível, `flexGrow: 1`, `flexBasis: 0%`, mínimos zero, rolagem vertical, horizontal oculta; padding 20/18/24/18 px (topo/direita/base/esquerda) |
| Main full bleed | Padding zero quando `layout.fullBleed` for verdadeiro |
| Overlay | Posição absoluta, quatro lados zero, `zIndex: 100`; não desloca o Main |

O cabeçalho e a barra de título não rolam junto com o Main no Layout Base. Não são dois headers concorrentes: a marca/contexto pertence à primeira faixa e o nome da tela à segunda. Uma região ausente não reserva altura.

## 3. Especificação visual

Todos os valores abaixo são extraídos de `structure.styles.rules` dos componentes canônicos. As dimensões são regras do contrato, não medidas deduzidas de uma captura.

### 3.1. Cabeçalho compartilhado (`header`)

| Elemento | Propriedade | Valor |
|---|---|---|
| Barra | Largura / altura mínima | 100% / 64 px |
| Barra | Fundo / texto | `#10233f` / `#ffffff` |
| Barra | Padding vertical / horizontal | 10 px / 18 px |
| Barra | Alinhamento / gap | Centro / 10 px |
| Barra | Encolhimento | `flexShrink: 0` |
| Espaço flexível | Crescimento / mínimo | 1 / 0 |
| Botões menu e sino | Dimensões | 40 × 40 px |
| Botões | Fundo / texto | `#ffffff14` / `#ffffff` |
| Botões | Raio / gap interno | 10 px / 4 px |
| Botões | Composição | Coluna, centralizada; posição relativa; não encolhe |
| Hambúrguer | Três linhas | 18 × 2 px cada; brancas; raio 2 px |
| Sino | Dimensões / ajuste | 22 × 22 px / contain |
| Badge | Posição | Absoluta, topo 1 px e direita 1 px |
| Badge | Fundo / texto | `#d9b65b` / `#10233f` |
| Badge | Tipografia | 10 px, peso 800, centrada |
| Badge | Largura mínima / raio | 15 px / 10 px |

### 3.2. Marca (`brand`)

| Elemento | Definição |
|---|---|
| Grupo | Linha, gap 9 px, alinhamento central, mínimo horizontal zero |
| Símbolo | SVG original incorporado no contrato; 28 × 28 px; contain; não encolhe; alt AdvogadoJá Plus |
| Nome | AdvogadoJá, branco, 16 px, peso 800 |
| Sufixo | Plus, dourado `#d9b65b`, 10 px, peso 800 |
| Linha do nome | Gap 2 px, alinhamento central, permite quebra (`flexWrap: wrap`) |
| Coluna de textos | Mínimo zero, justificação central |
| Subtítulo | 10 px, peso 600, `#dbe3ee`; só aparece se recebido |

O símbolo é o asset da definição `brand`, não um ícone genérico de balança. Não há avatar, OAB, plano, saldo ou identificação de escritório nesta barra. A fonte familiar não é fixada nas regras desses três componentes; não se introduz uma família nova nesta especificação.

### 3.3. Barra de título (`title_header`)

| Elemento | Definição |
|---|---|
| Fundo | Branco `#ffffff` |
| Largura / altura mínima | 100% / 40 px |
| Padding | 9 px vertical; 18 px horizontal |
| Alinhamento | Centro no eixo transversal; texto no início |
| Divisor inferior | 1 px sólido `#dbe3ee` |
| Texto | 13 px, peso 700, `#10233f`, line-height 19 px |
| Quebra | `overflowWrap: anywhere` |
| Encolhimento | `flexShrink: 0` |

A barra recebe apenas `title`. Não contém automaticamente botão Voltar, sino, breadcrumbs, etapa de progresso ou menu. Controles particulares pertencem à estrutura da tela que os define.

## 4. Tipos de header e matriz de visibilidade

| Código | Contexto | Marca | Subtítulo | Menu | Sino | Badge | Barra de título |
|---|---|---|---|---|---|---|---|
| H0 | Splash e Boas-vindas | Não via `header` | Não | Não | Não | Não | Não |
| H1 | AUTH: autenticação e cadastro | Sim | Oculto | Não | Não | Não | Sim |
| H2-C | Onboarding Cliente | Sim | Cliente | Não | Não | Não | Sim |
| H2-A | Onboarding Advogado | Sim | Advogado | Não | Não | Não | Sim |
| H3-C | Home/Pós-Home Cliente | Sim | Cliente | Sim | Sim | Condicional | Sim |
| H3-A | Home/Pós-Home Advogado | Sim | Advogado | Sim | Sim | Condicional | Sim |

H2-C/H2-A são variantes de H2; H3-C/H3-A são variantes de H3. H0 é ausência do componente compartilhado, não uma quarta árvore de cabeçalho. Estudante e Escritório usam H3 do perfil original; não criam um perfil novo no header. A barra de título pode identificar a área acessada independentemente do subtítulo.

```text
H1 — autenticação (ex.: recuperação)
┌──────────────────────────────────────┐
│ [símbolo] AdvogadoJá Plus             │ azul-marinho
├──────────────────────────────────────┤
│ Recuperação de senha                 │ branco
└──────────────────────────────────────┘
H2 — onboarding
┌──────────────────────────────────────┐
│ [símbolo] AdvogadoJá Plus             │
│           Cliente                     │
├──────────────────────────────────────┤
│ Localização                          │
└──────────────────────────────────────┘
H3 — área autenticada
┌──────────────────────────────────────┐
│ [☰] [símbolo] AdvogadoJá Plus   [sino]│
│                Advogado           2  │
├──────────────────────────────────────┤
│ Início                               │
└──────────────────────────────────────┘
```

Os esquemas representam hierarquia, não escala. As medidas normativas estão na seção 3.

## 5. Inicialização e AUTH

- Splash (`splash`) e Boas-vindas (`welcome`) não instanciam `header` nem `title_header`; preservam a composição própria de abertura. Isso não significa ausência de marca no conteúdo próprio.
- Login (`login`) usa H1 com a barra branca compartilhada (`title_header`) e título literal `Login`, sem identificação de perfil, menu ou notificações.
- Recuperação de senha, Redefinição de senha e Criar conta usam H1 e seus títulos.
- Cadastro, dados pessoais, termos, revisão, leitura de documentos legais e conclusão do cadastro continuam com H1, sem identificação de perfil, hambúrguer ou sino.
- Em `registration_legal_document`, o título alterna entre `Termos de Uso` e `Política de Privacidade`, preservando a capitalização do contrato.

A seleção do tipo de conta não implica a habilitação automática do menu ou sino durante o cadastro. A composição segue a instância da tela e seu estado.

## 6. Onboarding e exceção Escritório

### Cliente

`client_onboarding_location`, `client_contact_preferences` e `client_onboarding_complete` usam marca com subtítulo literal Cliente, menu e notificações desabilitados. A barra de título apresenta respectivamente Localização, Preferências de contato (opcional) e Onboarding concluído.

### Advogado

Dados da OAB, Dados profissionais, Dados acadêmicos, Áreas de atuação, Perfil profissional, Disponibilidade inicial, Revisão profissional e Escolha de escritório (opcional) usam marca com subtítulo literal Advogado, sem menu nem sino, com título específico.

### Criação de escritório (`office_create`)

| Estado canônico | Estrutura | Header | Título |
|---|---:|---|---|
| 0 — Cadastro inicial · Inicial | 0 | H2-A | Dados do escritório (opcional) |
| 1 — Área profissional · Criar escritório | 1 | H3-A, sino sem badge | Criar escritório |

A mesma entidade possui duas estruturas de acordo com o estado. Não determinar sua composição apenas pela classificação da jornada: `jornadas.js` a apresenta no onboarding de Advogado e Escritório, mas o estado 1 tem header interno. Esta é a exceção explícita do catálogo.

## 7. Homes e Pós-Home

| Home | ID | Subtítulo | Barra de título |
|---|---|---|---|
| Cliente | `client_home` | Cliente | Início |
| Advogado | `lawyer_home` | Advogado | Início |
| Estudante | `student_home` | Perfil de origem (Cliente ou Advogado) | Home Estudante |
| Escritório | `office_home` | Advogado | Escritório |

O header interno recebe `subtitle: {"ref":"context.profileLabel"}`. OAB validada ou pendente, Online/Offline, plano Estudante e vínculo com Escritório afetam o contexto e o menu, não a existência do cabeçalho interno. O hambúrguer e o sino permanecem presentes nos estados internos. O indicador de notificações é controlado separadamente.

As páginas Pós-Home de solicitações, contatos, perfil, atendimentos, agenda, configurações, planos, cursos, dados de escritório, suporte, documentos legais internos e notificações mantêm o mesmo H3. O título específico vem da página/estado, não do perfil. O acesso à oferta de planos e o aviso de acesso restrito de Estudante também possuem H3 no contrato; a presença de header não comprova permissão de uso de um módulo.

A área IA Jurídica está fora deste inventário de telas do contrato: não há instância de header IA específica entre as 80 páginas examinadas. Não se cria uma quarta composição por inferência. As regras do menu da IA não são alteradas neste documento.

## 8. Notificações e variações de estado

- `showNotifications` controla a presença do botão inteiro, com o nome acessível Notificações.
- `notificationIcon` fornece o SVG do sino; o ícone é decorativo dentro do botão identificado.
- `notificationCount` controla o badge por `visibleWhen` na árvore. Valor vazio oculta o badge, sem ocultar o sino.
- Os exemplos do contrato incluem `"2"`, `"3"`, `""` e o número `2` na página Planos e benefícios. O tipo declarado é string; os valores representam exemplos visuais, não uma quantidade permanente de notificações. A diferença numérica está registrada para rastreabilidade.
- O contrato não descreve regra de limite máximo, `99+`, sincronização, leitura, atualização em tempo real ou tratamento de strings como `"0"`. Não se estabelece comportamento não descrito pela fonte.

| Entidade | Estados | Composição |
|---|---|---|
| `lawyer_home` | 0, 1, 2 | Header com badge 2 |
| `lawyer_home` | 3 — Sem notificações não lidas | Header sem badge |
| `office_home` | 0, 1, 2, 3 | Header com badge 2 |
| `office_home` | 8 — Escritório · apresentação alternativa | Header sem badge |
| `notifications` | 0 | Header com badge 2 |
| `notifications` | 1 e 2 | Header sem badge |

Em `lawyer_home` e `office_home`, duas instâncias são condicionadas por `state.id`; apenas uma aparece em cada estado. Não são cabeçalhos simultâneos. O inventário adiante também registra as diferenças em páginas comuns de suporte e documentos legais.

## 9. Identificadores, propriedades e contratos

| Componente | Propriedade | Tipo declarado | Obrigatória | Papel |
|---|---|---|---|---|
| header | subtitle | string | Não | Perfil opcional; encaminhado a brand |
| header | showMenu | boolean | Não | Visibilidade do botão de menu |
| header | showNotifications | boolean | Não | Visibilidade do botão de notificações |
| header | menuNodeRef | string | Não | Referência do nó de ação do menu |
| header | notificationsNodeRef | string | Não | Referência do nó de ação de notificações |
| header | notificationIcon | string | Não | Fonte do ícone |
| header | notificationCount | string | Não | Texto e visibilidade do badge |
| brand | subtitle | string | Não | Texto de contexto |
| title_header | title | string | Sim | Texto da barra de título |

`layoutRegion` pertence à configuração da instância, não à lista de propriedades funcionais do componente. O estado próprio dos três componentes é `0 — Padrão`, sem interações próprias; as páginas vinculam ações por `nodeRef`.

### Exemplo de instanciação de header interno

```json
{
  "id": "shared_header_header",
  "componentRef": "header",
  "properties": {
    "layoutRegion": "header",
    "subtitle": {"ref": "context.profileLabel"},
    "showMenu": true,
    "showNotifications": true,
    "menuNodeRef": "header_0",
    "notificationsNodeRef": "header_2",
    "notificationCount": "2"
  }
}
```

Recorte de `client_home`, omitindo apenas a longa propriedade `notificationIcon` para leitura; o SVG original permanece obrigatório para reproduzir a aparência da instância. As referências de ação são locais à página e não devem ser copiadas automaticamente para outra tela.

```json
{
  "id": "shared_title_0",
  "componentRef": "title_header",
  "properties": {"title": "Início", "layoutRegion": "title"}
}
```

## 10. Dados de contexto, composição e transições

O estúdio define os contextos `client` e `lawyer`, com `profileLabel` respectivamente Cliente e Advogado. `studentPlan`, `officeLink`, `oab`, `online`, `availabilityLabel` e `availabilityDescription` são dados do contexto visual. A identidade de perfil permanece quando o usuário navega pelas áreas adicionais. O rótulo do header não deve ser substituído por Estudante ou Escritório nesses contextos.

| Transição visual | Resultado |
|---|---|
| Abertura → AUTH | H0 para H1 conforme página |
| Login → recuperação | H1 permanece; o título muda de Login para Recuperação de senha |
| Cadastro → onboarding | H1 para H2 com perfil correspondente |
| Onboarding → Home | H2 para H3 com menu e sino |
| Home → Pós-Home | H3 permanece; título acompanha a página |
| Home → Estudante/Escritório | H3 mantém perfil de origem |
| Alteração de notificações | Alteração do badge; estrutura do header preservada |
| Alteração de OAB, plano, vínculo ou disponibilidade | Menu contextual; sem troca de tipo de header interno |

A tabela descreve a composição visual entre etapas, não confirma uma transição navegacional ou rota de produção. Os estados e estruturas de cada entidade continuam sendo a autoridade para seleção da instância.

## 11. Interações, acessibilidade e responsividade

### 11.1 Menu e notificações

O nó `menu_button` tem `accessibleName: Abrir menu`. A página que utiliza `menu_drawer` mantém `local.menuOpen`, inicialmente falso nos exemplos de Home; a ação de abertura define verdadeiro e a ação de fechamento define falso. O menu é overlay e seu conteúdo respeita o contexto do perfil. O header não altera o Main nem recria os itens do menu.

O botão de notificações tem `accessibleName: Notificações`; `notificationsNodeRef` identifica a origem de interação. A página canônica `notifications` existe e possui título Notificações. A presença do botão e sua referência não equivalem a uma saída de navegação confirmada: por exemplo, as listas `routes` e `exits` em `client_home` e `lawyer_home` estão vazias. Não inventar URL, destino confirmado ou ação de marcar como lida onde a jornada não os define.

### 11.2 Acessibilidade

Preservar `role: banner` de `header_root`, nomes acessíveis dos botões, alt da marca e alt vazio do sino. Não renderizar botões condicionais ausentes como controles vazios. A barra de título permite quebra textual; não recortar títulos longos para impor altura fixa. As verificações de foco e legibilidade em diferentes tamanhos são critérios de revisão visual, não certificação de acessibilidade.

### 11.3 Viewports do estúdio

| Dimensões | Rótulo |
|---|---|
| 390 × 740 | Celular — referência |
| 360 × 720 | Celular |
| 320 × 640 | Celular compacto |
| 540 × 900 | Tablet |
| 720 × 960 | Amplo |
| 1024 × 800 | Desktop |

Manter largura relativa, alturas mínimas, botões sem encolhimento, marca com possibilidade de quebra e título com quebra de palavras. Não assumir altura fixa de 64 ou 40 px. Verificar o espaço disponível e a ausência de sobreposição em cada viewport. O contrato não especifica um segundo header desktop nem regras específicas de safe area.

## 12. Arquitetura e limites do contrato

O contrato de telas usa `schemaVersion: 2.0.0-visual-draft`. O documento funcional está definido para o desenho existente; o nome técnico do schema não é alterado. As definições de `header`, `brand` e `title_header` em `dados/modulo_1/contrato_aplicacao.json` e `dados/modulo_2/componentes.json` são idênticas. O componente de cabeçalho depende transitivamente de brand. As telas fornecem dados e vínculos locais, e o Layout Base resolve regiões. Não criar um componente duplicado por página ou jornada.

A visibilidade de componentes não constitui autorização de backend. O contexto de prévia é local, e as condições de exibição não são autenticação nem comprovação de assinatura. Serviços de sessão, notificação e autorização não são definidos pelos headers. Este documento não atribui regras de produção não descritas nas fontes.

## 13. Critérios de aceite visual e funcional

Os cenários abaixo são verificações da definição, não testes de implementação já executados.

| ID | Cenário | Resultado esperado |
|---|---|---|
| H-01 | Splash | Sem header compartilhado nem barra de título |
| H-02 | Boas-vindas | Sem header compartilhado nem barra de título |
| H-03 | Login | Marca sem subtítulo, menu ou sino; barra branca com título Login |
| H-04 | Recuperação de senha | H1 com título correto |
| H-05 | Redefinição de senha | H1 com título correto |
| H-06 | Criar conta | H1, sem perfil no header |
| H-07 | Cadastro concluído | H1, sem menu e sino |
| H-08 | Leitura legal no cadastro | H1; títulos variam conforme documento |
| H-09 | Onboarding Cliente | H2-C, sem menu e sino |
| H-10 | Onboarding Advogado | H2-A, sem menu e sino |
| H-11 | office_create estado 0 | H2-A e Dados do escritório (opcional) |
| H-12 | office_create estado 1 | H3-A e Criar escritório, sino sem badge |
| H-13 | Home Cliente | H3-C, título Início |
| H-14 | Home Advogado | H3-A, título Início |
| H-15 | OAB pendente na Home | H3-A preservado |
| H-16 | Advogado Offline | H3-A preservado |
| H-17 | Home Advogado estado 3 | Sino presente sem badge |
| H-18 | Home Escritório estados 0–3 | Somente um H3-A com badge 2 |
| H-19 | Home Escritório estado 8 | Somente um H3-A sem badge |
| H-20 | Home Estudante como Cliente | Subtítulo Cliente |
| H-21 | Home Estudante como Advogado | Subtítulo Advogado |
| H-22 | Escritório | Subtítulo Advogado, título Escritório |
| H-23 | Planos e benefícios | H3, título Planos e benefícios |
| H-24 | Notificações com registros | H3 com badge do estado |
| H-25 | Notificações sem registros | H3 sem badge e sino presente |
| H-26 | Documento legal interno | H3 com título do documento correto |
| H-27 | Suporte comum | Subtítulo corresponde ao contexto |
| H-28 | Menu aberto | local.menuOpen verdadeiro; overlay sem deslocar Main |
| H-29 | Menu fechado | local.menuOpen falso |
| H-30 | Região de título vazia | Nenhuma faixa branca reservada |
| H-31 | Rolagem do Main | Header e título ficam na região superior |
| H-32 | Marca | SVG, cores, tamanhos e pesos conforme contrato |
| H-33 | Menu e sino | Botões 40 × 40, ícones e cores conforme contrato |
| H-34 | Badge | Posição, cor, raio e tipografia conforme contrato |
| H-35 | Título longo | Quebra sem corte imposto por altura fixa |
| H-36 | Viewport 320 × 640 | Sem sobreposição; verificar quebra da marca e título |
| H-37 | Viewports 360 e 390 | Verificar espaçamento e legibilidade |
| H-38 | Viewports 540, 720 e 1024 | Mesmo padrão, largura relativa |
| H-39 | Acessibilidade | Banner, nomes e alts preservados |
| H-40 | Reutilização | Uma definição por componente, instâncias por página/estado |

## 14. Inventário completo e rastreabilidade

### 14.1 Inventário por página e estado

O quadro a seguir foi extraído programaticamente das estruturas referenciadas pelos estados do contrato de telas, com a barra de título Login atualizada conforme a definição da revisão 1.1. H2 representa onboarding e H3 representa header interno; os subtítulos são especificados nas seções anteriores. O badge “—” indica ausência. Cada linha agrega estados com a mesma configuração de header, título e badge. O nome da página e o título da barra podem divergir legitimamente. Não são URLs.

**Total:** 80 páginas únicas e 287 estados; H0: 2 estados; H1: 10; H2: 12; H3: 263. A contagem considera o contrato desta versão do ZIP, não números de versões anteriores registrados nos documentos históricos.

| ID da página | Nome | Estados (IDs) | Tipo | Título da barra | Badge |
|---|---|---|---|---|---|
| `login` | Login | 0 | H1 | Login | — |
| `password_recovery` | Recuperação de senha | 0 | H1 | Recuperação de senha | — |
| `password_reset` | Redefinição de senha | 0 | H1 | Redefinição de senha | — |
| `account_type` | Criar conta | 0 | H1 | Criar conta | — |
| `registration_complete` | Cadastro concluído | 0 | H1 | Cadastro concluído | — |
| `consents` | Termos e privacidade | 0 | H1 | Termos e privacidade | — |
| `identification` | Dados pessoais | 0 | H1 | Dados pessoais | — |
| `registration_review` | Revisão do cadastro | 0 | H1 | Revisão do cadastro | — |
| `client_contacts` | Contatos liberados | 0, 1, 2, 3 | H3 | Contatos liberados | 2 |
| `experience_review` | Avaliar experiência | 0 | H3 | Avaliar atendimento | 2 |
| `external_contact_notice` | Aviso antes do WhatsApp | 0 | H3 | Contato externo | 2 |
| `client_home` | Home Cliente | 0, 2, 3, 4, 5 | H3 | Início | 2 |
| `client_contact_preferences` | Preferências de contato (opcional) | 0 | H2 | Preferências de contato (opcional) | — |
| `client_onboarding_complete` | Onboarding concluído | 0 | H2 | Onboarding concluído | — |
| `client_onboarding_location` | Localização | 0 | H2 | Localização | — |
| `professional_profile` | Perfil público do profissional | 0, 1, 2, 3, 4, 5, 6 | H3 | Perfil profissional | 2 |
| `client_profile` | Meu perfil | 0, 1 | H3 | Meu perfil | 2 |
| `request_close` | Encerrar solicitação | 0 | H3 | Motivo do encerramento | 2 |
| `client_request_detail` | Detalhe da solicitação | 0, 1, 2, 3, 4, 5, 6 | H3 | Detalhe da solicitação | 2 |
| `client_requests` | Minhas solicitações | 0, 1, 2, 3 | H3 | Minhas solicitações | 2 |
| `client_settings` | Configurações | 0, 1 | H3 | Configurações | 2 |
| `client_support` | Suporte | 0 | H3 | Suporte | 2 |
| `client_support` | Suporte | 1 | H3 | Suporte | — |
| `legal_document` | Documento legal | 0 | H3 | Termos de uso | 2 |
| `legal_document` | Documento legal | 1 | H3 | Política de privacidade | 2 |
| `legal_document` | Documento legal | 2 | H3 | Termos de uso | — |
| `legal_document` | Documento legal | 3 | H3 | Política de privacidade | — |
| `notifications` | Notificações | 0 | H3 | Notificações | 2 |
| `notifications` | Notificações | 1, 2 | H3 | Notificações | — |
| `support_contact` | Falar com o suporte | 0 | H3 | Falar com o suporte | 2 |
| `support_contact` | Falar com o suporte | 1 | H3 | Falar com o suporte | — |
| `support_help` | Central de ajuda | 0 | H3 | Central de ajuda | 2 |
| `support_help` | Central de ajuda | 1 | H3 | Central de ajuda | — |
| `support_tickets` | Meus chamados | 0, 1, 2 | H3 | Meus chamados | 2 |
| `support_tickets` | Meus chamados | 3 | H3 | Meus chamados | — |
| `student_academic` | Dados acadêmicos | 0, 1, 2, 3 | H3 | Dados acadêmicos | — |
| `student_access` | Aviso de acesso restrito | 0 | H3 | Aviso de acesso restrito | — |
| `student_catalog` | Catálogo de cursos | 0, 1 | H3 | Catálogo de cursos | — |
| `student_checkout` | Checkout do Plano Estudante | 0, 1 | H3 | Checkout do Plano Estudante | — |
| `student_complete` | Contratação concluída | 0 | H3 | Contratação concluída | — |
| `student_course` | Módulos do curso | 0, 1 | H3 | Módulos do curso | — |
| `student_courses` | Meus cursos | 0, 1, 2 | H3 | Meus cursos | — |
| `student_history` | Histórico do Plano Estudante | 0, 1 | H3 | Histórico do Plano Estudante | — |
| `student_home` | Home Estudante | 0, 1, 2, 3 | H3 | Home Estudante | — |
| `student_plan` | Planos Estudante | 0 | H3 | Planos Estudante | — |
| `student_subscription` | Minha assinatura | 0, 1, 2, 3 | H3 | Minha assinatura | — |
| `splash` | Splash | 0 | H0 | — | — |
| `welcome` | Boas-vindas | 0 | H0 | — | — |
| `lawyer_aceitar_contato` | Aceitar contato | 0 | H3 | Aceitar contato | — |
| `lawyer_agenda_semanal` | Agenda semanal | 0 | H3 | Agenda | 3 |
| `lawyer_analise_da_solicitacao` | Análise da solicitação | 0 | H3 | Análise da solicitação | — |
| `lawyer_assinatura` | Assinatura | 0 | H3 | Assinatura | — |
| `lawyer_atendimentos` | Atendimentos | 0 | H3 | Atendimentos | — |
| `lawyer_configuracoes` | Configurações | 0 | H3 | Configurações | — |
| `lawyer_consentimentos` | Consentimentos | 0 | H3 | Consentimentos | — |
| `lawyer_contato_liberado` | Contato liberado | 0 | H3 | Contato liberado | — |
| `lawyer_disponibilidade` | Disponibilidade | 0 | H3 | Disponibilidade | — |
| `lawyer_historico_de_assinatura` | Histórico de assinatura | 0 | H3 | Histórico de assinatura | — |
| `lawyer_home` | Home Advogado | 0, 1, 2 | H3 | Início | 2 |
| `lawyer_home` | Home Advogado | 3 | H3 | Início | — |
| `lawyer_meu_perfil` | Meu perfil | 0 | H3 | Meu perfil | — |
| `office_adicionar_advogado` | Adicionar advogado | 0 | H3 | Adicionar advogado | — |
| `office_create` | Dados do escritório (opcional) | 0 | H2 | Dados do escritório (opcional) | — |
| `office_create` | Dados do escritório (opcional) | 1 | H3 | Criar escritório | — |
| `office_data` | Dados do escritório | 0, 1 | H3 | Dados do escritório | 2 |
| `office_distribuicao_interna` | Distribuição interna | 0 | H3 | Distribuição interna | — |
| `office_equipe_juridica` | Equipe jurídica | 0 | H3 | Equipe jurídica | — |
| `office_home` | Escritório | 0, 1, 2, 3 | H3 | Escritório | 2 |
| `office_home` | Escritório | 8 | H3 | Escritório | — |
| `office_invitation` | Convite de escritório | 0 | H3 | Convite de escritório | — |
| `office_invites` | Convites | 0, 1 | H3 | Convites | 2 |
| `office_link` | Vínculo com escritório | 0 | H3 | Vínculo com escritório | — |
| `office_overview_distribution` | Visão da distribuição | 0, 1 | H3 | Distribuição interna | 2 |
| `office_overview_team` | Visão da equipe | 0, 1 | H3 | Equipe jurídica | 2 |
| `lawyer_academic` | Dados acadêmicos | 0 | H2 | Dados acadêmicos | — |
| `lawyer_areas` | Áreas de atuação | 0 | H2 | Áreas de atuação | — |
| `lawyer_availability` | Disponibilidade inicial | 0 | H2 | Disponibilidade inicial | — |
| `lawyer_oab` | Dados da OAB | 0 | H2 | Dados da OAB | — |
| `office_intent` | Escolha de escritório (opcional) | 0 | H2 | Escolha de escritório (opcional) | — |
| `lawyer_professional` | Dados profissionais | 0 | H2 | Dados profissionais | — |
| `lawyer_public` | Perfil profissional | 0 | H2 | Perfil profissional | — |
| `lawyer_review` | Revisão profissional | 0 | H2 | Revisão profissional | — |
| `lawyer_pagamento` | Pagamento | 0 | H3 | Pagamento | — |
| `lawyer_planos` | Planos | 0 | H3 | Planos | 3 |
| `lawyer_preferencias_de_atendimento` | Preferências de atendimento | 0 | H3 | Preferências Atendimento | — |
| `lawyer_recusar_solicitacao` | Recusar solicitação | 0 | H3 | Recusar solicitação | — |
| `lawyer_solicitacoes_recebidas` | Solicitações recebidas | 0 | H3 | Solicitações recebidas | — |
| `lawyer_termos_e_privacidade` | Termos e privacidade | 0 | H3 | Termos e privacidade | — |
| `lawyer_validacao_da_oab` | Validação da OAB | 0 | H3 | Validação da OAB | — |
| `plans` | Planos e benefícios | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144 | H3 | Planos e benefícios | 2 |
| `registration_legal_document` | Leitura de documentos legais | 0 | H1 | Termos de Uso | — |
| `registration_legal_document` | Leitura de documentos legais | 1 | H1 | Política de Privacidade | — |

### 14.2 Fontes internas do Projeto 13

| Arquivo | Uso |
|---|---|
| `dados/modulo_1/contrato_aplicacao.json` | Estruturas, estados, propriedades, estilos, interações e layout das páginas e componentes |
| `dados/modulo_1/estudio.json` | Contextos, viewports e catálogo de prévia |
| `dados/modulo_2/componentes.json` | Definições compartilhadas de header, brand e title_header |
| `dados/modulo_2/visoes.json` | Instância de demonstração do header interno |
| `jornadas.js` | Classificação AUTH, Onboarding, Home e Pós-Home |
| `docs/AdvogadoJa_Modelo_Canonico_Construcao_JSON_Projeto13.md` | Regiões, reutilização e composição canônica |
| `docs/Atualizacao_Homes_e_Contextos.md` | Preservação do perfil e contextualização de menu/header |

**Validação documental:** inspeção das três definições compartilhadas, comparação entre os módulos 1 e 2, leitura das estruturas e dos estados de todas as páginas e conferência das exceções. O Front atual não foi utilizado como fonte. Na revisão 1.1, o Login passa a incluir a instância de title_header com título Login por definição expressa do responsável do produto; a estrutura original de login do contrato ainda não contém essa instância. Não houve alteração no ZIP original, nas telas ou jornadas, nem execução dos cenários de aceite em uma aplicação.
