# Áreas de atuação — V1

**ID:** `lawyer_areas` · **Rota de referência:** `/advogado/onboarding/areas-de-atuacao` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Preservar o catálogo, a seleção de áreas de atuação e as especialidades já implementadas; não substituir por catálogo do HTML cadastral auxiliar. Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento.

- **DEC-PRO-004**: Preservar o catálogo, a seleção de áreas de atuação e as especialidades já implementadas; não substituir por catálogo do HTML cadastral auxiliar. 
- **DEC-PRO-002**: Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento. Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais.

## Critérios de aceite

- Comparar catálogo e regras existentes antes e depois da futura implementação.
- Concluir com os mínimos e sem foto ou biografia.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Áreas de atuação

**ID:** `lawyer_areas`  
**Área:** advogado / onboarding  
**Rota funcional:** `/advogado/onboarding/areas-de-atuacao`

## 1. Finalidade e acesso

Etapa do onboarding advogado, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-A** — marca original, subtítulo Advogado; sem hambúrguer, sino ou badge. Barra branca com título literal **Áreas de atuação**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `layout_regions_0`

  - **scroll** `scroll_s0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=0, width=100%, textAlign=start

    - **container** `container_s0_1` — main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=100%, width=100%, maxWidth=100%, textAlign=start

      - **container** `container_s0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=0, paddingLeft=0, textAlign=start

        - **container** `container_s0_1_0_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=18.0, textAlign=start

          - **text** `text_s0_1_0_0_0` — Onboarding profissional · 4 de 8 · color=#b88932, fontSize=12.0, fontWeight=800, width=100%, maxWidth=100%, marginBottom=10.0, textAlign=start

          - **text** `text_s0_1_0_0_2` — Selecione as áreas do Direito em que você atua. · color=#667085, fontSize=14.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

        - **container** `container_s0_1_0_1` · backgroundColor=#dce4ed, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=999.0, marginBottom=18.0, textAlign=start

        - **form** `form_s0_1_0_2` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=18.0, paddingTop=18.0, paddingLeft=18.0, textAlign=start

          - **container** `container_s0_1_0_2_0` — group · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=14.0, textAlign=start

            - **stack** `stack_s0_1_0_2_0_0` — summary · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, minHeight=62.0, width=100%, maxWidth=100%, borderTopLeftRadius=12.0, paddingTop=25.0, paddingLeft=14.0, textAlign=start

              - **text** `text_s0_1_0_2_0_0_0` — Especialidades · color=#10233f, fontSize=10.0, fontWeight=800, maxWidth=calc(100% - 20px), textAlign=start

              - **text** `text_s0_1_0_2_0_0_1` — Selecionar especialidades · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **text** `text_s0_1_0_2_0_0_2` — ▼ · color=#10233f, fontSize=12.0, fontWeight=400, textAlign=start

            - **grid** `grid_s0_1_0_2_0_1` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, borderTopLeftRadius=12.0, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_0` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_0_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_0_1` — Criminal · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_1` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_1_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_1_1` — Cível · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_2` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_2_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_2_1` — Trabalhista · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_3` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_3_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_3_1` — Consumidor · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_4` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_4_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_4_1` — Família · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_5` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_5_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_5_1` — Previdenciário · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_6` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_6_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_6_1` — Direito Intelectual · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_7` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_7_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_7_1` — Tributário · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_8` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_8_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_8_1` — Trânsito · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_9` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_9_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_9_1` — Imobiliário · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_10` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_10_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_10_1` — Bancário · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_11` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_11_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_11_1` — Empresarial · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_12` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=46.0, width=100%, maxWidth=100%, paddingTop=10.0, paddingLeft=13.0, gap=10.0, alignItems=center, textAlign=start

                - **input** `input_s0_1_0_2_0_1_12_0` · color=#000000, fontSize=16.0, fontWeight=400, width=18, marginBottom=3.0, textAlign=start

                - **text** `text_s0_1_0_2_0_1_12_1` — Não sei informar · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

          - **text** `text_s0_1_0_2_1` — Você pode selecionar mais de uma opção. · backgroundColor=#fff8e7, color=#614617, fontSize=12.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=10.0, paddingTop=12.0, paddingLeft=14.0, marginBottom=14.0, textAlign=start

          - **grid** `grid_s0_1_0_2_2` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, gap=10.0, textAlign=start

            - **button** `voltar_s0_1_0_2_2_0` — Voltar · backgroundColor=#ffffff, color=#10233f, fontSize=16.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=16.0, textAlign=center

            - **button** `continuar_s0_1_0_2_2_1` — Continuar · backgroundColor=#10233f, color=#ffffff, fontSize=14.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=18.0, alignItems=center, textAlign=center

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| input_s0_1_0_2_0_1_0_0 (`input_s0_1_0_2_0_1_0_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_1_0 (`input_s0_1_0_2_0_1_1_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_2_0 (`input_s0_1_0_2_0_1_2_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_3_0 (`input_s0_1_0_2_0_1_3_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_4_0 (`input_s0_1_0_2_0_1_4_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_5_0 (`input_s0_1_0_2_0_1_5_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_6_0 (`input_s0_1_0_2_0_1_6_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_7_0 (`input_s0_1_0_2_0_1_7_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_8_0 (`input_s0_1_0_2_0_1_8_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_9_0 (`input_s0_1_0_2_0_1_9_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_10_0 (`input_s0_1_0_2_0_1_10_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_11_0 (`input_s0_1_0_2_0_1_11_0`) | checkbox | Não | Conforme o tipo do campo |

| input_s0_1_0_2_0_1_12_0 (`input_s0_1_0_2_0_1_12_0`) | checkbox | Não | Conforme o tipo do campo |


Selecionar pelo menos uma opção antes de continuar; múltipla seleção permitida.

## 5. Entradas e saídas

Entradas: [Dados da OAB](dados-da-oab.md), [Perfil profissional](perfil-profissional.md), [Revisão profissional](revisao-profissional.md).

| Ação | Destino | Condição |

|---|---|---|

| Continuar | [Perfil profissional](perfil-profissional.md) | Campos obrigatórios válidos |

| Voltar | [Dados da OAB](dados-da-oab.md) | Etapa anterior; primeira etapa retorna ao limite do catálogo |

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
