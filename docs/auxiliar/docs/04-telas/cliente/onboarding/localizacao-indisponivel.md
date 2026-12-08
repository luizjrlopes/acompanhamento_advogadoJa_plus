# Localização indisponível

**ID:** `client_location_unavailable`  
**Área:** cliente / onboarding  
**Rota funcional:** `/cliente/onboarding/localizacao-indisponivel`

## 1. Finalidade e acesso

Etapa do onboarding cliente, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-C** — marca original, subtítulo Cliente; sem hambúrguer, sino ou badge. Barra branca com título literal **Localização indisponível**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `regions`

  - **column** `onboard_body` · color=#172033, width=100%, gap=14

    - **text** `pin` — ⌖ · color=#b88932, fontSize=34, fontWeight=800, textAlign=center

    - **text** `heading` — Não conseguimos acessar sua localização · color=#10233f, fontSize=24, fontWeight=800

    - **text** `intro` — Verifique as permissões de localização do seu dispositivo ou informe sua cidade manualmente. · color=#667085, fontSize=13

    - **button** `retry_location` — Tentar novamente · backgroundColor=#10233f, color=#ffffff, fontSize=14, fontWeight=800, minHeight=48, width=100%, borderRadius=11

    - **button** `manual_fallback` — Informar cidade manualmente · backgroundColor=#ffffff, color=#10233f, fontSize=13, fontWeight=700, minHeight=46, width=100%, borderRadius=11

    - **button** `back_unavailable` — Voltar · backgroundColor=#ffffff, color=#10233f, fontSize=13, fontWeight=700, minHeight=46, width=100%, borderRadius=11

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| — | — | — | Sem campos editáveis nesta tela |

## 5. Entradas e saídas

Entradas: [Localização](localizacao.md).

| Ação | Destino | Condição |

|---|---|---|

| Tentar novamente | [Confirme sua localização](confirme-sua-localizacao.md) | Nova tentativa bem-sucedida no protótipo |

| Informar cidade manualmente | [Informe sua localização](informe-sua-localizacao.md) | Alternativa manual |

| Voltar | [Localização](localizacao.md) | Retorno |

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
