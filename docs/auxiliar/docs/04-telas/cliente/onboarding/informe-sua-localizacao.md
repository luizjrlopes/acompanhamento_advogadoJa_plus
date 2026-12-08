# Informe sua localização

**ID:** `client_location_manual`  
**Área:** cliente / onboarding  
**Rota funcional:** `/cliente/onboarding/informe-sua-localizacao`

## 1. Finalidade e acesso

Etapa do onboarding cliente, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-C** — marca original, subtítulo Cliente; sem hambúrguer, sino ou badge. Barra branca com título literal **Informe sua localização**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `regions`

  - **column** `onboard_body` · color=#172033, width=100%, gap=14

    - **text** `heading` — Onde você está? · color=#10233f, fontSize=24, fontWeight=800

    - **text** `intro` — Informe sua cidade para encontrar profissionais que atendem na sua região. · color=#667085, fontSize=13

    - **column** `form` · backgroundColor=#ffffff, width=100%, borderRadius=14, gap=10

      - **text** `city_label` — Cidade · color=#10233f, fontSize=12, fontWeight=700

      - **input** `city` — city · backgroundColor=#ffffff, color=#10233f, fontSize=14, minHeight=48, width=100%, borderRadius=10

      - **text** `uf_label` — Estado (UF) · color=#10233f, fontSize=12, fontWeight=700

      - **input** `uf` — uf · backgroundColor=#ffffff, color=#10233f, fontSize=14, minHeight=48, width=100%, borderRadius=10

    - **button** `confirm_manual` — Confirmar localização · backgroundColor=#10233f, color=#ffffff, fontSize=14, fontWeight=800, minHeight=48, width=100%, borderRadius=11

    - **button** `back_manual` — Voltar · backgroundColor=#ffffff, color=#10233f, fontSize=13, fontWeight=700, minHeight=46, width=100%, borderRadius=11

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| city (`city`) | text | Sim | Conforme o tipo do campo |

| uf (`uf`) | select | Sim | Selecionar, AC, AL, AP, AM, BA, CE, DF, ES, GO, MA, MT, MS, MG, PA, PB, PR, PE, PI, RJ, RN, RS, RO, RR, SC, SP, SE, TO |

## 5. Entradas e saídas

Entradas: [Confirme sua localização](confirme-sua-localizacao.md), [Localização indisponível](localizacao-indisponivel.md), [Localização](localizacao.md).

| Ação | Destino | Condição |

|---|---|---|

| Confirmar localização | [Preferências de contato (opcional)](preferencias-de-contato-opcional.md) | Cidade e UF preenchidas; ou conclusão se preferências forem puladas |

| Voltar | [Localização](localizacao.md) | Retorno |

| Confirmar localização | [Onboarding concluído](onboarding-concluido.md) | Caminho sem preferências |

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
