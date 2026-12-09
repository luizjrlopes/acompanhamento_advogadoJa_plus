> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Minhas solicitações

**ID:** `client_requests`
**Área:** cliente / solicitacoes
**Rota funcional:** `/cliente/solicitacoes/minhas-solicitacoes`

## 1. Finalidade e contexto
Tela de minhas solicitações. Textos de orientação apresentados: Acompanhe solicitações pendentes, aceitas e recusadas. · 6 · Todas · Pendentes.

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
- `title_header`: title: Minhas solicitações; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Minhas solicitações; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `v207` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
          - **grid** `v155` · role: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=14.0, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto","auto","auto","auto"]
            - **row** `v156` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=14.0, paddingTop=2.0, paddingBottom=2.0, maxWidth=100%, textAlign=start, alignItems=start, justifyContent=spaceBetween
              - **text** `v159` — Acompanhe solicitações pendentes, aceitas e recusadas. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, maxWidth=100%, width=100%, textAlign=start
              - **text** `v160` — 6 · backgroundColor=#e7f0ff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingRight=9.0, paddingLeft=9.0, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":16.0}], rows=[30.0]
            - **grid** `v161` — Filtrar solicitações · accessibleName: Filtrar solicitações · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=7.0, marginBottom=12.0, maxWidth=100%, textAlign=start, overflowY=auto, columns=[{"size":"flex","value":121.5},{"size":"flex","value":117.92},{"size":"flex","value":102.58}], rows=["auto","auto"]
              - **button** `v162` — Todas · 6 · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_1_0_1_0_0` — Todas · maxWidth=100%
              - **text** `v163` — 6 · backgroundColor=#ffffff40, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingRight=5.0, paddingLeft=5.0, maxWidth=100%, width=18, textAlign=center, alignItems=center, columns=[{"size":"flex","value":8.0}], rows=[18.0]
              - **button** `v164` — Pendentes · 2 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_1_0_1_1_0` — Pendentes · maxWidth=100%
              - **text** `v165` — 2 · backgroundColor=#10233f14, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingRight=5.0, paddingLeft=5.0, maxWidth=100%, width=18, textAlign=center, alignItems=center, columns=[{"size":"flex","value":8.0}], rows=[18.0]
              - **button** `v166` — Aceitas · 3 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_1_0_1_2_0` — Aceitas · maxWidth=100%
              - **text** `v167` — 3 · backgroundColor=#10233f14, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingRight=5.0, paddingLeft=5.0, maxWidth=100%, width=18, textAlign=center, alignItems=center, columns=[{"size":"flex","value":8.0}], rows=[18.0]
              - **button** `v168` — Recusadas · 1 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_1_0_1_3_0` — Recusadas · maxWidth=100%
              - **text** `v169` — 1 · backgroundColor=#10233f14, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingRight=5.0, paddingLeft=5.0, maxWidth=100%, width=18, textAlign=center, alignItems=center, columns=[{"size":"flex","value":8.0}], rows=[18.0]
            - **grid** `v170` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto","auto","auto","auto","auto","auto"]
              - **button** `v171` — Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":241.48},{"size":"flex","value":56.52},{"size":"fixed","value":12.0}], rows=["auto"]
              - **grid** `v172` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":241.48}], rows=["auto","auto"]
              - **text** `v173` — Criminal · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left, overflowY=hidden
              - **text** `v174` — Contato prioritário · Hoje, 14:20 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **grid** `v175` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":56.52}], rows=["auto","auto"]
              - **text** `v176` — Pendente · backgroundColor=#fff7e6, color=#a15c00, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=5.0, paddingRight=8.0, paddingBottom=5.0, paddingLeft=8.0, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=center
              - **text** `v177` — #AJ-1042 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=left
              - **text** `v178` — › · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=21.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **button** `v171_s0_2_0_0_0_0_1_0_2_1` — Cível · Consultoria · 16/09, 09:10 · Pendente · #AJ-1029 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":241.48},{"size":"flex","value":56.52},{"size":"fixed","value":12.0}], rows=["auto"]
              - **grid** `v172_s0_2_0_0_0_0_1_0_2_1_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":241.48}], rows=["auto","auto"]
              - **text** `v173_s0_2_0_0_0_0_1_0_2_1_0_0` — Cível · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left, overflowY=hidden
              - **text** `v174_s0_2_0_0_0_0_1_0_2_1_0_1` — Consultoria · 16/09, 09:10 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **grid** `v175_s0_2_0_0_0_0_1_0_2_1_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":56.52}], rows=["auto","auto"]
              - **text** `v176_s0_2_0_0_0_0_1_0_2_1_1_0` — Pendente · backgroundColor=#fff7e6, color=#a15c00, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=5.0, paddingRight=8.0, paddingBottom=5.0, paddingLeft=8.0, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=center
              - **text** `v177_s0_2_0_0_0_0_1_0_2_1_1_1` — #AJ-1029 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=left
              - **text** `v178_s0_2_0_0_0_0_1_0_2_1_2` — › · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=21.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **button** `v171_s0_2_0_0_0_0_1_0_2_2` — Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":254.98},{"size":"fixed","value":43.02},{"size":"fixed","value":12.0}], rows=["auto"]
              - **grid** `v172_s0_2_0_0_0_0_1_0_2_2_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":254.98}], rows=["auto","auto"]
              - **text** `v173_s0_2_0_0_0_0_1_0_2_2_0_0` — Família · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left, overflowY=hidden
              - **text** `v174_s0_2_0_0_0_0_1_0_2_2_0_1` — Consultoria · Ontem, 18:45 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **grid** `v175_s0_2_0_0_0_0_1_0_2_2_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":43.02}], rows=["auto","auto"]
              - **text** `v176_s0_2_0_0_0_0_1_0_2_2_1_0` — Aceita · backgroundColor=#ecfdf3, color=#039855, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=5.0, paddingRight=8.0, paddingBottom=5.0, paddingLeft=8.0, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=center
              - **text** `v177_s0_2_0_0_0_0_1_0_2_2_1_1` — #AJ-1038 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **text** `v178_s0_2_0_0_0_0_1_0_2_2_2` — › · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=21.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **button** `v171_s0_2_0_0_0_0_1_0_2_3` — Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":239.47},{"size":"flex","value":58.53},{"size":"fixed","value":12.0}], rows=["auto"]
              - **grid** `v172_s0_2_0_0_0_0_1_0_2_3_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":239.47}], rows=["auto","auto"]
              - **text** `v173_s0_2_0_0_0_0_1_0_2_3_0_0` — Trabalhista · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left, overflowY=hidden
              - **text** `v174_s0_2_0_0_0_0_1_0_2_3_0_1` — Contato prioritário · 17/09, 11:05 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **grid** `v175_s0_2_0_0_0_0_1_0_2_3_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":58.53}], rows=["auto","auto"]
              - **text** `v176_s0_2_0_0_0_0_1_0_2_3_1_0` — Recusada · backgroundColor=#fff1f0, color=#b42318, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=5.0, paddingRight=8.0, paddingBottom=5.0, paddingLeft=8.0, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=center
              - **text** `v177_s0_2_0_0_0_0_1_0_2_3_1_1` — #AJ-1032 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=left
              - **text** `v178_s0_2_0_0_0_0_1_0_2_3_2` — › · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=21.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **button** `v171_s0_2_0_0_0_0_1_0_2_4` — Criminal · Contato liberado · Aceita · #MOCK-CL-01 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":231.86},{"size":"flex","value":66.14},{"size":"fixed","value":12.0}], rows=["auto"]
              - **grid** `v172_s0_2_0_0_0_0_1_0_2_4_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":231.86}], rows=["auto","auto"]
              - **text** `v173_s0_2_0_0_0_0_1_0_2_4_0_0` — Criminal · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left, overflowY=hidden
              - **text** `v174_s0_2_0_0_0_0_1_0_2_4_0_1` — Contato liberado · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **grid** `v175_s0_2_0_0_0_0_1_0_2_4_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":66.14}], rows=["auto","auto"]
              - **text** `v176_s0_2_0_0_0_0_1_0_2_4_1_0` — Aceita · backgroundColor=#ecfdf3, color=#039855, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=5.0, paddingRight=8.0, paddingBottom=5.0, paddingLeft=8.0, maxWidth=100%, textAlign=left, alignItems=center, justifyContent=center
              - **text** `v177_s0_2_0_0_0_0_1_0_2_4_1_1` — #MOCK-CL-01 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **text** `v178_s0_2_0_0_0_0_1_0_2_4_2` — › · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=21.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **button** `v171_s0_2_0_0_0_0_1_0_2_5` — Trabalhista · Contato liberado · Aceita · #MOCK-CL-02 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":231.86},{"size":"flex","value":66.14},{"size":"fixed","value":12.0}], rows=["auto"]
              - **grid** `v172_s0_2_0_0_0_0_1_0_2_5_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":231.86}], rows=["auto","auto"]
              - **text** `v173_s0_2_0_0_0_0_1_0_2_5_0_0` — Trabalhista · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left, overflowY=hidden
              - **text** `v174_s0_2_0_0_0_0_1_0_2_5_0_1` — Contato liberado · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **grid** `v175_s0_2_0_0_0_0_1_0_2_5_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, textAlign=left, columns=[{"size":"flex","value":66.14}], rows=["auto","auto"]
              - **text** `v176_s0_2_0_0_0_0_1_0_2_5_1_0` — Aceita · backgroundColor=#ecfdf3, color=#039855, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=5.0, paddingRight=8.0, paddingBottom=5.0, paddingLeft=8.0, maxWidth=100%, textAlign=left, alignItems=center, justifyContent=center
              - **text** `v177_s0_2_0_0_0_0_1_0_2_5_1_1` — #MOCK-CL-02 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, width=100%, textAlign=left
              - **text** `v178_s0_2_0_0_0_0_1_0_2_5_2` — › · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=21.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Contatos liberados](../contatos-liberados/contatos-liberados.md) | 2 → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Selecionar solicitação | [Detalhe da solicitação](detalhe-da-solicitacao.md) | 0–5, conforme situação |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Home Cliente](../inicio/home-cliente.md) | 2 → 0 |
