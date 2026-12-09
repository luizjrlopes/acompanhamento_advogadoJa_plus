> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Central de ajuda

**ID:** `support_help`
**Área:** compartilhadas / suporte
**Rota funcional:** `/{perfil}/suporte/central-de-ajuda`

## 1. Finalidade e contexto
Tela de central de ajuda. Textos de orientação apresentados: Dúvidas frequentes da conta de cliente. · ← Suporte · Como encontro um advogado? · Use a Home para buscar profissionais e aplicar os filtros disponíveis..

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
- `title_header`: title: Central de ajuda; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Central de ajuda; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_intro` — Dúvidas frequentes da conta de cliente. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **button** `back` — ← Suporte · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, minHeight=44.3, height=auto, maxWidth=100%, width=98.78, textAlign=left
          - **container** `faqs` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0_0_0_0` — Como encontro um advogado? · maxWidth=100%
            - **text** `answer` — Use a Home para buscar profissionais e aplicar os filtros disponíveis. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0_1_0_0` — Como envio uma solicitação? · maxWidth=100%
            - **text** `answer_s0_2_0_0_0_0_1_3_0_1_1` — Escolha um profissional e envie a solicitação de contato pelo perfil público. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0_2_0_0` — Quando o contato é liberado? · maxWidth=100%
            - **text** `answer_s0_2_0_0_0_0_1_3_0_2_1` — O contato é liberado conforme o fluxo após o aceite do profissional. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0_3_0_0` — Onde acompanho minhas solicitações? · maxWidth=100%
            - **text** `answer_s0_2_0_0_0_0_1_3_0_3_1` — Use Minhas solicitações para acompanhar os estados de cada pedido. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0_4_0_0` — Como encerro ou avalio uma experiência? · maxWidth=100%
            - **text** `answer_s0_2_0_0_0_0_1_3_0_4_1` — As ações de encerramento e avaliação ficam disponíveis no fluxo da solicitação quando aplicáveis. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_3_0_5_0_0` — Como atualizo meus dados? · maxWidth=100%
            - **text** `answer_s0_2_0_0_0_0_1_3_0_5_1` — Use Meu perfil e Configurações para revisar dados e preferências da conta. · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, marginTop=14.0, marginBottom=14.0, maxWidth=100%, width=100%, textAlign=start
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Configurações](../../cliente/configuracoes/configuracoes.md) | conforme origem → 0 |
| [Suporte](../../cliente/configuracoes/suporte.md) | 0 → 0, conforme origem → 0 |
| [Central de suporte](../../advogado/configuracoes/central-de-suporte.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Retorno / ação conforme estado | Consultar sequência abaixo | Conforme contexto |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Central de ajuda | Título: Central de ajuda; Textos: Dúvidas frequentes da conta de cliente. · ← Suporte · Como encontro um advogado? · Use a Home para buscar profissionais e aplicar os filtros disponíveis. · Como envio uma solicitação? · Escolha um profissional e envie a solicitação de contato pelo perfil público. · Quando o contato é liberado? · O contato é liberado conforme o fluxo após o aceite do profissional. · Onde acompanho minhas solicitações? · Use Minhas solicitações para acompanhar os estados de cada pedido. · Como encerro ou avalio uma experiência? · As ações de encerramento e avaliação ficam disponíveis no fluxo da solicitação quando aplicáveis. · Como atualizo meus dados? · Use Meu perfil e Configurações para revisar dados e preferências da conta. · Ações/campos: ← Suporte |
| 1 | Central de ajuda | Título: Central de ajuda; Textos: ← Suporte · Dúvidas frequentes da conta profissional. · Como funciona a validação da OAB? · Acompanhe o status em Configurações › Validação da OAB e atualize os dados quando necessário. · Como altero minhas preferências de atendimento? · Use Preferências Atendimento para disponibilidade, modalidades, região, raio e especialidades. · Onde altero meus horários? · A Agenda concentra dias, horários habituais e indisponibilidades pontuais. · Onde vejo meus atendimentos? · A área Atendimentos organiza solicitações, atendimentos em andamento e encerrados. · Como funcionam planos e recursos? · Os planos liberam recursos tecnológicos de acordo com os entitlements definidos para cada nível. · Como funciona o Escritório? · Os recursos de equipe e distribuição dependem das permissões e do plano aplicável à conta profissional. · Ações/campos: ← Suporte |

### Estado 1 — Central de ajuda
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
- `shared_title_1` title_header — title: Central de ajuda; layoutRegion: title
- `suporte_s1_2_0_0_0_0_0_0_0` button — ← Suporte · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, gap=6.0, marginBottom=14.0, height=15, maxWidth=100%, width=61.67, textAlign=center, alignItems=center
- `text_s1_2_0_0_0_0_0_0_1_1` text — Dúvidas frequentes da conta profissional.
- `text_s1_2_0_0_0_0_0_0_2_0_0_0_0` text — Como funciona a validação da OAB?
- `text_s1_2_0_0_0_0_0_0_2_0_0_1` text — Acompanhe o status em Configurações › Validação da OAB e atualize os dados quando necessário.
- `text_s1_2_0_0_0_0_0_0_2_0_1_0_0` text — Como altero minhas preferências de atendimento?
- `text_s1_2_0_0_0_0_0_0_2_0_1_1` text — Use Preferências Atendimento para disponibilidade, modalidades, região, raio e especialidades.
- `text_s1_2_0_0_0_0_0_0_2_0_2_0_0` text — Onde altero meus horários?
- `text_s1_2_0_0_0_0_0_0_2_0_2_1` text — A Agenda concentra dias, horários habituais e indisponibilidades pontuais.
- `text_s1_2_0_0_0_0_0_0_2_0_3_0_0` text — Onde vejo meus atendimentos?
- `text_s1_2_0_0_0_0_0_0_2_0_3_1` text — A área Atendimentos organiza solicitações, atendimentos em andamento e encerrados.
- `text_s1_2_0_0_0_0_0_0_2_0_4_0_0` text — Como funcionam planos e recursos?
- `text_s1_2_0_0_0_0_0_0_2_0_4_1` text — Os planos liberam recursos tecnológicos de acordo com os entitlements definidos para cada nível.
- `text_s1_2_0_0_0_0_0_0_2_0_5_0_0` text — Como funciona o Escritório?
- `text_s1_2_0_0_0_0_0_0_2_0_5_1` text — Os recursos de equipe e distribuição dependem das permissões e do plano aplicável à conta profissional.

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Central de ajuda (etapa 3/3; estado 0)
- [cliente · Configurações](../../../05-jornadas/cliente/configuracoes.md): Central de ajuda (etapa 3/3; estado 0)

---
[Índice geral](../../../README.md)
