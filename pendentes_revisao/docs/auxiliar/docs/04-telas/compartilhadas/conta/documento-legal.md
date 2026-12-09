> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Documento legal

**ID:** `legal_document`
**Área:** compartilhadas / conta
**Rota funcional:** `/{perfil}/conta/documento-legal`

## 1. Finalidade e contexto
Tela de documento legal. Textos de orientação apresentados: Documento legal · Consulta de texto de referência. · ← Configurações · Texto legado de referência · não é documento jurídico vigente..

## 2. Acesso e sinais de contexto
Sessão Cliente ou Advogado, com dados e opções do perfil em uso. Preservar o perfil ao navegar.

## 3. Composição visual e componentes

**H3-C/H3-A — perfil de origem:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header.
- `title_header`: title: Termos de uso; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Termos de uso; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_title` — Documento legal · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=22.0, fontWeight=700, lineHeight=28.6, marginBottom=8.0, maxWidth=100%, textAlign=start
          - **text** `main_intro` — Consulta de texto de referência. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **button** `back` — ← Configurações · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=143.91, textAlign=left
          - **container** `document` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **container** `draft` · backgroundColor=#eef4fa, color=#284e7d, fontSize=12.0, fontWeight=400, lineHeight=17.4, borderTopLeftRadius=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, marginTop=10.0, marginBottom=10.0, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_3_0_0` — Texto legado de referência · não é documento jurídico vigente. · maxWidth=100%
            - **text** `paragraph` — Condições relacionadas à conta de cliente. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.4, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `heading_s0_2_0_0_0_0_1_3_3_0` — Termos de Uso — Cliente · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginTop=18.0, marginBottom=8.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `heading_s0_2_0_0_0_0_1_3_4_0` — 1. Natureza da plataforma · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginTop=18.0, marginBottom=8.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `paragraph_s0_2_0_0_0_0_1_3_5_0` — O AdvogadoJá+ é uma plataforma tecnológica de conexão entre clientes e profissionais da advocacia. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.4, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `heading_s0_2_0_0_0_0_1_3_6_0` — 2. Solicitações · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginTop=18.0, marginBottom=8.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `paragraph_s0_2_0_0_0_0_1_3_7_0` — O cliente pode localizar profissionais e enviar solicitações de contato conforme os recursos disponíveis na plataforma. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.4, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `heading_s0_2_0_0_0_0_1_3_8_0` — 3. Serviços jurídicos · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginTop=18.0, marginBottom=8.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `paragraph_s0_2_0_0_0_0_1_3_9_0` — A plataforma não presta serviços jurídicos e não substitui a relação profissional entre cliente e advogado. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.4, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `heading_s0_2_0_0_0_0_1_3_10_0` — 4. Honorários · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginTop=18.0, marginBottom=8.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `paragraph_s0_2_0_0_0_0_1_3_11_0` — Honorários e condições da contratação jurídica são definidos diretamente entre cliente e advogado. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.4, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `heading_s0_2_0_0_0_0_1_3_12_0` — 5. Contato liberado · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginTop=18.0, marginBottom=8.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `paragraph_s0_2_0_0_0_0_1_3_13_0` — Dados de contato do profissional podem ser liberados após o aceite da solicitação, conforme o fluxo da plataforma. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.4, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `heading_s0_2_0_0_0_0_1_3_14_0` — 6. Comunicação externa · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginTop=18.0, marginBottom=8.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `paragraph_s0_2_0_0_0_0_1_3_15_0` — Conversas realizadas por WhatsApp, telefone ou outros canais externos não são lidas nem monitoradas pela plataforma. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.4, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `heading_s0_2_0_0_0_0_1_3_16_0` — 7. Resultados · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginTop=18.0, marginBottom=8.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `paragraph_s0_2_0_0_0_0_1_3_17_0` — A plataforma não promete nem garante resultados jurídicos. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.4, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Configurações](../../cliente/configuracoes/configuracoes.md) | 0 → 0, 0 → 1, conforme origem → 0, conforme origem → 1 |
