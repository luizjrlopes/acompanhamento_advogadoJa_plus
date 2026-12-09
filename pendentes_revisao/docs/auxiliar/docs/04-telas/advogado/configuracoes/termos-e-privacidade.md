> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Termos e privacidade

**ID:** `lawyer_termos_e_privacidade`
**Área:** advogado / configuracoes
**Rota funcional:** `/advogado/configuracoes/termos-e-privacidade`

## 1. Finalidade e contexto
Tela de termos e privacidade. Textos de orientação apresentados: ← Voltar às Configurações · Consulte os documentos e consentimentos associados à sua conta. · T · Termos de uso.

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
- `title_header`: title: Termos e privacidade; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Termos e privacidade; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **button** `voltar_as_configuracoes_s0_2_0_0_0_0_0_0_0` — ← Voltar às Configurações · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=100%, textAlign=center, alignItems=center
        - **text** `text_s0_2_0_0_0_0_0_0_1_1` — Consulte os documentos e consentimentos associados à sua conta. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=6.0, maxWidth=100%, width=100%, textAlign=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_2` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":362.0}], rows=["auto","auto","auto"]
          - **button** `t_termos_de_uso_regras_de_utilizaca_s0_2_0_0_0_0_0_0_2_0` — T · Termos de uso · Regras de utilização da plataforma para este perfil. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_2_0_0` — T · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=11.0, maxWidth=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":40.0}], rows=[40.0]
            - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_0` — Termos de uso · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1` — Regras de utilização da plataforma para este perfil. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_0_2` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=25.0, fontWeight=900, lineHeight=normal, maxWidth=100%, textAlign=left
          - **button** `p_politica_de_privacidade_como_os_d_s0_2_0_0_0_0_0_0_2_1` — P · Política de privacidade · Como os dados deste perfil são tratados. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_2_1_0` — P · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=11.0, maxWidth=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":40.0}], rows=[40.0]
            - **text** `text_s0_2_0_0_0_0_0_0_2_1_1_0` — Política de privacidade · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_1_1_1` — Como os dados deste perfil são tratados. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_1_2` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=25.0, fontWeight=900, lineHeight=normal, maxWidth=100%, textAlign=left
          - **button** `consentimentos_consulte_e_atualize__s0_2_0_0_0_0_0_0_2_2` — ✓ · Consentimentos · Consulte e atualize autorizações aplicáveis à conta. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_2_2_0` — ✓ · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=11.0, maxWidth=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":40.0}], rows=[40.0]
            - **text** `text_s0_2_0_0_0_0_0_0_2_2_1_0` — Consentimentos · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_2_1_1` — Consulte e atualize autorizações aplicáveis à conta. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_2_2_2` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=25.0, fontWeight=900, lineHeight=normal, maxWidth=100%, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Preferências salvas](preferencias-salvas.md) | conforme origem → 0 |
| [Configurações](configuracoes.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Termos de uso | [Documento legal](../../compartilhadas/conta/documento-legal.md) | 2 |
| Política de privacidade | [Documento legal](../../compartilhadas/conta/documento-legal.md) | 3 |
| Consentimentos | [Consentimentos](consentimentos.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Consentimentos](consentimentos.md) | 0 → 0 |
| [Documento legal](../../compartilhadas/conta/documento-legal.md) | 0 → 0, 0 → 1 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Termos e privacidade | Título: Termos e privacidade; Textos: ← Voltar às Configurações · Consulte os documentos e consentimentos associados à sua conta. · T · Termos de uso · Regras de utilização da plataforma para este perfil. · P · Política de privacidade · Como os dados deste perfil são tratados. · ✓ · Consentimentos · Consulte e atualize autorizações aplicáveis à conta. · Ações/campos: ← Voltar às Configurações / T · Termos de uso · Regras de utilização da plataforma para este perfil. · › / P · Política de privacidade · Como os dados deste perfil são tratados. · › / ✓ · Consentimentos · Consulte e atualize autorizações aplicáveis à conta. · › |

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Termos de uso (etapa 2/3; estado 0); Privacidade (etapa 2/3; estado 0); Consentimentos (etapa 2/4; estado 0)

---
[Índice geral](../../../README.md)
