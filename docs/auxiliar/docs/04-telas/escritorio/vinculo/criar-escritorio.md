# Dados do escritório (opcional)

**ID:** `office_create`
**Área:** escritorio / vinculo
**Rota funcional:** `/advogado/escritorio/vinculo/criar-escritorio`

## 1. Finalidade e contexto
Tela de dados do escritório (opcional). Textos de orientação apresentados: Subfluxo Escritório · Dados do escritório · O advogado que cria o Escritório será o responsável/proprietário inicial. · Nome do escritório.

## 2. Acesso e sinais de contexto
Sessão Advogado. Fluxo de criação, solicitação ou convite disponível antes do vínculo ativo, via Configurações.

## 3. Composição visual e componentes

**H2-A no estado 0:** Advogado, sem menu nem sino; título Dados do escritório (opcional). **H3-A no estado 1:** Advogado, menu e sino sem badge de exemplo; título Criar escritório.

Estado 0 sem menu. Estado 1 usa menu Advogado contextual; o macroitem Escritório só aparece quando o vínculo estiver ativo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- `header`: showMenu: false; showNotifications: false; subtitle: Advogado; layoutRegion: header.
- `title_header`: title: Dados do escritório (opcional); layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0` · showMenu: false; showNotifications: false; subtitle: Advogado; layoutRegion: header
- **title_header** `shared_title_0` · title: Dados do escritório (opcional); layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, width=100%, textAlign=start, position=relative, overflowY=visible
  - **container** `container_s0_1` · role: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
    - **text** `text_s0_1_0_0_0` — Subfluxo Escritório · color=#b88932, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, marginBottom=10.0, maxWidth=100%, width=100%, textAlign=start
    - **text** `text_s0_1_0_0_1` — Dados do escritório · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=27.16, fontWeight=700, lineHeight=30.42, maxWidth=100%, width=100%, textAlign=start
    - **text** `text_s0_1_0_0_2` — O advogado que cria o Escritório será o responsável/proprietário inicial. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=22.12, marginTop=10.0, maxWidth=100%, width=100%, textAlign=start
    - **form** `form_s0_1_0_1` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=18.0, borderTopColor=#dbe3ee, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, maxWidth=100%, textAlign=start
      - **input** `input_s0_1_0_1_0_0` —   · type: text; fieldName: office-name; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
      - **text** `text_s0_1_0_1_0_1` — Nome do escritório · role: label; labelFor: office-name · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
      - **input** `input_s0_1_0_1_1_0` —   · type: text; fieldName: office-cnpj; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
      - **text** `text_s0_1_0_1_1_1` — CNPJ · role: label; labelFor: office-cnpj · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
      - **grid** `grid_s0_1_0_1_2` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":314.0}], rows=["auto","auto"]
        - **input** `input_s0_1_0_1_2_0_0` —   · type: email; fieldName: office-email; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
        - **text** `text_s0_1_0_1_2_0_1` — E-mail · role: label; labelFor: office-email · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
        - **input** `input_s0_1_0_1_2_1_0` —   · type: tel; fieldName: office-phone; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
        - **text** `text_s0_1_0_1_2_1_1` — Telefone · role: label; labelFor: office-phone · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
      - **input** `input_s0_1_0_1_3_0` —   · type: text; fieldName: office-address; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
      - **text** `text_s0_1_0_1_3_1` — Logradouro · role: label; labelFor: office-address · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
      - **grid** `grid_s0_1_0_1_4` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":314.0}], rows=["auto","auto"]
        - **input** `input_s0_1_0_1_4_0_0` —   · type: text; fieldName: office-address-number; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
        - **text** `text_s0_1_0_1_4_0_1` — Número · role: label; labelFor: office-address-number · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
        - **input** `input_s0_1_0_1_4_1_0` —   · type: text; fieldName: office-zip; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
        - **text** `text_s0_1_0_1_4_1_1` — CEP · role: label; labelFor: office-zip · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
      - **grid** `grid_s0_1_0_1_5` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":314.0}], rows=["auto","auto"]
        - **input** `input_s0_1_0_1_5_0_0` —   · type: text; fieldName: office-neighborhood; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
        - **text** `text_s0_1_0_1_5_0_1` — Bairro · role: label; labelFor: office-neighborhood · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
        - **input** `input_s0_1_0_1_5_1_0` —   · type: text; fieldName: office-district; placeholder:   · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
        - **text** `text_s0_1_0_1_5_1_1` — Distrito · role: label; labelFor: office-district · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
      - **grid** `grid_s0_1_0_1_6` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":314.0}], rows=["auto","auto"]
        - **input** `input_s0_1_0_1_6_0_0` —   · type: text; fieldName: office-city; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
        - **text** `text_s0_1_0_1_6_0_1` — Cidade · role: label; labelFor: office-city · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
        - **text** `text_s0_1_0_1_6_1_0` — UF · role: label; labelFor: office-uf · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
        - **input** `input_s0_1_0_1_6_1_1` · type: select; fieldName: office-uf; required: True; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","va… · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=40.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, alignItems=center
      - **grid** `grid_s0_1_0_1_7` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, marginTop=20.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":106.39},{"size":"flex","value":197.61}], rows=["auto"]
        - **button** `voltar_s0_1_0_1_7_0` — Voltar · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center
        - **button** `continuar_s0_1_0_1_7_1` — Continuar · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":161.61}], rows=["auto"]

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| office-name | text | Sim | type: text; fieldName: office-name; placeholder:  ; required: True |
| office-cnpj | text | Sim | type: text; fieldName: office-cnpj; placeholder:  ; required: True |
| office-email | email | Sim | type: email; fieldName: office-email; placeholder:  ; required: True |
| office-phone | tel | Sim | type: tel; fieldName: office-phone; placeholder:  ; required: True |
| office-address | text | Sim | type: text; fieldName: office-address; placeholder:  ; required: True |
| office-address-number | text | Sim | type: text; fieldName: office-address-number; placeholder:  ; required: True |
| office-zip | text | Sim | type: text; fieldName: office-zip; placeholder:  ; required: True |
| office-neighborhood | text | Sim | type: text; fieldName: office-neighborhood; placeholder:  ; required: True |
| office-district | text | Não marcado | type: text; fieldName: office-district; placeholder:   |
| office-city | text | Sim | type: text; fieldName: office-city; placeholder:  ; required: True |
| office-uf | select | Sim | type: select; fieldName: office-uf; required: True; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","va… |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Escritório](../inicio/home-escritorio.md) | conforme origem → 1 |
| [Vínculo com escritório](vinculo-com-escritorio.md) | 0 → 1, conforme origem → 1 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Continuar | [Escritório criado](escritorio-criado.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Escritório criado](escritorio-criado.md) | 1 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Cadastro inicial · Inicial | Título: Dados do escritório (opcional); Textos: Subfluxo Escritório · Dados do escritório · O advogado que cria o Escritório será o responsável/proprietário inicial. · Nome do escritório · CNPJ · E-mail · Telefone · Logradouro · Número · CEP · Bairro · Distrito · Cidade · UF · Voltar · Continuar · Ações/campos:   / input_s0_1_0_1_6_1_1 / Voltar / Continuar |
| 1 | Área profissional · Criar escritório | Título: Criar escritório; Textos: Escritório · Dados do escritório · O advogado que cria o escritório será o responsável proprietário. · Nome do escritório · CNPJ · E-mail · Telefone · Logradouro · Número · CEP · Bairro · Distrito · Cidade · UF · Voltar · Continuar · Ações/campos:   / input_s1_2_0_1_6_1_1 / Voltar / Continuar |

### Estado 1 — Área profissional · Criar escritório
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Criar escritório; layoutRegion: title
- `text_s1_2_0_0_0` text — Escritório
- `text_s1_2_0_0_1` text — Dados do escritório · role: heading
- `text_s1_2_0_0_2` text — O advogado que cria o escritório será o responsável proprietário.
- `input_s1_2_0_1_0_0` input —   · type: text; fieldName: office-name; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_0_1` text — Nome do escritório · role: label; labelFor: office-name
- `input_s1_2_0_1_1_0` input —   · type: text; fieldName: office-cnpj; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_1_1` text — CNPJ · role: label; labelFor: office-cnpj
- `input_s1_2_0_1_2_0_0` input —   · type: email; fieldName: office-email; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_2_0_1` text — E-mail · role: label; labelFor: office-email
- `input_s1_2_0_1_2_1_0` input —   · type: tel; fieldName: office-phone; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_2_1_1` text — Telefone · role: label; labelFor: office-phone
- `input_s1_2_0_1_3_0` input —   · type: text; fieldName: office-address; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_3_1` text — Logradouro · role: label; labelFor: office-address
- `input_s1_2_0_1_4_0_0` input —   · type: text; fieldName: office-address-number; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_4_0_1` text — Número · role: label; labelFor: office-address-number
- `input_s1_2_0_1_4_1_0` input —   · type: text; fieldName: office-zip; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_4_1_1` text — CEP · role: label; labelFor: office-zip
- `input_s1_2_0_1_5_0_0` input —   · type: text; fieldName: office-neighborhood; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_5_0_1` text — Bairro · role: label; labelFor: office-neighborhood
- `input_s1_2_0_1_5_1_0` input —   · type: text; fieldName: office-district; placeholder:   · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_5_1_1` text — Distrito · role: label; labelFor: office-district
- `input_s1_2_0_1_6_0_0` input —   · type: text; fieldName: office-city; placeholder:  ; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
- `text_s1_2_0_1_6_0_1` text — Cidade · role: label; labelFor: office-city
- `text_s1_2_0_1_6_1_0` text — UF · role: label; labelFor: office-uf
- `input_s1_2_0_1_6_1_1` input — type: select; fieldName: office-uf; required: True; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","va… · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, height=20, width=100%, textAlign=start, alignItems=center
- `voltar_s1_2_0_1_7_0` button — Voltar · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=52.88, textAlign=center
- `continuar_s1_2_0_1_7_1` button — Continuar · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=77.45, textAlign=center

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Vínculo com escritório (etapa 3/5; estado 1)
- [advogado · Escritório](../../../05-jornadas/advogado/escritorio.md): Criar escritório (etapa 3/5; estado 1)

---
[Índice geral](../../../README.md)

## Contexto adicional — onboarding profissional

No estado inicial (0), usar H2-A, marca original e subtítulo Advogado; menu e sino ocultos; barra de título Dados do escritório (opcional). O estado 1 Pós-Home permanece H3-A. Entradas: [Escolha de escritório (opcional)](../../advogado/onboarding/escolha-de-escritorio-opcional.md). Continuar leva a [Revisão profissional](../../advogado/onboarding/revisao-profissional.md); Voltar retorna à escolha de escritório. [Jornada de onboarding](../../../05-jornadas/advogado/onboarding.md).
