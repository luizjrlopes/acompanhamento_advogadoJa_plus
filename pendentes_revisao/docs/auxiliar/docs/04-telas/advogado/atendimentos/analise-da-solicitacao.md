> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Análise da solicitação

**ID:** `lawyer_analise_da_solicitacao`
**Área:** advogado / atendimentos
**Rota funcional:** `/advogado/atendimentos/analise-da-solicitacao`

## 1. Finalidade e contexto
Tela de análise da solicitação. Textos de orientação apresentados: Direito do Consumidor · São Paulo/SP · online · Tipo · Contato prioritário.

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
- `title_header`: title: Análise da solicitação; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Análise da solicitação; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_0` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_0` — Direito do Consumidor · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_1` — São Paulo/SP · online · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=7.0, maxWidth=100%, textAlign=start
          - **grid** `grid_s0_2_0_0_0_0_0_0_0_2` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, marginTop=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":320.0}], rows=["auto","auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_0_2_0_0` — Tipo · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_0_2_0_1` — Contato prioritário · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
            - **text** `text_s0_2_0_0_0_0_0_0_0_2_1_0` — Localização aproximada · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_0_2_1_1` — São Paulo/SP · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
        - **container** `container_s0_2_0_0_0_0_0_0_1` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_1_0` — A descrição detalhada do caso não é exigida antes do aceite. A conversa profissional ocorre diretamente depois da liberação do contato. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=7.0, maxWidth=100%, textAlign=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_2` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, marginTop=14.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":173.5},{"size":"flex","value":173.5}], rows=["auto"]
          - **button** `aceitar_contato_s0_2_0_0_0_0_0_0_2_0` — Aceitar contato · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":137.5}], rows=["auto"]
          - **button** `recusar_solicitacao_s0_2_0_0_0_0_0_0_2_1` — Recusar solicitação · backgroundColor=#fff5f4, color=#b42318, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#f1b6b2, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Home Advogado](../inicio/home-advogado.md) | 0 → 0, conforme origem → 0 |
| [Solicitações recebidas](solicitacoes-recebidas.md) | 0 → 0, conforme origem → 0 |
| [Notificações](../../compartilhadas/conta/notificacoes.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Aceitar contato | [Aceitar contato](aceitar-contato.md) | 0 |
| Recusar | [Recusar solicitação](recusar-solicitacao.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Aceitar contato](aceitar-contato.md) | 0 → 0 |
| [Recusar solicitação](recusar-solicitacao.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Análise da solicitação | Título: Análise da solicitação; Textos: Direito do Consumidor · São Paulo/SP · online · Tipo · Contato prioritário · Localização aproximada · São Paulo/SP · A descrição detalhada do caso não é exigida antes do aceite. A conversa profissional ocorre diretamente depois da liberação do contato. · Aceitar contato · Recusar solicitação · Ações/campos: Aceitar contato / Recusar solicitação |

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
- [advogado · Atendimentos](../../../05-jornadas/advogado/atendimentos.md): Solicitadas · aceitar (etapa 3/6; estado 0); Solicitadas · recusar (etapa 3/5; estado 0)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): OAB validada · Online (etapa 2/6; estado 0); Recusar solicitação (etapa 2/5; estado 0)
- [advogado · Notificações](../../../05-jornadas/advogado/notificacoes.md): Nova solicitação (etapa 2/4; estado 0)

---
[Índice geral](../../../README.md)
