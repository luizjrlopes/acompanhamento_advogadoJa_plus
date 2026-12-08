# Confirme sua localização

**ID:** `client_location_confirm`  
**Área:** cliente / onboarding  
**Rota funcional:** `/cliente/onboarding/confirme-sua-localizacao`

## 1. Finalidade e acesso

Etapa do onboarding cliente, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-C** — marca original, subtítulo Cliente; sem hambúrguer, sino ou badge. Barra branca com título literal **Confirme sua localização**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `regions`

  - **column** `onboard_body` · color=#172033, width=100%, gap=14

    - **text** `heading` — Você está nesta região? · color=#10233f, fontSize=24, fontWeight=800

    - **text** `intro` — Confira a cidade antes de continuar. · color=#667085, fontSize=13

    - **column** `location_card` · backgroundColor=#ffffff, width=100%, borderRadius=14, gap=10

      - **text** `pin` — ⌖ · color=#b88932, fontSize=34, fontWeight=800, textAlign=center

      - **text** `detected_city` — Aracaju — SE · color=#10233f, fontSize=24, fontWeight=800

      - **text** `helper` — Usaremos sua cidade para apresentar profissionais próximos. · color=#667085, fontSize=13

    - **button** `confirm_auto` — Confirmar e continuar · backgroundColor=#10233f, color=#ffffff, fontSize=14, fontWeight=800, minHeight=48, width=100%, borderRadius=11

    - **button** `change_city` — Alterar cidade · backgroundColor=#ffffff, color=#10233f, fontSize=13, fontWeight=700, minHeight=46, width=100%, borderRadius=11

    - **button** `back_confirm` — Voltar · backgroundColor=#ffffff, color=#10233f, fontSize=13, fontWeight=700, minHeight=46, width=100%, borderRadius=11

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| — | — | — | Sem campos editáveis nesta tela |

## 5. Entradas e saídas

Entradas: [Localização indisponível](localizacao-indisponivel.md), [Localização](localizacao.md).

| Ação | Destino | Condição |

|---|---|---|

| Confirmar e continuar | [Preferências de contato (opcional)](preferencias-de-contato-opcional.md) | Ou conclusão se preferências forem puladas |

| Alterar cidade | [Informe sua localização](informe-sua-localizacao.md) | Correção manual |

| Voltar | [Localização](localizacao.md) | Retorno |

| Confirmar e continuar | [Onboarding concluído](onboarding-concluido.md) | Caminho sem preferências |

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
