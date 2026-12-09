> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Encerrar solicitação

**ID:** `request_close`
**Área:** cliente / solicitacoes
**Rota funcional:** `/cliente/solicitacoes/encerrar-solicitacao`

## 1. Finalidade e contexto
Tela de encerrar solicitação. Textos de orientação apresentados: Já conversei · Não preciso mais · Escolhi outro profissional · Não houve resposta.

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
- `title_header`: title: Motivo do encerramento; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Motivo do encerramento; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `v246` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, maxWidth=100%, width=100%, textAlign=start
          - **container** `v232` · role: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, minHeight=522.0, maxWidth=100%, width=100%, textAlign=start
            - **button** `v234` — Já conversei · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#10233f, paddingTop=8.0, paddingRight=11.0, paddingBottom=8.0, paddingLeft=11.0, height=30, maxWidth=100%, width=90.66, textAlign=center
            - **button** `v235` — Não preciso mais · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#dbe3ee, paddingTop=8.0, paddingRight=11.0, paddingBottom=8.0, paddingLeft=11.0, height=30, maxWidth=100%, width=115.09, textAlign=center
            - **button** `v236` — Escolhi outro profissional · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#dbe3ee, paddingTop=8.0, paddingRight=11.0, paddingBottom=8.0, paddingLeft=11.0, height=30, maxWidth=100%, width=100%, textAlign=center
            - **button** `v237` — Não houve resposta · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#dbe3ee, paddingTop=8.0, paddingRight=11.0, paddingBottom=8.0, paddingLeft=11.0, height=30, maxWidth=100%, width=129.14, textAlign=center
            - **button** `v238` — Outro · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#dbe3ee, paddingTop=8.0, paddingRight=11.0, paddingBottom=8.0, paddingLeft=11.0, height=30, maxWidth=100%, width=53.95, textAlign=center
            - **container** `v239` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
              - **grid** `v240` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto"]
              - **grid** `v241` · role: label · color=#10233f, fontSize=11.0, fontWeight=800, lineHeight=normal, gap=6.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **text** `text_s0_2_0_0_0_0_1_0_1_0_0_0` — Observação opcional · maxWidth=100%
              - **input** `v242` — Informação operacional, sem análise jurídica. · type: multiline; placeholder: Informação operacional, sem análise jurídica. · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=11.0, borderTopColor=#dbe3ee, paddingTop=11.0, paddingRight=12.0, paddingBottom=11.0, paddingLeft=12.0, minHeight=110, height=auto, width=100%, textAlign=start, overflowY=auto
            - **grid** `v243` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, marginTop=14.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto"]
              - **button** `v244` — Encerrar solicitação · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":320.0}], rows=["auto"]
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| Informação operacional, sem análise jurídica. | multiline | Não marcado | type: multiline; placeholder: Informação operacional, sem análise jurídica. |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Detalhe da solicitação](detalhe-da-solicitacao.md) | conforme origem → 0 |
| [Retorno ao AdvogadoJá](../contatos-liberados/retorno-ao-advogadoja.md) | 0 → 0, conforme origem → 0 |
| [Perfil público do profissional](../inicio/perfil-publico-do-profissional.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Confirmar encerramento | [Detalhe da solicitação](detalhe-da-solicitacao.md) | 4 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Detalhe da solicitação](detalhe-da-solicitacao.md) | 0 → 4 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Encerrar solicitação · Solicitação aceita · exemplo | Título: Motivo do encerramento; Textos: Já conversei · Não preciso mais · Escolhi outro profissional · Não houve resposta · Outro · Observação opcional · Encerrar solicitação · Ações/campos: Já conversei / Não preciso mais / Escolhi outro profissional / Não houve resposta / Outro / Informação operacional, sem análise jurídica. / Encerrar solicitação |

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
- [cliente · Minhas solicitações](../../../05-jornadas/cliente/minhas-solicitacoes.md): Aceita · contato e encerramento (etapa 5/8; estado 0)

---
[Índice geral](../../../README.md)
