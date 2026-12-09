> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Dados do escritório

**ID:** `office_data`
**Área:** escritorio / dados
**Rota funcional:** `/advogado/escritorio/dados/dados-do-escritorio`

## 1. Finalidade e contexto
Tela de dados do escritório. Textos de orientação apresentados: Escritório vinculado · Ativo · Área de estudo da gestão do escritório. Os dados abaixo são ilustrativos e não representam uma conta real. · 👥.

## 2. Acesso e sinais de contexto
Sessão Advogado. Área Escritório com vínculo ativo; estado sem vínculo/convite pode ser exibido no fluxo de aquisição quando desenhado. Permissões de gestão por papel interno ainda não definidas.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header.
- `title_header`: title: Dados do escritório; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Dados do escritório; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginTop=12.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0` — Escritório vinculado · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_1` — Ativo · backgroundColor=#e8f1ff, color=#244c7e, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=5.0, paddingRight=10.0, paddingBottom=5.0, paddingLeft=10.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1` — Área de estudo da gestão do escritório. Os dados abaixo são ilustrativos e não representam uma conta real. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.6, marginTop=12.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **grid** `grid_s0_2_0_0_0_0_2` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":306.0}], rows=["auto","auto"]
              - **button** `equipe_juridica_integrantes_e_vincu_s0_2_0_0_0_0_2_0` — 👥 · Equipe jurídica · Integrantes e vínculos · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=13.0, paddingRight=13.0, paddingBottom=13.0, paddingLeft=13.0, minHeight=88, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center
              - **text** `text_s0_2_0_0_0_0_2_0_0` — 👥 · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=400, lineHeight=normal, height=29, maxWidth=100%, width=29.95, textAlign=left
              - **text** `text_s0_2_0_0_0_0_2_0_1_0` — Equipe jurídica · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
              - **text** `text_s0_2_0_0_0_0_2_0_1_1` — Integrantes e vínculos · color=#65758b, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=15.95, marginTop=4.0, maxWidth=100%, width=100%, textAlign=left
              - **button** `distribuicao_solicitacoes_internas_s0_2_0_0_0_0_2_1` — ⇄ · Distribuição · Solicitações internas · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=13.0, paddingRight=13.0, paddingBottom=13.0, paddingLeft=13.0, minHeight=88, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center
              - **text** `text_s0_2_0_0_0_0_2_1_0` — ⇄ · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=400, lineHeight=normal, height=29, maxWidth=100%, width=20.11, textAlign=left
              - **text** `text_s0_2_0_0_0_0_2_1_1_0` — Distribuição · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
              - **text** `text_s0_2_0_0_0_0_2_1_1_1` — Solicitações internas · color=#65758b, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=15.95, marginTop=4.0, maxWidth=100%, width=100%, textAlign=left
          - **container** `container_s0_2_0_0_0_1` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginTop=12.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_1_0` — Seções do escritório · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=17.0, fontWeight=700, lineHeight=normal, marginBottom=9.0, maxWidth=100%, textAlign=start
            - **button** `visao_geral_s0_2_0_0_0_1_1_0` — Visão geral · backgroundColor=#f2f6fc, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#cbdcf0, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=78.08, textAlign=center
            - **button** `equipe_s0_2_0_0_0_1_1_1` — Equipe · backgroundColor=#f2f6fc, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#cbdcf0, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=55.67, textAlign=center
            - **button** `convites_s0_2_0_0_0_1_1_2` — Convites · backgroundColor=#f2f6fc, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#cbdcf0, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=65.53, textAlign=center
            - **button** `distribuicao_s0_2_0_0_0_1_1_3` — Distribuição · backgroundColor=#f2f6fc, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#cbdcf0, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=82, textAlign=center
            - **button** `dados_do_escritorio_s0_2_0_0_0_1_1_4` — Dados do escritório · backgroundColor=#dbeafe, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#95b4df, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=127.17, textAlign=center
            - **container** `container_s0_2_0_0_0_1_2` · backgroundColor=#f8fbff, color=#546a83, fontSize=12.0, fontWeight=400, lineHeight=18.6, borderTopLeftRadius=12.0, borderTopColor=#afc3df, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_1_2_0` — Dados de cadastro e gestão organizacional do escritório. · maxWidth=100%
          - **button** `voltar_a_home_do_advogado_s0_2_0_0_0_2_0` — Voltar à Home do advogado · backgroundColor=#ffffff, color=#173c6b, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#bbd0e8, paddingTop=9.0, paddingRight=13.0, paddingBottom=9.0, paddingLeft=13.0, minHeight=40, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Editar dados](editar-dados.md) | conforme origem → 0 |