| [Detalhe da solicitação](detalhe-da-solicitacao.md) | 0 → 0, 0 → 1, 0 → 2, 0 → 4, 0 → 5 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Minhas solicitações · Coleção integrada · 6 registros | Título: Minhas solicitações; Textos: Acompanhe solicitações pendentes, aceitas e recusadas. · 6 · Todas · Pendentes · 2 · Aceitas · 3 · Recusadas · 1 · Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · Cível · Consultoria · 16/09, 09:10 · #AJ-1029 · Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · Contato liberado · #MOCK-CL-01 · #MOCK-CL-02 · Ações/campos: Todas · 6 / Pendentes · 2 / Aceitas · 3 / Recusadas · 1 / Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · › / Cível · Consultoria · 16/09, 09:10 · Pendente · #AJ-1029 · › / Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · › / Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · › / Criminal · Contato liberado · Aceita · #MOCK-CL-01 · › / Trabalhista · Contato liberado · Aceita · #MOCK-CL-02 · › |
| 1 | Minhas solicitações · 4 solicitações | Título: Minhas solicitações; Textos: Acompanhe solicitações pendentes, aceitas e recusadas. · 4 · Todas · Pendentes · 2 · Aceitas · 1 · Recusadas · Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · Cível · Consultoria · 16/09, 09:10 · #AJ-1029 · Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · Ações/campos: Todas · 4 / Pendentes · 2 / Aceitas · 1 / Recusadas · 1 / Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · › / Cível · Consultoria · 16/09, 09:10 · Pendente · #AJ-1029 · › / Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · › / Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · › |
| 2 | Minhas solicitações · Lista vazia | Título: Minhas solicitações; Textos: Acompanhe solicitações pendentes, aceitas e recusadas. · 0 · Todas · Pendentes · Aceitas · Recusadas · Nenhuma solicitação neste estado. · As solicitações aparecerão aqui conforme o andamento. · Ações/campos: Todas · 0 / Pendentes · 0 / Aceitas · 0 / Recusadas · 0 |
| 3 | Minhas solicitações · Menu aberto | Título: Minhas solicitações; Textos: Acompanhe solicitações pendentes, aceitas e recusadas. · 6 · Todas · Pendentes · 2 · Aceitas · 3 · Recusadas · 1 · Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · Cível · Consultoria · 16/09, 09:10 · #AJ-1029 · Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · Contato liberado · #MOCK-CL-01 · #MOCK-CL-02 · Ações/campos: Todas · 6 / Pendentes · 2 / Aceitas · 3 / Recusadas · 1 / Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · › / Cível · Consultoria · 16/09, 09:10 · Pendente · #AJ-1029 · › / Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · › / Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · › / Criminal · Contato liberado · Aceita · #MOCK-CL-01 · › / Trabalhista · Contato liberado · Aceita · #MOCK-CL-02 · › |

