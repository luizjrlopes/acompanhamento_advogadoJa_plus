> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Detalhe da solicitação

**ID:** `client_request_detail`
**Área:** cliente / solicitacoes
**Rota funcional:** `/cliente/solicitacoes/detalhe-da-solicitacao`

## 1. Finalidade e contexto
Tela de detalhe da solicitação. Textos de orientação apresentados: Área · Criminal · Status · Pendente.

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
- `title_header`: title: Detalhe da solicitação; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Detalhe da solicitação; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `v209` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingBottom=, maxWidth=100%, width=100%, textAlign=start
          - **container** `v208` · role: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, minHeight=522.0, maxWidth=100%, width=100%, textAlign=start
            - **grid** `v92` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=12.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto","auto"]
              - **container** `v68` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, maxWidth=100%, width=100%, textAlign=start
              - **grid** `v69` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, marginTop=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto","auto"]
              - **text** `v71` — Área · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
              - **text** `v72` — Criminal · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
              - **text** `v74` — Status · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
              - **text** `v75` — Pendente · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
              - **text** `v77` — Profissional · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
              - **text** `v78` — Dra. Ana Souza · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=right
              - **text** `v79` — Resumo enviado pelo Cliente para triagem de contato. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, marginTop=7.0, maxWidth=100%, textAlign=start
              - **grid** `v80` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, marginTop=2.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":356.0}], rows=["auto","auto"]
              - **button** `v82` — Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **button** `v86` — Cancelar solicitação · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Confirmar contato](../contatos-liberados/confirmar-contato.md) | conforme origem → 1 |
| [Confirmar cancelamento](confirmar-cancelamento.md) | 0 → 3, conforme origem → 0, conforme origem → 3 |
| [Contatos liberados](../contatos-liberados/contatos-liberados.md) | 0 → 1, conforme origem → 1 |
| [Minhas solicitações](minhas-solicitacoes.md) | 0 → 0, 0 → 1, 0 → 2, 0 → 4, 0 → 5, conforme origem → 0–5, conforme situação |
| [Avaliar experiência](avaliar-experiencia.md) | 0 → 5, conforme origem → 4, conforme origem → 5 |
| [Retorno ao AdvogadoJá](../contatos-liberados/retorno-ao-advogadoja.md) | 0 → 1, conforme origem → 1 |
| [Notificações](../../compartilhadas/conta/notificacoes.md) | 0 → 1, conforme origem → 1 |
| [Perfil público do profissional](../inicio/perfil-publico-do-profissional.md) | 1 → 0, 3 → 2 |
| [Encerrar solicitação](encerrar-solicitacao.md) | 0 → 4, conforme origem → 4 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| WhatsApp | [Aviso antes do WhatsApp](../contatos-liberados/aviso-antes-do-whatsapp.md) | 0 |
| Ligar | [Confirmar contato](../contatos-liberados/confirmar-contato.md) | 0 |
| Suporte | [Suporte](../configuracoes/suporte.md) | 0 |
| Encerrar | [Encerrar solicitação](encerrar-solicitacao.md) | 0 |
| Cancelar | [Confirmar cancelamento](confirmar-cancelamento.md) | 0 |
| Avaliar | [Avaliar experiência](avaliar-experiencia.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Confirmar contato](../contatos-liberados/confirmar-contato.md) | 1 → 0 |
| [Confirmar cancelamento](confirmar-cancelamento.md) | 0 → 0 |
| [Avaliar experiência](avaliar-experiencia.md) | 4 → 0 |
| [Aviso antes do WhatsApp](../contatos-liberados/aviso-antes-do-whatsapp.md) | 1 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Detalhe da solicitação · Pendente | Título: Detalhe da solicitação; Textos: Área · Criminal · Status · Pendente · Profissional · Dra. Ana Souza · Resumo enviado pelo Cliente para triagem de contato. · Suporte · Cancelar solicitação · Ações/campos: Suporte / Cancelar solicitação |
| 1 | Detalhe da solicitação · Aceita | Título: Detalhe da solicitação; Textos: Área · Criminal · Status · Contato liberado · Profissional · Dra. Ana Souza · Resumo enviado pelo Cliente para triagem de contato. · WhatsApp · Suporte · Encerrar solicitação · Ligar para o profissional · Ações/campos: WhatsApp / Suporte / Encerrar solicitação / Ligar para o profissional |
| 2 | Detalhe da solicitação · Recusada | Título: Detalhe da solicitação; Textos: Área · Criminal · Status · Recusada · Profissional · Dra. Ana Souza · Resumo enviado pelo Cliente para triagem de contato. · Suporte · Ações/campos: Suporte |
| 3 | Detalhe da solicitação · Cancelada | Título: Detalhe da solicitação; Textos: Área · Criminal · Status · Cancelada · Profissional · Dra. Ana Souza · Resumo enviado pelo Cliente para triagem de contato. · Suporte · Ações/campos: Suporte |
| 4 | Detalhe da solicitação · Encerrada | Título: Detalhe da solicitação; Textos: Área · Criminal · Status · Encerrada · Profissional · Dra. Ana Souza · Resumo enviado pelo Cliente para triagem de contato. · Suporte · Avaliar atendimento · Ações/campos: Suporte / Avaliar atendimento |
| 5 | Detalhe da solicitação · Avaliada | Título: Detalhe da solicitação; Textos: Área · Criminal · Status · Avaliada · Profissional · Dra. Ana Souza · Resumo enviado pelo Cliente para triagem de contato. · Avaliação registrada · Avaliação geral: 5 · Clareza: 4 · Tempo de resposta: 5 · Exemplo de avaliação · Suporte · Ações/campos: Suporte |
| 6 | Detalhe da solicitação · Sem seleção | Título: Detalhe da solicitação; Textos: Nenhuma solicitação selecionada. |

