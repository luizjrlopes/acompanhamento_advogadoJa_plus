# Escolha de escritório (opcional)

**ID:** `office_intent`  
**Área:** advogado / onboarding  
**Rota funcional:** `/advogado/onboarding/escolha-de-escritorio-opcional`

## 1. Finalidade e acesso

Etapa do onboarding advogado, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-A** — marca original, subtítulo Advogado; sem hambúrguer, sino ou badge. Barra branca com título literal **Escolha de escritório (opcional)**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `layout_regions_0`

  - **scroll** `scroll_s0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=0, width=100%, textAlign=start

    - **container** `container_s0_1` — main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=100%, width=100%, maxWidth=100%, textAlign=start

      - **container** `container_s0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=0, paddingLeft=0, textAlign=start

        - **container** `container_s0_1_0_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=18.0, textAlign=start

          - **text** `text_s0_1_0_0_0` — Onboarding profissional · 7 de 8 · color=#b88932, fontSize=12.0, fontWeight=800, width=100%, maxWidth=100%, marginBottom=10.0, textAlign=start

          - **text** `text_s0_1_0_0_1` — Você terá um escritório? · color=#10233f, fontSize=27.16, fontWeight=700, width=100%, maxWidth=100%, textAlign=start

          - **text** `text_s0_1_0_0_2` — Escolha se deseja cadastrar seu escritório agora ou continuar como profissional individual. · color=#667085, fontSize=14.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

        - **container** `container_s0_1_0_1` · backgroundColor=#dce4ed, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=999.0, marginBottom=18.0, textAlign=start

        - **form** `form_s0_1_0_2` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=18.0, paddingTop=18.0, paddingLeft=18.0, textAlign=start

          - **grid** `grid_s0_1_0_2_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, gap=10.0, textAlign=start

            - **text** `text_s0_1_0_2_0_0` — Escolha como deseja concluir seu cadastro · color=#10233f, fontSize=12.0, fontWeight=800, maxWidth=100%, paddingLeft=2.0, marginBottom=10.0, textAlign=start

            - **grid** `grid_s0_1_0_2_0_1` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=78.0, width=100%, maxWidth=100%, borderTopLeftRadius=14.0, paddingTop=14.0, paddingLeft=14.0, gap=12.0, alignItems=center, textAlign=start

              - **input** `officeintent_s0_1_0_2_0_1_0` · color=#000000, fontSize=16.0, fontWeight=400, textAlign=start

              - **container** `container_s0_1_0_2_0_1_1` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_0_1_1_0` — Não cadastrar escritório agora · color=#10233f, fontSize=14.0, fontWeight=700, width=100%, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_0_1_1_1` — Seguir como profissional individual. Você poderá criar ou entrar em um escritório depois pelo menu. · color=#667085, fontSize=12.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **text** `text_s0_1_0_2_0_1_2` — › · color=#173c6b, fontSize=24.0, fontWeight=500, maxWidth=100%, textAlign=start

            - **grid** `grid_s0_1_0_2_0_2` — label · color=#172033, fontSize=16.0, fontWeight=400, minHeight=78.0, width=100%, maxWidth=100%, borderTopLeftRadius=14.0, paddingTop=14.0, paddingLeft=14.0, gap=12.0, alignItems=center, textAlign=start

              - **input** `officeintent_s0_1_0_2_0_2_0` · color=#000000, fontSize=16.0, fontWeight=400, textAlign=start

              - **container** `container_s0_1_0_2_0_2_1` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_0_2_1_0` — Cadastrar meu escritório · color=#10233f, fontSize=14.0, fontWeight=700, width=100%, maxWidth=100%, textAlign=start

                - **text** `text_s0_1_0_2_0_2_1_1` — Cadastre os dados do seu escritório e gerencie sua equipe. · color=#667085, fontSize=12.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

              - **text** `text_s0_1_0_2_0_2_2` — › · color=#173c6b, fontSize=24.0, fontWeight=500, maxWidth=100%, textAlign=start

          - **grid** `grid_s0_1_0_2_1` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, gap=10.0, textAlign=start

            - **button** `voltar_s0_1_0_2_1_0` — Voltar · backgroundColor=#ffffff, color=#10233f, fontSize=16.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=16.0, textAlign=center

            - **button** `continuar_s0_1_0_2_1_1` — Continuar · backgroundColor=#10233f, color=#ffffff, fontSize=14.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=18.0, alignItems=center, textAlign=center

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| officeintent_s0_1_0_2_0_1_0 (`officeintent_s0_1_0_2_0_1_0`) | radio | Sim | Conforme o tipo do campo |

| officeintent_s0_1_0_2_0_2_0 (`officeintent_s0_1_0_2_0_2_0`) | radio | Sim | Conforme o tipo do campo |


Selecionar uma opção de atuação antes de continuar.

## 5. Entradas e saídas

Entradas: [Disponibilidade inicial](disponibilidade-inicial.md), [Revisão profissional](revisao-profissional.md), [Dados do escritório (opcional)](../../escritorio/vinculo/criar-escritorio.md).

| Ação | Destino | Condição |

|---|---|---|

| Continuar | [Revisão profissional](revisao-profissional.md) | Atuação individual |

| Continuar | [Dados do escritório (opcional)](../../escritorio/vinculo/criar-escritorio.md) | Cadastrar escritório |

| Voltar | [Disponibilidade inicial](disponibilidade-inicial.md) | Retorno |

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
