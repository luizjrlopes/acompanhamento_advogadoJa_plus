> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Avaliar experiência

**ID:** `experience_review`
**Área:** cliente / solicitacoes
**Rota funcional:** `/cliente/solicitacoes/avaliar-experiencia`

## 1. Finalidade e contexto
Tela de avaliar experiência. Textos de orientação apresentados: ATENDIMENTO ENCERRADO · Avalie sua experiência · Sua avaliação ajuda a representar a experiência de atendimento. Ela não avalia o resultado jurídico da causa. · AS.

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
- `title_header`: title: Avaliar atendimento; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Avaliar atendimento; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `v328` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
          - **container** `v247` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
            - **container** `v248` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, marginBottom=18.0, maxWidth=100%, textAlign=start
              - **text** `v249` — ATENDIMENTO ENCERRADO · color=#b88932, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=900, lineHeight=normal, marginBottom=7.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v250` — Avalie sua experiência · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=700, lineHeight=26.88, maxWidth=100%, width=100%, textAlign=start
              - **text** `v251` — Sua avaliação ajuda a representar a experiência de atendimento. Ela não avalia o resultado jurídico da causa. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=20.15, marginTop=9.0, maxWidth=100%, width=100%, textAlign=start
            - **row** `v252` — Profissional avaliado · role: region; accessibleName: Profissional avaliado · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, marginBottom=12.0, maxWidth=100%, textAlign=start, alignItems=center
              - **grid** `v253` · backgroundColor=#e8eef5, color=#10233f, fontSize=13.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=50%, height=46, maxWidth=100%, width=46, textAlign=start, alignItems=center, columns=[{"size":"flex","value":46.0}], rows=["auto"]
              - **text** `text_s0_2_0_0_0_0_1_0_1_0_0` — AS · maxWidth=100%
              - **text** `v255` — Dra. Ana Souza · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `v256` — OAB/SP 123456 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, marginTop=3.0, maxWidth=100%, width=100%, textAlign=start
            - **form** `v257` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":352.0}], rows=["auto","auto","auto","auto","auto","auto","auto"]
              - **container** `v258` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v261` — Avaliação geral · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `v262` — Como você avalia a experiência de atendimento? · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=5.0, marginBottom=12.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v264` — Avaliação geral de 1 a 5 estrelas · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=-1.0, marginBottom=-1.0, maxWidth=calc(100% - 20px), textAlign=start, position=absolute, overflowY=hidden
              - **row** `v265` — Avaliação geral · accessibleName: Avaliação geral · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, width=100%, textAlign=start, justifyContent=end
              - **input** `v266` — overallRating · type: radio; name: overallRating; fieldName: overall-5; required: True · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v267` — ★ · role: label; labelFor: overall-5 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v268` — overallRating · type: radio; name: overallRating; fieldName: overall-4 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v269` — ★ · role: label; labelFor: overall-4 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v270` — overallRating · type: radio; name: overallRating; fieldName: overall-3 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v271` — ★ · role: label; labelFor: overall-3 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v272` — overallRating · type: radio; name: overallRating; fieldName: overall-2 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v273` — ★ · role: label; labelFor: overall-2 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v274` — overallRating · type: radio; name: overallRating; fieldName: overall-1 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v275` — ★ · role: label; labelFor: overall-1 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **text** `v276` — Obrigatório · 1 a 5 estrelas · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, marginTop=5.0, maxWidth=100%, width=100%, textAlign=start
              - **container** `v277` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v280` — Clareza · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `v281` — As orientações e explicações foram claras? · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=5.0, marginBottom=12.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v283` — Nota de clareza de 1 a 5 estrelas · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=-1.0, marginBottom=-1.0, maxWidth=calc(100% - 20px), textAlign=start, position=absolute, overflowY=hidden
              - **row** `v284` — Clareza · accessibleName: Clareza · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, width=100%, textAlign=start, justifyContent=end
              - **input** `v285` — clarityRating · type: radio; name: clarityRating; fieldName: clarity-5; required: True · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v286` — ★ · role: label; labelFor: clarity-5 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v287` — clarityRating · type: radio; name: clarityRating; fieldName: clarity-4 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v288` — ★ · role: label; labelFor: clarity-4 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v289` — clarityRating · type: radio; name: clarityRating; fieldName: clarity-3 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v290` — ★ · role: label; labelFor: clarity-3 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v291` — clarityRating · type: radio; name: clarityRating; fieldName: clarity-2 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v292` — ★ · role: label; labelFor: clarity-2 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v293` — clarityRating · type: radio; name: clarityRating; fieldName: clarity-1 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v294` — ★ · role: label; labelFor: clarity-1 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **text** `v295` — Essa nota alimenta o indicador de clareza do perfil. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, marginTop=5.0, maxWidth=100%, width=100%, textAlign=start
              - **container** `v296` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v299` — Tempo de resposta · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `v300` — Como você avalia o tempo de resposta durante o atendimento? · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=5.0, marginBottom=12.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `v302` — Nota de tempo de resposta de 1 a 5 estrelas · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=-1.0, marginBottom=-1.0, maxWidth=calc(100% - 20px), textAlign=start, position=absolute, overflowY=hidden
              - **row** `v303` — Tempo de resposta · accessibleName: Tempo de resposta · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=4.0, maxWidth=100%, width=100%, textAlign=start, justifyContent=end
              - **input** `v304` — responseTimeRating · type: radio; name: responseTimeRating; fieldName: response-5; required: True · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v305` — ★ · role: label; labelFor: response-5 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v306` — responseTimeRating · type: radio; name: responseTimeRating; fieldName: response-4 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v307` — ★ · role: label; labelFor: response-4 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v308` — responseTimeRating · type: radio; name: responseTimeRating; fieldName: response-3 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v309` — ★ · role: label; labelFor: response-3 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v310` — responseTimeRating · type: radio; name: responseTimeRating; fieldName: response-2 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v311` — ★ · role: label; labelFor: response-2 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **input** `v312` — responseTimeRating · type: radio; name: responseTimeRating; fieldName: response-1 · color=#000000, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, textAlign=start, position=absolute
              - **text** `v313` — ★ · role: label; labelFor: response-1 · color=#c8d0da, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=34.0, fontWeight=400, lineHeight=34.0, maxWidth=100%, textAlign=start
              - **text** `v314` — Essa nota alimenta o indicador de tempo de resposta do perfil. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, marginTop=5.0, maxWidth=100%, width=100%, textAlign=start
              - **container** `v315` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_0_2_3_0_0_0` — Comentário · maxWidth=100%
              - **text** `v318` — opcional · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
              - **input** `v319` — Conte como foi o atendimento, sem incluir dados pessoais ou informações sensíveis do seu caso. · type: multiline; name: comment; fieldName: evaluation-comment; placeholder: Conte como foi o atendimento, sem incluir dados pessoais ou informações sensíveis do seu caso. · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=13.0, paddingBottom=12.0, paddingLeft=13.0, minHeight=123.5, height=auto, width=100%, textAlign=start, overflowY=auto
              - **text** `v320` — Até 600 caracteres. A regra de publicação/moderação do comentário será definida separadamente. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.5, marginTop=7.0, maxWidth=100%, width=100%, textAlign=start
              - **grid** `v321` · role: region · backgroundColor=#f3f6fa, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, gap=4.0, paddingTop=13.0, paddingRight=14.0, paddingBottom=13.0, paddingLeft=14.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":324.0}], rows=["auto","auto"]
              - **text** `v322` — Importante · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
              - **text** `v323` — A avaliação deve refletir atendimento, comunicação e experiência de contato. Não use a nota para indicar promessa de êxito ou resultado jurídico. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=15.0, maxWidth=100%, textAlign=start
              - **button** `v325` — Enviar avaliação · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center
            - **button** `v327` — Avaliar depois · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=138.78, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| overall-5 | radio | Sim | type: radio; name: overallRating; fieldName: overall-5; required: True |
| overall-4 | radio | Não marcado | type: radio; name: overallRating; fieldName: overall-4 |
| overall-3 | radio | Não marcado | type: radio; name: overallRating; fieldName: overall-3 |
| overall-2 | radio | Não marcado | type: radio; name: overallRating; fieldName: overall-2 |
| overall-1 | radio | Não marcado | type: radio; name: overallRating; fieldName: overall-1 |
| clarity-5 | radio | Sim | type: radio; name: clarityRating; fieldName: clarity-5; required: True |
| clarity-4 | radio | Não marcado | type: radio; name: clarityRating; fieldName: clarity-4 |
| clarity-3 | radio | Não marcado | type: radio; name: clarityRating; fieldName: clarity-3 |
| clarity-2 | radio | Não marcado | type: radio; name: clarityRating; fieldName: clarity-2 |
| clarity-1 | radio | Não marcado | type: radio; name: clarityRating; fieldName: clarity-1 |
| response-5 | radio | Sim | type: radio; name: responseTimeRating; fieldName: response-5; required: True |
| response-4 | radio | Não marcado | type: radio; name: responseTimeRating; fieldName: response-4 |
| response-3 | radio | Não marcado | type: radio; name: responseTimeRating; fieldName: response-3 |
| response-2 | radio | Não marcado | type: radio; name: responseTimeRating; fieldName: response-2 |
| response-1 | radio | Não marcado | type: radio; name: responseTimeRating; fieldName: response-1 |
| evaluation-comment | multiline | Não marcado | type: multiline; name: comment; fieldName: evaluation-comment; placeholder: Conte como foi o atendimento, sem incluir dados pessoais ou informações sensíveis do seu caso. |
Avaliações de 1 a 5 estrelas (geral, clareza e tempo de resposta) obrigatórias; comentário opcional até 600 caracteres, sem informações sensíveis.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Detalhe da solicitação](detalhe-da-solicitacao.md) | 4 → 0, conforme origem → 0 |
| [Perfil público do profissional](../inicio/perfil-publico-do-profissional.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Enviar avaliação | [Detalhe da solicitação](detalhe-da-solicitacao.md) | 5 |
| Avaliar depois | [Detalhe da solicitação](detalhe-da-solicitacao.md) | 4 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Detalhe da solicitação](detalhe-da-solicitacao.md) | 0 → 5 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Avaliar experiência · Solicitação encerrada · exemplo | Título: Avaliar atendimento; Textos: ATENDIMENTO ENCERRADO · Avalie sua experiência · Sua avaliação ajuda a representar a experiência de atendimento. Ela não avalia o resultado jurídico da causa. · AS · Dra. Ana Souza · OAB/SP 123456 · Avaliação geral · Como você avalia a experiência de atendimento? · Avaliação geral de 1 a 5 estrelas · Obrigatório · 1 a 5 estrelas · Clareza · As orientações e explicações foram claras? · Nota de clareza de 1 a 5 estrelas · Essa nota alimenta o indicador de clareza do perfil. · Tempo de resposta · Como você avalia o tempo de resposta durante o atendimento? · Nota de tempo de resposta de 1 a 5 estrelas · Essa nota alimenta o indicador de tempo de resposta do perfil. · Comentário · opcional · Até 600 caracteres. A regra de publicação/moderação do comentário será definida separadamente. · Importante · A avaliação deve refletir atendimento, comunicação e experiência de contato. Não use a nota para indicar promessa de êxito ou resultado jurídico. · Enviar avaliação · Avaliar depois · Ações/campos: overallRating / clarityRating / responseTimeRating / Conte como foi o atendimento, sem incluir dados pessoais ou informações sensíveis do seu caso. / Enviar avaliação / Avaliar depois |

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
- [cliente · Minhas solicitações](../../../05-jornadas/cliente/minhas-solicitacoes.md): Aceita · contato e encerramento (etapa 7/8; estado 0); Encerrada · avaliar (etapa 3/4; estado 0)

---
[Índice geral](../../../README.md)
