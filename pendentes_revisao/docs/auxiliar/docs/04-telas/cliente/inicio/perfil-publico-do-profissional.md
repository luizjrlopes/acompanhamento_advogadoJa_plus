> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Perfil público do profissional

**ID:** `professional_profile`
**Área:** cliente / inicio
**Rota funcional:** `/cliente/inicio/perfil-publico-do-profissional`

## 1. Finalidade e contexto
Tela de perfil público do profissional. Textos de orientação apresentados: AS · Dra. Ana Souza · OAB/SP 123456 · perfil validado · 4.8.

## 2. Acesso e sinais de contexto
Sessão Cliente. Registros, solicitações e contatos são limitados à própria conta; contato somente após aceite quando aplicável.

## 3. Composição visual e componentes

**H3-C — Cliente:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header.
- `title_header`: title: Perfil profissional; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Perfil profissional; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `v154` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
          - **grid** `v95` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":368.0}], rows=["auto","auto","auto","auto","auto","auto","auto","auto","auto","auto","auto"]
            - **grid** `v96` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=11.0, paddingRight=12.0, paddingBottom=11.0, paddingLeft=12.0, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"fixed","value":38.0},{"size":"flex","value":244.0},{"size":"fixed","value":36.0}], rows=["auto"]
              - **grid** `v97` · backgroundColor=#e7f0ff, color=#10233f, fontSize=11.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=10.0, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":38.0}], rows=["auto"]
              - **text** `text_s0_2_0_0_0_0_1_0_0_0_0` — AS · maxWidth=100%
              - **text** `v99` — Dra. Ana Souza · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `v100` — OAB/SP 123456 · perfil validado · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=12.6, marginTop=5.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v101` — 4.8 · accessibleName: Avaliação média 4,8 · backgroundColor=#ecfdf3, color=#087a4b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingRight=9.0, paddingLeft=9.0, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":18.0}], rows=[24.0]
            - **container** `v102` — Informações profissionais · role: region; accessibleName: Informações profissionais · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, paddingRight=11.0, paddingLeft=11.0, maxWidth=100%, textAlign=start
              - **text** `v104` — Áreas · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=8.0, fontWeight=900, lineHeight=normal, marginBottom=4.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v105` — Criminal, Família e Trabalhista · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=700, lineHeight=14.5, maxWidth=100%, width=100%, textAlign=left
              - **text** `v107` — Disponibilidade · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=8.0, fontWeight=900, lineHeight=normal, marginBottom=4.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v108` — Online hoje · presencial em São Paulo · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=700, lineHeight=14.5, maxWidth=100%, width=100%, textAlign=left
            - **container** `v109` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=12.0, paddingBottom=11.0, paddingLeft=12.0, maxWidth=100%, textAlign=start
              - **text** `v110` — Resumo · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, marginBottom=7.0, maxWidth=100%, textAlign=start
              - **text** `v111` — Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=15.5, maxWidth=100%, textAlign=start
            - **text** `v113` — Contato · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
            - **text** `v114` — Situação com este profissional · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
            - **grid** `v1` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=11.0, paddingRight=12.0, paddingBottom=11.0, paddingLeft=12.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":342.0}], rows=["auto","auto","auto"]
              - **text** `v4` — Solicitar contato com este profissional · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `v5` — Envie a solicitação. Os canais diretos só serão liberados se o profissional aceitar. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=13.05, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v6` — NÃO SOLICITADO · backgroundColor=#edf4ff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=8.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=6.0, paddingRight=9.0, paddingBottom=6.0, paddingLeft=9.0, maxWidth=100%, textAlign=start
              - **grid** `v7` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":342.0}], rows=["auto"]
              - **button** `v8` — Solicitar contato · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **row** `v9` · backgroundColor=#f8fafc, color=#667085, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, gap=8.0, paddingTop=9.0, paddingRight=10.0, paddingBottom=9.0, paddingLeft=10.0, maxWidth=100%, textAlign=start, alignItems=start
              - **text** `v11` — WhatsApp e telefone permanecem ocultos nesta etapa. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=12.6, maxWidth=100%, textAlign=start
            - **text** `v117` — Avaliações · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
            - **text** `v118` — Experiência de outros clientes · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
            - **grid** `v119` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":342.0}], rows=["auto","auto","auto"]
              - **text** `v121` — 4.8 · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=900, lineHeight=normal, maxWidth=100%, textAlign=start
              - **container** `v123` — 5 estrelas · accessibleName: 5 estrelas · color=#e3a008, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_0_6_0_1_0_0` — ★★★★★ · maxWidth=100%
              - **text** `v124` — média das avaliações recebidas · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, marginTop=2.0, maxWidth=100%, width=100%, textAlign=start
              - **grid** `v125` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=7.0, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":92.0},{"size":"flex","value":206.0},{"size":"fixed","value":30.0}], rows=["auto"]
              - **text** `v126` — Clareza · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
              - **container** `v127` · backgroundColor=#e9eef4, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, maxWidth=100%, textAlign=start, overflowY=hidden
              - **text** `v129` — 4.9 · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
              - **grid** `v130` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=7.0, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":92.0},{"size":"flex","value":206.0},{"size":"fixed","value":30.0}], rows=["auto"]
              - **text** `v131` — Tempo de resposta · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
              - **container** `v132` · backgroundColor=#e9eef4, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, maxWidth=100%, textAlign=start, overflowY=hidden
              - **text** `v134` — 4.7 · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
            - **container** `v135` · role: region · backgroundColor=#ffffff, color=#667085, fontSize=10.0, fontWeight=400, lineHeight=15.0, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, paddingTop=13.0, paddingRight=16.0, paddingBottom=13.0, paddingLeft=16.0, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_0_7_0` — Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito. · maxWidth=100%
            - **grid** `v136` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":368.0}], rows=["auto","auto"]
              - **container** `v137` · role: article · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=12.0, paddingBottom=11.0, paddingLeft=12.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v139` — Cliente verificado · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
              - **text** `v140` — há 8 dias · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_0_8_0_1_0` — ★★★★★ · maxWidth=100%
              - **text** `v142` — Atendimento claro e objetivo. Explicou os próximos passos de forma simples. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=15.0, maxWidth=100%, textAlign=start
              - **container** `v143` · role: article · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=12.0, paddingBottom=11.0, paddingLeft=12.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v145` — Cliente verificado · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
              - **text** `v146` — há 3 semanas · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_0_8_1_1_0` — ★★★★★ · maxWidth=100%
              - **text** `v148` — Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=15.0, maxWidth=100%, textAlign=start
            - **grid** `v149` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, marginTop=2.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":368.0}], rows=["auto"]
              - **button** `v150` — Voltar ao mapa · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
            - **text** `v153` — O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=13.05, maxWidth=100%, textAlign=start
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Home Cliente](home-cliente.md) | 0 → 0, 0 → 2, 0 → 3, conforme origem → 0 |
| [Confirme sua solicitação](confirme-sua-solicitacao.md) | 0 → 1, conforme origem → 0, conforme origem → 1 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Solicitar contato | [Confirme sua solicitação](confirme-sua-solicitacao.md) | 0 |
| Cancelar solicitação | [Confirmar cancelamento](../solicitacoes/confirmar-cancelamento.md) | 0 |
| WhatsApp | [Aviso antes do WhatsApp](../contatos-liberados/aviso-antes-do-whatsapp.md) | 0 |
| Ligar | [Confirmar contato](../contatos-liberados/confirmar-contato.md) | 0 |
| Encerrar solicitação | [Encerrar solicitação](../solicitacoes/encerrar-solicitacao.md) | 0 |
| Avaliar atendimento | [Avaliar experiência](../solicitacoes/avaliar-experiencia.md) | 0 |
| Voltar | [Home Cliente](home-cliente.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Detalhe da solicitação](../solicitacoes/detalhe-da-solicitacao.md) | 1 → 0, 3 → 2 |
| [Confirme sua solicitação](confirme-sua-solicitacao.md) | 0 → 0 |
| [Aviso antes do WhatsApp](../contatos-liberados/aviso-antes-do-whatsapp.md) | 2 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Perfil público do profissional · Não solicitado | Título: Perfil profissional; Textos: AS · Dra. Ana Souza · OAB/SP 123456 · perfil validado · 4.8 · Áreas · Criminal, Família e Trabalhista · Disponibilidade · Online hoje · presencial em São Paulo · Resumo · Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias. · Contato · Situação com este profissional · Solicitar contato com este profissional · Envie a solicitação. Os canais diretos só serão liberados se o profissional aceitar. · NÃO SOLICITADO · Solicitar contato · WhatsApp e telefone permanecem ocultos nesta etapa. · Avaliações · Experiência de outros clientes · ★★★★★ · média das avaliações recebidas · Clareza · 4.9 · Tempo de resposta · 4.7 · Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito. · Cliente verificado · há 8 dias · Atendimento claro e objetivo. Explicou os próximos passos de forma simples. · há 3 semanas · Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento. · Voltar ao mapa · O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato. · Ações/campos: Solicitar contato / Voltar ao mapa |
| 1 | Perfil público do profissional · Pendente | Título: Perfil profissional; Textos: AS · Dra. Ana Souza · OAB/SP 123456 · perfil validado · 4.8 · Áreas · Criminal, Família e Trabalhista · Disponibilidade · Online hoje · presencial em São Paulo · Resumo · Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias. · Contato · Situação com este profissional · Solicitação enviada · A profissional ainda precisa aceitar o contato. A situação também pode ser acompanhada em Minhas solicitações. · AGUARDANDO · Aguardando resposta · Cancelar solicitação · Enquanto estiver aguardando, os dados de contato não são exibidos. · Avaliações · Experiência de outros clientes · ★★★★★ · média das avaliações recebidas · Clareza · 4.9 · Tempo de resposta · 4.7 · Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito. · Cliente verificado · há 8 dias · Atendimento claro e objetivo. Explicou os próximos passos de forma simples. · há 3 semanas · Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento. · Voltar ao mapa · O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato. · Ações/campos: Aguardando resposta / Cancelar solicitação / Voltar ao mapa |
| 2 | Perfil público do profissional · Aceita | Título: Perfil profissional; Textos: AS · Dra. Ana Souza · OAB/SP 123456 · perfil validado · 4.8 · Áreas · Criminal, Família e Trabalhista · Disponibilidade · Online hoje · presencial em São Paulo · Resumo · Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias. · Contato · Situação com este profissional · Contato aceito · A profissional aceitou sua solicitação. Os canais de contato estão liberados. · CONTATO LIBERADO · Acessar WhatsApp · Ligar para a profissional · Encerrar solicitação · A conversa acontece fora do aplicativo. A avaliação é liberada depois que a solicitação é encerrada no AdvogadoJá+. · Avaliações · Experiência de outros clientes · ★★★★★ · média das avaliações recebidas · Clareza · 4.9 · Tempo de resposta · 4.7 · Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito. · Cliente verificado · há 8 dias · Atendimento claro e objetivo. Explicou os próximos passos de forma simples. · há 3 semanas · Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento. · Voltar ao mapa · O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato. · Ações/campos: Acessar WhatsApp / Ligar para a profissional / Encerrar solicitação / Voltar ao mapa |
| 3 | Perfil público do profissional · Recusada | Título: Perfil profissional; Textos: AS · Dra. Ana Souza · OAB/SP 123456 · perfil validado · 4.8 · Áreas · Criminal, Família e Trabalhista · Disponibilidade · Online hoje · presencial em São Paulo · Resumo · Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias. · Contato · Situação com este profissional · Solicitação recusada · O profissional recusou a solicitação. · RECUSADA · Avaliações · Experiência de outros clientes · ★★★★★ · média das avaliações recebidas · Clareza · 4.9 · Tempo de resposta · 4.7 · Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito. · Cliente verificado · há 8 dias · Atendimento claro e objetivo. Explicou os próximos passos de forma simples. · há 3 semanas · Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento. · Voltar ao mapa · O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato. · Ações/campos: Voltar ao mapa |
| 4 | Perfil público do profissional · Cancelada | Título: Perfil profissional; Textos: AS · Dra. Ana Souza · OAB/SP 123456 · perfil validado · 4.8 · Áreas · Criminal, Família e Trabalhista · Disponibilidade · Online hoje · presencial em São Paulo · Resumo · Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias. · Contato · Situação com este profissional · Solicitação cancelada · A solicitação foi cancelada. · CANCELADA · Avaliações · Experiência de outros clientes · ★★★★★ · média das avaliações recebidas · Clareza · 4.9 · Tempo de resposta · 4.7 · Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito. · Cliente verificado · há 8 dias · Atendimento claro e objetivo. Explicou os próximos passos de forma simples. · há 3 semanas · Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento. · Voltar ao mapa · O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato. · Ações/campos: Voltar ao mapa |
| 5 | Perfil público do profissional · Encerrada | Título: Perfil profissional; Textos: AS · Dra. Ana Souza · OAB/SP 123456 · perfil validado · 4.8 · Áreas · Criminal, Família e Trabalhista · Disponibilidade · Online hoje · presencial em São Paulo · Resumo · Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias. · Contato · Situação com este profissional · Solicitação encerrada · O atendimento foi encerrado dentro do aplicativo. Agora esta experiência pode ser avaliada. · ENCERRADA · Avaliar atendimento · A avaliação pertence à solicitação encerrada e não depende do conteúdo da conversa externa. · Avaliações · Experiência de outros clientes · ★★★★★ · média das avaliações recebidas · Clareza · 4.9 · Tempo de resposta · 4.7 · Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito. · Cliente verificado · há 8 dias · Atendimento claro e objetivo. Explicou os próximos passos de forma simples. · há 3 semanas · Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento. · Voltar ao mapa · O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato. · Ações/campos: Avaliar atendimento / Voltar ao mapa |
| 6 | Perfil público do profissional · Avaliada | Título: Perfil profissional; Textos: AS · Dra. Ana Souza · OAB/SP 123456 · perfil validado · 4.8 · Áreas · Criminal, Família e Trabalhista · Disponibilidade · Online hoje · presencial em São Paulo · Resumo · Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias. · Contato · Situação com este profissional · Experiência avaliada · A avaliação desta solicitação já foi registrada. · AVALIADA · Avaliações · Experiência de outros clientes · ★★★★★ · média das avaliações recebidas · Clareza · 4.9 · Tempo de resposta · 4.7 · Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito. · Cliente verificado · há 8 dias · Atendimento claro e objetivo. Explicou os próximos passos de forma simples. · há 3 semanas · Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento. · Voltar ao mapa · O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato. · Ações/campos: Voltar ao mapa |

