# Atendimentos — V1

**ID:** `lawyer_atendimentos` · **Rota de referência:** `/advogado/atendimentos/atendimentos` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório.

- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.

## Critérios de aceite

- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Atendimentos

**ID:** `lawyer_atendimentos`
**Área:** advogado / atendimentos
**Rota funcional:** `/advogado/atendimentos/atendimentos`

## 1. Finalidade e contexto
Tela de atendimentos. Textos de orientação apresentados: Área profissional · Acompanhe os contatos que já saíram da caixa de entrada da Home. · Solicitadas · 2.

## 2. Acesso e sinais de contexto
Sessão Advogado com OAB validada. Atuar somente sobre solicitação/atendimento associado ao profissional.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Atendimentos; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Atendimentos; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_0_0_0` — Área profissional · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_0_0_2` — Acompanhe os contatos que já saíram da caixa de entrada da Home. · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=16.0, marginBottom=16.0, maxWidth=100%, width=100%, textAlign=start
            - **container** `container_s0_2_0_0_0_0_0_0_1` — Estados dos atendimentos · accessibleName: Estados dos atendimentos · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **button** `solicitadas_2_s0_2_0_0_0_0_0_0_1_0` — Solicitadas · 2 · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=96.59, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_1_0_0` — Solicitadas · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_1_0_1` — 2 · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=center
              - **button** `em_andamento_2_s0_2_0_0_0_0_0_0_1_1` — Em andamento · 2 · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=122.14, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_1_1_0` — Em andamento · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_1_1_1` — 2 · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=center
              - **button** `encerrados_2_s0_2_0_0_0_0_0_0_1_2` — Encerrados · 2 · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=100.34, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_1_2_0` — Encerrados · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_1_2_1` — 2 · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=center
            - **container** `container_s0_2_0_0_0_0_0_0_2_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_0_0` — Solicitadas · role: heading · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=700, lineHeight=normal, marginTop=19.92, marginBottom=19.92, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_0_1` — Registros desta etapa no protótipo. · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=16.0, marginBottom=16.0, maxWidth=100%, width=100%, textAlign=start
              - **button** `solicitada_hoje_08_42_mariana_s_dir_s0_2_0_0_0_0_0_0_2_0_1_0` — Solicitada · hoje, 08:42 · Mariana S. · Direito de Família · Contato solicitado · Online · › · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=146.84, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_0_0_0_0` — Solicitada · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_0_0_0_1_0` — hoje, 08:42 · maxWidth=100%
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_0_0_1` — Mariana S. · role: heading · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=15.6, fontWeight=700, lineHeight=normal, marginTop=15.6, marginBottom=15.6, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_0_0_2` — Direito de Família · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_0_0_3` — Contato solicitado · Online · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, marginTop=13.33, marginBottom=13.33, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_0_1` — › · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=center
              - **button** `solicitada_ontem_17_10_joao_r_direi_s0_2_0_0_0_0_0_0_2_0_1_1` — Solicitada · ontem, 17:10 · João R. · Direito do Consumidor · Contato prioritário · Presencial · › · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, minHeight=146.84, height=auto, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1_0_0_0` — Solicitada · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1_0_0_1_0` — ontem, 17:10 · maxWidth=100%
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1_0_1` — João R. · role: heading · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=15.6, fontWeight=700, lineHeight=normal, marginTop=15.6, marginBottom=15.6, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1_0_2` — Direito do Consumidor · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1_0_3` — Contato prioritário · Presencial · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, marginTop=13.33, marginBottom=13.33, maxWidth=100%, width=100%, textAlign=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_1_1_1` — › · color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Contato aceito](contato-aceito.md) | conforme origem → 0 |
| [Encerrado](encerrado.md) | conforme origem → 0 |
| [Nenhuma nova solicitação](../inicio/sem-solicitacoes.md) | conforme origem → 0 |
| [Contato liberado](contato-liberado.md) | 0 → 0 |
| [Em andamento](em-andamento.md) | conforme origem → 0 |
| [Aceitas](aceitas.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Solicitadas | [Solicitações recebidas](solicitacoes-recebidas.md) | 0 |
| Em andamento | [Em andamento](em-andamento.md) | 0 |
| Encerrado | [Encerrado](encerrado.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Encerrado](encerrado.md) | 0 → 0 |
| [Solicitações recebidas](solicitacoes-recebidas.md) | 0 → 0 |
| [Em andamento](em-andamento.md) | 0 → 0 |
| [Aceitas](aceitas.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Atendimentos | Título: Atendimentos; Textos: Área profissional · Acompanhe os contatos que já saíram da caixa de entrada da Home. · Solicitadas · 2 · Em andamento · Encerrados · Registros desta etapa no protótipo. · Solicitada · hoje, 08:42 · Mariana S. · Direito de Família · Contato solicitado · Online · ontem, 17:10 · João R. · Direito do Consumidor · Contato prioritário · Presencial · Ações/campos: Solicitadas · 2 / Em andamento · 2 / Encerrados · 2 / Solicitada · hoje, 08:42 · Mariana S. · Direito de Família · Contato solicitado · Online · › / Solicitada · ontem, 17:10 · João R. · Direito do Consumidor · Contato prioritário · Presencial · › |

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
- [advogado · Atendimentos](../../../05-jornadas/advogado/atendimentos.md): Solicitadas · aceitar (etapa 1/6; estado 0); Solicitadas · recusar (etapa 1/5; estado 0); Aceitas (etapa 1/5; estado 0); Em andamento (etapa 1/3; estado 0); Encerrar atendimento (etapa 1/4; estado 0); Encerrados (etapa 1/2; estado 0)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): OAB validada · Online (etapa 6/6; estado 0)

---
[Índice geral](../../../README.md)