| [Termos e privacidade](../../advogado/configuracoes/termos-e-privacidade.md) | 0 → 0, 0 → 1, conforme origem → 2, conforme origem → 3 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Retorno / ação conforme estado | Consultar sequência abaixo | Conforme contexto |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Documento legal · Termos de uso | Título: Termos de uso; Textos: Documento legal · Consulta de texto de referência. · ← Configurações · Texto legado de referência · não é documento jurídico vigente. · Condições relacionadas à conta de cliente. · Termos de Uso — Cliente · 1. Natureza da plataforma · O AdvogadoJá+ é uma plataforma tecnológica de conexão entre clientes e profissionais da advocacia. · 2. Solicitações · O cliente pode localizar profissionais e enviar solicitações de contato conforme os recursos disponíveis na plataforma. · 3. Serviços jurídicos · A plataforma não presta serviços jurídicos e não substitui a relação profissional entre cliente e advogado. · 4. Honorários · Honorários e condições da contratação jurídica são definidos diretamente entre cliente e advogado. · 5. Contato liberado · Dados de contato do profissional podem ser liberados após o aceite da solicitação, conforme o fluxo da plataforma. · 6. Comunicação externa · Conversas realizadas por WhatsApp, telefone ou outros canais externos não são lidas nem monitoradas pela plataforma. · 7. Resultados · A plataforma não promete nem garante resultados jurídicos. · Ações/campos: ← Configurações |
| 1 | Documento legal · Política de privacidade | Título: Política de privacidade; Textos: Documento legal · Consulta de texto de referência. · ← Configurações · Texto legado de referência · não é documento jurídico vigente. · Tratamento de dados da conta de cliente. · Privacidade — Cliente · Dados da conta · Dados como nome, e-mail e telefone são utilizados para cadastro, autenticação e operação da conta. · Localização · Cidade, UF e, quando autorizado, localização pontual podem ser usadas para apresentar profissionais e resultados relevantes. · Solicitações · A plataforma registra os dados necessários para criar, acompanhar e encerrar solicitações de contato. · Contato liberado · A liberação de contato é registrada pela plataforma; conversas externas por WhatsApp ou ligação não são monitoradas. · Avaliações · Dados fornecidos em avaliações podem ser associados à experiência de atendimento conforme as regras da plataforma. · Notificações · Tokens de notificação podem ser vinculados à conta para envio de avisos operacionais. · Ações/campos: ← Configurações |
| 2 | Termos de uso | Título: Termos de uso; Textos: ← Termos e privacidade · Condições relacionadas à conta profissional. · Termos de Uso — Profissional · 1. Natureza da plataforma · O AdvogadoJá+ é uma plataforma tecnológica de conexão entre clientes e profissionais da advocacia. · 2. Conta profissional e validação · O uso da área profissional depende dos dados cadastrais e das validações previstas pela plataforma, incluindo a validação da OAB quando aplicável. · 3. Solicitações e atendimento · O profissional decide se aceita ou recusa solicitações recebidas e configura suas preferências de atendimento. · 4. Honorários · Honorários e condições do serviço jurídico são tratados diretamente entre cliente e advogado. A assinatura da plataforma não corresponde a honorários advocatícios. · 5. Comunicação externa · Conversas por WhatsApp, telefone ou outros canais externos não são lidas nem monitoradas pela plataforma. · 6. Planos e recursos · Planos podem liberar recursos tecnológicos e operacionais, sem garantir clientes, solicitações ou resultados jurídicos. · 7. Responsabilidade profissional · O profissional é responsável pelas informações do perfil, pela regularidade de sua atuação e pelo atendimento prestado ao cliente. · Texto de referência para a interface. O conteúdo jurídico final deve ser validado na fonte legal canônica. · Ações/campos: ← Termos e privacidade |
| 3 | Política de privacidade | Título: Política de privacidade; Textos: ← Termos e privacidade · Tratamento de dados da conta profissional. · Privacidade — Profissional · Dados da conta · São utilizados os dados necessários para cadastro, autenticação, perfil e operação da conta profissional. · Validação profissional · Dados e documentos relacionados à OAB são tratados separadamente dos dados públicos do perfil e usados para os processos de validação previstos. · Perfil público · Informações profissionais destinadas à apresentação ao cliente podem ser exibidas publicamente conforme as configurações da plataforma. · Região e disponibilidade · Cidade, região, modalidades e raio podem ser usados para operar filtros e compatibilidade de solicitações. · Solicitações e contato · A plataforma registra eventos necessários ao recebimento, aceite, recusa e liberação de contato. · Assinatura e notificações · Dados operacionais da assinatura e tokens de notificação podem ser vinculados à conta para disponibilizar recursos e avisos. · Texto de referência para a interface. A política final deve vir da fonte legal canônica. · Ações/campos: ← Termos e privacidade |

