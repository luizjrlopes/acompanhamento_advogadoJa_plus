> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Minha assinatura

**ID:** `student_subscription`
**Área:** estudante / assinatura
**Rota funcional:** `/{perfil}/estudante/assinatura/minha-assinatura`

## 1. Finalidade e contexto
Tela de minha assinatura. Textos de orientação apresentados: Seu Plano Estudante · Consulte o status e gerencie a assinatura sem sair da sua área principal. · Sem plano · Plano.

## 2. Acesso e sinais de contexto
Sessão Cliente ou Advogado. Contratação, histórico e aviso de acesso podem ser consultados antes da ativação, conforme fluxo.

## 3. Composição visual e componentes

**H3-C/H3-A — perfil de origem:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Minha assinatura; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Minha assinatura; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_1_0` — Seu Plano Estudante · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=29.9, marginBottom=8.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_1_1` — Consulte o status e gerencie a assinatura sem sair da sua área principal. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0_1_2` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_0` — Sem plano · backgroundColor=#fff2da, color=#815508, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=14.5, borderTopLeftRadius=999.0, paddingTop=4.0, paddingRight=9.0, paddingBottom=4.0, paddingLeft=9.0, marginBottom=9.0, maxWidth=100%, width=81.06, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_1_0` — Plano · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_1_1` — Plano Estudante · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=18.85, maxWidth=100%, textAlign=right
            - **text** `text_s0_2_0_0_0_0_1_2_2_0` — Situação · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_2_2_1` — Sem plano · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=18.85, maxWidth=100%, textAlign=right
            - **text** `text_s0_2_0_0_0_0_1_2_3` — Conheça o catálogo e os módulos antes de contratar. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `ver_historico_s0_2_0_0_0_0_1_2_4` — Ver histórico · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
            - **button** `contratar_ou_reativar_s0_2_0_0_0_0_1_2_5` — Contratar ou reativar · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `container_s0_2_0_0_0_0_1_3` · backgroundColor=#f5f9ff, color=#365477, fontSize=12.0, fontWeight=400, lineHeight=18.0, borderTopLeftRadius=10.0, borderTopColor=#c9d9ef, paddingTop=12.0, paddingRight=14.0, paddingBottom=12.0, paddingLeft=14.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0` — Condições comerciais e regras de renovação ou cancelamento pendentes. · maxWidth=100%
    - **button** `plan_catalog_access` — Catálogo de cursos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
    - **button** `plan_academic_access` — Dados acadêmicos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
    - **button** `plan_offer_access` — Conhecer Plano Estudante › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Checkout do Plano Estudante](checkout-do-plano-estudante.md) | 1 → 1, conforme origem → 1 |
| [Home Estudante](../inicio/home-estudante.md) | 2 → 2, 3 → 3, conforme origem → contexto do plano |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Histórico | [Histórico do Plano Estudante](historico-do-plano-estudante.md) | 0/1 |
| Contratar ou gerenciar | [Planos Estudante](planos-estudante.md) | 0 |
| Pagamento | [Checkout do Plano Estudante](checkout-do-plano-estudante.md) | 1 |
| Catálogo | [Catálogo de cursos](../cursos/catalogo-de-cursos.md) | 0/1 |
| Dados acadêmicos | [Dados acadêmicos](../dados/dados-academicos.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Histórico do Plano Estudante](historico-do-plano-estudante.md) | 2 → 1 |
| [Planos Estudante](planos-estudante.md) | 3 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Sem plano | Título: Minha assinatura; Textos: Seu Plano Estudante · Consulte o status e gerencie a assinatura sem sair da sua área principal. · Sem plano · Plano · Plano Estudante · Situação · Conheça o catálogo e os módulos antes de contratar. · Ver histórico · Contratar ou reativar · Condições comerciais e regras de renovação ou cancelamento pendentes. · Catálogo de cursos › · Dados acadêmicos › · Conhecer Plano Estudante › · Ações/campos: Ver histórico / Contratar ou reativar / Catálogo de cursos › / Dados acadêmicos › / Conhecer Plano Estudante › |
| 1 | Pagamento pendente | Título: Minha assinatura; Textos: Seu Plano Estudante · Consulte o status e gerencie a assinatura sem sair da sua área principal. · Pagamento pendente · Plano · Plano Estudante · Situação · Aguarde a confirmação do pagamento. O catálogo permanece disponível. · Ver histórico · Acompanhar pagamento · Condições comerciais e regras de renovação ou cancelamento pendentes. · Catálogo de cursos › · Dados acadêmicos › · Conhecer Plano Estudante › · Ações/campos: Ver histórico / Acompanhar pagamento / Catálogo de cursos › / Dados acadêmicos › / Conhecer Plano Estudante › |
| 2 | Plano ativo | Título: Minha assinatura; Textos: Seu Plano Estudante · Consulte o status e gerencie a assinatura sem sair da sua área principal. · Plano ativo · Plano · Plano Estudante · Situação · Acesse os cursos autorizados pelo seu plano. · Ver histórico · Gerenciar assinatura · Condições comerciais e regras de renovação ou cancelamento pendentes. · Catálogo de cursos › · Dados acadêmicos › · Conhecer Plano Estudante › · Ações/campos: Ver histórico / Gerenciar assinatura / Catálogo de cursos › / Dados acadêmicos › / Conhecer Plano Estudante › |
| 3 | Plano vencido | Título: Minha assinatura; Textos: Seu Plano Estudante · Consulte o status e gerencie a assinatura sem sair da sua área principal. · Plano vencido · Plano · Plano Estudante · Situação · Consulte o catálogo e regularize sua assinatura para recuperar os acessos autorizados. · Ver histórico · Contratar ou reativar · Condições comerciais e regras de renovação ou cancelamento pendentes. · Catálogo de cursos › · Dados acadêmicos › · Conhecer Plano Estudante › · Ações/campos: Ver histórico / Contratar ou reativar / Catálogo de cursos › / Dados acadêmicos › / Conhecer Plano Estudante › |

