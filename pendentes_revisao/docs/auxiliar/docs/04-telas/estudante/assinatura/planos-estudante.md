> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Planos Estudante

**ID:** `student_plan`
**Área:** estudante / assinatura
**Rota funcional:** `/{perfil}/estudante/assinatura/planos-estudante`

## 1. Finalidade e contexto
Tela de planos estudante. Textos de orientação apresentados: Tela completa · Plano Estudante · Plano Estudante · Área de contratação integrada à sua conta. · Catálogo de cursos.

## 2. Acesso e sinais de contexto
Sessão Cliente ou Advogado. Contratação, histórico e aviso de acesso podem ser consultados antes da ativação, conforme fluxo.

## 3. Composição visual e componentes

**H3-C/H3-A — perfil de origem:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Planos Estudante; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Planos Estudante; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_1_0` — Tela completa · Plano Estudante · backgroundColor=#e8f0ff, color=#173c6b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=15.95, borderTopLeftRadius=999.0, paddingTop=5.0, paddingRight=10.0, paddingBottom=5.0, paddingLeft=10.0, marginBottom=10.0, maxWidth=100%, width=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0_1_1` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_1_0` — Plano Estudante · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_1_1` — Área de contratação integrada à sua conta. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **grid** `grid_s0_2_0_0_0_0_1_1_2` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":157.0},{"size":"flex","value":157.0}], rows=["auto","auto"]
              - **container** `container_s0_2_0_0_0_0_1_1_2_0` · backgroundColor=#f7faff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_1_2_0_0` — Catálogo de cursos · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_1_2_0_1` — Conheça conteúdos · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=4.0, maxWidth=100%, textAlign=start
              - **container** `container_s0_2_0_0_0_0_1_1_2_1` · backgroundColor=#f7faff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_1_2_1_0` — Acesso protegido · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_1_2_1_1` — Desbloqueio condicionado ao plano · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=4.0, maxWidth=100%, textAlign=start
              - **container** `container_s0_2_0_0_0_0_1_1_2_2` · backgroundColor=#f7faff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_1_2_2_0` — Meus cursos · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_1_2_2_1` — Acompanhe seus acessos · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=4.0, maxWidth=100%, textAlign=start
              - **container** `container_s0_2_0_0_0_0_1_1_2_3` · backgroundColor=#f7faff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_1_2_3_0` — Gestão do plano · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_1_2_3_1` — Acompanhe a assinatura · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=4.0, maxWidth=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0_1_2` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_0` — Condições da contratação · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_1` — Preço, periodicidade e termos comerciais: a definir a partir dos dados reais do produto. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `prosseguir_para_contratacao_s0_2_0_0_0_0_1_2_2` — Prosseguir para contratação · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, marginTop=8.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `container_s0_2_0_0_0_0_1_3` · backgroundColor=#f5f9ff, color=#365477, fontSize=12.0, fontWeight=400, lineHeight=18.0, borderTopLeftRadius=10.0, borderTopColor=#c9d9ef, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0` — Valores, periodicidade e relação de cursos por plano ainda não definidos. · maxWidth=100%
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Assinatura](../../advogado/assinatura/assinatura.md) | conforme origem → 0 |
| [Aviso de acesso restrito](../inicio/aviso-de-acesso-restrito.md) | 0 → 0, conforme origem → 0 |
| [Módulos do curso](../cursos/modulos-do-curso.md) | conforme origem → 0 |
| [Meus cursos](../cursos/meus-cursos.md) | conforme origem → 0 |
| [Home Estudante](../inicio/home-estudante.md) | conforme origem → 0 |
| [Minha assinatura](minha-assinatura.md) | 3 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Contratação | [Checkout do Plano Estudante](checkout-do-plano-estudante.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Checkout do Plano Estudante](checkout-do-plano-estudante.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Plano Estudante · Oferta | Título: Planos Estudante; Textos: Tela completa · Plano Estudante · Plano Estudante · Área de contratação integrada à sua conta. · Catálogo de cursos · Conheça conteúdos · Acesso protegido · Desbloqueio condicionado ao plano · Meus cursos · Acompanhe seus acessos · Gestão do plano · Acompanhe a assinatura · Condições da contratação · Preço, periodicidade e termos comerciais: a definir a partir dos dados reais do produto. · Prosseguir para contratação · Valores, periodicidade e relação de cursos por plano ainda não definidos. · Ações/campos: Prosseguir para contratação |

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
- [advogado · Área Estudante](../../../05-jornadas/advogado/area-estudante.md): Contratar sem plano (etapa 4/7; estado 0); Plano vencido (etapa 3/4; estado 0)
- [cliente · Planos](../../../05-jornadas/cliente/planos.md): Estudante · pagamento pendente (etapa 1/4; estado 0)
- [cliente · Área Estudante](../../../05-jornadas/cliente/area-estudante.md): Contratar sem plano (etapa 4/7; estado 0); Plano vencido (etapa 3/4; estado 0)

---
[Índice geral](../../../README.md)
