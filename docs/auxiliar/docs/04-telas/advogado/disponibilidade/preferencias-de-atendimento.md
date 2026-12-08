# Preferências de atendimento

**ID:** `lawyer_preferencias_de_atendimento`
**Área:** advogado / disponibilidade
**Rota funcional:** `/advogado/disponibilidade/preferencias-de-atendimento`

## 1. Finalidade e contexto
Tela de preferências de atendimento. Textos de orientação apresentados: ← Voltar às Configurações · Defina como, onde e em quais áreas você deseja receber solicitações de clientes. · Agenda fica separada. · 
    Esta tela controla disponibilidade geral, modalidades, região, raio e especialidades. Dias e horários habituais continuam em .

## 2. Acesso e sinais de contexto
Sessão Advogado. A validação OAB controla atuação individual e Online/Offline; não bloquear a edição de dados cadastrais por falta de OAB.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Preferências Atendimento; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Preferências Atendimento; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **button** `voltar_as_configuracoes_s0_2_0_0_0_0_0_0_0` — ← Voltar às Configurações · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=100%, textAlign=center, alignItems=center
        - **container** `container_s0_2_0_0_0_0_0_0_1` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, marginBottom=14.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_1_1` — Defina como, onde e em quais áreas você deseja receber solicitações de clientes. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=6.0, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_2` · backgroundColor=#f8fbff, color=#516273, fontSize=10.0, fontWeight=400, lineHeight=15.0, borderTopLeftRadius=13.0, borderTopColor=#d9e4f0, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginBottom=13.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_2_0` — Agenda fica separada. · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=700, lineHeight=15.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_2_1` — 
    Esta tela controla disponibilidade geral, modalidades, região, raio e especialidades. Dias e horários habituais continuam em  · maxWidth=100%
          - **button** `agenda_s0_2_0_0_0_0_0_0_2_2` — Agenda · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=15.0, height=15, maxWidth=100%, width=38.39, textAlign=center
          - **text** `text_s0_2_0_0_0_0_0_0_2_3` — .
   · maxWidth=100%
        - **container** `container_s0_2_0_0_0_0_0_0_3` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, marginTop=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_3_0_0_0` — Disponibilidade geral · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_3_0_0_1` — Controle se seu perfil está apto a receber novas solicitações. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.5, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
          - **button** `online_recebendo_novas_solicitacoes_s0_2_0_0_0_0_0_0_3_1` — Online · Recebendo novas solicitações · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=58, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
            - **text** `text_s0_2_0_0_0_0_0_0_3_1_0_0` — Online · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_3_1_0_1` — Recebendo novas solicitações · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **stack** `stack_s0_2_0_0_0_0_0_0_3_1_1` · backgroundColor=#08744e, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, height=25, maxWidth=100%, width=44, textAlign=left, position=relative
        - **container** `container_s0_2_0_0_0_0_0_0_4` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, marginTop=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_4_0_0_0` — Modalidades atendidas · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_4_0_0_1` — Você pode atender online, presencialmente ou nas duas modalidades. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.5, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
          - **grid** `grid_s0_2_0_0_0_0_0_0_4_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":330.0}], rows=["auto","auto"]
            - **row** `row_s0_2_0_0_0_0_0_0_4_1_0` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_4_1_0_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_4_1_0_1_0` — Online · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_4_1_0_1_1` — Atendimentos remotos. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.5, marginTop=2.0, maxWidth=100%, width=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_4_1_1` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_4_1_1_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_4_1_1_1_0` — Presencial · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_4_1_1_1_1` — Atendimentos presenciais dentro da região configurada abaixo. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.5, marginTop=2.0, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_5` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, marginTop=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_5_0_0_0` — Região de atendimento presencial · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_5_0_0_1` — Defina a localização de referência e o alcance que deseja atender presencialmente. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.5, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_5_0_1` — Ativa · backgroundColor=#e5f7ee, color=#08744e, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=9.0, paddingBottom=4.0, paddingLeft=9.0, minHeight=25.0, height=25, maxWidth=100%, width=42.05, textAlign=start, alignItems=center
          - **grid** `grid_s0_2_0_0_0_0_0_0_5_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":330.0}], rows=["auto","auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_5_1_0_0` — Cidade principal · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, marginBottom=5.0, maxWidth=100%, width=100%, textAlign=start
            - **input** `input_s0_2_0_0_0_0_0_0_5_1_0_1` · type: text · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=9.0, paddingRight=10.0, paddingBottom=9.0, paddingLeft=10.0, minHeight=42, height=auto, width=100%, textAlign=start, overflowY=clip
            - **text** `text_s0_2_0_0_0_0_0_0_5_1_1_0` — UF · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, marginBottom=5.0, maxWidth=100%, width=100%, textAlign=start
            - **input** `input_s0_2_0_0_0_0_0_0_5_1_1_1` · type: select; options: [{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","value":"AP","disabled":false},{"label":"AM","value":"… · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=9.0, paddingRight=10.0, paddingBottom=9.0, paddingLeft=10.0, minHeight=42, height=auto, width=100%, textAlign=start, alignItems=center
          - **text** `text_s0_2_0_0_0_0_0_0_5_2_0` — Bairro, zona ou região de referência · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, marginBottom=5.0, maxWidth=100%, width=100%, textAlign=start
          - **input** `input_s0_2_0_0_0_0_0_0_5_2_1` · type: text · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=9.0, paddingRight=10.0, paddingBottom=9.0, paddingLeft=10.0, minHeight=42, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `text_s0_2_0_0_0_0_0_0_5_3_0` — Raio de atendimento presencial · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, marginBottom=5.0, maxWidth=100%, width=100%, textAlign=start
          - **grid** `grid_s0_2_0_0_0_0_0_0_5_3_1` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, maxWidth=100%, width=100%, textAlign=start, alignItems=center, overflowY=hidden, columns=[{"size":"flex","value":280.0},{"size":"fixed","value":48.0}], rows=["auto"]
            - **input** `input_s0_2_0_0_0_0_0_0_5_3_1_0` · type: number · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, paddingTop=9.0, paddingRight=10.0, paddingBottom=9.0, paddingLeft=10.0, minHeight=42, height=auto, width=100%, textAlign=start, overflowY=clip
            - **text** `text_s0_2_0_0_0_0_0_0_5_3_1_1` — km · backgroundColor=#f8fafc, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, minHeight=42.0, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":47.0}], rows=[42.0]
          - **text** `text_s0_2_0_0_0_0_0_0_5_3_2` — Informe o raio desejado. O campo não possui uma lista fixa de 5, 10, 20 ou 50 km. Se o plano tiver um limite máximo, esse teto é aplicado pela regra de entitlement. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=13.05, marginTop=5.0, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_6` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, marginTop=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_6_0_0_0` — Especialidades · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_6_0_0_1` — Selecione uma ou mais áreas. O catálogo é o mesmo utilizado no onboarding profissional e na busca do cliente. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.5, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_6_0_1` — 2 selecionadas · backgroundColor=#e5f7ee, color=#08744e, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=9.0, paddingBottom=4.0, paddingLeft=9.0, minHeight=25.0, height=25, maxWidth=100%, width=85.89, textAlign=start, alignItems=center
          - **button** `marcar_todas_s0_2_0_0_0_0_0_0_6_1_0` — Marcar todas · backgroundColor=#ffffff, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=9.0, borderTopColor=#dbe3ee, paddingTop=7.0, paddingRight=10.0, paddingBottom=7.0, paddingLeft=10.0, minHeight=33, height=auto, maxWidth=100%, width=87.47, textAlign=center
          - **button** `limpar_s0_2_0_0_0_0_0_0_6_1_1` — Limpar · backgroundColor=#ffffff, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=9.0, borderTopColor=#dbe3ee, paddingTop=7.0, paddingRight=10.0, paddingBottom=7.0, paddingLeft=10.0, minHeight=33, height=auto, maxWidth=100%, width=56.33, textAlign=center
          - **container** `container_s0_2_0_0_0_0_0_0_6_2` · backgroundColor=#fbfdff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#c8d6e7, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, marginBottom=10.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_6_2_0` — Selecionadas · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=700, lineHeight=normal, marginBottom=7.0, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_2_1_0` · backgroundColor=#eef3f8, color=#10233f, fontSize=9.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, gap=6.0, paddingTop=5.0, paddingRight=8.0, paddingBottom=5.0, paddingLeft=8.0, maxWidth=100%, textAlign=start, alignItems=center
              - **text** `text_s0_2_0_0_0_0_0_0_6_2_1_0_0` — Criminal · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=800, lineHeight=normal, maxWidth=100%, textAlign=start
              - **button** `remover_criminal_s0_2_0_0_0_0_0_0_6_2_1_0_1` — × · accessibleName: Remover Criminal · backgroundColor=#dbe3ee, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=50%, height=16, maxWidth=100%, width=16, textAlign=center, alignItems=center, columns=[{"size":"flex","value":16.0}], rows=["auto"]
            - **row** `row_s0_2_0_0_0_0_0_0_6_2_1_1` · backgroundColor=#eef3f8, color=#10233f, fontSize=9.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, gap=6.0, paddingTop=5.0, paddingRight=8.0, paddingBottom=5.0, paddingLeft=8.0, maxWidth=100%, textAlign=start, alignItems=center
              - **text** `text_s0_2_0_0_0_0_0_0_6_2_1_1_0` — Família · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=800, lineHeight=normal, maxWidth=100%, textAlign=start
              - **button** `remover_familia_s0_2_0_0_0_0_0_0_6_2_1_1_1` — × · accessibleName: Remover Família · backgroundColor=#dbe3ee, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=50%, height=16, maxWidth=100%, width=16, textAlign=center, alignItems=center, columns=[{"size":"flex","value":16.0}], rows=["auto"]
          - **grid** `grid_s0_2_0_0_0_0_0_0_6_3` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":330.0}], rows=["auto","auto","auto","auto","auto","auto","auto","auto","auto","auto","auto","auto","auto"]
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_0` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_0_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_0_1` — Criminal · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_1` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_1_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_1_1` — Cível · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_2` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_2_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_2_1` — Trabalhista · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_3` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_3_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_3_1` — Consumidor · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_4` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_4_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_4_1` — Família · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_5` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_5_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_5_1` — Previdenciário · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_6` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_6_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_6_1` — Direito Intelectual · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_7` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_7_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_7_1` — Tributário · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_8` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_8_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_8_1` — Trânsito · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_9` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_9_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_9_1` — Imobiliário · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_10` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_10_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_10_1` — Bancário · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_11` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_11_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_11_1` — Empresarial · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_6_3_12` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, gap=9.0, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_6_3_12_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_6_3_12_1` — Não sei informar · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=13.5, maxWidth=100%, textAlign=start
        - **button** `cancelar_s0_2_0_0_0_0_0_0_7_0` — Cancelar · backgroundColor=#ffffff, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=9.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=43, height=auto, maxWidth=100%, width=100%, textAlign=center
        - **button** `salvar_alteracoes_s0_2_0_0_0_0_0_0_7_1` — Salvar alterações · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, paddingTop=9.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=43, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| input_s0_2_0_0_0_0_0_0_4_1_0_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_4_1_1_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_5_1_0_1 | text | Não marcado | type: text |
| input_s0_2_0_0_0_0_0_0_5_1_1_1 | select | Não marcado | type: select; options: [{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","value":"AP","disabled":false},{"label":"AM","value":"… |
| input_s0_2_0_0_0_0_0_0_5_2_1 | text | Não marcado | type: text |
| input_s0_2_0_0_0_0_0_0_5_3_1_0 | number | Não marcado | type: number |
| input_s0_2_0_0_0_0_0_0_6_3_0_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_1_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_2_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_3_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_4_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_5_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_6_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_7_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_8_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_9_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_10_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_11_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_6_3_12_0 | checkbox | Não marcado | type: checkbox |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Configurações](../configuracoes/configuracoes.md) | 0 → 0, conforme origem → 0 |
| [Disponibilidade](disponibilidade.md) | 0 → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Salvar | [Preferências salvas](preferencias-salvas.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Preferências salvas](preferencias-salvas.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Preferências de atendimento | Título: Preferências Atendimento; Textos: ← Voltar às Configurações · Defina como, onde e em quais áreas você deseja receber solicitações de clientes. · Agenda fica separada. ·      Esta tela controla disponibilidade geral, modalidades, região, raio e especialidades. Dias e horários habituais continuam em  · Agenda · .    · Disponibilidade geral · Controle se seu perfil está apto a receber novas solicitações. · Online · Recebendo novas solicitações · Modalidades atendidas · Você pode atender online, presencialmente ou nas duas modalidades. · Atendimentos remotos. · Presencial · Atendimentos presenciais dentro da região configurada abaixo. · Região de atendimento presencial · Defina a localização de referência e o alcance que deseja atender presencialmente. · Ativa · Cidade principal · UF · Bairro, zona ou região de referência · Raio de atendimento presencial · km · Informe o raio desejado. O campo não possui uma lista fixa de 5, 10, 20 ou 50 km. Se o plano tiver um limite máximo, esse teto é aplicado pela regra de entitlement. · Especialidades · Selecione uma ou mais áreas. O catálogo é o mesmo utilizado no onboarding profissional e na busca do cliente. · 2 selecionadas · Marcar todas · Limpar · Selecionadas · Criminal · Família · Cível · Trabalhista · Consumidor · Previdenciário · Direito Intelectual · Tributário · Trânsito · Imobiliário · Bancário · Empresarial · Não sei informar · Cancelar · Salvar alterações · Ações/campos: ← Voltar às Configurações / Agenda / Online · Recebendo novas solicitações / input_s0_2_0_0_0_0_0_0_4_1_0_0 / input_s0_2_0_0_0_0_0_0_4_1_1_0 / input_s0_2_0_0_0_0_0_0_5_1_0_1 / input_s0_2_0_0_0_0_0_0_5_1_1_1 / input_s0_2_0_0_0_0_0_0_5_2_1 / input_s0_2_0_0_0_0_0_0_5_3_1_0 / Marcar todas / Limpar / × / input_s0_2_0_0_0_0_0_0_6_3_0_0 / input_s0_2_0_0_0_0_0_0_6_3_1_0 / input_s0_2_0_0_0_0_0_0_6_3_2_0 / input_s0_2_0_0_0_0_0_0_6_3_3_0 / input_s0_2_0_0_0_0_0_0_6_3_4_0 / input_s0_2_0_0_0_0_0_0_6_3_5_0 / input_s0_2_0_0_0_0_0_0_6_3_6_0 / input_s0_2_0_0_0_0_0_0_6_3_7_0 / input_s0_2_0_0_0_0_0_0_6_3_8_0 / input_s0_2_0_0_0_0_0_0_6_3_9_0 / input_s0_2_0_0_0… |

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Preferências (etapa 2/3; estado 0)
- [advogado · Disponibilidade](../../../05-jornadas/advogado/disponibilidade.md): Preferências de atendimento (etapa 2/3; estado 0)

---
[Índice geral](../../../README.md)
