# Validação da OAB

**ID:** `lawyer_validacao_da_oab`
**Área:** advogado / validacao-oab
**Rota funcional:** `/advogado/validacao-oab/validacao-da-oab`

## 1. Finalidade e contexto
Tela de validação da oab. Textos de orientação apresentados: ← Voltar · CONFIGURAÇÕES PROFISSIONAIS · Tela única para consultar, enviar e atualizar os dados usados na validação profissional. · !.

## 2. Acesso e sinais de contexto
Sessão Advogado; acessível enquanto OAB ausente, pendente ou em correção; validação concluída atualiza o contexto.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Validação da OAB; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Validação da OAB; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **button** `voltar_s0_2_0_0_0_0_0_0_0` — ← Voltar · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=50.28, textAlign=center, alignItems=center
      - **container** `container_s0_2_0_0_0_0_0_0_1` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, marginBottom=14.0, maxWidth=100%, textAlign=start
        - **text** `text_s0_2_0_0_0_0_0_0_1_0_0` — CONFIGURAÇÕES PROFISSIONAIS · maxWidth=100%
        - **text** `text_s0_2_0_0_0_0_0_0_1_2` — Tela única para consultar, enviar e atualizar os dados usados na validação profissional. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=6.0, maxWidth=100%, width=100%, textAlign=start
      - **row** `row_s0_2_0_0_0_0_0_0_2` · role: region · backgroundColor=#fffaf0, color=#735c2c, fontSize=10.0, fontWeight=400, lineHeight=15.0, borderTopLeftRadius=13.0, borderTopColor=#ead7a8, gap=10.0, paddingTop=12.0, paddingRight=13.0, paddingBottom=12.0, paddingLeft=13.0, marginBottom=13.0, maxWidth=100%, textAlign=start, alignItems=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_2_0` · backgroundColor=#fff1c7, color=#7b560d, fontSize=10.0, fontWeight=900, lineHeight=15.0, borderTopLeftRadius=9.0, height=28, maxWidth=100%, width=28, textAlign=start, alignItems=center, columns=[{"size":"flex","value":28.0}], rows=["auto"]
          - **text** `text_s0_2_0_0_0_0_0_0_2_0_0` — ! · maxWidth=100%
        - **text** `text_s0_2_0_0_0_0_0_0_2_1_0` — Validação necessária para acessar a área profissional. · color=#6d4d10, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=16.5, marginBottom=2.0, maxWidth=100%, width=100%, textAlign=start
        - **text** `text_s0_2_0_0_0_0_0_0_2_1_1` — Se o banco indicar que sua OAB ainda não foi validada, esta tela é exibida antes da Home profissional. · color=#735c2c, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=15.0, maxWidth=100%, width=100%, textAlign=start
      - **grid** `grid_s0_2_0_0_0_0_0_0_3` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=14.0, paddingRight=15.0, paddingBottom=14.0, paddingLeft=15.0, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":330.0}], rows=["auto","auto"]
        - **text** `text_s0_2_0_0_0_0_0_0_3_0_0` — Validação pendente · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
        - **text** `text_s0_2_0_0_0_0_0_0_3_0_1` — Preencha os dados da OAB e envie o documento para análise. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=15.0, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
        - **text** `text_s0_2_0_0_0_0_0_0_3_1` — Pendente · backgroundColor=#fff4d9, color=#8a5a08, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=10.0, paddingBottom=4.0, paddingLeft=10.0, minHeight=27.0, maxWidth=100%, textAlign=start, alignItems=center, justifyContent=center
      - **container** `container_s0_2_0_0_0_0_0_0_4` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, marginTop=12.0, maxWidth=100%, textAlign=start
        - **text** `text_s0_2_0_0_0_0_0_0_4_0_0` — Dados da inscrição · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
        - **text** `text_s0_2_0_0_0_0_0_0_4_0_1` — Os campos abaixo também podem ser atualizados depois em Configurações. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=15.0, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_4_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":330.0}], rows=["auto","auto","auto","auto"]
          - **text** `text_s0_2_0_0_0_0_0_0_4_1_0_0` — Número da OAB · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, marginBottom=5.0, maxWidth=100%, width=100%, textAlign=start
          - **input** `input_s0_2_0_0_0_0_0_0_4_1_0_1` — Ex.: 123456 · type: text; placeholder: Ex.: 123456 · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, minHeight=43, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `text_s0_2_0_0_0_0_0_0_4_1_1_0` — UF da OAB · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, marginBottom=5.0, maxWidth=100%, width=100%, textAlign=start
          - **input** `input_s0_2_0_0_0_0_0_0_4_1_1_1` · type: select; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","va… · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, minHeight=43, height=auto, width=100%, textAlign=start, alignItems=center
          - **text** `text_s0_2_0_0_0_0_0_0_4_1_2_0` — Tipo da inscrição · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, marginBottom=5.0, maxWidth=100%, width=100%, textAlign=start
          - **input** `input_s0_2_0_0_0_0_0_0_4_1_2_1` · type: select; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"Principal","value":"Principal","disabled":false},{"label":"Suplementar","value":"Suplementar","di… · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=10.0, paddingRight=11.0, paddingBottom=10.0, paddingLeft=11.0, minHeight=43, height=auto, width=100%, textAlign=start, alignItems=center
          - **text** `text_s0_2_0_0_0_0_0_0_4_1_3_0` — Documento da OAB · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, marginBottom=5.0, maxWidth=100%, width=100%, textAlign=start
          - **grid** `grid_s0_2_0_0_0_0_0_0_4_1_3_1` · backgroundColor=#fbfdff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#b8c6d8, gap=12.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, maxWidth=100%, width=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":304.0}], rows=["auto","auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_4_1_3_1_0_0` — Foto ou PDF para validação · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_4_1_3_1_0_1` — Envie uma imagem legível ou um PDF do documento profissional. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=13.05, marginTop=3.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_4_1_3_1_0_2_0` — Nenhum arquivo selecionado · maxWidth=100%
            - **button** `escolher_arquivo_s0_2_0_0_0_0_0_0_4_1_3_1_1_0` — Escolher arquivo · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=9.0, borderTopColor=#dbe3ee, paddingTop=7.0, paddingRight=11.0, paddingBottom=7.0, paddingLeft=11.0, minHeight=36, height=auto, maxWidth=100%, width=100%, textAlign=center
      - **container** `container_s0_2_0_0_0_0_0_0_5` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, marginTop=12.0, maxWidth=100%, textAlign=start
        - **text** `text_s0_2_0_0_0_0_0_0_5_0_0` — Informações da validação · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
        - **text** `text_s0_2_0_0_0_0_0_0_5_0_1` — Esse resumo ajuda a visualizar o estado atual da validação. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=15.0, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_5_1` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":330.0}], rows=["auto","auto","auto"]
          - **text** `text_s0_2_0_0_0_0_0_0_5_1_0_0` — Status · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_5_1_0_1` — Pendente · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
          - **text** `text_s0_2_0_0_0_0_0_0_5_1_1_0` — Última atualização · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_5_1_1_1` — — · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
          - **text** `text_s0_2_0_0_0_0_0_0_5_1_2_0` — Observação · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_5_1_2_1` — Aguardando envio dos dados. · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
      - **button** `cancelar_s0_2_0_0_0_0_0_0_6_0` — Cancelar · backgroundColor=#ffffff, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=9.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=43, height=auto, maxWidth=100%, width=100%, textAlign=center
      - **button** `enviar_para_validacao_s0_2_0_0_0_0_0_0_6_1` — Enviar para validação · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, paddingTop=9.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=43, height=auto, maxWidth=100%, width=100%, textAlign=center
      - **container** `container_s0_2_0_0_0_0_0_0_7` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=14.0, marginTop=18.0, maxWidth=100%, textAlign=center
        - **text** `text_s0_2_0_0_0_0_0_0_7_1_0` — Simulação de estados · não faz parte da tela final · maxWidth=100%
        - **button** `pendente_s0_2_0_0_0_0_0_0_7_2_0` — Pendente · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#10233f, paddingTop=6.0, paddingRight=9.0, paddingBottom=6.0, paddingLeft=9.0, minHeight=31.0, height=31, maxWidth=100%, width=62.53, textAlign=center
        - **button** `em_analise_s0_2_0_0_0_0_0_0_7_2_1` — Em análise · backgroundColor=#ffffff, color=#475467, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#dbe3ee, paddingTop=6.0, paddingRight=9.0, paddingBottom=6.0, paddingLeft=9.0, minHeight=31.0, height=31, maxWidth=100%, width=67.78, textAlign=center
        - **button** `validada_s0_2_0_0_0_0_0_0_7_2_2` — Validada · backgroundColor=#ffffff, color=#475467, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#dbe3ee, paddingTop=6.0, paddingRight=9.0, paddingBottom=6.0, paddingLeft=9.0, minHeight=31.0, height=31, maxWidth=100%, width=58.83, textAlign=center
        - **button** `correcao_necessaria_s0_2_0_0_0_0_0_0_7_2_3` — Correção necessária · backgroundColor=#ffffff, color=#475467, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=999.0, borderTopColor=#dbe3ee, paddingTop=6.0, paddingRight=9.0, paddingBottom=6.0, paddingLeft=9.0, minHeight=31.0, height=31, maxWidth=100%, width=112.45, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| Ex.: 123456 | text | Não marcado | type: text; placeholder: Ex.: 123456 |
| input_s0_2_0_0_0_0_0_0_4_1_1_1 | select | Não marcado | type: select; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","va… |
| input_s0_2_0_0_0_0_0_0_4_1_2_1 | select | Não marcado | type: select; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"Principal","value":"Principal","disabled":false},{"label":"Suplementar","value":"Suplementar","di… |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Configurações](../configuracoes/configuracoes.md) | 0 → 0, conforme origem → 0 |
| [Disponibilidade](../disponibilidade/disponibilidade.md) | 0 → 0 |
| [Home Advogado](../inicio/home-advogado.md) | 2 → 0, conforme origem → 0 |
| [Correção necessária](correcao-necessaria.md) | 0 → 0, conforme origem → 0 |
| [Profissional](../perfil/profissional.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Enviar para validação | [Em análise](em-analise.md) | 0 |
| Validada | [OAB validada](oab-validada.md) | 0 |
| Correção necessária | [Correção necessária](correcao-necessaria.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Em análise](em-analise.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Validação da OAB | Título: Validação da OAB; Textos: ← Voltar · CONFIGURAÇÕES PROFISSIONAIS · Tela única para consultar, enviar e atualizar os dados usados na validação profissional. · ! · Validação necessária para acessar a área profissional. · Se o banco indicar que sua OAB ainda não foi validada, esta tela é exibida antes da Home profissional. · Validação pendente · Preencha os dados da OAB e envie o documento para análise. · Pendente · Dados da inscrição · Os campos abaixo também podem ser atualizados depois em Configurações. · Número da OAB · UF da OAB · Tipo da inscrição · Documento da OAB · Foto ou PDF para validação · Envie uma imagem legível ou um PDF do documento profissional. · Nenhum arquivo selecionado · Escolher arquivo · Informações da validação · Esse resumo ajuda a visualizar o estado atual da validação. · Status · Última atualização · — · Observação · Aguardando envio dos dados. · Cancelar · Enviar para validação · Simulação de estados · não faz parte da tela final · Em análise · Validada · Correção necessária · Ações/campos: ← Voltar / Ex.: 123456 / input_s0_2_0_0_0_0_0_0_4_1_1_1 / input_s0_2_0_0_0_0_0_0_4_1_2_1 / Escolher arquivo / Cancelar / Enviar para validação / Pendente / Em análise / Validada / Correção necessária |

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Validação da OAB (etapa 2/3; estado 0)
- [advogado · Disponibilidade](../../../05-jornadas/advogado/disponibilidade.md): Sem OAB validada (etapa 3/3; estado 0)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): OAB pendente (etapa 2/3; estado 0)
- [advogado · Meu perfil](../../../05-jornadas/advogado/meu-perfil.md): Dados da OAB (etapa 3/4; estado 0)
- [advogado · Validar OAB](../../../05-jornadas/advogado/validar-oab.md): Enviar e validar (etapa 2/5; estado 0); Correção necessária (etapa 2/6; estado 0); Correção necessária (etapa 5/6; estado 0); Consultar pela configuração (etapa 2/3; estado 0)

---
[Índice geral](../../../README.md)