### Estado 1 — Documento legal · Política de privacidade
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Política de privacidade; layoutRegion: title
- `main_title` text — Documento legal · role: heading
- `main_intro` text — Consulta de texto de referência.
- `back` button — ← Configurações · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=143.91, textAlign=left
- `text_s1_2_0_0_0_0_1_3_0_0` text — Texto legado de referência · não é documento jurídico vigente.
- `paragraph` text — Tratamento de dados da conta de cliente.
- `heading_s1_2_0_0_0_0_1_3_3_0` text — Privacidade — Cliente · role: heading
- `heading_s1_2_0_0_0_0_1_3_4_0` text — Dados da conta · role: heading
- `paragraph_s1_2_0_0_0_0_1_3_5_0` text — Dados como nome, e-mail e telefone são utilizados para cadastro, autenticação e operação da conta.
- `heading_s1_2_0_0_0_0_1_3_6_0` text — Localização · role: heading
- `paragraph_s1_2_0_0_0_0_1_3_7_0` text — Cidade, UF e, quando autorizado, localização pontual podem ser usadas para apresentar profissionais e resultados relevantes.
- `heading_s1_2_0_0_0_0_1_3_8_0` text — Solicitações · role: heading
- `paragraph_s1_2_0_0_0_0_1_3_9_0` text — A plataforma registra os dados necessários para criar, acompanhar e encerrar solicitações de contato.
- `heading_s1_2_0_0_0_0_1_3_10_0` text — Contato liberado · role: heading
- `paragraph_s1_2_0_0_0_0_1_3_11_0` text — A liberação de contato é registrada pela plataforma; conversas externas por WhatsApp ou ligação não são monitoradas.
- `heading_s1_2_0_0_0_0_1_3_12_0` text — Avaliações · role: heading
- `paragraph_s1_2_0_0_0_0_1_3_13_0` text — Dados fornecidos em avaliações podem ser associados à experiência de atendimento conforme as regras da plataforma.
- `heading_s1_2_0_0_0_0_1_3_14_0` text — Notificações · role: heading
- `paragraph_s1_2_0_0_0_0_1_3_15_0` text — Tokens de notificação podem ser vinculados à conta para envio de avisos operacionais.

