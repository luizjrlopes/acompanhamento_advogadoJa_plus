> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Assinatura

**ID:** `lawyer_assinatura`
**Área:** advogado / assinatura
**Rota funcional:** `/advogado/assinatura/assinatura`

## 1. Finalidade e contexto
Tela de assinatura. Textos de orientação apresentados: Plano none · Status oficial: none · Ver planos · Histórico de assinatura.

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
- `title_header`: title: Assinatura; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Assinatura; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_0` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_0` — Plano none · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_1` — Status oficial: none · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=7.0, maxWidth=100%, textAlign=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, marginTop=14.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto","auto"]
          - **button** `ver_planos_s0_2_0_0_0_0_0_0_1_0` — Ver planos · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":320.0}], rows=["auto"]
          - **button** `historico_de_assinatura_s0_2_0_0_0_0_0_0_1_1` — Histórico de assinatura · backgroundColor=#ffffff, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center
    - **button** `student_offer_access` — Plano Estudante e catálogo de cursos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Pagamento](pagamento.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Ver planos | [Planos e benefícios](../../compartilhadas/planos/planos-e-beneficios.md) | 48 |
| Histórico | [Histórico de assinatura](historico-de-assinatura.md) | 0 |
| Plano Estudante | [Planos Estudante](../../estudante/assinatura/planos-estudante.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Histórico de assinatura](historico-de-assinatura.md) | 0 → 0 |
| [Planos e benefícios](../../compartilhadas/planos/planos-e-beneficios.md) | 0 → 48 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Assinatura | Título: Assinatura; Textos: Plano none · Status oficial: none · Ver planos · Histórico de assinatura · Plano Estudante e catálogo de cursos › · Ações/campos: Ver planos / Histórico de assinatura / Plano Estudante e catálogo de cursos › |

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
- [advogado · Planos](../../../05-jornadas/advogado/planos.md): Assinatura e histórico (etapa 1/2; estado 0); Pagamento profissional (etapa 1/4; estado 0); Pagamento profissional (etapa 4/4; estado 0)

---
[Índice geral](../../../README.md)