### Estado 1 — Perfil público do profissional · Pendente
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Perfil profissional; layoutRegion: title
- `text_s1_2_0_0_0_0_1_0_0_0_0` text — AS
- `v99` text — Dra. Ana Souza · role: heading
- `v100` text — OAB/SP 123456 · perfil validado
- `v101` text — 4.8 · accessibleName: Avaliação média 4,8
- `v104` text — Áreas
- `v105` text — Criminal, Família e Trabalhista
- `v107` text — Disponibilidade
- `v108` text — Online hoje · presencial em São Paulo
- `v110` text — Resumo
- `v111` text — Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias.
- `v113` text — Contato · role: heading
- `v114` text — Situação com este profissional
- `v15` text — Solicitação enviada · role: heading
- `v16` text — A profissional ainda precisa aceitar o contato. A situação também pode ser acompanhada em Minhas solicitações.
- `v17` text — AGUARDANDO
- `v19` button — Aguardando resposta · disabled: True · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v20` button — Cancelar solicitação · backgroundColor=#fffaf1, color=#8d5700, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#f2ca84, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v23` text — Enquanto estiver aguardando, os dados de contato não são exibidos.
- `v117` text — Avaliações · role: heading
- `v118` text — Experiência de outros clientes
- `v121` text — 4.8
- `text_s1_2_0_0_0_0_1_0_6_0_1_0_0` text — ★★★★★
- `v124` text — média das avaliações recebidas
- `v126` text — Clareza
- `v129` text — 4.9
- `v131` text — Tempo de resposta
- `v134` text — 4.7
- `text_s1_2_0_0_0_0_1_0_7_0` text — Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito.
- `v139` text — Cliente verificado
- `v140` text — há 8 dias
- `text_s1_2_0_0_0_0_1_0_8_0_1_0` text — ★★★★★
- `v142` text — Atendimento claro e objetivo. Explicou os próximos passos de forma simples.
- `v145` text — Cliente verificado
- `v146` text — há 3 semanas
- `text_s1_2_0_0_0_0_1_0_8_1_1_0` text — ★★★★★
- `v148` text — Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento.
- `v150` button — Voltar ao mapa · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v153` text — O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato.

### Estado 2 — Perfil público do profissional · Aceita
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_2` title_header — title: Perfil profissional; layoutRegion: title
- `text_s2_2_0_0_0_0_1_0_0_0_0` text — AS
- `v99` text — Dra. Ana Souza · role: heading
- `v100` text — OAB/SP 123456 · perfil validado
- `v101` text — 4.8 · accessibleName: Avaliação média 4,8
- `v104` text — Áreas
- `v105` text — Criminal, Família e Trabalhista
- `v107` text — Disponibilidade
- `v108` text — Online hoje · presencial em São Paulo
- `v110` text — Resumo
- `v111` text — Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias.
- `v113` text — Contato · role: heading
- `v114` text — Situação com este profissional
- `v27` text — Contato aceito · role: heading
- `v28` text — A profissional aceitou sua solicitação. Os canais de contato estão liberados.
- `v29` text — CONTATO LIBERADO
- `v31` button — Acessar WhatsApp · backgroundColor=#20c96b, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v32` button — Ligar para a profissional · backgroundColor=#2f6fcb, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v34` button — Encerrar solicitação · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v37` text — A conversa acontece fora do aplicativo. A avaliação é liberada depois que a solicitação é encerrada no AdvogadoJá+.
- `v117` text — Avaliações · role: heading
- `v118` text — Experiência de outros clientes
- `v121` text — 4.8
- `text_s2_2_0_0_0_0_1_0_6_0_1_0_0` text — ★★★★★
- `v124` text — média das avaliações recebidas
- `v126` text — Clareza
- `v129` text — 4.9
- `v131` text — Tempo de resposta
- `v134` text — 4.7
- `text_s2_2_0_0_0_0_1_0_7_0` text — Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito.
- `v139` text — Cliente verificado
- `v140` text — há 8 dias
- `text_s2_2_0_0_0_0_1_0_8_0_1_0` text — ★★★★★
- `v142` text — Atendimento claro e objetivo. Explicou os próximos passos de forma simples.
- `v145` text — Cliente verificado
- `v146` text — há 3 semanas
- `text_s2_2_0_0_0_0_1_0_8_1_1_0` text — ★★★★★
- `v148` text — Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento.
- `v150` button — Voltar ao mapa · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v153` text — O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato.

### Estado 3 — Perfil público do profissional · Recusada
- `shared_header_grid_s3_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_3` title_header — title: Perfil profissional; layoutRegion: title
- `text_s3_2_0_0_0_0_1_0_0_0_0` text — AS
- `v99` text — Dra. Ana Souza · role: heading
- `v100` text — OAB/SP 123456 · perfil validado
- `v101` text — 4.8 · accessibleName: Avaliação média 4,8
- `v104` text — Áreas
- `v105` text — Criminal, Família e Trabalhista
- `v107` text — Disponibilidade
- `v108` text — Online hoje · presencial em São Paulo
- `v110` text — Resumo
- `v111` text — Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias.
- `v113` text — Contato · role: heading
- `v114` text — Situação com este profissional
- `v49` text — Solicitação recusada · role: heading
- `v50` text — O profissional recusou a solicitação.
- `v52` text — RECUSADA
- `v117` text — Avaliações · role: heading
- `v118` text — Experiência de outros clientes
- `v121` text — 4.8
- `text_s3_2_0_0_0_0_1_0_6_0_1_0_0` text — ★★★★★
- `v124` text — média das avaliações recebidas
- `v126` text — Clareza
- `v129` text — 4.9
- `v131` text — Tempo de resposta
- `v134` text — 4.7
- `text_s3_2_0_0_0_0_1_0_7_0` text — Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito.
- `v139` text — Cliente verificado
- `v140` text — há 8 dias
- `text_s3_2_0_0_0_0_1_0_8_0_1_0` text — ★★★★★
- `v142` text — Atendimento claro e objetivo. Explicou os próximos passos de forma simples.
- `v145` text — Cliente verificado
- `v146` text — há 3 semanas
- `text_s3_2_0_0_0_0_1_0_8_1_1_0` text — ★★★★★
- `v148` text — Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento.
- `v150` button — Voltar ao mapa · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v153` text — O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato.