### Estado 2 — Termos de uso
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_2` title_header — title: Termos de uso; layoutRegion: title
- `termos_e_privacidade_s2_2_0_0_0_0_0_0_0` button — ← Termos e privacidade · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=141.98, textAlign=center, alignItems=center
- `text_s2_2_0_0_0_0_0_0_1_1` text — Condições relacionadas à conta profissional.
- `text_s2_2_0_0_0_0_0_0_2_0` text — Termos de Uso — Profissional · role: heading
- `text_s2_2_0_0_0_0_0_0_2_1` text — 1. Natureza da plataforma · role: heading
- `text_s2_2_0_0_0_0_0_0_2_2` text — O AdvogadoJá+ é uma plataforma tecnológica de conexão entre clientes e profissionais da advocacia.
- `text_s2_2_0_0_0_0_0_0_2_3` text — 2. Conta profissional e validação · role: heading
- `text_s2_2_0_0_0_0_0_0_2_4` text — O uso da área profissional depende dos dados cadastrais e das validações previstas pela plataforma, incluindo a validação da OAB quando aplicável.
- `text_s2_2_0_0_0_0_0_0_2_5` text — 3. Solicitações e atendimento · role: heading
- `text_s2_2_0_0_0_0_0_0_2_6` text — O profissional decide se aceita ou recusa solicitações recebidas e configura suas preferências de atendimento.
- `text_s2_2_0_0_0_0_0_0_2_7` text — 4. Honorários · role: heading
- `text_s2_2_0_0_0_0_0_0_2_8` text — Honorários e condições do serviço jurídico são tratados diretamente entre cliente e advogado. A assinatura da plataforma não corresponde a honorários advocatícios.
- `text_s2_2_0_0_0_0_0_0_2_9` text — 5. Comunicação externa · role: heading
- `text_s2_2_0_0_0_0_0_0_2_10` text — Conversas por WhatsApp, telefone ou outros canais externos não são lidas nem monitoradas pela plataforma.
- `text_s2_2_0_0_0_0_0_0_2_11` text — 6. Planos e recursos · role: heading
- `text_s2_2_0_0_0_0_0_0_2_12` text — Planos podem liberar recursos tecnológicos e operacionais, sem garantir clientes, solicitações ou resultados jurídicos.
- `text_s2_2_0_0_0_0_0_0_2_13` text — 7. Responsabilidade profissional · role: heading
- `text_s2_2_0_0_0_0_0_0_2_14` text — O profissional é responsável pelas informações do perfil, pela regularidade de sua atuação e pelo atendimento prestado ao cliente.
- `text_s2_2_0_0_0_0_0_0_2_15_0` text — Texto de referência para a interface. O conteúdo jurídico final deve ser validado na fonte legal canônica.

### Estado 3 — Política de privacidade
- `shared_header_grid_s3_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_3` title_header — title: Política de privacidade; layoutRegion: title
- `termos_e_privacidade_s3_2_0_0_0_0_0_0_0` button — ← Termos e privacidade · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=141.98, textAlign=center, alignItems=center
- `text_s3_2_0_0_0_0_0_0_1_1` text — Tratamento de dados da conta profissional.
- `text_s3_2_0_0_0_0_0_0_2_0` text — Privacidade — Profissional · role: heading
- `text_s3_2_0_0_0_0_0_0_2_1` text — Dados da conta · role: heading
- `text_s3_2_0_0_0_0_0_0_2_2` text — São utilizados os dados necessários para cadastro, autenticação, perfil e operação da conta profissional.
- `text_s3_2_0_0_0_0_0_0_2_3` text — Validação profissional · role: heading
- `text_s3_2_0_0_0_0_0_0_2_4` text — Dados e documentos relacionados à OAB são tratados separadamente dos dados públicos do perfil e usados para os processos de validação previstos.
- `text_s3_2_0_0_0_0_0_0_2_5` text — Perfil público · role: heading
- `text_s3_2_0_0_0_0_0_0_2_6` text — Informações profissionais destinadas à apresentação ao cliente podem ser exibidas publicamente conforme as configurações da plataforma.
- `text_s3_2_0_0_0_0_0_0_2_7` text — Região e disponibilidade · role: heading
- `text_s3_2_0_0_0_0_0_0_2_8` text — Cidade, região, modalidades e raio podem ser usados para operar filtros e compatibilidade de solicitações.
- `text_s3_2_0_0_0_0_0_0_2_9` text — Solicitações e contato · role: heading
- `text_s3_2_0_0_0_0_0_0_2_10` text — A plataforma registra eventos necessários ao recebimento, aceite, recusa e liberação de contato.
- `text_s3_2_0_0_0_0_0_0_2_11` text — Assinatura e notificações · role: heading
- `text_s3_2_0_0_0_0_0_0_2_12` text — Dados operacionais da assinatura e tokens de notificação podem ser vinculados à conta para disponibilizar recursos e avisos.
- `text_s3_2_0_0_0_0_0_0_2_13_0` text — Texto de referência para a interface. A política final deve vir da fonte legal canônica.

## 8. Feedback e comportamento responsivo
Aplicar o padrão de estados transitórios do documento de componentes. Não apresentar sucesso antes da confirmação da ação. Em erro, preservar os dados editados quando seguro; em restrição, manter explicação e retorno. A área principal deve rolar sem encobrir ações; em mobile, manter os controles em largura adequada.

## 9. Critérios de aceite
- [ ] Título, header e menu respeitam o contexto e a composição descrita.
- [ ] Ordem dos elementos, labels, campos e estados correspondem às variações documentadas.
- [ ] Ações de saída abrem a tela correta com o estado e entidade selecionados.
- [ ] Cancelar/voltar preserva o contexto sem registrar sucesso indevido.
- [ ] Restrições de perfil e assinatura respeitam as regras de acesso.
- [ ] Campos e elementos interativos têm rótulo acessível e feedback claro.

## 10. Jornadas relacionadas
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Termos de uso (etapa 3/3; estado 0); Privacidade (etapa 3/3; estado 1)
- [cliente · Configurações](../../../05-jornadas/cliente/configuracoes.md): Termos de uso (etapa 2/2; estado 0); Política de privacidade (etapa 2/2; estado 1)

---
[Índice geral](../../../README.md)
