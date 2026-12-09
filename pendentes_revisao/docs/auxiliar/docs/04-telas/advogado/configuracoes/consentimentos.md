> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Consentimentos

**ID:** `lawyer_consentimentos`
**Área:** advogado / configuracoes
**Rota funcional:** `/advogado/configuracoes/consentimentos`

## 1. Finalidade e contexto
Tela de consentimentos. Textos de orientação apresentados: ← Termos e privacidade · Consulte os registros obrigatórios e ajuste autorizações opcionais da conta profissional. · Termos de uso · Aceite obrigatório registrado para uso da plataforma..

## 2. Acesso e sinais de contexto
Sessão Advogado. A validação OAB controla atuação individual e Online/Offline; não bloquear a edição de dados cadastrais por falta de OAB.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Consentimentos; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Consentimentos; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **button** `termos_e_privacidade_s0_2_0_0_0_0_0_0_0` — ← Termos e privacidade · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=141.98, textAlign=center, alignItems=center
        - **text** `text_s0_2_0_0_0_0_0_0_1_1` — Consulte os registros obrigatórios e ajuste autorizações opcionais da conta profissional. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=6.0, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_2` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=15.0, borderTopColor=#dbe3ee, paddingTop=15.0, paddingRight=15.0, paddingBottom=15.0, paddingLeft=15.0, marginTop=12.0, maxWidth=100%, textAlign=start
          - **grid** `grid_s0_2_0_0_0_0_0_0_2_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":330.0}], rows=["auto","auto","auto","auto"]
            - **row** `row_s0_2_0_0_0_0_0_0_2_0_0` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=11.0, paddingRight=11.0, paddingBottom=11.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_2_0_0_0` · type: checkbox; disabled: True · color=#545454, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, marginBottom=3.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_1_0` — Termos de uso · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_1_1` — Aceite obrigatório registrado para uso da plataforma. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=13.05, marginTop=2.0, maxWidth=100%, width=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_2_0_1` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=11.0, paddingRight=11.0, paddingBottom=11.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_2_0_1_0` · type: checkbox; disabled: True · color=#545454, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, marginBottom=3.0, height=18, width=18, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1_0` — Política de privacidade · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1_1` — Ciência registrada no cadastro da conta profissional. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=13.05, marginTop=2.0, maxWidth=100%, width=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_2_0_2` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=11.0, paddingRight=11.0, paddingBottom=11.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_2_0_2_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, marginBottom=3.0, height=18, width=17.23, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_2_1_0` — Notificações operacionais · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_2_1_1` — Permitir avisos sobre solicitações, validação e atividades da conta. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=13.05, marginTop=2.0, maxWidth=100%, width=100%, textAlign=start
            - **row** `row_s0_2_0_0_0_0_0_0_2_0_3` · role: label · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, gap=10.0, paddingTop=11.0, paddingRight=11.0, paddingBottom=11.0, paddingLeft=11.0, maxWidth=100%, width=100%, textAlign=start, alignItems=start
              - **input** `input_s0_2_0_0_0_0_0_0_2_0_3_0` · type: checkbox · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=1.0, marginBottom=3.0, height=18, width=14.78, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_3_1_0` — Uso pontual de localização · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_3_1_1` — Autorizar localização quando necessária para facilitar a configuração regional. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=9.0, fontWeight=400, lineHeight=13.05, marginTop=2.0, maxWidth=100%, width=100%, textAlign=start
          - **button** `salvar_alteracoes_s0_2_0_0_0_0_0_0_2_1_0` — Salvar alterações · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=10.0, paddingTop=9.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| input_s0_2_0_0_0_0_0_0_2_0_0_0 | checkbox | Não marcado | type: checkbox; disabled: True |
| input_s0_2_0_0_0_0_0_0_2_0_1_0 | checkbox | Não marcado | type: checkbox; disabled: True |
| input_s0_2_0_0_0_0_0_0_2_0_2_0 | checkbox | Não marcado | type: checkbox |
| input_s0_2_0_0_0_0_0_0_2_0_3_0 | checkbox | Não marcado | type: checkbox |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Termos e privacidade](termos-e-privacidade.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Salvar | [Preferências salvas](preferencias-salvas.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Preferências salvas](preferencias-salvas.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Consentimentos | Título: Consentimentos; Textos: ← Termos e privacidade · Consulte os registros obrigatórios e ajuste autorizações opcionais da conta profissional. · Termos de uso · Aceite obrigatório registrado para uso da plataforma. · Política de privacidade · Ciência registrada no cadastro da conta profissional. · Notificações operacionais · Permitir avisos sobre solicitações, validação e atividades da conta. · Uso pontual de localização · Autorizar localização quando necessária para facilitar a configuração regional. · Salvar alterações · Ações/campos: ← Termos e privacidade / input_s0_2_0_0_0_0_0_0_2_0_0_0 / input_s0_2_0_0_0_0_0_0_2_0_1_0 / input_s0_2_0_0_0_0_0_0_2_0_2_0 / input_s0_2_0_0_0_0_0_0_2_0_3_0 / Salvar alterações |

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Consentimentos (etapa 3/4; estado 0)

---
[Índice geral](../../../README.md)
