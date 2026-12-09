> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Suporte

**ID:** `client_support`
**Área:** cliente / configuracoes
**Rota funcional:** `/cliente/configuracoes/suporte`

## 1. Finalidade e contexto
Tela de suporte. Textos de orientação apresentados: Ajuda e contato com a plataforma dentro do contexto da sua conta. · ← Configurações · Central de ajuda  › · Perguntas frequentes e orientações para este perfil..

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
- `title_header`: title: Suporte; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Suporte; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_intro` — Ajuda e contato com a plataforma dentro do contexto da sua conta. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **button** `back` — ← Configurações · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=143.91, textAlign=left
          - **container** `support_menu` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `help` — Central de ajuda  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
            - **text** `hdesc` — Perguntas frequentes e orientações para este perfil. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `contact` — Falar com o suporte  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
            - **text** `cdesc` — Envie uma dúvida, problema ou relato para a equipe. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `tickets` — Meus chamados  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
            - **text** `tdesc` — Acompanhe solicitações já enviadas ao suporte. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Detalhe da solicitação](../solicitacoes/detalhe-da-solicitacao.md) | conforme origem → 0 |
| [Configurações](configuracoes.md) | 0 → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Central de ajuda | [Central de ajuda](../../compartilhadas/suporte/central-de-ajuda.md) | 0 |
| Falar com o suporte | [Falar com o suporte](../../compartilhadas/suporte/falar-com-o-suporte.md) | 0 |
| Meus chamados | [Meus chamados](../../compartilhadas/suporte/meus-chamados.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Falar com o suporte](../../compartilhadas/suporte/falar-com-o-suporte.md) | 0 → 0 |
| [Central de ajuda](../../compartilhadas/suporte/central-de-ajuda.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Suporte | Título: Suporte; Textos: Ajuda e contato com a plataforma dentro do contexto da sua conta. · ← Configurações · Central de ajuda  › · Perguntas frequentes e orientações para este perfil. · Falar com o suporte  › · Envie uma dúvida, problema ou relato para a equipe. · Meus chamados  › · Acompanhe solicitações já enviadas ao suporte. · Ações/campos: ← Configurações / Central de ajuda  › / Falar com o suporte  › / Meus chamados  › |
| 1 | Suporte | Título: Suporte; Textos: ← Voltar às Configurações · Ajuda e contato com a plataforma dentro do contexto da sua conta. · ? · Central de ajuda · Perguntas frequentes e orientações para este perfil. · ✉ · Falar com o suporte · Envie uma dúvida, problema ou relato para a equipe. · # · Meus chamados · Acompanhe solicitações já enviadas ao suporte. · Ações/campos: ← Voltar às Configurações / ? · Central de ajuda · Perguntas frequentes e orientações para este perfil. · › / ✉ · Falar com o suporte · Envie uma dúvida, problema ou relato para a equipe. · › / # · Meus chamados · Acompanhe solicitações já enviadas ao suporte. · › |

### Estado 1 — Suporte
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Suporte; layoutRegion: title
- `voltar_as_configuracoes_s1_2_0_0_0_0_0_0_0` button — ← Voltar às Configurações · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=100%, textAlign=center, alignItems=center
- `text_s1_2_0_0_0_0_0_0_1_1` text — Ajuda e contato com a plataforma dentro do contexto da sua conta.
- `central_de_ajuda_perguntas_frequent_s1_2_0_0_0_0_0_0_2_0` button — ? · Central de ajuda · Perguntas frequentes e orientações para este perfil. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
- `text_s1_2_0_0_0_0_0_0_2_0_0` text — ?
- `text_s1_2_0_0_0_0_0_0_2_0_1_0` text — Central de ajuda
- `text_s1_2_0_0_0_0_0_0_2_0_1_1` text — Perguntas frequentes e orientações para este perfil.
- `text_s1_2_0_0_0_0_0_0_2_0_2` text — ›
- `falar_com_o_suporte_envie_uma_duvid_s1_2_0_0_0_0_0_0_2_1` button — ✉ · Falar com o suporte · Envie uma dúvida, problema ou relato para a equipe. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
- `text_s1_2_0_0_0_0_0_0_2_1_0` text — ✉
- `text_s1_2_0_0_0_0_0_0_2_1_1_0` text — Falar com o suporte
- `text_s1_2_0_0_0_0_0_0_2_1_1_1` text — Envie uma dúvida, problema ou relato para a equipe.
- `text_s1_2_0_0_0_0_0_0_2_1_2` text — ›
- `meus_chamados_acompanhe_solicitacoe_s1_2_0_0_0_0_0_0_2_2` button — # · Meus chamados · Acompanhe solicitações já enviadas ao suporte. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
- `text_s1_2_0_0_0_0_0_0_2_2_0` text — #
- `text_s1_2_0_0_0_0_0_0_2_2_1_0` text — Meus chamados
- `text_s1_2_0_0_0_0_0_0_2_2_1_1` text — Acompanhe solicitações já enviadas ao suporte.
- `text_s1_2_0_0_0_0_0_0_2_2_2` text — ›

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
- [cliente · Configurações](../../../05-jornadas/cliente/configuracoes.md): Central de ajuda (etapa 2/3; estado 0); Abrir chamado (etapa 2/6; estado 0)

---
[Índice geral](../../../README.md)
