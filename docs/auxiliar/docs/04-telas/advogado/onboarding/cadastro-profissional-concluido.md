# Cadastro profissional concluído

**ID:** `lawyer_onboarding_complete`  
**Área:** advogado / onboarding  
**Rota funcional:** `/advogado/onboarding/cadastro-profissional-concluido`

## 1. Finalidade e acesso

Etapa do onboarding advogado, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-A** — marca original, subtítulo Advogado; sem hambúrguer, sino ou badge. Barra branca com título literal **Cadastro profissional concluído**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `regions`

  - **column** `onboard_body` · color=#172033, width=100%, gap=14

    - **text** `icon` — ✓ · color=#b88932, fontSize=34, fontWeight=800, textAlign=center

    - **text** `heading` — Seu perfil foi enviado! · color=#10233f, fontSize=24, fontWeight=800

    - **text** `intro` — Recebemos seus dados profissionais. Você poderá acompanhar a validação da sua OAB pela plataforma. · color=#667085, fontSize=13

    - **column** `notice` · backgroundColor=#f8fafc, width=100%, borderRadius=12, gap=8

      - **text** `notice_title` — Validação em análise · color=#10233f, fontSize=12, fontWeight=700

      - **text** `notice_body` — Enquanto a análise estiver pendente, você poderá acessar sua conta e atualizar seus dados. O recebimento de solicitações depende da validação da OAB. · color=#667085, fontSize=13

    - **button** `finish_lawyer` — Acessar minha conta · backgroundColor=#10233f, color=#ffffff, fontSize=14, fontWeight=800, minHeight=48, width=100%, borderRadius=11

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| — | — | — | Sem campos editáveis nesta tela |

## 5. Entradas e saídas

Entradas: [Revisão profissional](revisao-profissional.md).

| Ação | Destino | Condição |

|---|---|---|

| Acessar minha conta | [Home Advogado](../inicio/home-advogado.md) | OAB em análise |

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
