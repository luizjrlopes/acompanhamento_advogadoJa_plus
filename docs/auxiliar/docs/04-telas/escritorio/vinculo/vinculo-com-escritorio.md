# Vínculo com escritório

**ID:** `office_link`
**Área:** escritorio / vinculo
**Rota funcional:** `/advogado/escritorio/vinculo/vinculo-com-escritorio`

## 1. Finalidade e contexto
Tela de vínculo com escritório. Textos de orientação apresentados: Meu vínculo com escritório · O escritório é uma área adicional do advogado, não um novo perfil. · Atuação individual · Continue utilizando a área profissional sem criar um escritório..

## 2. Acesso e sinais de contexto
Sessão Advogado. Fluxo de criação, solicitação ou convite disponível antes do vínculo ativo, via Configurações.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Vínculo com escritório; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Vínculo com escritório; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **grid** `grid_s0_2_0` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=normal, gap=12.0, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":352.0}], rows=["auto","auto","auto","auto","auto"]
      - **text** `text_s0_2_0_0` — Meu vínculo com escritório · role: heading · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=23.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
      - **text** `text_s0_2_0_1` — O escritório é uma área adicional do advogado, não um novo perfil. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, maxWidth=100%, textAlign=start
      - **grid** `grid_s0_2_0_2` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":318.0}], rows=["auto","auto","auto"]
        - **text** `text_s0_2_0_2_0` — Atuação individual · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **text** `text_s0_2_0_2_1` — Continue utilizando a área profissional sem criar um escritório. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, maxWidth=100%, textAlign=start
        - **button** `voltar_ao_inicio_s0_2_0_2_2` — Voltar ao início · backgroundColor=#ffffff, color=#173c6b, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=700, lineHeight=normal, borderTopLeftRadius=9.0, borderTopColor=#cbd8e7, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=42, height=auto, maxWidth=100%, width=100%, textAlign=center
      - **grid** `grid_s0_2_0_3` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":318.0}], rows=["auto","auto","auto"]
        - **text** `text_s0_2_0_3_0` — Criar meu escritório · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **text** `text_s0_2_0_3_1` — Cadastre o ambiente organizacional associado à sua conta. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, maxWidth=100%, textAlign=start
        - **button** `criar_escritorio_s0_2_0_3_2` — Criar escritório · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=700, lineHeight=normal, borderTopLeftRadius=9.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=40, height=auto, maxWidth=100%, width=100%, textAlign=center
      - **grid** `grid_s0_2_0_4` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":318.0}], rows=["auto","auto","auto"]
        - **text** `text_s0_2_0_4_0` — Convites recebidos · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **text** `text_s0_2_0_4_1` — Consulte convites para integrar uma equipe. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=19.5, maxWidth=100%, textAlign=start
        - **button** `ver_convite_de_exemplo_s0_2_0_4_2` — Ver convite de exemplo · backgroundColor=#10233f, color=#ffffff, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=700, lineHeight=normal, borderTopLeftRadius=9.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=40, height=auto, maxWidth=100%, width=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Configurações](../../advogado/configuracoes/configuracoes.md) | 0 → 0, conforme origem → 0 |
| [Escritório](../inicio/home-escritorio.md) | conforme origem → 0 |
| [Convite recusado](convite-recusado.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Criar escritório | [Dados do escritório (opcional)](criar-escritorio.md) | 1 |
| Ver convite | [Convite de escritório](convite-de-escritorio.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Dados do escritório (opcional)](criar-escritorio.md) | 0 → 1 |
| [Escritório](../inicio/home-escritorio.md) | 0 → 3 |
| [Convite de escritório](convite-de-escritorio.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Vínculo com escritório | Título: Vínculo com escritório; Textos: Meu vínculo com escritório · O escritório é uma área adicional do advogado, não um novo perfil. · Atuação individual · Continue utilizando a área profissional sem criar um escritório. · Voltar ao início · Criar meu escritório · Cadastre o ambiente organizacional associado à sua conta. · Criar escritório · Convites recebidos · Consulte convites para integrar uma equipe. · Ver convite de exemplo · Ações/campos: Voltar ao início / Criar escritório / Ver convite de exemplo |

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Vínculo com escritório (etapa 2/5; estado 0)
- [advogado · Escritório](../../../05-jornadas/advogado/escritorio.md): Criar escritório (etapa 2/5; estado 0); Aceitar convite (etapa 2/5; estado 0); Recusar convite (etapa 2/4; estado 0); Convite pendente (etapa 2/3; estado 0); Vínculo suspenso (etapa 2/3; estado 0)

---
[Índice geral](../../../README.md)