### Estado 4 — Perfil público do profissional · Cancelada
- `shared_header_grid_s4_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_4` title_header — title: Perfil profissional; layoutRegion: title
- `text_s4_2_0_0_0_0_1_0_0_0_0` text — AS
- `v99` text — Dra. Ana Souza · role: heading
- `v100` text — OAB/SP 123456 · perfil validado
- `v101` text — 4.8 · accessibleName: Avaliação média 4,8
- `v104` text — Áreas
- `v105` text — Criminal, Família e Trabalhista
- `v107` text — Disponibilidade
- `v108` text — Online hoje · presencial em São Paulo
- `v110` text — Resumo
- `v111` text — Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias.
- `v113` text — Contato · role: heading
- `v114` text — Situação com este profissional
- `v55` text — Solicitação cancelada · role: heading
- `v56` text — A solicitação foi cancelada.
- `v58` text — CANCELADA
- `v117` text — Avaliações · role: heading
- `v118` text — Experiência de outros clientes
- `v121` text — 4.8
- `text_s4_2_0_0_0_0_1_0_6_0_1_0_0` text — ★★★★★
- `v124` text — média das avaliações recebidas
- `v126` text — Clareza
- `v129` text — 4.9
- `v131` text — Tempo de resposta
- `v134` text — 4.7
- `text_s4_2_0_0_0_0_1_0_7_0` text — Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito.
- `v139` text — Cliente verificado
- `v140` text — há 8 dias
- `text_s4_2_0_0_0_0_1_0_8_0_1_0` text — ★★★★★
- `v142` text — Atendimento claro e objetivo. Explicou os próximos passos de forma simples.
- `v145` text — Cliente verificado
- `v146` text — há 3 semanas
- `text_s4_2_0_0_0_0_1_0_8_1_1_0` text — ★★★★★
- `v148` text — Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento.
- `v150` button — Voltar ao mapa · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v153` text — O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato.

### Estado 5 — Perfil público do profissional · Encerrada
- `shared_header_grid_s5_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_5` title_header — title: Perfil profissional; layoutRegion: title
- `text_s5_2_0_0_0_0_1_0_0_0_0` text — AS
- `v99` text — Dra. Ana Souza · role: heading
- `v100` text — OAB/SP 123456 · perfil validado
- `v101` text — 4.8 · accessibleName: Avaliação média 4,8
- `v104` text — Áreas
- `v105` text — Criminal, Família e Trabalhista
- `v107` text — Disponibilidade
- `v108` text — Online hoje · presencial em São Paulo
- `v110` text — Resumo
- `v111` text — Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias.
- `v113` text — Contato · role: heading
- `v114` text — Situação com este profissional
- `v41` text — Solicitação encerrada · role: heading
- `v42` text — O atendimento foi encerrado dentro do aplicativo. Agora esta experiência pode ser avaliada.
- `v43` text — ENCERRADA
- `v45` button — Avaliar atendimento · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v48` text — A avaliação pertence à solicitação encerrada e não depende do conteúdo da conversa externa.
- `v117` text — Avaliações · role: heading
- `v118` text — Experiência de outros clientes
- `v121` text — 4.8
- `text_s5_2_0_0_0_0_1_0_6_0_1_0_0` text — ★★★★★
- `v124` text — média das avaliações recebidas
- `v126` text — Clareza
- `v129` text — 4.9
- `v131` text — Tempo de resposta
- `v134` text — 4.7
- `text_s5_2_0_0_0_0_1_0_7_0` text — Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito.
- `v139` text — Cliente verificado
- `v140` text — há 8 dias
- `text_s5_2_0_0_0_0_1_0_8_0_1_0` text — ★★★★★
- `v142` text — Atendimento claro e objetivo. Explicou os próximos passos de forma simples.
- `v145` text — Cliente verificado
- `v146` text — há 3 semanas
- `text_s5_2_0_0_0_0_1_0_8_1_1_0` text — ★★★★★
- `v148` text — Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento.
- `v150` button — Voltar ao mapa · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v153` text — O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato.

### Estado 6 — Perfil público do profissional · Avaliada
- `shared_header_grid_s6_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_6` title_header — title: Perfil profissional; layoutRegion: title
- `text_s6_2_0_0_0_0_1_0_0_0_0` text — AS
- `v99` text — Dra. Ana Souza · role: heading
- `v100` text — OAB/SP 123456 · perfil validado
- `v101` text — 4.8 · accessibleName: Avaliação média 4,8
- `v104` text — Áreas
- `v105` text — Criminal, Família e Trabalhista
- `v107` text — Disponibilidade
- `v108` text — Online hoje · presencial em São Paulo
- `v110` text — Resumo
- `v111` text — Perfil informativo com formação, experiência e disponibilidade, sem valores ou garantias.
- `v113` text — Contato · role: heading
- `v114` text — Situação com este profissional
- `v61` text — Experiência avaliada · role: heading
- `v62` text — A avaliação desta solicitação já foi registrada.
- `v64` text — AVALIADA
- `v117` text — Avaliações · role: heading
- `v118` text — Experiência de outros clientes
- `v121` text — 4.8
- `text_s6_2_0_0_0_0_1_0_6_0_1_0_0` text — ★★★★★
- `v124` text — média das avaliações recebidas
- `v126` text — Clareza
- `v129` text — 4.9
- `v131` text — Tempo de resposta
- `v134` text — 4.7
- `text_s6_2_0_0_0_0_1_0_7_0` text — Avaliações refletem experiências de atendimento e não indicam resultado de causa ou promessa de êxito.
- `v139` text — Cliente verificado
- `v140` text — há 8 dias
- `text_s6_2_0_0_0_0_1_0_8_0_1_0` text — ★★★★★
- `v142` text — Atendimento claro e objetivo. Explicou os próximos passos de forma simples.
- `v145` text — Cliente verificado
- `v146` text — há 3 semanas
- `text_s6_2_0_0_0_0_1_0_8_1_1_0` text — ★★★★★
- `v148` text — Respondeu rápido e esclareceu minhas principais dúvidas durante o atendimento.
- `v150` button — Voltar ao mapa · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=14.0, paddingBottom=11.0, paddingLeft=14.0, minHeight=47, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v153` text — O acesso direto por WhatsApp e telefone só aparece depois que o profissional aceita a solicitação de contato.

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
- [cliente · Início](../../../05-jornadas/cliente/inicio.md): Solicitar contato (etapa 2/5; estado 0); Solicitar contato (etapa 4/5; estado 1); Contato aceito (etapa 2/5; estado 2); Contato recusado (etapa 2/3; estado 3)

---
[Índice geral](../../../README.md)