| [Escritório](../inicio/home-escritorio.md) | 2 → 0, conforme origem → 0 |
| [Dados salvos](dados-salvos.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Editar dados | [Editar dados](editar-dados.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Editar dados](editar-dados.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Dados do escritório | Título: Dados do escritório; Textos: Escritório vinculado · Ativo · Área de estudo da gestão do escritório. Os dados abaixo são ilustrativos e não representam uma conta real. · 👥 · Equipe jurídica · Integrantes e vínculos · ⇄ · Distribuição · Solicitações internas · Seções do escritório · Visão geral · Equipe · Convites · Dados do escritório · Dados de cadastro e gestão organizacional do escritório. · Voltar à Home do advogado · Ações/campos: 👥 · Equipe jurídica · Integrantes e vínculos / ⇄ · Distribuição · Solicitações internas / Visão geral / Equipe / Convites / Distribuição / Dados do escritório / Voltar à Home do advogado |
| 1 | Dados do escritório · menu aberto | Título: Dados do escritório; Textos: Escritório vinculado · Ativo · Área de estudo da gestão do escritório. Os dados abaixo são ilustrativos e não representam uma conta real. · 👥 · Equipe jurídica · Integrantes e vínculos · ⇄ · Distribuição · Solicitações internas · Seções do escritório · Visão geral · Equipe · Convites · Dados do escritório · Dados de cadastro e gestão organizacional do escritório. · Voltar à Home do advogado · Ações/campos: 👥 · Equipe jurídica · Integrantes e vínculos / ⇄ · Distribuição · Solicitações internas / Visão geral / Equipe / Convites / Distribuição / Dados do escritório / Voltar à Home do advogado |

### Estado 1 — Dados do escritório · menu aberto
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Dados do escritório; layoutRegion: title
- `text_s1_2_0_0_0_0_0_0` text — Escritório vinculado
- `text_s1_2_0_0_0_0_0_1` text — Ativo
- `text_s1_2_0_0_0_0_1` text — Área de estudo da gestão do escritório. Os dados abaixo são ilustrativos e não representam uma conta real.
- `equipe_juridica_integrantes_e_vincu_s1_2_0_0_0_0_2_0` button — 👥 · Equipe jurídica · Integrantes e vínculos · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=13.0, paddingRight=13.0, paddingBottom=13.0, paddingLeft=13.0, minHeight=88, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center
- `text_s1_2_0_0_0_0_2_0_0` text — 👥
- `text_s1_2_0_0_0_0_2_0_1_0` text — Equipe jurídica
- `text_s1_2_0_0_0_0_2_0_1_1` text — Integrantes e vínculos
- `distribuicao_solicitacoes_internas_s1_2_0_0_0_0_2_1` button — ⇄ · Distribuição · Solicitações internas · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=13.0, paddingRight=13.0, paddingBottom=13.0, paddingLeft=13.0, minHeight=88, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center
- `text_s1_2_0_0_0_0_2_1_0` text — ⇄
- `text_s1_2_0_0_0_0_2_1_1_0` text — Distribuição
- `text_s1_2_0_0_0_0_2_1_1_1` text — Solicitações internas
- `text_s1_2_0_0_0_1_0` text — Seções do escritório · role: heading
- `visao_geral_s1_2_0_0_0_1_1_0` button — Visão geral · backgroundColor=#f2f6fc, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#cbdcf0, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=78.08, textAlign=center
- `equipe_s1_2_0_0_0_1_1_1` button — Equipe · backgroundColor=#f2f6fc, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#cbdcf0, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=55.67, textAlign=center
- `convites_s1_2_0_0_0_1_1_2` button — Convites · backgroundColor=#f2f6fc, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#cbdcf0, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=65.53, textAlign=center
- `distribuicao_s1_2_0_0_0_1_1_3` button — Distribuição · backgroundColor=#f2f6fc, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#cbdcf0, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=82, textAlign=center
- `dados_do_escritorio_s1_2_0_0_0_1_1_4` button — Dados do escritório · backgroundColor=#dbeafe, color=#294667, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=8.0, borderTopColor=#95b4df, paddingTop=8.0, paddingRight=9.0, paddingBottom=8.0, paddingLeft=9.0, minHeight=32, height=auto, maxWidth=100%, width=127.17, textAlign=center
- `text_s1_2_0_0_0_1_2_0` text — Dados de cadastro e gestão organizacional do escritório.
- `voltar_a_home_do_advogado_s1_2_0_0_0_2_0` button — Voltar à Home do advogado · backgroundColor=#ffffff, color=#173c6b, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#bbd0e8, paddingTop=9.0, paddingRight=13.0, paddingBottom=9.0, paddingLeft=13.0, minHeight=40, height=auto, maxWidth=100%, width=100%, textAlign=center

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
- [advogado · Escritório](../../../05-jornadas/advogado/escritorio.md): Dados do escritório (etapa 2/4; estado 0)

---
[Índice geral](../../../README.md)