### Estado 1 — Pagamento pendente
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Minha assinatura; layoutRegion: title
- `text_s1_2_0_0_0_0_1_0` text — Seu Plano Estudante · role: heading
- `text_s1_2_0_0_0_0_1_1` text — Consulte o status e gerencie a assinatura sem sair da sua área principal.
- `text_s1_2_0_0_0_0_1_2_0` text — Pagamento pendente
- `text_s1_2_0_0_0_0_1_2_1_0` text — Plano
- `text_s1_2_0_0_0_0_1_2_1_1` text — Plano Estudante
- `text_s1_2_0_0_0_0_1_2_2_0` text — Situação
- `text_s1_2_0_0_0_0_1_2_2_1` text — Pagamento pendente
- `text_s1_2_0_0_0_0_1_2_3` text — Aguarde a confirmação do pagamento. O catálogo permanece disponível.
- `ver_historico_s1_2_0_0_0_0_1_2_4` button — Ver histórico · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `acompanhar_pagamento_s1_2_0_0_0_0_1_2_5` button — Acompanhar pagamento · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s1_2_0_0_0_0_1_3_0` text — Condições comerciais e regras de renovação ou cancelamento pendentes.
- `plan_catalog_access` button — Catálogo de cursos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
- `plan_academic_access` button — Dados acadêmicos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
- `plan_offer_access` button — Conhecer Plano Estudante › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left

### Estado 2 — Plano ativo
- `shared_header_grid_s2_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_2` title_header — title: Minha assinatura; layoutRegion: title
- `text_s2_2_0_0_0_0_1_0` text — Seu Plano Estudante · role: heading
- `text_s2_2_0_0_0_0_1_1` text — Consulte o status e gerencie a assinatura sem sair da sua área principal.
- `text_s2_2_0_0_0_0_1_2_0` text — Plano ativo
- `text_s2_2_0_0_0_0_1_2_1_0` text — Plano
- `text_s2_2_0_0_0_0_1_2_1_1` text — Plano Estudante
- `text_s2_2_0_0_0_0_1_2_2_0` text — Situação
- `text_s2_2_0_0_0_0_1_2_2_1` text — Plano ativo
- `text_s2_2_0_0_0_0_1_2_3` text — Acesse os cursos autorizados pelo seu plano.
- `ver_historico_s2_2_0_0_0_0_1_2_4` button — Ver histórico · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `gerenciar_assinatura_s2_2_0_0_0_0_1_2_5` button — Gerenciar assinatura · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s2_2_0_0_0_0_1_3_0` text — Condições comerciais e regras de renovação ou cancelamento pendentes.
- `plan_catalog_access` button — Catálogo de cursos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
- `plan_academic_access` button — Dados acadêmicos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
- `plan_offer_access` button — Conhecer Plano Estudante › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left

### Estado 3 — Plano vencido
- `shared_header_grid_s3_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_3` title_header — title: Minha assinatura; layoutRegion: title
- `text_s3_2_0_0_0_0_1_0` text — Seu Plano Estudante · role: heading
- `text_s3_2_0_0_0_0_1_1` text — Consulte o status e gerencie a assinatura sem sair da sua área principal.
- `text_s3_2_0_0_0_0_1_2_0` text — Plano vencido
- `text_s3_2_0_0_0_0_1_2_1_0` text — Plano
- `text_s3_2_0_0_0_0_1_2_1_1` text — Plano Estudante
- `text_s3_2_0_0_0_0_1_2_2_0` text — Situação
- `text_s3_2_0_0_0_0_1_2_2_1` text — Plano vencido
- `text_s3_2_0_0_0_0_1_2_3` text — Consulte o catálogo e regularize sua assinatura para recuperar os acessos autorizados.
- `ver_historico_s3_2_0_0_0_0_1_2_4` button — Ver histórico · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `contratar_ou_reativar_s3_2_0_0_0_0_1_2_5` button — Contratar ou reativar · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `text_s3_2_0_0_0_0_1_3_0` text — Condições comerciais e regras de renovação ou cancelamento pendentes.
- `plan_catalog_access` button — Catálogo de cursos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
- `plan_academic_access` button — Dados acadêmicos › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left
- `plan_offer_access` button — Conhecer Plano Estudante › · backgroundColor=#ffffff, color=#173c6b, fontSize=13, fontWeight=700, borderRadius=10, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=44, width=100%, textAlign=left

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
- [advogado · Área Estudante](../../../05-jornadas/advogado/area-estudante.md): Minha assinatura (etapa 2/3; estado 2); Plano vencido (etapa 2/4; estado 3)
- [cliente · Planos](../../../05-jornadas/cliente/planos.md): Estudante · pagamento pendente (etapa 4/4; estado 1)
- [cliente · Área Estudante](../../../05-jornadas/cliente/area-estudante.md): Minha assinatura (etapa 2/3; estado 2); Plano vencido (etapa 2/4; estado 3)

---
[Índice geral](../../../README.md)