### Estado 1 — Minhas solicitações · 4 solicitações
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Minhas solicitações; layoutRegion: title
- `v159` text — Acompanhe solicitações pendentes, aceitas e recusadas.
- `v160` text — 4
- `v162` button — Todas · 4 · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s1_2_0_0_0_0_1_0_1_0_0` text — Todas
- `v163` text — 4
- `v164` button — Pendentes · 2 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s1_2_0_0_0_0_1_0_1_1_0` text — Pendentes
- `v165` text — 2
- `v166` button — Aceitas · 1 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s1_2_0_0_0_0_1_0_1_2_0` text — Aceitas
- `v167` text — 1
- `v168` button — Recusadas · 1 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s1_2_0_0_0_0_1_0_1_3_0` text — Recusadas
- `v169` text — 1
- `v171` button — Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":241.48},{"size":"flex","value":56.52},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173` text — Criminal
- `v174` text — Contato prioritário · Hoje, 14:20
- `v176` text — Pendente
- `v177` text — #AJ-1042
- `v178` text — ›
- `v171_s1_2_0_0_0_0_1_0_2_1` button — Cível · Consultoria · 16/09, 09:10 · Pendente · #AJ-1029 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":241.48},{"size":"flex","value":56.52},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173_s1_2_0_0_0_0_1_0_2_1_0_0` text — Cível
- `v174_s1_2_0_0_0_0_1_0_2_1_0_1` text — Consultoria · 16/09, 09:10
- `v176_s1_2_0_0_0_0_1_0_2_1_1_0` text — Pendente
- `v177_s1_2_0_0_0_0_1_0_2_1_1_1` text — #AJ-1029
- `v178_s1_2_0_0_0_0_1_0_2_1_2` text — ›
- `v171_s1_2_0_0_0_0_1_0_2_2` button — Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":254.98},{"size":"fixed","value":43.02},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173_s1_2_0_0_0_0_1_0_2_2_0_0` text — Família
- `v174_s1_2_0_0_0_0_1_0_2_2_0_1` text — Consultoria · Ontem, 18:45
- `v176_s1_2_0_0_0_0_1_0_2_2_1_0` text — Aceita
- `v177_s1_2_0_0_0_0_1_0_2_2_1_1` text — #AJ-1038
- `v178_s1_2_0_0_0_0_1_0_2_2_2` text — ›
- `v171_s1_2_0_0_0_0_1_0_2_3` button — Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":239.47},{"size":"flex","value":58.53},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173_s1_2_0_0_0_0_1_0_2_3_0_0` text — Trabalhista
- `v174_s1_2_0_0_0_0_1_0_2_3_0_1` text — Contato prioritário · 17/09, 11:05
- `v176_s1_2_0_0_0_0_1_0_2_3_1_0` text — Recusada
- `v177_s1_2_0_0_0_0_1_0_2_3_1_1` text — #AJ-1032
- `v178_s1_2_0_0_0_0_1_0_2_3_2` text — ›

