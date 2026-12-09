> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Contato liberado

**ID:** `lawyer_contato_liberado`
**Área:** advogado / atendimentos
**Rota funcional:** `/advogado/atendimentos/contato-liberado`

## 1. Finalidade e contexto
Tela de contato liberado. Textos de orientação apresentados: CE · Cliente Exemplo · Contato liberado após o aceite. · Telefone.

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
- `title_header`: title: Contato liberado; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Contato liberado; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_0` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **grid** `grid_s0_2_0_0_0_0_0_0_0_0_0` · backgroundColor=#dfe8f3, color=#10233f, fontSize=16.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=18.0, height=58, maxWidth=100%, width=58, textAlign=start, alignItems=center, columns=[{"size":"flex","value":58.0}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_0_0_0_0` — CE · maxWidth=100%
          - **text** `text_s0_2_0_0_0_0_0_0_0_0_1_0` — Cliente Exemplo · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_0_1_1` — Contato liberado após o aceite. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=7.0, maxWidth=100%, width=100%, textAlign=start
          - **grid** `grid_s0_2_0_0_0_0_0_0_0_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, marginTop=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":320.0}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_0_1_0_0` — Telefone · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_0_1_0_1` — +55 11 99999-9999 · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
        - **container** `container_s0_2_0_0_0_0_0_0_1` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=17.0, paddingRight=17.0, paddingBottom=17.0, paddingLeft=17.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_1_0` — O cliente também recebeu seus canais de contato. Honorários, documentos e condições de atendimento são tratados diretamente entre as partes. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=7.0, maxWidth=100%, textAlign=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_2` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, marginTop=14.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":173.5},{"size":"flex","value":173.5}], rows=["auto"]
          - **button** `abrir_whatsapp_s0_2_0_0_0_0_0_0_2_0` — Abrir WhatsApp · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":137.5}], rows=["auto"]
          - **button** `ligar_s0_2_0_0_0_0_0_0_2_1` — Ligar · backgroundColor=#ffffff, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Contato aceito](contato-aceito.md) | 0 → 0, conforme origem → 0 |
| [Aceitar contato](aceitar-contato.md) | 0 → 0 |
| [Em andamento](em-andamento.md) | 0 → 0, conforme origem → 0 |
| [Aceitas](aceitas.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| WhatsApp ou ligar | [Continuar atendimento fora do aplicativo](continuar-atendimento-fora-do-aplicativo.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Continuar atendimento fora do aplicativo](continuar-atendimento-fora-do-aplicativo.md) | 0 → 0 |
| [Atendimentos](atendimentos.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Contato liberado | Título: Contato liberado; Textos: CE · Cliente Exemplo · Contato liberado após o aceite. · Telefone · +55 11 99999-9999 · O cliente também recebeu seus canais de contato. Honorários, documentos e condições de atendimento são tratados diretamente entre as partes. · Abrir WhatsApp · Ligar · Ações/campos: Abrir WhatsApp / Ligar |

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
- [advogado · Atendimentos](../../../05-jornadas/advogado/atendimentos.md): Solicitadas · aceitar (etapa 6/6; estado 0); Aceitas (etapa 3/5; estado 0); Em andamento (etapa 3/3; estado 0)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): OAB validada · Online (etapa 5/6; estado 0)
- [advogado · Notificações](../../../05-jornadas/advogado/notificacoes.md): Nova solicitação (etapa 4/4; estado 0)

---
[Índice geral](../../../README.md)
