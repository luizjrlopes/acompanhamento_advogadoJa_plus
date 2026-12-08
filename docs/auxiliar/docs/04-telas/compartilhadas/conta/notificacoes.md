# Notificações

**ID:** `notifications`
**Área:** compartilhadas / conta
**Rota funcional:** `/{perfil}/conta/notificacoes`

## 1. Finalidade e contexto
Tela de notificações. Textos de orientação apresentados: Acompanhe os avisos sobre sua conta e suas solicitações. · Todas · Não lidas · Solicitação.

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
- `title_header`: title: Notificações; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Notificações; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_intro` — Acompanhe os avisos sobre sua conta e suas solicitações. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **button** `all` — Todas · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, minHeight=35.39, height=auto, maxWidth=100%, width=56.45, textAlign=left
          - **button** `unread` — Não lidas · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, minHeight=35.39, height=auto, maxWidth=100%, width=75.36, textAlign=left
          - **container** `notification` · role: article · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `kind` — Solicitação · backgroundColor=#e7f0fb, color=#173c6b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=15.95, borderTopLeftRadius=20.0, paddingTop=4.0, paddingRight=8.0, paddingBottom=4.0, paddingLeft=8.0, maxWidth=100%, textAlign=start
            - **text** `date` — Hoje, 09:10 · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.67, fontWeight=400, lineHeight=16.92, maxWidth=100%, textAlign=start
            - **text** `title` — Contato liberado · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `description` — Sua solicitação AJ-1038 foi aceita. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `status` — Não lida · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.67, fontWeight=400, lineHeight=16.92, maxWidth=100%, textAlign=start
            - **grid** `actions` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=9.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":319.0}], rows=["auto","auto"]
              - **button** `open` — Abrir notificação · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **button** `read` — Marcar como lida · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
          - **container** `notification_s0_2_0_0_0_0_1_4` · role: article · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `kind_s0_2_0_0_0_0_1_4_0_0` — Solicitação · backgroundColor=#e7f0fb, color=#173c6b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=15.95, borderTopLeftRadius=20.0, paddingTop=4.0, paddingRight=8.0, paddingBottom=4.0, paddingLeft=8.0, maxWidth=100%, textAlign=start
            - **text** `date_s0_2_0_0_0_0_1_4_0_1` — Ontem, 16:20 · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.67, fontWeight=400, lineHeight=16.92, maxWidth=100%, textAlign=start
            - **text** `title_s0_2_0_0_0_0_1_4_1` — Solicitação recusada · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `description_s0_2_0_0_0_0_1_4_2` — Consulte a atualização de AJ-1032. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `status_s0_2_0_0_0_0_1_4_3` — Não lida · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.67, fontWeight=400, lineHeight=16.92, maxWidth=100%, textAlign=start
            - **grid** `actions_s0_2_0_0_0_0_1_4_4` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=9.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":319.0}], rows=["auto","auto"]
              - **button** `open_s0_2_0_0_0_0_1_4_4_0` — Abrir notificação · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **button** `read_s0_2_0_0_0_0_1_4_4_1` — Marcar como lida · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
          - **container** `notification_s0_2_0_0_0_0_1_5` · role: article · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `kind_s0_2_0_0_0_0_1_5_0_0` — Conta · backgroundColor=#e7f0fb, color=#173c6b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=15.95, borderTopLeftRadius=20.0, paddingTop=4.0, paddingRight=8.0, paddingBottom=4.0, paddingLeft=8.0, maxWidth=100%, textAlign=start
            - **text** `date_s0_2_0_0_0_0_1_5_0_1` — Ontem, 10:00 · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.67, fontWeight=400, lineHeight=16.92, maxWidth=100%, textAlign=start
            - **text** `title_s0_2_0_0_0_0_1_5_1` — Orientação da plataforma · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `description_s0_2_0_0_0_0_1_5_2` — Revise suas preferências de contato em Configurações. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `status_s0_2_0_0_0_0_1_5_3` — Lida · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.67, fontWeight=400, lineHeight=16.92, maxWidth=100%, textAlign=start
            - **grid** `actions_s0_2_0_0_0_0_1_5_4` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=9.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto"]
              - **button** `open_s0_2_0_0_0_0_1_5_4_0` — Abrir notificação · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Home Advogado](../../advogado/inicio/home-advogado.md) | 3 → 1 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Abrir notificação do cliente | [Detalhe da solicitação](../../cliente/solicitacoes/detalhe-da-solicitacao.md) | 1 |
| Abrir notificação profissional | [Análise da solicitação](../../advogado/atendimentos/analise-da-solicitacao.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Detalhe da solicitação](../../cliente/solicitacoes/detalhe-da-solicitacao.md) | 0 → 1 |
| [Análise da solicitação](../../advogado/atendimentos/analise-da-solicitacao.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Notificações · Com notificações | Título: Notificações; Textos: Acompanhe os avisos sobre sua conta e suas solicitações. · Todas · Não lidas · Solicitação · Hoje, 09:10 · Contato liberado · Sua solicitação AJ-1038 foi aceita. · Não lida · Abrir notificação · Marcar como lida · Ontem, 16:20 · Solicitação recusada · Consulte a atualização de AJ-1032. · Conta · Ontem, 10:00 · Orientação da plataforma · Revise suas preferências de contato em Configurações. · Lida · Ações/campos: Todas / Não lidas / Abrir notificação / Marcar como lida |
| 1 | Notificações · Nenhuma notificação | Título: Notificações; Textos: Acompanhe os avisos sobre sua conta e suas solicitações. · Todas · Não lidas · Nenhuma notificação. · Ações/campos: Todas / Não lidas |
| 2 | Notificações | Título: Notificações; Textos: Nenhuma notificação. |

### Estado 1 — Notificações · Nenhuma notificação
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Notificações; layoutRegion: title
- `main_intro` text — Acompanhe os avisos sobre sua conta e suas solicitações.
- `all` button — Todas · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, minHeight=35.39, height=auto, maxWidth=100%, width=56.45, textAlign=left
- `unread` button — Não lidas · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, minHeight=35.39, height=auto, maxWidth=100%, width=75.36, textAlign=left
- `empty_title` text — Nenhuma notificação. · role: heading

### Estado 2 — Notificações
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_2` title_header — title: Notificações; layoutRegion: title
- `text_s2_2_0_0_0_0_0_0_0_0` text — Nenhuma notificação.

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
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): Sem notificações (etapa 2/2; estado 1)
- [advogado · Notificações](../../../05-jornadas/advogado/notificacoes.md): Nova solicitação (etapa 1/4; estado 0); Sem notificações (etapa 1/1; estado 1)
- [cliente · Notificações](../../../05-jornadas/cliente/notificacoes.md): Abrir notificação (etapa 1/2; estado 0); Sem notificações (etapa 1/1; estado 1)

---
[Índice geral](../../../README.md)
