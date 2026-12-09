> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Falar com o suporte

**ID:** `support_contact`
**Área:** compartilhadas / suporte
**Rota funcional:** `/{perfil}/suporte/falar-com-o-suporte`

## 1. Finalidade e contexto
Tela de falar com o suporte. Textos de orientação apresentados: Envie uma solicitação para a equipe de suporte. · ← Suporte · Assunto · Mensagem.

## 2. Acesso e sinais de contexto
Sessão Cliente ou Advogado, com dados e opções do perfil em uso. Preservar o perfil ao navegar.

## 3. Composição visual e componentes

**H3-C/H3-A — perfil de origem:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header.
- `title_header`: title: Falar com o suporte; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Falar com o suporte; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_intro` — Envie uma solicitação para a equipe de suporte. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **button** `back` — ← Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=98.78, textAlign=left
          - **container** `form` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **grid** `subject_label` · role: label · color=#344054, fontSize=13.0, fontWeight=600, lineHeight=18.85, gap=5.0, marginTop=12.0, marginBottom=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **text** `subject_title` — Assunto · color=#344054, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=600, lineHeight=18.85, maxWidth=100%, width=100%, textAlign=start
              - **input** `subject` · type: select; fieldName: subject; required: True; options: [{"label":"Acesso e conta","value":"Acesso e conta","disabled":false},{"label":"Busca de profissionais","value":"Busca de profissionais","disabled":false},{"la… · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=9.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=11.0, paddingBottom=11.0, paddingLeft=11.0, minHeight=41, height=auto, width=100%, textAlign=start, alignItems=center
            - **grid** `message_label` · role: label · color=#344054, fontSize=13.0, fontWeight=600, lineHeight=18.85, gap=5.0, marginTop=12.0, marginBottom=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **text** `message_title` — Mensagem · color=#344054, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=600, lineHeight=18.85, maxWidth=100%, width=100%, textAlign=start
              - **input** `message` — Descreva sua dúvida ou problema. · type: multiline; fieldName: message; placeholder: Descreva sua dúvida ou problema.; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, borderTopLeftRadius=9.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=11.0, paddingBottom=11.0, paddingLeft=11.0, minHeight=105, height=auto, width=100%, textAlign=start, overflowY=auto
            - **grid** `actions` · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, gap=9.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **button** `send` — Enviar chamado · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **button** `cancel` — Cancelar · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| subject | select | Sim | type: select; fieldName: subject; required: True; options: [{"label":"Acesso e conta","value":"Acesso e conta","disabled":false},{"label":"Busca de profissionais","value":"Busca de profissionais","disabled":false},{"la… |
| message | multiline | Sim | type: multiline; fieldName: message; placeholder: Descreva sua dúvida ou problema.; required: True |
| input_s1_2_0_0_0_0_0_0_2_0_1 | select | Não marcado | type: select; options: [{"label":"Acesso e conta","value":"Acesso e conta","disabled":false},{"label":"Validação da OAB","value":"Validação da OAB","disabled":false},{"label":"Solici… |
| Descreva sua dúvida ou problema. | multiline | Sim | type: multiline; placeholder: Descreva sua dúvida ou problema.; required: True |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Configurações](../../cliente/configuracoes/configuracoes.md) | conforme origem → 0 |
| [Suporte](../../cliente/configuracoes/suporte.md) | 0 → 0, conforme origem → 0 |
| [Central de suporte](../../advogado/configuracoes/central-de-suporte.md) | 0 → 0, conforme origem → 0 |
| [Meus chamados](meus-chamados.md) | conforme origem → 0 |
| [Protocolo SUP-1042](protocolo-sup-1042.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Enviar chamado | [Chamado enviado](chamado-enviado.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Chamado enviado](chamado-enviado.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Falar com o suporte | Título: Falar com o suporte; Textos: Envie uma solicitação para a equipe de suporte. · ← Suporte · Assunto · Mensagem · Enviar chamado · Cancelar · Ações/campos: ← Suporte / subject / Descreva sua dúvida ou problema. / Enviar chamado / Cancelar |
| 1 | Falar com o suporte | Título: Falar com o suporte; Textos: ← Suporte · Envie uma solicitação para a equipe de suporte. · Assunto · Mensagem · Cancelar · Enviar chamado · Ações/campos: ← Suporte / input_s1_2_0_0_0_0_0_0_2_0_1 / Descreva sua dúvida ou problema. / Cancelar / Enviar chamado |

### Estado 1 — Falar com o suporte
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Falar com o suporte; layoutRegion: title
- `suporte_s1_2_0_0_0_0_0_0_0` button — ← Suporte · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=61.67, textAlign=center, alignItems=center
- `text_s1_2_0_0_0_0_0_0_1_1` text — Envie uma solicitação para a equipe de suporte.
- `text_s1_2_0_0_0_0_0_0_2_0_0` text — Assunto
- `input_s1_2_0_0_0_0_0_0_2_0_1` input — type: select; options: [{"label":"Acesso e conta","value":"Acesso e conta","disabled":false},{"label":"Validação da OAB","value":"Validação da OAB","disabled":false},{"label":"Solici… · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, minHeight=43, height=auto, width=100%, textAlign=start, alignItems=center
- `text_s1_2_0_0_0_0_0_0_2_1_0` text — Mensagem
- `input_s1_2_0_0_0_0_0_0_2_1_1` input — Descreva sua dúvida ou problema. · type: multiline; placeholder: Descreva sua dúvida ou problema.; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, minHeight=110, height=auto, width=100%, textAlign=start, overflowY=auto
- `cancelar_s1_2_0_0_0_0_0_0_2_2_0` button — Cancelar · backgroundColor=#ffffff, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=9.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
- `enviar_chamado_s1_2_0_0_0_0_0_0_2_2_1` button — Enviar chamado · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, paddingTop=9.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Abrir chamado (etapa 3/6; estado 0)
- [cliente · Configurações](../../../05-jornadas/cliente/configuracoes.md): Abrir chamado (etapa 3/6; estado 0)

---
[Índice geral](../../../README.md)
