# Preferências de contato (opcional)

**ID:** `client_contact_preferences`  
**Área:** cliente / onboarding  
**Rota funcional:** `/cliente/onboarding/preferencias-de-contato-opcional`

## 1. Finalidade e acesso

Etapa do onboarding cliente, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-C** — marca original, subtítulo Cliente; sem hambúrguer, sino ou badge. Barra branca com título literal **Preferências de contato (opcional)**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `layout_regions_0`

  - **scroll** `scroll_s0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=0, width=100%, textAlign=start

    - **container** `container_s0_1` — main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=100%, width=100%, maxWidth=100%, textAlign=start

      - **container** `container_s0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=0, paddingLeft=0, textAlign=start

        - **container** `container_s0_1_0_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=18.0, textAlign=start

          - **text** `text_s0_1_0_0_0` — Onboarding do Cliente · color=#b88932, fontSize=12.0, fontWeight=800, width=100%, maxWidth=100%, marginBottom=10.0, textAlign=start

          - **text** `text_s0_1_0_0_1` — Como prefere ser contatado? · color=#10233f, fontSize=27.16, fontWeight=700, width=100%, maxWidth=100%, textAlign=start

          - **text** `text_s0_1_0_0_2` — Essas preferências orientam o contato depois que um profissional aceitar a solicitação. · color=#667085, fontSize=14.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

        - **form** `form_s0_1_0_1` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=18.0, paddingTop=18.0, paddingLeft=18.0, textAlign=start

          - **row** `row_s0_1_0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, gap=8.0, marginBottom=12.0, textAlign=start

            - **button** `whatsapp_s0_1_0_1_0_0` — WhatsApp · backgroundColor=#10233f, color=#ffffff, fontSize=11.0, fontWeight=800, width=78.39, maxWidth=100%, borderTopLeftRadius=999.0, paddingTop=8.0, paddingLeft=11.0, textAlign=center

            - **button** `ligacao_s0_1_0_1_0_1` — Ligação · backgroundColor=#ffffff, color=#10233f, fontSize=11.0, fontWeight=800, width=65.58, maxWidth=100%, borderTopLeftRadius=999.0, paddingTop=8.0, paddingLeft=11.0, textAlign=center

            - **button** `e_mail_s0_1_0_1_0_2` — E-mail · backgroundColor=#ffffff, color=#10233f, fontSize=11.0, fontWeight=800, width=57.02, maxWidth=100%, borderTopLeftRadius=999.0, paddingTop=8.0, paddingLeft=11.0, textAlign=center

          - **stack** `stack_s0_1_0_1_1` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=14.0, textAlign=start

            - **input** `input_s0_1_0_1_1_0` — client-best-time · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, minHeight=57, width=100%, borderTopLeftRadius=12.0, paddingTop=22.0, paddingLeft=14.0, textAlign=start

            - **text** `text_s0_1_0_1_1_1` — Melhor horário · color=#10233f, fontSize=10.0, fontWeight=800, maxWidth=calc(100% - 20px), textAlign=start

          - **row** `row_s0_1_0_1_2` · backgroundColor=#f3f6fa, color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=12.0, paddingTop=12.0, paddingLeft=13.0, gap=8.0, textAlign=start

            - **text** `text_s0_1_0_1_2_0` — Privacidade · color=#10233f, fontSize=11.0, fontWeight=700, width=61.77, maxWidth=100%, textAlign=start

            - **text** `text_s0_1_0_1_2_1` — Os dados de contato só são compartilhados após o profissional aceitar a solicitação. · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

          - **grid** `grid_s0_1_0_1_3` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, gap=9.0, textAlign=start

            - **button** `salvar_preferencias_s0_1_0_1_3_0` — Salvar preferências · backgroundColor=#10233f, color=#ffffff, fontSize=14.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=18.0, alignItems=center, textAlign=center

            - **button** `skip_preferences` — Agora não · backgroundColor=#ffffff, color=#10233f, fontSize=13, fontWeight=700, minHeight=46, width=100%, borderRadius=11

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| Melhor horário (`client-best-time`) | text | Não | Conforme o tipo do campo |

## 5. Entradas e saídas

Entradas: [Confirme sua localização](confirme-sua-localizacao.md), [Informe sua localização](informe-sua-localizacao.md).

| Ação | Destino | Condição |

|---|---|---|

| Salvar preferências | [Onboarding concluído](onboarding-concluido.md) | Preferências opcionais |

| Agora não | [Onboarding concluído](onboarding-concluido.md) | Pula etapa |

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

[Onboarding cliente](../../../05-jornadas/cliente/onboarding.md)
