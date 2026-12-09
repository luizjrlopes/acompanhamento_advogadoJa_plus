> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Dados acadêmicos

**ID:** `student_academic`
**Área:** estudante / dados
**Rota funcional:** `/{perfil}/estudante/dados/dados-academicos`

## 1. Finalidade e contexto
Tela de dados acadêmicos. Textos de orientação apresentados: Informe seu vínculo estudantil. · A comprovação, campos obrigatórios e ordem da validação em relação ao pagamento ainda precisam ser aprovados. · Vínculo acadêmico · Instituição de ensino.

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
- `title_header`: title: Dados acadêmicos; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Dados acadêmicos; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_1_1` — Informe seu vínculo estudantil. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0_1_2` · backgroundColor=#f5f9ff, color=#365477, fontSize=12.0, fontWeight=400, lineHeight=18.0, borderTopLeftRadius=10.0, borderTopColor=#c9d9ef, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_0` — A comprovação, campos obrigatórios e ordem da validação em relação ao pagamento ainda precisam ser aprovados. · maxWidth=100%
          - **container** `container_s0_2_0_0_0_0_1_3` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0` — Vínculo acadêmico · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **grid** `grid_s0_2_0_0_0_0_1_3_1` · role: label · color=#344054, fontSize=12.0, fontWeight=700, lineHeight=17.4, gap=5.0, marginTop=10.0, marginBottom=10.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **text** `text_s0_2_0_0_0_0_1_3_1_0` — Instituição de ensino · maxWidth=100%
              - **input** `input_s0_2_0_0_0_0_1_3_1_1` — Informe a instituição · type: text; placeholder: Informe a instituição · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=17.4, borderTopLeftRadius=8.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=10.0, paddingBottom=11.0, paddingLeft=10.0, minHeight=41.39, height=auto, width=100%, textAlign=start, overflowY=clip
            - **grid** `grid_s0_2_0_0_0_0_1_3_2` · role: label · color=#344054, fontSize=12.0, fontWeight=700, lineHeight=17.4, gap=5.0, marginTop=10.0, marginBottom=10.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **text** `text_s0_2_0_0_0_0_1_3_2_0` — Curso · maxWidth=100%
              - **input** `input_s0_2_0_0_0_0_1_3_2_1` — Informe o curso · type: text; placeholder: Informe o curso · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=17.4, borderTopLeftRadius=8.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=10.0, paddingBottom=11.0, paddingLeft=10.0, minHeight=41.39, height=auto, width=100%, textAlign=start, overflowY=clip
            - **grid** `grid_s0_2_0_0_0_0_1_3_3` · role: label · color=#344054, fontSize=12.0, fontWeight=700, lineHeight=17.4, gap=5.0, marginTop=10.0, marginBottom=10.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **text** `text_s0_2_0_0_0_0_1_3_3_0` — Período · maxWidth=100%
              - **input** `input_s0_2_0_0_0_0_1_3_3_1` — Informe o período · type: text; placeholder: Informe o período · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=17.4, borderTopLeftRadius=8.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=10.0, paddingBottom=11.0, paddingLeft=10.0, minHeight=41.39, height=auto, width=100%, textAlign=start, overflowY=clip
            - **grid** `grid_s0_2_0_0_0_0_1_3_4` · role: label · color=#344054, fontSize=12.0, fontWeight=700, lineHeight=17.4, gap=5.0, marginTop=10.0, marginBottom=10.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **text** `text_s0_2_0_0_0_0_1_3_4_0` — Comprovante de vínculo · maxWidth=100%
              - **input** `input_s0_2_0_0_0_0_1_3_4_1` · type: file; disabled: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=17.4, borderTopLeftRadius=8.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=10.0, paddingBottom=11.0, paddingLeft=10.0, height=44, width=100%, textAlign=start, overflowY=clip
            - **button** `enviar_para_analise_s0_2_0_0_0_0_1_3_5` — Enviar para análise · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| Informe a instituição | text | Não marcado | type: text; placeholder: Informe a instituição |
| Informe o curso | text | Não marcado | type: text; placeholder: Informe o curso |
| Informe o período | text | Não marcado | type: text; placeholder: Informe o período |
| input_s0_2_0_0_0_0_1_3_4_1 | file | Não marcado | type: file; disabled: True |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Home Estudante](../inicio/home-estudante.md) | conforme origem → 0 |
| [Minha assinatura](../assinatura/minha-assinatura.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Enviar para análise | [Dados acadêmicos](dados-academicos.md) | 1 |
| Atualizar documentação | [Dados acadêmicos](dados-academicos.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Dados acadêmicos](dados-academicos.md) | 0 → 1, 1 → 3, 2 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Documentação não enviada | Título: Dados acadêmicos; Textos: Informe seu vínculo estudantil. · A comprovação, campos obrigatórios e ordem da validação em relação ao pagamento ainda precisam ser aprovados. · Vínculo acadêmico · Instituição de ensino · Curso · Período · Comprovante de vínculo · Enviar para análise · Ações/campos: Informe a instituição / Informe o curso / Informe o período / input_s0_2_0_0_0_0_1_3_4_1 / Enviar para análise |
| 1 | Em análise | Título: Dados acadêmicos; Textos: Acompanhe a validação do vínculo. · Em análise · Instituição · Instituição demonstrativa · Curso · Direito · Período · 5º período · Comprovante · Documento de exemplo · Aguarde a revisão do comprovante. · Atualizar documentação · Ações/campos: Atualizar documentação |
| 2 | Documentação recusada | Título: Dados acadêmicos; Textos: Acompanhe a validação do vínculo. · Documentação recusada · Instituição · Instituição demonstrativa · Curso · Direito · Período · 5º período · Comprovante · Documento de exemplo · Consulte o motivo informado pela análise e envie novo comprovante. · Atualizar documentação · Ações/campos: Atualizar documentação |
| 3 | Documentação aprovada | Título: Dados acadêmicos; Textos: Acompanhe a validação do vínculo. · Documentação aprovada · Instituição · Instituição demonstrativa · Curso · Direito · Período · 5º período · Comprovante · Documento de exemplo · Vínculo registrado. A contratação e a liberação de acesso são etapas independentes. · Atualizar documentação · Ações/campos: Atualizar documentação |

### Estado 1 — Em análise
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Dados acadêmicos; layoutRegion: title
- `text_s1_2_0_0_0_0_1_1` text — Acompanhe a validação do vínculo.
- `text_s1_2_0_0_0_0_1_2_0` text — Em análise
- `text_s1_2_0_0_0_0_1_2_1_0` text — Instituição
- `text_s1_2_0_0_0_0_1_2_1_1` text — Instituição demonstrativa
- `text_s1_2_0_0_0_0_1_2_2_0` text — Curso
- `text_s1_2_0_0_0_0_1_2_2_1` text — Direito
- `text_s1_2_0_0_0_0_1_2_3_0` text — Período
- `text_s1_2_0_0_0_0_1_2_3_1` text — 5º período
- `text_s1_2_0_0_0_0_1_2_4_0` text — Comprovante
- `text_s1_2_0_0_0_0_1_2_4_1` text — Documento de exemplo
- `text_s1_2_0_0_0_0_1_2_5` text — Aguarde a revisão do comprovante.
- `atualizar_documentacao_s1_2_0_0_0_0_1_2_6` button — Atualizar documentação · disabled: True · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 2 — Documentação recusada
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_2` title_header — title: Dados acadêmicos; layoutRegion: title
- `text_s2_2_0_0_0_0_1_1` text — Acompanhe a validação do vínculo.
- `text_s2_2_0_0_0_0_1_2_0` text — Documentação recusada
- `text_s2_2_0_0_0_0_1_2_1_0` text — Instituição
- `text_s2_2_0_0_0_0_1_2_1_1` text — Instituição demonstrativa
- `text_s2_2_0_0_0_0_1_2_2_0` text — Curso
- `text_s2_2_0_0_0_0_1_2_2_1` text — Direito
- `text_s2_2_0_0_0_0_1_2_3_0` text — Período
- `text_s2_2_0_0_0_0_1_2_3_1` text — 5º período
- `text_s2_2_0_0_0_0_1_2_4_0` text — Comprovante
- `text_s2_2_0_0_0_0_1_2_4_1` text — Documento de exemplo
- `text_s2_2_0_0_0_0_1_2_5` text — Consulte o motivo informado pela análise e envie novo comprovante.
- `atualizar_documentacao_s2_2_0_0_0_0_1_2_6` button — Atualizar documentação · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 3 — Documentação aprovada
- `shared_header_grid_s3_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_3` title_header — title: Dados acadêmicos; layoutRegion: title
- `text_s3_2_0_0_0_0_1_1` text — Acompanhe a validação do vínculo.
- `text_s3_2_0_0_0_0_1_2_0` text — Documentação aprovada
- `text_s3_2_0_0_0_0_1_2_1_0` text — Instituição
- `text_s3_2_0_0_0_0_1_2_1_1` text — Instituição demonstrativa
- `text_s3_2_0_0_0_0_1_2_2_0` text — Curso
- `text_s3_2_0_0_0_0_1_2_2_1` text — Direito
- `text_s3_2_0_0_0_0_1_2_3_0` text — Período
- `text_s3_2_0_0_0_0_1_2_3_1` text — 5º período
- `text_s3_2_0_0_0_0_1_2_4_0` text — Comprovante
- `text_s3_2_0_0_0_0_1_2_4_1` text — Documento de exemplo
- `text_s3_2_0_0_0_0_1_2_5` text — Vínculo registrado. A contratação e a liberação de acesso são etapas independentes.
- `atualizar_documentacao_s3_2_0_0_0_0_1_2_6` button — Atualizar documentação · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center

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
- [advogado · Área Estudante](../../../05-jornadas/advogado/area-estudante.md): Dados acadêmicos · enviar (etapa 1/3; estado 0); Dados acadêmicos · enviar (etapa 2/3; estado 1); Dados acadêmicos · enviar (etapa 3/3; estado 3); Dados acadêmicos · recusado (etapa 1/3; estado 2); Dados acadêmicos · recusado (etapa 2/3; estado 0); Dados acadêmicos · recusado (etapa 3/3; estado 1)
- [cliente · Área Estudante](../../../05-jornadas/cliente/area-estudante.md): Dados acadêmicos · enviar (etapa 1/3; estado 0); Dados acadêmicos · enviar (etapa 2/3; estado 1); Dados acadêmicos · enviar (etapa 3/3; estado 3); Dados acadêmicos · recusado (etapa 1/3; estado 2); Dados acadêmicos · recusado (etapa 2/3; estado 0); Dados acadêmicos · recusado (etapa 3/3; estado 1)

---
[Índice geral](../../../README.md)
