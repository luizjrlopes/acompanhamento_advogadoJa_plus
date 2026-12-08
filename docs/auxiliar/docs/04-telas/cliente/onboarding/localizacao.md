# Localização

**ID:** `client_onboarding_location`  
**Área:** cliente / onboarding  
**Rota funcional:** `/cliente/onboarding/localizacao`

## 1. Finalidade e acesso

Etapa do onboarding cliente, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-C** — marca original, subtítulo Cliente; sem hambúrguer, sino ou badge. Barra branca com título literal **Localização**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `layout_regions_0`

  - **scroll** `scroll_s0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=0, width=100%, textAlign=start

    - **container** `container_s0_1` — main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=100%, width=100%, maxWidth=100%, textAlign=start

      - **container** `container_s0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=0, paddingLeft=0, textAlign=start

        - **container** `container_s0_1_0_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=18.0, textAlign=start

          - **text** `text_s0_1_0_0_0` — Onboarding do Cliente · color=#b88932, fontSize=12.0, fontWeight=800, width=100%, maxWidth=100%, marginBottom=10.0, textAlign=start

          - **text** `text_s0_1_0_0_1` — Profissionais na sua região · color=#10233f, fontSize=27.16, fontWeight=700, width=100%, maxWidth=100%, textAlign=start

          - **text** `text_s0_1_0_0_2` — Usamos a localização para organizar a busca por cidade, raio e modalidade. Você também pode informar a cidade manualmente. · color=#667085, fontSize=14.0, fontWeight=400, width=100%, maxWidth=100%, textAlign=start

        - **stack** `stack_s0_1_0_1` — Mapa ilustrativo · backgroundColor=#eaf0f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=210.0, maxWidth=100%, borderTopLeftRadius=14.0, marginBottom=14.0, textAlign=start

        - **form** `form_s0_1_0_2` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=18.0, paddingTop=18.0, paddingLeft=18.0, textAlign=start

          - **grid** `grid_s0_1_0_2_0` · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, gap=9.0, textAlign=start

            - **button** `permitir_localizacao_e_continuar_s0_1_0_2_0_0` — Permitir localização e continuar · backgroundColor=#10233f, color=#ffffff, fontSize=14.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=18.0, alignItems=center, textAlign=center

            - **button** `informar_cidade_manualmente_s0_1_0_2_0_1` — Informar cidade manualmente · backgroundColor=#ffffff, color=#10233f, fontSize=16.0, fontWeight=800, minHeight=48, width=100%, maxWidth=100%, borderTopLeftRadius=12.0, paddingTop=12.0, paddingLeft=14.0, textAlign=center

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| — | — | — | Sem campos editáveis nesta tela |

## 5. Entradas e saídas

Entradas: [Confirme sua localização](confirme-sua-localizacao.md), [Informe sua localização](informe-sua-localizacao.md), [Localização indisponível](localizacao-indisponivel.md), [Cadastro concluído](../../auth/cadastro/cadastro-concluido.md).

| Ação | Destino | Condição |

|---|---|---|

| Permitir localização e continuar | [Confirme sua localização](confirme-sua-localizacao.md) | Localização disponível |

| Permitir localização e continuar | [Localização indisponível](localizacao-indisponivel.md) | Localização indisponível |

| Informar cidade manualmente | [Informe sua localização](informe-sua-localizacao.md) | Alternativa sem permissão |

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
