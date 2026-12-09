> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Aceitar contato

**ID:** `lawyer_aceitar_contato`
**Área:** advogado / atendimentos
**Rota funcional:** `/advogado/atendimentos/aceitar-contato`

## 1. Finalidade e contexto
Tela de aceitar contato. Textos de orientação apresentados: Confirmar aceite · Ao aceitar, o sistema registra a decisão e libera os contatos conforme as regras da solicitação. · Aceitar · Voltar.

## 2. Acesso e sinais de contexto
Sessão Advogado com OAB validada. Atuar somente sobre solicitação/atendimento associado ao profissional.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Aceitar contato; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Aceitar contato; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_0` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_0` — Confirmar aceite · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_1` — Ao aceitar, o sistema registra a decisão e libera os contatos conforme as regras da solicitação. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=7.0, maxWidth=100%, textAlign=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, marginTop=14.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto","auto"]
          - **button** `aceitar_s0_2_0_0_0_0_0_0_1_0` — Aceitar · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":320.0}], rows=["auto"]
          - **button** `voltar_s0_2_0_0_0_0_0_0_1_1` — Voltar · backgroundColor=#ffffff, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Análise da solicitação](analise-da-solicitacao.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Aceitar | [Contato aceito](contato-aceito.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Contato aceito](contato-aceito.md) | 0 → 0 |
| [Contato liberado](contato-liberado.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Aceitar contato | Título: Aceitar contato; Textos: Confirmar aceite · Ao aceitar, o sistema registra a decisão e libera os contatos conforme as regras da solicitação. · Aceitar · Voltar · Ações/campos: Aceitar / Voltar |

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
- [advogado · Atendimentos](../../../05-jornadas/advogado/atendimentos.md): Solicitadas · aceitar (etapa 4/6; estado 0)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): OAB validada · Online (etapa 3/6; estado 0)
- [advogado · Notificações](../../../05-jornadas/advogado/notificacoes.md): Nova solicitação (etapa 3/4; estado 0)

---
[Índice geral](../../../README.md)
