# Revisão profissional

**ID:** `lawyer_review`  
**Área:** advogado / onboarding  
**Rota funcional:** `/advogado/onboarding/revisao-profissional`

## 1. Finalidade e acesso

Etapa do onboarding advogado, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-A** — marca original, subtítulo Advogado; sem hambúrguer, sino ou badge. Barra branca com título literal **Revisão profissional**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `layout_regions_0`

  - **scroll** `scroll_s0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=0, width=100%, textAlign=start

    - **container** `container_s0_1` — main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=100%, width=100%, maxWidth=100%, textAlign=start

      - **container** `container_s0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=0, paddingLeft=0, textAlign=start

        - **container** `container_s0_1_0_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=18.0, textAlign=start

          - **text** `text_s0_1_0_0_0` — Onboarding profissional · 8 de 8 · color=#b88932, fontSize=12.0, fontWeight=800, width=100%, maxWidth=100%, marginBottom=10.0, textAlign=start

          - **text** `text_s0_1_0_0_1` — Revise seu perfil · color=#10233f, fontSize=27.16, fontWeight=700, width=100%, maxWidth=100%, textAlign=start

          - **text** `text_s0_1_0_0_2` — Confira seus dados antes de enviar seu perfil para validação. · color=#667085, fontSize=14.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

        - **container** `container_s0_1_0_1` · backgroundColor=#dce4ed, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=999.0, marginBottom=18.0, textAlign=start

        - **container** `container_s0_1_0_2` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=18.0, paddingTop=18.0, paddingLeft=18.0, textAlign=start

          - **container** `container_s0_1_0_2_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

            - **row** `row_s0_1_0_2_0_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, marginBottom=8.0, alignItems=center, textAlign=start

              - **text** `text_s0_1_0_2_0_0_0` — Formação · color=#10233f, fontSize=14.0, fontWeight=700, maxWidth=100%, textAlign=start

              - **button** `editar_s0_1_0_2_0_0_1` — Editar · color=#173c6b, fontSize=11.0, fontWeight=800, width=31.19, maxWidth=100%, paddingTop=5.0, textAlign=center

            - **container** `container_s0_1_0_2_0_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_0_1_0_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_0_1_0_0_0` — Instituição · maxWidth=100%

                - **container** `container_s0_1_0_2_0_1_0_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_0_1_0_1_0` — — · maxWidth=100%

              - **grid** `grid_s0_1_0_2_0_1_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_0_1_1_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_0_1_1_0_0` — Conclusão · maxWidth=100%

                - **container** `container_s0_1_0_2_0_1_1_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_0_1_1_1_0` — — · maxWidth=100%

          - **container** `container_s0_1_0_2_1` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, paddingTop=18.0, textAlign=start

            - **row** `row_s0_1_0_2_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, marginBottom=8.0, alignItems=center, textAlign=start

              - **text** `text_s0_1_0_2_1_0_0` — Atuação · color=#10233f, fontSize=14.0, fontWeight=700, maxWidth=100%, textAlign=start

              - **button** `editar_s0_1_0_2_1_0_1` — Editar · color=#173c6b, fontSize=11.0, fontWeight=800, width=31.19, maxWidth=100%, paddingTop=5.0, textAlign=center

            - **container** `container_s0_1_0_2_1_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_1_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_1_1_0_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_1_1_0_0_0` — Nome profissional · maxWidth=100%

                - **container** `container_s0_1_0_2_1_1_0_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_1_1_0_1_0` — — · maxWidth=100%

              - **grid** `grid_s0_1_0_2_1_1_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_1_1_1_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_1_1_1_0_0` — Início · maxWidth=100%

                - **container** `container_s0_1_0_2_1_1_1_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_1_1_1_1_0` — — · maxWidth=100%

              - **grid** `grid_s0_1_0_2_1_1_2` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_1_1_2_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_1_1_2_0_0` — Descrição · maxWidth=100%

                - **container** `container_s0_1_0_2_1_1_2_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_1_1_2_1_0` — — · maxWidth=100%

          - **container** `container_s0_1_0_2_2` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, paddingTop=18.0, textAlign=start

            - **row** `row_s0_1_0_2_2_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, marginBottom=8.0, alignItems=center, textAlign=start

              - **text** `text_s0_1_0_2_2_0_0` — OAB · color=#10233f, fontSize=14.0, fontWeight=700, maxWidth=100%, textAlign=start

              - **button** `editar_s0_1_0_2_2_0_1` — Editar · color=#173c6b, fontSize=11.0, fontWeight=800, width=31.19, maxWidth=100%, paddingTop=5.0, textAlign=center

            - **container** `container_s0_1_0_2_2_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_2_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_2_1_0_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_2_1_0_0_0` — Inscrição · maxWidth=100%

                - **container** `container_s0_1_0_2_2_1_0_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_2_1_0_1_0` — — · maxWidth=100%

              - **grid** `grid_s0_1_0_2_2_1_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_2_1_1_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_2_1_1_0_0` — Documento · maxWidth=100%

                - **container** `container_s0_1_0_2_2_1_1_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_2_1_1_1_0` — — · maxWidth=100%

          - **container** `container_s0_1_0_2_3` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, paddingTop=18.0, textAlign=start

            - **row** `row_s0_1_0_2_3_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, marginBottom=8.0, alignItems=center, textAlign=start

              - **text** `text_s0_1_0_2_3_0_0` — Áreas e perfil público · color=#10233f, fontSize=14.0, fontWeight=700, maxWidth=100%, textAlign=start

              - **button** `editar_s0_1_0_2_3_0_1` — Editar · color=#173c6b, fontSize=11.0, fontWeight=800, width=31.19, maxWidth=100%, paddingTop=5.0, textAlign=center

            - **container** `container_s0_1_0_2_3_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_3_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_3_1_0_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_3_1_0_0_0` — Especialidades · maxWidth=100%

                - **container** `container_s0_1_0_2_3_1_0_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_3_1_0_1_0` — — · maxWidth=100%

              - **grid** `grid_s0_1_0_2_3_1_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_3_1_1_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_3_1_1_0_0` — Localidade · maxWidth=100%

                - **container** `container_s0_1_0_2_3_1_1_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_3_1_1_1_0` — — · maxWidth=100%

          - **container** `container_s0_1_0_2_4` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, paddingTop=18.0, textAlign=start

            - **row** `row_s0_1_0_2_4_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, marginBottom=8.0, alignItems=center, textAlign=start

              - **text** `text_s0_1_0_2_4_0_0` — Disponibilidade · color=#10233f, fontSize=14.0, fontWeight=700, maxWidth=100%, textAlign=start

              - **button** `editar_s0_1_0_2_4_0_1` — Editar · color=#173c6b, fontSize=11.0, fontWeight=800, width=31.19, maxWidth=100%, paddingTop=5.0, textAlign=center

            - **container** `container_s0_1_0_2_4_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_4_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_4_1_0_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_4_1_0_0_0` — Atendimento · maxWidth=100%

                - **container** `container_s0_1_0_2_4_1_0_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_4_1_0_1_0` — — · maxWidth=100%

              - **grid** `grid_s0_1_0_2_4_1_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_4_1_1_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_4_1_1_0_0` — Raio presencial · maxWidth=100%

                - **container** `container_s0_1_0_2_4_1_1_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_4_1_1_1_0` — — · maxWidth=100%

              - **grid** `grid_s0_1_0_2_4_1_2` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_4_1_2_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_4_1_2_0_0` — Serviços · maxWidth=100%

                - **container** `container_s0_1_0_2_4_1_2_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_4_1_2_1_0` — — · maxWidth=100%

          - **container** `container_s0_1_0_2_5` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, paddingTop=18.0, textAlign=start

            - **row** `row_s0_1_0_2_5_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, marginBottom=8.0, alignItems=center, textAlign=start

              - **text** `text_s0_1_0_2_5_0_0` — Escritório · color=#10233f, fontSize=14.0, fontWeight=700, maxWidth=100%, textAlign=start

              - **button** `editar_s0_1_0_2_5_0_1` — Editar · color=#173c6b, fontSize=11.0, fontWeight=800, width=31.19, maxWidth=100%, paddingTop=5.0, textAlign=center

            - **container** `container_s0_1_0_2_5_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **grid** `grid_s0_1_0_2_5_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_5_1_0_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_5_1_0_0_0` — Vínculo inicial · maxWidth=100%

                - **container** `container_s0_1_0_2_5_1_0_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_5_1_0_1_0` — — · maxWidth=100%

              - **grid** `grid_s0_1_0_2_5_1_1` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=8.0, gap=10.0, textAlign=start

                - **container** `container_s0_1_0_2_5_1_1_0` · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_5_1_1_0_0` — Dados · maxWidth=100%

                - **container** `container_s0_1_0_2_5_1_1_1` · color=#172033, fontSize=12.0, fontWeight=700, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_5_1_1_1_0` — — · maxWidth=100%

          - **grid** `grid_s0_1_0_2_6` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, gap=10.0, textAlign=start

            - **button** `enviar_para_validacao_s0_1_0_2_6_0` — Enviar para validação · backgroundColor=#10233f, color=#ffffff, fontSize=14.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=18.0, alignItems=center, textAlign=center

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| — | — | — | Sem campos editáveis nesta tela |

## 5. Entradas e saídas

Entradas: [Dados do escritório (opcional)](../../escritorio/vinculo/criar-escritorio.md), [Escolha de escritório (opcional)](escolha-de-escritorio-opcional.md).

| Ação | Destino | Condição |

|---|---|---|

| Enviar para validação | [Cadastro profissional concluído](cadastro-profissional-concluido.md) | Envio demonstrativo |

| Editar | [Dados acadêmicos](dados-academicos.md) | Bloco correspondente |

| Editar | [Dados profissionais](dados-profissionais.md) | Bloco correspondente |

| Editar | [Dados da OAB](dados-da-oab.md) | Bloco correspondente |

| Editar | [Áreas de atuação](areas-de-atuacao.md) | Bloco correspondente |

| Editar | [Disponibilidade inicial](disponibilidade-inicial.md) | Bloco correspondente |

| Editar | [Escolha de escritório (opcional)](escolha-de-escritorio-opcional.md) | Bloco correspondente |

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
