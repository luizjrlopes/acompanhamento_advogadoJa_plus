> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Módulos do curso

**ID:** `student_course`
**Área:** estudante / cursos
**Rota funcional:** `/{perfil}/estudante/cursos/modulos-do-curso`

## 1. Finalidade e contexto
Tela de módulos do curso. Textos de orientação apresentados: Introdução à prática jurídica · Exemplo de curso · lista de módulos · Consulta livre · Módulos.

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
- `title_header`: title: Módulos do curso; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Módulos do curso; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_1_0` — Introdução à prática jurídica · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_1_1` — Exemplo de curso · lista de módulos · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0_1_2` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_1_2_0` · color=#ffffff, fontSize=28.0, fontWeight=400, lineHeight=40.6, borderTopLeftRadius=10.0, marginBottom=12.0, maxWidth=100%, textAlign=start, alignItems=center, justifyContent=center
              - **image** `image_s0_2_0_0_0_0_1_2_0_0` · height=40.0, width=40.0
            - **text** `text_s0_2_0_0_0_0_1_2_1` — Consulta livre · backgroundColor=#e8f0ff, color=#173c6b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=14.5, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=9.0, paddingBottom=4.0, paddingLeft=9.0, marginBottom=9.0, maxWidth=100%, width=109.53, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_2` — Módulos · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_3_0` — 01. Introdução · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=18.85, maxWidth=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_1_2_3_1` — 🔒 Conteúdo · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_4_0` — 02. Organização do atendimento · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=18.85, maxWidth=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_1_2_4_1` — 🔒 Conteúdo · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_5_0` — 03. Prática e documentação · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=18.85, maxWidth=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_1_2_5_1` — 🔒 Conteúdo · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, maxWidth=100%, textAlign=start
            - **button** `conhecer_plano_estudante_s0_2_0_0_0_0_1_2_6` — Conhecer Plano Estudante · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `container_s0_2_0_0_0_0_1_3` · backgroundColor=#f5f9ff, color=#365477, fontSize=12.0, fontWeight=400, lineHeight=18.0, borderTopLeftRadius=10.0, borderTopColor=#c9d9ef, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0` — O AdvogadoJá Plus não hospeda as aulas. A liberação depende da autorização do curso. · maxWidth=100%
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Catálogo de cursos](catalogo-de-cursos.md) | 0 → 0, 1 → 1, conforme origem → 0/1 |
| [Meus cursos](meus-cursos.md) | 0 → 1 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Acessar na The Members | [Acessar na The Members](acessar-na-the-members.md) | 0 |
| Plano Estudante | [Planos Estudante](../assinatura/planos-estudante.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Acessar na The Members](acessar-na-the-members.md) | 1 → 0 |
| [Aviso de acesso restrito](../inicio/aviso-de-acesso-restrito.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Sem plano · Lista visível, conteúdo protegido | Título: Módulos do curso; Textos: Introdução à prática jurídica · Exemplo de curso · lista de módulos · Consulta livre · Módulos · 01. Introdução · 🔒 Conteúdo · 02. Organização do atendimento · 03. Prática e documentação · Conhecer Plano Estudante · O AdvogadoJá Plus não hospeda as aulas. A liberação depende da autorização do curso. · Ações/campos: Conhecer Plano Estudante |
| 1 | Plano ativo · Curso autorizado | Título: Módulos do curso; Textos: Introdução à prática jurídica · Exemplo de curso · lista de módulos · Acesso autorizado · Módulos · 01. Introdução · Disponível · 02. Organização do atendimento · 03. Prática e documentação · Acessar na The Members · O AdvogadoJá Plus não hospeda as aulas. A liberação depende da autorização do curso. · Ações/campos: Acessar na The Members |

### Estado 1 — Plano ativo · Curso autorizado
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Módulos do curso; layoutRegion: title
- `text_s1_2_0_0_0_0_1_0` text — Introdução à prática jurídica · role: heading
- `text_s1_2_0_0_0_0_1_1` text — Exemplo de curso · lista de módulos
- `image_s1_2_0_0_0_0_1_2_0_0` image — elemento visual
- `text_s1_2_0_0_0_0_1_2_1` text — Acesso autorizado
- `text_s1_2_0_0_0_0_1_2_2` text — Módulos · role: heading
- `text_s1_2_0_0_0_0_1_2_3_0` text — 01. Introdução
- `text_s1_2_0_0_0_0_1_2_3_1` text — Disponível
- `text_s1_2_0_0_0_0_1_2_4_0` text — 02. Organização do atendimento
- `text_s1_2_0_0_0_0_1_2_4_1` text — Disponível
- `text_s1_2_0_0_0_0_1_2_5_0` text — 03. Prática e documentação
- `text_s1_2_0_0_0_0_1_2_5_1` text — Disponível
- `acessar_na_the_members_s1_2_0_0_0_0_1_2_6` button — Acessar na The Members · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s1_2_0_0_0_0_1_3_0` text — O AdvogadoJá Plus não hospeda as aulas. A liberação depende da autorização do curso.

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
- [advogado · Área Estudante](../../../05-jornadas/advogado/area-estudante.md): Início Estudante (etapa 3/4; estado 1); Catálogo · curso autorizado (etapa 2/3; estado 1); Meus cursos (etapa 2/3; estado 1); Contratar sem plano (etapa 2/7; estado 0)
- [cliente · Área Estudante](../../../05-jornadas/cliente/area-estudante.md): Início Estudante (etapa 3/4; estado 1); Catálogo · curso autorizado (etapa 2/3; estado 1); Meus cursos (etapa 2/3; estado 1); Contratar sem plano (etapa 2/7; estado 0)

---
[Índice geral](../../../README.md)