### Estado 2 — Minhas solicitações · Lista vazia
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_2` title_header — title: Minhas solicitações; layoutRegion: title
- `v159` text — Acompanhe solicitações pendentes, aceitas e recusadas.
- `v160` text — 0
- `v162` button — Todas · 0 · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=59.16, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s2_2_0_0_0_0_1_0_1_0_0` text — Todas
- `v163` text — 0
- `v164` button — Pendentes · 0 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=59.16, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s2_2_0_0_0_0_1_0_1_1_0` text — Pendentes
- `v165` text — 0
- `v166` button — Aceitas · 0 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=59.16, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s2_2_0_0_0_0_1_0_1_2_0` text — Aceitas
- `v167` text — 0
- `v168` button — Recusadas · 0 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=59.16, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s2_2_0_0_0_0_1_0_1_3_0` text — Recusadas
- `v169` text — 0
- `v204` text — Nenhuma solicitação neste estado.
- `v205` text — As solicitações aparecerão aqui conforme o andamento.

### Estado 3 — Minhas solicitações · Menu aberto
- `shared_header_grid_s3_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_3` title_header — title: Minhas solicitações; layoutRegion: title
- `v159` text — Acompanhe solicitações pendentes, aceitas e recusadas.
- `v160` text — 6
- `v162` button — Todas · 6 · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s3_2_0_0_0_0_1_0_1_0_0` text — Todas
- `v163` text — 6
- `v164` button — Pendentes · 2 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s3_2_0_0_0_0_1_0_1_1_0` text — Pendentes
- `v165` text — 2
- `v166` button — Aceitas · 3 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s3_2_0_0_0_0_1_0_1_2_0` text — Aceitas
- `v167` text — 3
- `v168` button — Recusadas · 1 · backgroundColor=#ffffff, color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s3_2_0_0_0_0_1_0_1_3_0` text — Recusadas
- `v169` text — 1
- `v171` button — Criminal · Contato prioritário · Hoje, 14:20 · Pendente · #AJ-1042 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":241.48},{"size":"flex","value":56.52},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173` text — Criminal
- `v174` text — Contato prioritário · Hoje, 14:20
- `v176` text — Pendente
- `v177` text — #AJ-1042
- `v178` text — ›
- `v171_s3_2_0_0_0_0_1_0_2_1` button — Cível · Consultoria · 16/09, 09:10 · Pendente · #AJ-1029 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":241.48},{"size":"flex","value":56.52},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173_s3_2_0_0_0_0_1_0_2_1_0_0` text — Cível
- `v174_s3_2_0_0_0_0_1_0_2_1_0_1` text — Consultoria · 16/09, 09:10
- `v176_s3_2_0_0_0_0_1_0_2_1_1_0` text — Pendente
- `v177_s3_2_0_0_0_0_1_0_2_1_1_1` text — #AJ-1029
- `v178_s3_2_0_0_0_0_1_0_2_1_2` text — ›
- `v171_s3_2_0_0_0_0_1_0_2_2` button — Família · Consultoria · Ontem, 18:45 · Aceita · #AJ-1038 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":254.98},{"size":"fixed","value":43.02},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173_s3_2_0_0_0_0_1_0_2_2_0_0` text — Família
- `v174_s3_2_0_0_0_0_1_0_2_2_0_1` text — Consultoria · Ontem, 18:45
- `v176_s3_2_0_0_0_0_1_0_2_2_1_0` text — Aceita
- `v177_s3_2_0_0_0_0_1_0_2_2_1_1` text — #AJ-1038
- `v178_s3_2_0_0_0_0_1_0_2_2_2` text — ›
- `v171_s3_2_0_0_0_0_1_0_2_3` button — Trabalhista · Contato prioritário · 17/09, 11:05 · Recusada · #AJ-1032 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":239.47},{"size":"flex","value":58.53},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173_s3_2_0_0_0_0_1_0_2_3_0_0` text — Trabalhista
- `v174_s3_2_0_0_0_0_1_0_2_3_0_1` text — Contato prioritário · 17/09, 11:05
- `v176_s3_2_0_0_0_0_1_0_2_3_1_0` text — Recusada
- `v177_s3_2_0_0_0_0_1_0_2_3_1_1` text — #AJ-1032
- `v178_s3_2_0_0_0_0_1_0_2_3_2` text — ›
- `v171_s3_2_0_0_0_0_1_0_2_4` button — Criminal · Contato liberado · Aceita · #MOCK-CL-01 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":231.86},{"size":"flex","value":66.14},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173_s3_2_0_0_0_0_1_0_2_4_0_0` text — Criminal
- `v174_s3_2_0_0_0_0_1_0_2_4_0_1` text — Contato liberado
- `v176_s3_2_0_0_0_0_1_0_2_4_1_0` text — Aceita
- `v177_s3_2_0_0_0_0_1_0_2_4_1_1` text — #MOCK-CL-01
- `v178_s3_2_0_0_0_0_1_0_2_4_2` text — ›
- `v171_s3_2_0_0_0_0_1_0_2_5` button — Trabalhista · Contato liberado · Aceita · #MOCK-CL-02 · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=63.5, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":231.86},{"size":"flex","value":66.14},{"size":"fixed","value":12.0}], rows=["auto"]
- `v173_s3_2_0_0_0_0_1_0_2_5_0_0` text — Trabalhista
- `v174_s3_2_0_0_0_0_1_0_2_5_0_1` text — Contato liberado
- `v176_s3_2_0_0_0_0_1_0_2_5_1_0` text — Aceita
- `v177_s3_2_0_0_0_0_1_0_2_5_1_1` text — #MOCK-CL-02
- `v178_s3_2_0_0_0_0_1_0_2_5_2` text — ›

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
- [cliente · Contatos liberados](../../../05-jornadas/cliente/contatos-liberados.md): Nenhum contato (etapa 2/2; estado 0)
- [cliente · Minhas solicitações](../../../05-jornadas/cliente/minhas-solicitacoes.md): Aguardando resposta (etapa 1/2; estado 0); Aceita · contato e encerramento (etapa 1/8; estado 0); Recusada (etapa 1/2; estado 0); Cancelar solicitação (etapa 1/4; estado 0); Encerrada · avaliar (etapa 1/4; estado 0); Já avaliada (etapa 1/2; estado 0); Lista vazia (etapa 1/2; estado 2)

---
[Índice geral](../../../README.md)
