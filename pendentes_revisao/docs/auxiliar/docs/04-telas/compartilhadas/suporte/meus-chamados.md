> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Meus chamados

**ID:** `support_tickets`
**Área:** compartilhadas / suporte
**Rota funcional:** `/{perfil}/suporte/meus-chamados`

## 1. Finalidade e contexto
Tela de meus chamados. Textos de orientação apresentados: Acompanhe as solicitações enviadas para o suporte. · ← Suporte · SUP-001 · Em análise.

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
- `title_header`: title: Meus chamados; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Meus chamados; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_intro` — Acompanhe as solicitações enviadas para o suporte. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **button** `back` — ← Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=98.78, textAlign=left
          - **container** `ticket` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `id` — SUP-001 · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `status` — Em análise · backgroundColor=#e7f0fb, color=#173c6b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=15.95, borderTopLeftRadius=20.0, paddingTop=4.0, paddingRight=8.0, paddingBottom=4.0, paddingLeft=8.0, maxWidth=100%, textAlign=start
            - **text** `subject` — Solicitações e contatos · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `date` — Exemplo · 28/11/2026 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `expand` — Ver detalhes · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=110.5, textAlign=left
          - **container** `ticket_s0_2_0_0_0_0_1_4` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `id_s0_2_0_0_0_0_1_4_0_0` — SUP-002 · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `status_s0_2_0_0_0_0_1_4_0_1` — Respondido · backgroundColor=#e7f0fb, color=#173c6b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=15.95, borderTopLeftRadius=20.0, paddingTop=4.0, paddingRight=8.0, paddingBottom=4.0, paddingLeft=8.0, maxWidth=100%, textAlign=start
            - **text** `subject_s0_2_0_0_0_0_1_4_1` — Acesso e conta · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `date_s0_2_0_0_0_0_1_4_2` — Exemplo · 27/11/2026 · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `expand_s0_2_0_0_0_0_1_4_3` — Ver detalhes · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=110.5, textAlign=left
          - **button** `new` — Abrir novo chamado · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Configurações](../../cliente/configuracoes/configuracoes.md) | 0 → 1, 0 → 2, conforme origem → 0 |
| [Suporte](../../cliente/configuracoes/suporte.md) | conforme origem → 0 |
| [Central de suporte](../../advogado/configuracoes/central-de-suporte.md) | 0 → 1, conforme origem → 0 |
| [Protocolo SUP-1042](protocolo-sup-1042.md) | conforme origem → 0 |
| [Chamado enviado](chamado-enviado.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Ver detalhes | [Protocolo SUP-1042](protocolo-sup-1042.md) | 0 |
| Novo chamado | [Falar com o suporte](falar-com-o-suporte.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Protocolo SUP-1042](protocolo-sup-1042.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Meus chamados · Chamados de exemplo | Título: Meus chamados; Textos: Acompanhe as solicitações enviadas para o suporte. · ← Suporte · SUP-001 · Em análise · Solicitações e contatos · Exemplo · 28/11/2026 · Ver detalhes · SUP-002 · Respondido · Acesso e conta · Exemplo · 27/11/2026 · Abrir novo chamado · Ações/campos: ← Suporte / Ver detalhes / Abrir novo chamado |
| 1 | Meus chamados · Nenhum chamado | Título: Meus chamados; Textos: Acompanhe as solicitações enviadas para o suporte. · ← Suporte · Nenhum chamado encontrado · Quando você abrir um chamado, ele aparecerá aqui com o status e as atualizações. · Abrir novo chamado · Ações/campos: ← Suporte / Abrir novo chamado |
| 2 | Meus chamados · Chamado encerrado | Título: Meus chamados; Textos: Acompanhe as solicitações enviadas para o suporte. · ← Suporte · SUP-003 · Encerrado · Acesso e conta · Exemplo · 27/11/2026 · Ver detalhes · Abrir novo chamado · Ações/campos: ← Suporte / Ver detalhes / Abrir novo chamado |
| 3 | Meus chamados | Título: Meus chamados; Textos: ← Suporte · Acompanhe as solicitações enviadas para o suporte. · Nenhum chamado encontrado · Quando você abrir um chamado, ele aparecerá aqui com o status e as atualizações. · Abrir novo chamado · Ações/campos: ← Suporte / Abrir novo chamado |

### Estado 1 — Meus chamados · Nenhum chamado
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Meus chamados; layoutRegion: title
- `main_intro` text — Acompanhe as solicitações enviadas para o suporte.
- `back` button — ← Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=98.78, textAlign=left
- `empty_title` text — Nenhum chamado encontrado · role: heading
- `empty_text` text — Quando você abrir um chamado, ele aparecerá aqui com o status e as atualizações.
- `new` button — Abrir novo chamado · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 2 — Meus chamados · Chamado encerrado
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_2` title_header — title: Meus chamados; layoutRegion: title
- `main_intro` text — Acompanhe as solicitações enviadas para o suporte.
- `back` button — ← Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=98.78, textAlign=left
- `id` text — SUP-003
- `status` text — Encerrado
- `subject` text — Acesso e conta · role: heading
- `date` text — Exemplo · 27/11/2026
- `expand` button — Ver detalhes · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=110.5, textAlign=left
- `new` button — Abrir novo chamado · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 3 — Meus chamados
- `shared_header_grid_s3_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_3` title_header — title: Meus chamados; layoutRegion: title
- `suporte_s3_2_0_0_0_0_0_0_0` button — ← Suporte · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=61.67, textAlign=center, alignItems=center
- `text_s3_2_0_0_0_0_0_0_1_1` text — Acompanhe as solicitações enviadas para o suporte.
- `text_s3_2_0_0_0_0_0_0_2_0` text — Nenhum chamado encontrado
- `text_s3_2_0_0_0_0_0_0_2_1` text — Quando você abrir um chamado, ele aparecerá aqui com o status e as atualizações.
- `abrir_novo_chamado_s3_2_0_0_0_0_0_0_3_0` button — Abrir novo chamado · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, paddingTop=9.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Abrir chamado (etapa 5/6; estado 0); Meus chamados (etapa 3/3; estado 1)
- [cliente · Configurações](../../../05-jornadas/cliente/configuracoes.md): Abrir chamado (etapa 5/6; estado 0); Chamados · vazio (etapa 2/2; estado 1); Chamado encerrado (etapa 2/2; estado 2)

---
[Índice geral](../../../README.md)
