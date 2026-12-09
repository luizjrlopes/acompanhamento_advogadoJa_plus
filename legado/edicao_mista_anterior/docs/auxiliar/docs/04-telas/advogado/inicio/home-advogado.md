# Home Advogado — V1

**ID:** `lawyer_home` · **Rota de referência:** `/advogado/home` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.

- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.
- **DEC-NAV-002**: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Cliente inicial → Home Cliente; Advogado inicial → Home Advogado. A área corrente é independente do perfil inicial.
- **DEC-NAV-003**: O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo. Menu representa todos os acessos autorizados; header representa a tela corrente. Estudante não aparece no onboarding de Cliente/Advogado. Preservar cores, fundos, marca, ícones e componentes visuais existentes.

## Critérios de aceite

- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.
- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.
- Navegar pelas três áreas, mantendo a mesma conta e Home inicial; conferir a mudança do subtítulo.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Home Advogado

**ID:** `lawyer_home`
**Área:** advogado / inicio
**Rota funcional:** `/advogado/home`

## 1. Finalidade e contexto
Tela de home advogado. Textos de orientação apresentados: Novas solicitações · Olá, Dr. Profissional · Analise os novos pedidos de contato que aguardam sua resposta. · Alternar status online.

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
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header; condição: `state.id`.
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header; condição: `state.id`.
- `title_header`: title: Início; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: {"all":[{"ref":"state.id","in":[0,3]},{"ref":"local.menuOpen"}]}.
- `menu_drawer`: layoutRegion: overlay; condição: {"all":[{"ref":"state.id","in":[1]},{"ref":"local.menuOpen"}]}.
- `menu_drawer`: layoutRegion: overlay; condição: {"all":[{"ref":"state.id","in":[2]},{"ref":"local.menuOpen"}]}.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `home` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_header_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header · visível se `state.id`
  - **header** `shared_header_header_1` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header · visível se `state.id`
  - **title_header** `shared_title_0` · title: Início; layoutRegion: title
  - **scroll** `main_0` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible · visível se `state.id`
    - **container** `main_0_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **grid** `main_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":340.0}], rows=["auto","auto","auto"]
        - **container** `main_0_0_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=2.0, paddingRight=2.0, paddingBottom=4.0, paddingLeft=2.0, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_0_0_0_0_0_0` — Novas solicitações · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=900, lineHeight=normal, marginBottom=6.0, maxWidth=100%, textAlign=start
          - **text** `main_0_0_0_0_0_1` — Olá, Dr. Profissional · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=700, lineHeight=27.6, maxWidth=100%, textAlign=start
          - **text** `main_0_0_0_0_0_2` — Analise os novos pedidos de contato que aguardam sua resposta. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=21.0, marginTop=8.0, maxWidth=100%, textAlign=start
        - **button** `main_0_0_0_1` — Alternar status online · accessibleName: Alternar status online · backgroundColor=#f1fbf6, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#a8dfc8, gap=12.0, paddingTop=14.0, paddingRight=15.0, paddingBottom=14.0, paddingLeft=15.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":9.0},{"size":"flex","value":237.0},{"size":"fixed","value":38.0}], rows=["auto"]
          - **text** `main_0_0_0_1_1_0` — Online · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
          - **text** `main_0_0_0_1_1_1` — Recebendo novas solicitações · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
          - **stack** `main_0_0_0_1_2` · backgroundColor=#22c55e, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, maxWidth=100%, textAlign=left, position=relative
        - **grid** `main_0_0_0_2` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":340.0}], rows=["auto","auto"]
          - **text** `main_0_0_0_2_0_0_0` — Novas solicitações · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_0_0_0_2_0_0_1` — 3 aguardando análise · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
          - **grid** `main_0_0_0_2_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":340.0}], rows=["auto","auto","auto"]
            - **button** `main_0_0_0_2_1_0` — Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, minHeight=193.39, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **text** `main_0_0_0_2_1_0_0_0` — Prioritário · backgroundColor=#fff7e8, color=#8a5a08, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=99.0, paddingTop=3.0, paddingRight=9.0, paddingBottom=3.0, paddingLeft=9.0, minHeight=24.0, maxWidth=100%, textAlign=left, alignItems=center
              - **text** `main_0_0_0_2_1_0_0_1` — há 8 min · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_0_1` — Direito do Consumidor · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, marginTop=12.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_0_2` — Contato prioritário · São Paulo/SP · Online · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=5.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_0_3` — Problema com cobrança indevida e tentativa de cancelamento sem solução. · color=#344054, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=11.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_0_4_0` — Ver solicitação · maxWidth=100%
              - **text** `main_0_0_0_2_1_0_4_1` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=20.0, fontWeight=900, lineHeight=20.0, maxWidth=100%, textAlign=left
            - **button** `main_0_0_0_2_1_1` — Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · Ver solicitação · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, minHeight=193.39, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **text** `main_0_0_0_2_1_1_0_0` — Nova · backgroundColor=#fff7e8, color=#8a5a08, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=99.0, paddingTop=3.0, paddingRight=9.0, paddingBottom=3.0, paddingLeft=9.0, minHeight=24.0, maxWidth=100%, textAlign=left, alignItems=center
              - **text** `main_0_0_0_2_1_1_0_1` — há 24 min · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_1_1` — Direito de Família · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, marginTop=12.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_1_2` — Consultoria · Campinas/SP · Online · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=5.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_1_3` — Orientação inicial sobre guarda e regulamentação de convivência. · color=#344054, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=11.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_1_4_0` — Ver solicitação · maxWidth=100%
              - **text** `main_0_0_0_2_1_1_4_1` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=20.0, fontWeight=900, lineHeight=20.0, maxWidth=100%, textAlign=left
            - **button** `main_0_0_0_2_1_2` — Nova · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Ver solicitação · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, minHeight=193.39, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **text** `main_0_0_0_2_1_2_0_0` — Nova · backgroundColor=#fff7e8, color=#8a5a08, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=99.0, paddingTop=3.0, paddingRight=9.0, paddingBottom=3.0, paddingLeft=9.0, minHeight=24.0, maxWidth=100%, textAlign=left, alignItems=center
              - **text** `main_0_0_0_2_1_2_0_1` — há 41 min · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_2_1` — Direito Trabalhista · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, marginTop=12.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_2_2` — Consultoria · São Paulo/SP · Presencial · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=5.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_2_3` — Dúvidas sobre verbas rescisórias após desligamento da empresa. · color=#344054, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=11.0, maxWidth=100%, textAlign=left
              - **text** `main_0_0_0_2_1_2_4_0` — Ver solicitação · maxWidth=100%
              - **text** `main_0_0_0_2_1_2_4_1` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=20.0, fontWeight=900, lineHeight=20.0, maxWidth=100%, textAlign=left
  - **scroll** `main_1` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible · visível se `state.id`
    - **container** `main_1_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **grid** `main_1_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":340.0}], rows=["auto","auto","auto"]
        - **container** `main_1_0_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=2.0, paddingRight=2.0, paddingBottom=4.0, paddingLeft=2.0, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_1_0_0_0_0_0` — Novas solicitações · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=900, lineHeight=normal, marginBottom=6.0, maxWidth=100%, textAlign=start
          - **text** `main_1_0_0_0_0_1` — Olá, Dr. Profissional · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=700, lineHeight=27.6, maxWidth=100%, textAlign=start
          - **text** `main_1_0_0_0_0_2` — Analise os novos pedidos de contato que aguardam sua resposta. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=21.0, marginTop=8.0, maxWidth=100%, textAlign=start
        - **button** `main_1_0_0_1` — Alternar status online · accessibleName: Alternar status online · backgroundColor=#f3f4f6, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#cbd5e1, gap=12.0, paddingTop=14.0, paddingRight=15.0, paddingBottom=14.0, paddingLeft=15.0, minHeight=65, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":9.0},{"size":"flex","value":237.0},{"size":"fixed","value":38.0}], rows=["auto"]
          - **text** `main_1_0_0_1_1_0` — Offline · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
          - **text** `main_1_0_0_1_1_1` — Pausado para novas solicitações · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
          - **stack** `main_1_0_0_1_2` · backgroundColor=#94a3b8, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, maxWidth=100%, textAlign=left, position=relative
        - **grid** `main_1_0_0_2` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":340.0}], rows=["auto","auto"]
          - **text** `main_1_0_0_2_0_0_0` — Novas solicitações · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_1_0_0_2_0_0_1` — 3 aguardando análise · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
          - **grid** `main_1_0_0_2_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":340.0}], rows=["auto","auto","auto"]
            - **button** `main_1_0_0_2_1_0` — Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, minHeight=193.39, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **text** `main_1_0_0_2_1_0_0_0` — Prioritário · backgroundColor=#fff7e8, color=#8a5a08, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=99.0, paddingTop=3.0, paddingRight=9.0, paddingBottom=3.0, paddingLeft=9.0, minHeight=24.0, maxWidth=100%, textAlign=left, alignItems=center
              - **text** `main_1_0_0_2_1_0_0_1` — há 8 min · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_0_1` — Direito do Consumidor · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, marginTop=12.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_0_2` — Contato prioritário · São Paulo/SP · Online · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=5.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_0_3` — Problema com cobrança indevida e tentativa de cancelamento sem solução. · color=#344054, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=11.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_0_4_0` — Ver solicitação · maxWidth=100%
              - **text** `main_1_0_0_2_1_0_4_1` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=20.0, fontWeight=900, lineHeight=20.0, maxWidth=100%, textAlign=left
            - **button** `main_1_0_0_2_1_1` — Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · Ver solicitação · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, minHeight=193.39, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **text** `main_1_0_0_2_1_1_0_0` — Nova · backgroundColor=#fff7e8, color=#8a5a08, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=99.0, paddingTop=3.0, paddingRight=9.0, paddingBottom=3.0, paddingLeft=9.0, minHeight=24.0, maxWidth=100%, textAlign=left, alignItems=center
              - **text** `main_1_0_0_2_1_1_0_1` — há 24 min · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_1_1` — Direito de Família · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, marginTop=12.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_1_2` — Consultoria · Campinas/SP · Online · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=5.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_1_3` — Orientação inicial sobre guarda e regulamentação de convivência. · color=#344054, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=11.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_1_4_0` — Ver solicitação · maxWidth=100%
              - **text** `main_1_0_0_2_1_1_4_1` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=20.0, fontWeight=900, lineHeight=20.0, maxWidth=100%, textAlign=left
            - **button** `main_1_0_0_2_1_2` — Nova · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Ver solicitação · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, minHeight=193.39, height=auto, maxWidth=100%, width=100%, textAlign=left
              - **text** `main_1_0_0_2_1_2_0_0` — Nova · backgroundColor=#fff7e8, color=#8a5a08, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=99.0, paddingTop=3.0, paddingRight=9.0, paddingBottom=3.0, paddingLeft=9.0, minHeight=24.0, maxWidth=100%, textAlign=left, alignItems=center
              - **text** `main_1_0_0_2_1_2_0_1` — há 41 min · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_2_1` — Direito Trabalhista · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, marginTop=12.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_2_2` — Consultoria · São Paulo/SP · Presencial · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=5.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_2_3` — Dúvidas sobre verbas rescisórias após desligamento da empresa. · color=#344054, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=11.0, maxWidth=100%, textAlign=left
              - **text** `main_1_0_0_2_1_2_4_0` — Ver solicitação · maxWidth=100%
              - **text** `main_1_0_0_2_1_2_4_1` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=20.0, fontWeight=900, lineHeight=20.0, maxWidth=100%, textAlign=left
  - **scroll** `main_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible · visível se `state.id`
    - **container** `main_2_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **grid** `main_2_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":340.0}], rows=["auto"]
        - **container** `main_2_0_0_0_0` · role: region · backgroundColor=#fffaf0, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#e2c27b, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_2_0_0_0_0_0` — Habilitação profissional · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=900, lineHeight=normal, marginBottom=6.0, maxWidth=100%, textAlign=start
          - **text** `main_2_0_0_0_0_1` — Valide sua OAB para começar a atuar · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=700, lineHeight=27.6, maxWidth=100%, textAlign=start
          - **text** `main_2_0_0_0_0_2` — Seu perfil já pode ser configurado, mas o recebimento e o aceite de solicitações ficam bloqueados até a validação da OAB. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=21.0, marginTop=8.0, maxWidth=100%, textAlign=start
          - **button** `main_2_0_0_0_0_3` — Validar OAB · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, marginTop=16.0, minHeight=46, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `menu_0` · layoutRegion: overlay · visível se {"all":[{"ref":"state.id","in":[0,3]},{"ref":"local.menuOpen"}]}
  - **menu_drawer** `menu_1` · layoutRegion: overlay · visível se {"all":[{"ref":"state.id","in":[1]},{"ref":"local.menuOpen"}]}
  - **menu_drawer** `menu_2` · layoutRegion: overlay · visível se {"all":[{"ref":"state.id","in":[2]},{"ref":"local.menuOpen"}]}

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Preferências salvas](../disponibilidade/preferencias-salvas.md) | conforme origem → 0 |
| [Encerrar sessão](../../compartilhadas/conta/confirmar-saida.md) | conforme origem → 0/1/2 |
| [Disponibilidade](../disponibilidade/disponibilidade.md) | 0 → 0, 0 → 1 |
| [Login](../../auth/acesso/login.md) | conforme origem → 0, conforme origem → 2 |
| [Nenhum atendimento](../atendimentos/nenhum-atendimento.md) | 0 → 0, conforme origem → 0 |
| [OAB validada](../validacao-oab/oab-validada.md) | 0 → 0, conforme origem → 0 |
| [Em análise](../validacao-oab/em-analise.md) | conforme origem → 2 |
| [Convite recusado](../../escritorio/vinculo/convite-recusado.md) | conforme origem → 0 |
| [Recusa registrada](../atendimentos/recusa-registrada.md) | conforme origem → 0 |
| [Recusadas](../atendimentos/recusadas.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Validar OAB | [Validação da OAB](../validacao-oab/validacao-da-oab.md) | 0 |
| Ver solicitação | [Análise da solicitação](../atendimentos/analise-da-solicitacao.md) | 0 |
| Online/Offline | [Home Advogado](home-advogado.md) | 0/1 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Análise da solicitação](../atendimentos/analise-da-solicitacao.md) | 0 → 0 |
| [Disponibilidade](../disponibilidade/disponibilidade.md) | 0 → 0, 1 → 0, 2 → 0 |
| [Validação da OAB](../validacao-oab/validacao-da-oab.md) | 2 → 0 |
| [Notificações](../../compartilhadas/conta/notificacoes.md) | 3 → 1 |
| [Escritório](../../escritorio/inicio/home-escritorio.md) | 0 → 2 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | OAB validada · Online | Título: Início; Textos: Novas solicitações · Olá, Dr. Profissional · Analise os novos pedidos de contato que aguardam sua resposta. · Alternar status online · Online · Recebendo novas solicitações · 3 aguardando análise · Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Offline · Pausado para novas solicitações · Habilitação profissional · Valide sua OAB para começar a atuar · Seu perfil já pode ser configurado, mas o recebimento e o aceite de solicitações ficam bloqueados até a validação da OAB. · Validar OAB · Ações/campos: Alternar status online / Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · › / Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · Ver solicitação · › / Nova · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Ver solicitação · › / Validar OAB |
| 1 | OAB validada · Offline | Título: Início; Textos: Novas solicitações · Olá, Dr. Profissional · Analise os novos pedidos de contato que aguardam sua resposta. · Alternar status online · Online · Recebendo novas solicitações · 3 aguardando análise · Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Offline · Pausado para novas solicitações · Habilitação profissional · Valide sua OAB para começar a atuar · Seu perfil já pode ser configurado, mas o recebimento e o aceite de solicitações ficam bloqueados até a validação da OAB. · Validar OAB · Ações/campos: Alternar status online / Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · › / Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · Ver solicitação · › / Nova · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Ver solicitação · › / Validar OAB |
| 2 | OAB pendente · Acesso restrito | Título: Início; Textos: Novas solicitações · Olá, Dr. Profissional · Analise os novos pedidos de contato que aguardam sua resposta. · Alternar status online · Online · Recebendo novas solicitações · 3 aguardando análise · Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Offline · Pausado para novas solicitações · Habilitação profissional · Valide sua OAB para começar a atuar · Seu perfil já pode ser configurado, mas o recebimento e o aceite de solicitações ficam bloqueados até a validação da OAB. · Validar OAB · Ações/campos: Alternar status online / Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · › / Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · Ver solicitação · › / Nova · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Ver solicitação · › / Validar OAB |
| 3 | Sem notificações não lidas | Título: Início; Textos: Novas solicitações · Olá, Dr. Profissional · Analise os novos pedidos de contato que aguardam sua resposta. · Alternar status online · Online · Recebendo novas solicitações · 3 aguardando análise · Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Offline · Pausado para novas solicitações · Habilitação profissional · Valide sua OAB para começar a atuar · Seu perfil já pode ser configurado, mas o recebimento e o aceite de solicitações ficam bloqueados até a validação da OAB. · Validar OAB · Ações/campos: Alternar status online / Prioritário · há 8 min · Direito do Consumidor · Contato prioritário · São Paulo/SP · Online · Problema com cobrança indevida e tentativa de cancelamento sem solução. · Ver solicitação · › / Nova · há 24 min · Direito de Família · Consultoria · Campinas/SP · Online · Orientação inicial sobre guarda e regulamentação de convivência. · Ver solicitação · › / Nova · há 41 min · Direito Trabalhista · Consultoria · São Paulo/SP · Presencial · Dúvidas sobre verbas rescisórias após desligamento da empresa. · Ver solicitação · › / Validar OAB |

