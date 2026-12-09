> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Home Estudante

**ID:** `student_home`
**Área:** estudante / inicio
**Rota funcional:** `/{perfil}/estudante/home`

## 1. Finalidade e contexto
Tela de home estudante. Textos de orientação apresentados: Sem plano · Área Estudante · Conheça o catálogo e os módulos antes de contratar. · Conhecer Plano Estudante.

## 2. Acesso e sinais de contexto
Sessão Cliente ou Advogado. Macroitem só aparece com Plano Estudante ativo. Variantes sem plano/pagamento pendente são telas de orientação/contratação, sem liberar conteúdo.

## 3. Composição visual e componentes

**H3-C/H3-A — perfil de origem:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Home Estudante; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: {"all":[{"ref":"state.id","in":[0,1,3]},{"ref":"local.menuOpen"}]}.
- `menu_drawer`: layoutRegion: overlay; condição: {"all":[{"ref":"state.id","in":[2]},{"ref":"local.menuOpen"}]}.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `home` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_header` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Home Estudante; layoutRegion: title
  - **scroll** `main_0` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible · visível se `state.id`
    - **stack** `main_0_0_0_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `main_0_0_0_0_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main_0_0_0_0_0_1` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **container** `main_0_0_0_0_0_1_0` · role: region · color=#ffffff, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_0_0_0_0_0_1_0_0` — Sem plano · backgroundColor=#ffffff1f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=14.5, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=9.0, paddingBottom=4.0, paddingLeft=9.0, marginBottom=9.0, maxWidth=100%, width=81.06, textAlign=start
            - **text** `main_0_0_0_0_0_1_0_1` — Área Estudante · role: heading · color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `main_0_0_0_0_0_1_0_2` — Conheça o catálogo e os módulos antes de contratar. · color=#dbeafe, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `main_0_0_0_0_0_1_0_3` — Conhecer Plano Estudante · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `main_0_0_0_0_0_1_1` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_0_0_0_0_0_1_1_0` — Seu ambiente de estudos · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **grid** `main_0_0_0_0_0_1_1_1` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":157.0},{"size":"flex","value":157.0}], rows=["auto","auto"]
              - **button** `main_0_0_0_0_0_1_1_1_0` — Catálogo de cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_0_0_0_0_0_1_1_1_1` — Meus cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_0_0_0_0_0_1_1_1_2` — Dados acadêmicos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_0_0_0_0_0_1_1_1_3` — Minha assinatura · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
          - **container** `main_0_0_0_0_0_1_2` · backgroundColor=#f5f9ff, color=#365477, fontSize=12.0, fontWeight=400, lineHeight=18.0, borderTopLeftRadius=10.0, borderTopColor=#c9d9ef, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_0_0_0_0_0_1_2_0` — O conteúdo dos cursos é acessado na plataforma The Members. · maxWidth=100%
  - **scroll** `main_1` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible · visível se `state.id`
    - **stack** `main_1_0_0_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `main_1_0_0_0_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main_1_0_0_0_0_1` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **container** `main_1_0_0_0_0_1_0` · role: region · color=#ffffff, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_1_0_0_0_0_1_0_0` — Pagamento pendente · backgroundColor=#ffffff1f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=14.5, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=9.0, paddingBottom=4.0, paddingLeft=9.0, marginBottom=9.0, maxWidth=100%, width=146.52, textAlign=start
            - **text** `main_1_0_0_0_0_1_0_1` — Área Estudante · role: heading · color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `main_1_0_0_0_0_1_0_2` — Aguarde a confirmação do pagamento. O catálogo permanece disponível. · color=#dbeafe, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `main_1_0_0_0_0_1_0_3` — Conhecer Plano Estudante · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `main_1_0_0_0_0_1_1` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_1_0_0_0_0_1_1_0` — Seu ambiente de estudos · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **grid** `main_1_0_0_0_0_1_1_1` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":157.0},{"size":"flex","value":157.0}], rows=["auto","auto"]
              - **button** `main_1_0_0_0_0_1_1_1_0` — Catálogo de cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_1_0_0_0_0_1_1_1_1` — Meus cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_1_0_0_0_0_1_1_1_2` — Dados acadêmicos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_1_0_0_0_0_1_1_1_3` — Minha assinatura · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
          - **container** `main_1_0_0_0_0_1_2` · backgroundColor=#f5f9ff, color=#365477, fontSize=12.0, fontWeight=400, lineHeight=18.0, borderTopLeftRadius=10.0, borderTopColor=#c9d9ef, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_1_0_0_0_0_1_2_0` — O conteúdo dos cursos é acessado na plataforma The Members. · maxWidth=100%
  - **scroll** `main_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible · visível se `state.id`
    - **stack** `main_2_0_0_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `main_2_0_0_0_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main_2_0_0_0_0_1` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **container** `main_2_0_0_0_0_1_0` · role: region · color=#ffffff, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_2_0_0_0_0_1_0_0` — Plano ativo · backgroundColor=#ffffff1f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=14.5, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=9.0, paddingBottom=4.0, paddingLeft=9.0, marginBottom=9.0, maxWidth=100%, width=89.62, textAlign=start
            - **text** `main_2_0_0_0_0_1_0_1` — Área Estudante · role: heading · color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `main_2_0_0_0_0_1_0_2` — Acesse os cursos autorizados pelo seu plano. · color=#dbeafe, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `main_2_0_0_0_0_1_0_3` — Meus cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `main_2_0_0_0_0_1_1` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_2_0_0_0_0_1_1_0` — Seu ambiente de estudos · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **grid** `main_2_0_0_0_0_1_1_1` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":157.0},{"size":"flex","value":157.0}], rows=["auto","auto"]
              - **button** `main_2_0_0_0_0_1_1_1_0` — Catálogo de cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_2_0_0_0_0_1_1_1_1` — Meus cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_2_0_0_0_0_1_1_1_2` — Dados acadêmicos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_2_0_0_0_0_1_1_1_3` — Minha assinatura · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
          - **container** `main_2_0_0_0_0_1_2` · backgroundColor=#f5f9ff, color=#365477, fontSize=12.0, fontWeight=400, lineHeight=18.0, borderTopLeftRadius=10.0, borderTopColor=#c9d9ef, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_2_0_0_0_0_1_2_0` — O conteúdo dos cursos é acessado na plataforma The Members. · maxWidth=100%
  - **scroll** `main_3` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible · visível se `state.id`
    - **stack** `main_3_0_0_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `main_3_0_0_0_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main_3_0_0_0_0_1` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **container** `main_3_0_0_0_0_1_0` · role: region · color=#ffffff, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_3_0_0_0_0_1_0_0` — Plano vencido · backgroundColor=#ffffff1f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=14.5, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=9.0, paddingBottom=4.0, paddingLeft=9.0, marginBottom=9.0, maxWidth=100%, width=106.55, textAlign=start
            - **text** `main_3_0_0_0_0_1_0_1` — Área Estudante · role: heading · color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `main_3_0_0_0_0_1_0_2` — Consulte o catálogo e regularize sua assinatura para recuperar os acessos autorizados. · color=#dbeafe, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `main_3_0_0_0_0_1_0_3` — Conhecer Plano Estudante · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `main_3_0_0_0_0_1_1` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_3_0_0_0_0_1_1_0` — Seu ambiente de estudos · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **grid** `main_3_0_0_0_0_1_1_1` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":157.0},{"size":"flex","value":157.0}], rows=["auto","auto"]
              - **button** `main_3_0_0_0_0_1_1_1_0` — Catálogo de cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_3_0_0_0_0_1_1_1_1` — Meus cursos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_3_0_0_0_0_1_1_1_2` — Dados acadêmicos · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **button** `main_3_0_0_0_0_1_1_1_3` — Minha assinatura · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left
          - **container** `main_3_0_0_0_0_1_2` · backgroundColor=#f5f9ff, color=#365477, fontSize=12.0, fontWeight=400, lineHeight=18.0, borderTopLeftRadius=10.0, borderTopColor=#c9d9ef, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `main_3_0_0_0_0_1_2_0` — O conteúdo dos cursos é acessado na plataforma The Members. · maxWidth=100%
  - **menu_drawer** `menu_0` · layoutRegion: overlay · visível se {"all":[{"ref":"state.id","in":[0,1,3]},{"ref":"local.menuOpen"}]}
  - **menu_drawer** `menu_1` · layoutRegion: overlay · visível se {"all":[{"ref":"state.id","in":[2]},{"ref":"local.menuOpen"}]}

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Home Cliente](../../cliente/inicio/home-cliente.md) | 4 → 2 |
| [Escritório](../../escritorio/inicio/home-escritorio.md) | 2 → 2 |
| [Planos e benefícios](../../compartilhadas/planos/planos-e-beneficios.md) | 95 → 2 |
| [Contratação concluída](../assinatura/contratacao-concluida.md) | 0 → 2, conforme origem → 2 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Catálogo | [Catálogo de cursos](../cursos/catalogo-de-cursos.md) | 0/1 |
| Meus cursos | [Meus cursos](../cursos/meus-cursos.md) | 0/2 |
| Dados acadêmicos | [Dados acadêmicos](../dados/dados-academicos.md) | 0 |
| Minha assinatura | [Minha assinatura](../assinatura/minha-assinatura.md) | contexto do plano |
| Plano Estudante | [Planos Estudante](../assinatura/planos-estudante.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [O que você quer descobrir?](../../ia-juridica/pesquisa/nova-pesquisa.md) | 2 → 0 |
| [Catálogo de cursos](../cursos/catalogo-de-cursos.md) | 2 → 1 |
| [Minha assinatura](../assinatura/minha-assinatura.md) | 2 → 2, 3 → 3 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Sem plano | Título: Home Estudante; Textos: Sem plano · Área Estudante · Conheça o catálogo e os módulos antes de contratar. · Conhecer Plano Estudante · Seu ambiente de estudos · Catálogo de cursos · Meus cursos · Dados acadêmicos · Minha assinatura · O conteúdo dos cursos é acessado na plataforma The Members. · Pagamento pendente · Aguarde a confirmação do pagamento. O catálogo permanece disponível. · Plano ativo · Acesse os cursos autorizados pelo seu plano. · Plano vencido · Consulte o catálogo e regularize sua assinatura para recuperar os acessos autorizados. · Ações/campos: Conhecer Plano Estudante / Catálogo de cursos / Meus cursos / Dados acadêmicos / Minha assinatura |
| 1 | Pagamento pendente | Título: Home Estudante; Textos: Sem plano · Área Estudante · Conheça o catálogo e os módulos antes de contratar. · Conhecer Plano Estudante · Seu ambiente de estudos · Catálogo de cursos · Meus cursos · Dados acadêmicos · Minha assinatura · O conteúdo dos cursos é acessado na plataforma The Members. · Pagamento pendente · Aguarde a confirmação do pagamento. O catálogo permanece disponível. · Plano ativo · Acesse os cursos autorizados pelo seu plano. · Plano vencido · Consulte o catálogo e regularize sua assinatura para recuperar os acessos autorizados. · Ações/campos: Conhecer Plano Estudante / Catálogo de cursos / Meus cursos / Dados acadêmicos / Minha assinatura |
| 2 | Plano ativo | Título: Home Estudante; Textos: Sem plano · Área Estudante · Conheça o catálogo e os módulos antes de contratar. · Conhecer Plano Estudante · Seu ambiente de estudos · Catálogo de cursos · Meus cursos · Dados acadêmicos · Minha assinatura · O conteúdo dos cursos é acessado na plataforma The Members. · Pagamento pendente · Aguarde a confirmação do pagamento. O catálogo permanece disponível. · Plano ativo · Acesse os cursos autorizados pelo seu plano. · Plano vencido · Consulte o catálogo e regularize sua assinatura para recuperar os acessos autorizados. · Ações/campos: Conhecer Plano Estudante / Catálogo de cursos / Meus cursos / Dados acadêmicos / Minha assinatura |
| 3 | Plano vencido | Título: Home Estudante; Textos: Sem plano · Área Estudante · Conheça o catálogo e os módulos antes de contratar. · Conhecer Plano Estudante · Seu ambiente de estudos · Catálogo de cursos · Meus cursos · Dados acadêmicos · Minha assinatura · O conteúdo dos cursos é acessado na plataforma The Members. · Pagamento pendente · Aguarde a confirmação do pagamento. O catálogo permanece disponível. · Plano ativo · Acesse os cursos autorizados pelo seu plano. · Plano vencido · Consulte o catálogo e regularize sua assinatura para recuperar os acessos autorizados. · Ações/campos: Conhecer Plano Estudante / Catálogo de cursos / Meus cursos / Dados acadêmicos / Minha assinatura |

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
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): Menu com áreas ativas (etapa 3/4; estado 2)
- [advogado · Planos](../../../05-jornadas/advogado/planos.md): Estudante · validação (etapa 4/4; estado 2)
- [advogado · Área Estudante](../../../05-jornadas/advogado/area-estudante.md): Início Estudante (etapa 1/4; estado 2); Minha assinatura (etapa 1/3; estado 2); Contratar sem plano (etapa 7/7; estado 2); Plano vencido (etapa 1/4; estado 3)
- [cliente · Início](../../../05-jornadas/cliente/inicio.md): Com Plano Estudante (etapa 2/2; estado 2)
- [cliente · Área Estudante](../../../05-jornadas/cliente/area-estudante.md): Início Estudante (etapa 1/4; estado 2); Minha assinatura (etapa 1/3; estado 2); Contratar sem plano (etapa 7/7; estado 2); Plano vencido (etapa 1/4; estado 3)

---
[Índice geral](../../../README.md)
