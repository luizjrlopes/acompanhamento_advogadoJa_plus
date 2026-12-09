> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Contatos liberados

**ID:** `client_contacts`
**Área:** cliente / contatos-liberados
**Rota funcional:** `/cliente/contatos-liberados/contatos-liberados`

## 1. Finalidade e contexto
Tela de contatos liberados. Textos de orientação apresentados: Profissional exemplo · Família · contato liberado · Dra. Ana Souza · Criminal · contato liberado.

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
- `title_header`: title: Contatos liberados; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Contatos liberados; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `v221` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, maxWidth=100%, width=100%, textAlign=start
          - **container** `v210` · role: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, minHeight=522.0, maxWidth=100%, width=100%, textAlign=start
            - **button** `v211` — Profissional exemplo · Família · contato liberado · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, marginBottom=12.0, minHeight=72, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
              - **text** `v213` — Profissional exemplo · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=800, lineHeight=normal, marginBottom=4.0, maxWidth=100%, width=100%, textAlign=left
              - **text** `v214` — Família · contato liberado · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=600, lineHeight=16.8, marginTop=4.0, maxWidth=100%, width=100%, textAlign=left
              - **text** `text_s0_2_0_0_0_0_1_0_0_1` — › · color=#b88932, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=800, lineHeight=normal, height=28.0, maxWidth=100%, width=8.0, textAlign=left
            - **button** `v211_s0_2_0_0_0_0_1_0_1` — Dra. Ana Souza · Criminal · contato liberado · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, marginBottom=12.0, minHeight=72, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
              - **text** `v213_s0_2_0_0_0_0_1_0_1_0_0` — Dra. Ana Souza · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=800, lineHeight=normal, marginBottom=4.0, maxWidth=100%, width=100%, textAlign=left
              - **text** `v214_s0_2_0_0_0_0_1_0_1_0_1` — Criminal · contato liberado · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=600, lineHeight=16.8, marginTop=4.0, maxWidth=100%, width=100%, textAlign=left
              - **text** `text_s0_2_0_0_0_0_1_0_1_1` — › · color=#b88932, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=800, lineHeight=normal, height=28.0, maxWidth=100%, width=8.0, textAlign=left
            - **button** `v211_s0_2_0_0_0_0_1_0_2` — Dra. Laura Campos · Trabalhista · contato liberado · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, marginBottom=12.0, minHeight=72, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
              - **text** `v213_s0_2_0_0_0_0_1_0_2_0_0` — Dra. Laura Campos · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=15.0, fontWeight=800, lineHeight=normal, marginBottom=4.0, maxWidth=100%, width=100%, textAlign=left
              - **text** `v214_s0_2_0_0_0_0_1_0_2_0_1` — Trabalhista · contato liberado · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=600, lineHeight=16.8, marginTop=4.0, maxWidth=100%, width=100%, textAlign=left
              - **text** `text_s0_2_0_0_0_0_1_0_2_1` — › · color=#b88932, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=800, lineHeight=normal, height=28.0, maxWidth=100%, width=8.0, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| Entrada inicial / menu / sessão | Conforme contexto da área |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Selecionar contato | [Detalhe da solicitação](../solicitacoes/detalhe-da-solicitacao.md) | 1 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Detalhe da solicitação](../solicitacoes/detalhe-da-solicitacao.md) | 0 → 1 |
| [Minhas solicitações](../solicitacoes/minhas-solicitacoes.md) | 2 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Contatos liberados · Coleção integrada · 3 contatos aceitos | Título: Contatos liberados; Textos: Profissional exemplo · Família · contato liberado · Dra. Ana Souza · Criminal · contato liberado · Dra. Laura Campos · Trabalhista · contato liberado · Ações/campos: Profissional exemplo · Família · contato liberado · › / Dra. Ana Souza · Criminal · contato liberado · › / Dra. Laura Campos · Trabalhista · contato liberado · › |
| 1 | Contatos liberados · 2 contatos liberados | Título: Contatos liberados; Textos: Dra. Ana Souza · Criminal · contato liberado · Dra. Laura Campos · Trabalhista · contato liberado · Ações/campos: Dra. Ana Souza · Criminal · contato liberado · › / Dra. Laura Campos · Trabalhista · contato liberado · › |
| 2 | Contatos liberados · Nenhum contato | Título: Contatos liberados; Textos: Nenhum contato liberado. |
| 3 | Contatos liberados · Menu aberto | Título: Contatos liberados; Textos: Profissional exemplo · Família · contato liberado · Dra. Ana Souza · Criminal · contato liberado · Dra. Laura Campos · Trabalhista · contato liberado · Ações/campos: Profissional exemplo · Família · contato liberado · › / Dra. Ana Souza · Criminal · contato liberado · › / Dra. Laura Campos · Trabalhista · contato liberado · › |

### Estado 1 — Contatos liberados · 2 contatos liberados
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Contatos liberados; layoutRegion: title
- `v211` button — Dra. Ana Souza · Criminal · contato liberado · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, marginBottom=12.0, minHeight=72, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
- `v213` text — Dra. Ana Souza
- `v214` text — Criminal · contato liberado
- `text_s1_2_0_0_0_0_1_0_0_1` text — ›
- `v211_s1_2_0_0_0_0_1_0_1` button — Dra. Laura Campos · Trabalhista · contato liberado · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, marginBottom=12.0, minHeight=72, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
- `v213_s1_2_0_0_0_0_1_0_1_0_0` text — Dra. Laura Campos
- `v214_s1_2_0_0_0_0_1_0_1_0_1` text — Trabalhista · contato liberado
- `text_s1_2_0_0_0_0_1_0_1_1` text — ›

### Estado 2 — Contatos liberados · Nenhum contato
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_2` title_header — title: Contatos liberados; layoutRegion: title
- `text_s2_2_0_0_0_0_1_0_0_0` text — Nenhum contato liberado.

### Estado 3 — Contatos liberados · Menu aberto
- `shared_header_grid_s3_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_3` title_header — title: Contatos liberados; layoutRegion: title
- `v211` button — Profissional exemplo · Família · contato liberado · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, marginBottom=12.0, minHeight=72, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
- `v213` text — Profissional exemplo
- `v214` text — Família · contato liberado
- `text_s3_2_0_0_0_0_1_0_0_1` text — ›
- `v211_s3_2_0_0_0_0_1_0_1` button — Dra. Ana Souza · Criminal · contato liberado · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, marginBottom=12.0, minHeight=72, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
- `v213_s3_2_0_0_0_0_1_0_1_0_0` text — Dra. Ana Souza
- `v214_s3_2_0_0_0_0_1_0_1_0_1` text — Criminal · contato liberado
- `text_s3_2_0_0_0_0_1_0_1_1` text — ›
- `v211_s3_2_0_0_0_0_1_0_2` button — Dra. Laura Campos · Trabalhista · contato liberado · › · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=14.0, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, marginBottom=12.0, minHeight=72, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
- `v213_s3_2_0_0_0_0_1_0_2_0_0` text — Dra. Laura Campos
- `v214_s3_2_0_0_0_0_1_0_2_0_1` text — Trabalhista · contato liberado
- `text_s3_2_0_0_0_0_1_0_2_1` text — ›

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
- [cliente · Contatos liberados](../../../05-jornadas/cliente/contatos-liberados.md): WhatsApp (etapa 1/4; estado 0); Ligação (etapa 1/4; estado 0); Nenhum contato (etapa 1/2; estado 2)

---
[Índice geral](../../../README.md)
