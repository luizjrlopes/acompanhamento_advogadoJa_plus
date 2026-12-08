# Dados acadêmicos

**ID:** `lawyer_academic`  
**Área:** advogado / onboarding  
**Rota funcional:** `/advogado/onboarding/dados-academicos`

## 1. Finalidade e acesso

Etapa do onboarding advogado, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-A** — marca original, subtítulo Advogado; sem hambúrguer, sino ou badge. Barra branca com título literal **Dados acadêmicos**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `layout_regions_0`

  - **scroll** `scroll_s0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=0, width=100%, textAlign=start

    - **container** `container_s0_1` — main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=100%, width=100%, maxWidth=100%, textAlign=start

      - **container** `container_s0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=0, paddingLeft=0, textAlign=start

        - **container** `container_s0_1_0_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=18.0, textAlign=start

          - **text** `text_s0_1_0_0_0` — Onboarding profissional · 1 de 8 · color=#b88932, fontSize=12.0, fontWeight=800, width=100%, maxWidth=100%, marginBottom=10.0, textAlign=start

          - **text** `text_s0_1_0_0_2` — Informe sua formação. Estes dados compõem o cadastro profissional. · color=#667085, fontSize=14.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

        - **container** `container_s0_1_0_1` · backgroundColor=#dce4ed, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=999.0, marginBottom=18.0, textAlign=start

        - **form** `form_s0_1_0_2` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=18.0, paddingTop=18.0, paddingLeft=18.0, textAlign=start

          - **stack** `stack_s0_1_0_2_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=14.0, textAlign=start

            - **input** `input_s0_1_0_2_0_0` — pro-education-institution · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, minHeight=57, width=100%, borderTopLeftRadius=12.0, paddingTop=22.0, paddingLeft=14.0, textAlign=start

            - **text** `text_s0_1_0_2_0_1` — Instituição de ensino · color=#10233f, fontSize=10.0, fontWeight=800, maxWidth=calc(100% - 20px), textAlign=start

          - **stack** `stack_s0_1_0_2_1` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=14.0, textAlign=start

            - **input** `input_s0_1_0_2_1_0` — pro-education-city · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, minHeight=57, width=100%, borderTopLeftRadius=12.0, paddingTop=22.0, paddingLeft=14.0, textAlign=start

            - **text** `text_s0_1_0_2_1_1` — Cidade da instituição · color=#10233f, fontSize=10.0, fontWeight=800, maxWidth=calc(100% - 20px), textAlign=start

          - **stack** `stack_s0_1_0_2_2` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=14.0, textAlign=start

            - **input** `input_s0_1_0_2_2_0` — pro-education-course · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, minHeight=57, width=100%, borderTopLeftRadius=12.0, paddingTop=22.0, paddingLeft=14.0, textAlign=start

            - **text** `text_s0_1_0_2_2_1` — Curso · color=#10233f, fontSize=10.0, fontWeight=800, maxWidth=calc(100% - 20px), textAlign=start

          - **grid** `grid_s0_1_0_2_3` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

            - **stack** `stack_s0_1_0_2_3_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, marginBottom=14.0, textAlign=start

              - **input** `input_s0_1_0_2_3_0_0` — pro-graduation-year · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, minHeight=57, width=100%, borderTopLeftRadius=12.0, paddingTop=22.0, paddingLeft=14.0, textAlign=start

              - **text** `text_s0_1_0_2_3_0_1` — Ano de conclusão · color=#10233f, fontSize=10.0, fontWeight=800, maxWidth=calc(100% - 20px), textAlign=start

            - **stack** `stack_s0_1_0_2_3_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **input** `input_s0_1_0_2_3_1_0` — pro-specialization · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, minHeight=57, width=100%, borderTopLeftRadius=12.0, paddingTop=22.0, paddingLeft=14.0, textAlign=start

              - **text** `text_s0_1_0_2_3_1_1` — Especialização (opcional) · color=#10233f, fontSize=10.0, fontWeight=800, maxWidth=calc(100% - 20px), textAlign=start

          - **grid** `grid_s0_1_0_2_4` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, gap=10.0, textAlign=start

            - **button** `voltar_s0_1_0_2_4_0` — Voltar · backgroundColor=#ffffff, color=#10233f, fontSize=16.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=16.0, textAlign=center

            - **button** `continuar_s0_1_0_2_4_1` — Continuar · backgroundColor=#10233f, color=#ffffff, fontSize=14.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=18.0, alignItems=center, textAlign=center

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| Instituição de ensino (`pro-education-institution`) | text | Sim | Conforme o tipo do campo |

| Cidade da instituição (`pro-education-city`) | text | Sim | Conforme o tipo do campo |

| Curso (`pro-education-course`) | text | Sim | Conforme o tipo do campo |

| Ano de conclusão (`pro-graduation-year`) | number | Sim | Conforme o tipo do campo |

| Especialização (opcional) (`pro-specialization`) | text | Não | Conforme o tipo do campo |

## 5. Entradas e saídas

Entradas: [Dados profissionais](dados-profissionais.md), [Revisão profissional](revisao-profissional.md), [Cadastro concluído](../../auth/cadastro/cadastro-concluido.md).

| Ação | Destino | Condição |

|---|---|---|

| Continuar | [Dados profissionais](dados-profissionais.md) | Campos obrigatórios válidos |

| Voltar | [Cadastro concluído](../../auth/cadastro/cadastro-concluido.md) | Etapa anterior; primeira etapa retorna ao limite do catálogo |

## 6. Estados e feedback

- Inicial: conteúdo e campos definidos acima.
- Validação: impedir avanço com campos obrigatórios inválidos; apresentar mensagem no Main e manter dados preenchidos.
- Voltar/editar: preservar o rascunho durante a jornada.
- Falhas de localização: usar a tela específica de indisponibilidade, sem obrigar autorização de geolocalização.
- Nenhuma operação externa é executada no catálogo.

## 7. Responsividade e critérios de aceite

- Marca, perfil e título respeitam o componente compartilhado; sem menu e sino.
- Conteúdo rola verticalmente, sem sobreposição; campos e ações cabem na largura disponível.
- Ações de avanço, retorno e edição seguem a tabela; não há entrada prematura na Home.
- Preservar rótulos, hierarquia e opções do catálogo; não inventar regras comerciais ou validações não definidas.

## 8. Jornada relacionada

[Onboarding advogado](../../../05-jornadas/advogado/onboarding.md)