## 8. Feedback e comportamento responsivo
Aplicar o padrão de estados transitórios do documento de componentes. Não apresentar sucesso antes da confirmação da ação. Em erro, preservar os dados editados quando seguro; em restrição, manter explicação e retorno. A área principal deve rolar sem encobrir ações; em mobile, manter os controles em largura adequada.

## 9. Critérios de aceite
- [ ] Título, header e menu respeitam o contexto e a composição descrita.
- [ ] Ordem dos elementos, labels, campos e estados correspondem às variações documentadas.
- [ ] Ações de saída abrem a tela correta com o estado e entidade selecionados.
- [ ] Cancelar/voltar preserva o contexto sem registrar sucesso indevido.
- [ ] Restrições de perfil e assinatura respeitam as regras de acesso.
- [ ] Campos e elementos interativos têm rótulo acessível e feedback claro.
- [ ] OAB pendente não mostra Atendimentos nem controle Online/Offline; OAB validada permite alternar disponibilidade.

## 10. Jornadas relacionadas
- [advogado · Atendimentos](../../../05-jornadas/advogado/atendimentos.md): Lista vazia (etapa 2/2; estado 0)
- [advogado · Disponibilidade](../../../05-jornadas/advogado/disponibilidade.md): Online / Offline (etapa 1/5; estado 0); Online / Offline (etapa 3/5; estado 1); Online / Offline (etapa 5/5; estado 0); Sem OAB validada (etapa 1/3; estado 2)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): OAB validada · Online (etapa 1/6; estado 0); Recusar solicitação (etapa 1/5; estado 0); OAB validada · Offline (etapa 1/3; estado 1); OAB validada · Offline (etapa 3/3; estado 0); OAB pendente (etapa 1/3; estado 2); Sem notificações (etapa 1/2; estado 3); Menu com áreas ativas (etapa 1/4; estado 0)
- [advogado · Validar OAB](../../../05-jornadas/advogado/validar-oab.md): Enviar e validar (etapa 1/5; estado 2); Enviar e validar (etapa 5/5; estado 0); Correção necessária (etapa 1/6; estado 2)
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Entrar como advogado · OAB validada (etapa 2/2; estado 0); Entrar como advogado · OAB pendente (etapa 2/2; estado 2)

---
[Índice geral](../../../README.md)
