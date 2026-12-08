# Disponibilidade

**ID:** `lawyer_disponibilidade`
**Área:** advogado / disponibilidade
**Rota funcional:** `/advogado/disponibilidade/disponibilidade`

## 1. Finalidade e contexto
Tela de disponibilidade. Textos de orientação apresentados: Status de disponibilidade · O mesmo estado Online/Offline aparece no menu profissional e controla novas solicitações. · Online · Recebendo novas solicitações.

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
- `title_header`: title: Disponibilidade; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Disponibilidade; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_0` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_0` — Status de disponibilidade · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_1` — O mesmo estado Online/Offline aparece no menu profissional e controla novas solicitações. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=7.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_2_0_0` — Online · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_2_0_1` — Recebendo novas solicitações · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, marginTop=3.0, maxWidth=100%, width=100%, textAlign=start
          - **button** `alternar_disponibilidade_s0_2_0_0_0_0_0_0_0_2_1` — Alternar disponibilidade · accessibleName: Alternar disponibilidade · backgroundColor=#15945e, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=26, maxWidth=100%, width=46, textAlign=center, position=relative
          - **text** `text_s0_2_0_0_0_0_0_0_0_3_0_0` — Contato prioritário · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_3_0_1` — Permitir que seu perfil apareça nas buscas de contato prioritário. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, marginTop=3.0, maxWidth=100%, width=100%, textAlign=start
          - **button** `button_s0_2_0_0_0_0_0_0_0_3_1` — button_s0_2_0_0_0_0_0_0_0_3_1 · backgroundColor=#15945e, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=26, maxWidth=100%, width=46, textAlign=center, position=relative
          - **text** `text_s0_2_0_0_0_0_0_0_0_4_0_0` — Consultoria · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_4_0_1` — Permitir que seu perfil apareça nas buscas de consultoria. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, marginTop=3.0, maxWidth=100%, width=100%, textAlign=start
          - **button** `button_s0_2_0_0_0_0_0_0_0_4_1` — button_s0_2_0_0_0_0_0_0_0_4_1 · backgroundColor=#15945e, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=26, maxWidth=100%, width=46, textAlign=center, position=relative
        - **grid** `grid_s0_2_0_0_0_0_0_0_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, marginTop=14.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto"]
          - **button** `salvar_tipos_de_busca_s0_2_0_0_0_0_0_0_1_0` — Salvar tipos de busca · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":320.0}], rows=["auto"]
        - **grid** `grid_s0_2_0_0_0_0_0_0_2` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, marginTop=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto","auto"]
          - **button** `agenda_semanal_defina_seus_horarios_s0_2_0_0_0_0_0_0_2_0` — Agenda semanal · Defina seus horários de atendimento. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=15.0, paddingBottom=14.0, paddingLeft=15.0, minHeight=78, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
            - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_0` — Agenda semanal · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_1` — Defina seus horários de atendimento. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=18.0, marginTop=4.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_0_1` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=800, lineHeight=normal, height=29.0, maxWidth=100%, width=10.81, textAlign=left
          - **button** `raio_de_atendimento_defina_a_distan_s0_2_0_0_0_0_0_0_2_1` — Raio de atendimento · Defina a distância para atendimentos presenciais. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=15.0, paddingBottom=14.0, paddingLeft=15.0, minHeight=86.97, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
            - **text** `text_s0_2_0_0_0_0_0_0_2_1_0_0` — Raio de atendimento · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_1_0_1` — Defina a distância para atendimentos presenciais. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=18.0, marginTop=4.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_1_1` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=800, lineHeight=normal, height=29.0, maxWidth=100%, width=10.81, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Preferências salvas](preferencias-salvas.md) | conforme origem → 0 |
| [Nenhuma nova solicitação](../inicio/sem-solicitacoes.md) | 0 → 0, conforme origem → 0 |
| [Home Advogado](../inicio/home-advogado.md) | 0 → 0, 1 → 0, 2 → 0 |
| [Atendimento presencial](atendimento-presencial.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Agenda semanal | [Agenda semanal](agenda-semanal.md) | 0 |
| Raio de atendimento | [Atendimento presencial](atendimento-presencial.md) | 0 |
| Salvar tipos | [Preferências salvas](preferencias-salvas.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Preferências salvas](preferencias-salvas.md) | 0 → 0 |
| [Agenda semanal](agenda-semanal.md) | 0 → 0 |
| [Home Advogado](../inicio/home-advogado.md) | 0 → 0, 0 → 1 |
| [Preferências de atendimento](preferencias-de-atendimento.md) | 0 → 0 |
| [Validação da OAB](../validacao-oab/validacao-da-oab.md) | 0 → 0 |
| [Atendimento presencial](atendimento-presencial.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Disponibilidade | Título: Disponibilidade; Textos: Status de disponibilidade · O mesmo estado Online/Offline aparece no menu profissional e controla novas solicitações. · Online · Recebendo novas solicitações · Alternar disponibilidade · Contato prioritário · Permitir que seu perfil apareça nas buscas de contato prioritário. · Consultoria · Permitir que seu perfil apareça nas buscas de consultoria. · Salvar tipos de busca · Agenda semanal · Defina seus horários de atendimento. · Raio de atendimento · Defina a distância para atendimentos presenciais. · Ações/campos: Alternar disponibilidade / button_s0_2_0_0_0_0_0_0_0_3_1 / button_s0_2_0_0_0_0_0_0_0_4_1 / Salvar tipos de busca / Agenda semanal · Defina seus horários de atendimento. · › / Raio de atendimento · Defina a distância para atendimentos presenciais. · › |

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
- [advogado · Disponibilidade](../../../05-jornadas/advogado/disponibilidade.md): Online / Offline (etapa 2/5; estado 0); Online / Offline (etapa 4/5; estado 0); Tipos de busca (etapa 1/2; estado 0); Agenda semanal (etapa 1/3; estado 0); Raio de atendimento (etapa 1/3; estado 0); Preferências de atendimento (etapa 1/3; estado 0); Sem OAB validada (etapa 2/3; estado 0)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): OAB validada · Offline (etapa 2/3; estado 0); Sem solicitações (etapa 2/2; estado 0)

---
[Índice geral](../../../README.md)