### Estado 1 — Detalhe da solicitação · Aceita
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Detalhe da solicitação; layoutRegion: title
- `v71` text — Área
- `v72` text — Criminal
- `v74` text — Status
- `v75` text — Contato liberado
- `v77` text — Profissional
- `v78` text — Dra. Ana Souza
- `v79` text — Resumo enviado pelo Cliente para triagem de contato.
- `v81` button — WhatsApp · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":320.0}], rows=["auto"]
- `v82` button — Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v83` button — Encerrar solicitação · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v85` button — Ligar para o profissional · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 2 — Detalhe da solicitação · Recusada
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_2` title_header — title: Detalhe da solicitação; layoutRegion: title
- `v71` text — Área
- `v72` text — Criminal
- `v74` text — Status
- `v75` text — Recusada
- `v77` text — Profissional
- `v78` text — Dra. Ana Souza
- `v79` text — Resumo enviado pelo Cliente para triagem de contato.
- `v82` button — Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 3 — Detalhe da solicitação · Cancelada
- `shared_header_grid_s3_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_3` title_header — title: Detalhe da solicitação; layoutRegion: title
- `v71` text — Área
- `v72` text — Criminal
- `v74` text — Status
- `v75` text — Cancelada
- `v77` text — Profissional
- `v78` text — Dra. Ana Souza
- `v79` text — Resumo enviado pelo Cliente para triagem de contato.
- `v82` button — Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 4 — Detalhe da solicitação · Encerrada
- `shared_header_grid_s4_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_4` title_header — title: Detalhe da solicitação; layoutRegion: title
- `v71` text — Área
- `v72` text — Criminal
- `v74` text — Status
- `v75` text — Encerrada
- `v77` text — Profissional
- `v78` text — Dra. Ana Souza
- `v79` text — Resumo enviado pelo Cliente para triagem de contato.
- `v82` button — Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center
- `v87` button — Avaliar atendimento · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 5 — Detalhe da solicitação · Avaliada
- `shared_header_grid_s5_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_5` title_header — title: Detalhe da solicitação; layoutRegion: title
- `v71` text — Área
- `v72` text — Criminal
- `v74` text — Status
- `v75` text — Avaliada
- `v77` text — Profissional
- `v78` text — Dra. Ana Souza
- `v79` text — Resumo enviado pelo Cliente para triagem de contato.
- `v88` text — Avaliação registrada · role: heading
- `v89` text — Avaliação geral: 5 · Clareza: 4 · Tempo de resposta: 5
- `v90` text — Exemplo de avaliação
- `v82` button — Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, minHeight=48, height=auto, maxWidth=100%, width=100%, textAlign=center

### Estado 6 — Detalhe da solicitação · Sem seleção
- `shared_header_grid_s6_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_6` title_header — title: Detalhe da solicitação; layoutRegion: title
- `text_s6_2_0_0_0_0_1_0_0_0_0` text — Nenhuma solicitação selecionada.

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
- [cliente · Contatos liberados](../../../05-jornadas/cliente/contatos-liberados.md): WhatsApp (etapa 2/4; estado 1); Ligação (etapa 2/4; estado 1)
- [cliente · Início](../../../05-jornadas/cliente/inicio.md): Solicitar contato (etapa 5/5; estado 0); Contato aceito (etapa 5/5; estado 1); Contato recusado (etapa 3/3; estado 2)
- [cliente · Minhas solicitações](../../../05-jornadas/cliente/minhas-solicitacoes.md): Aguardando resposta (etapa 2/2; estado 0); Aceita · contato e encerramento (etapa 2/8; estado 1); Aceita · contato e encerramento (etapa 6/8; estado 4); Aceita · contato e encerramento (etapa 8/8; estado 5); Recusada (etapa 2/2; estado 2); Cancelar solicitação (etapa 2/4; estado 0); Cancelar solicitação (etapa 4/4; estado 3); Encerrada · avaliar (etapa 2/4; estado 4); Encerrada · avaliar (etapa 4/4; estado 5); Já avaliada (etapa 2/2; estado 5)
- [cliente · Notificações](../../../05-jornadas/cliente/notificacoes.md): Abrir notificação (etapa 2/2; estado 1)

---
[Índice geral](../../../README.md)
