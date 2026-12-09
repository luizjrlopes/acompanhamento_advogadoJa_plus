> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Histórico do Plano Estudante

**ID:** `student_history`
**Área:** estudante / assinatura
**Rota funcional:** `/{perfil}/estudante/assinatura/historico-do-plano-estudante`

## 1. Finalidade e contexto
Tela de histórico do plano estudante. Textos de orientação apresentados: Histórico do plano · Eventos de contratação, ativação, renovação e cancelamento são exibidos quando existirem. · Nenhum evento fictício inserido · O histórico real será carregado do banco..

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
- `title_header`: title: Histórico do Plano Estudante; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Histórico do Plano Estudante; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0_1_0` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_0_0` — Histórico do plano · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_0_1` — Eventos de contratação, ativação, renovação e cancelamento são exibidos quando existirem. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **container** `container_s0_2_0_0_0_0_1_0_2` · backgroundColor=#f7faff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_0_2_0` — Nenhum evento fictício inserido · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_1_0_2_1` — O histórico real será carregado do banco. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=4.0, maxWidth=100%, textAlign=start
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Minha assinatura](minha-assinatura.md) | 2 → 1, conforme origem → 0/1 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Retorno / ação conforme estado | Consultar sequência abaixo | Conforme contexto |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Histórico vazio | Título: Histórico do Plano Estudante; Textos: Histórico do plano · Eventos de contratação, ativação, renovação e cancelamento são exibidos quando existirem. · Nenhum evento fictício inserido · O histórico real será carregado do banco. |
| 1 | Histórico · Exemplo | Título: Histórico do Plano Estudante; Textos: Histórico do plano · Eventos ilustrativos da assinatura. · Contratação · Registro de exemplo · Pagamento · Confirmado · Ativação · Plano ativo |

### Estado 1 — Histórico · Exemplo
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Histórico do Plano Estudante; layoutRegion: title
- `text_s1_2_0_0_0_0_1_0` text — Histórico do plano · role: heading
- `text_s1_2_0_0_0_0_1_1` text — Eventos ilustrativos da assinatura.
- `text_s1_2_0_0_0_0_1_2_0_0` text — Contratação
- `text_s1_2_0_0_0_0_1_2_0_1` text — Registro de exemplo
- `text_s1_2_0_0_0_0_1_2_1_0` text — Pagamento
- `text_s1_2_0_0_0_0_1_2_1_1` text — Confirmado
- `text_s1_2_0_0_0_0_1_2_2_0` text — Ativação
- `text_s1_2_0_0_0_0_1_2_2_1` text — Plano ativo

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
- [advogado · Área Estudante](../../../05-jornadas/advogado/area-estudante.md): Minha assinatura (etapa 3/3; estado 1)
- [cliente · Área Estudante](../../../05-jornadas/cliente/area-estudante.md): Minha assinatura (etapa 3/3; estado 1)

---
[Índice geral](../../../README.md)
