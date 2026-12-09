# Onboarding concluído — V1

**ID:** `client_onboarding_complete` · **Rota de referência:** `/cliente/onboarding/onboarding-concluido` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis. Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional.

- **DEC-JOR-001**: Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis. Vale tanto Cliente → Advogado quanto Advogado → Cliente. Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la. A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado. Interromper o onboarding adicional não bloqueia áreas concluídas.
- **DEC-JOR-002**: Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional. Etapa incompleta pode precisar ser preenchida novamente. Outro perfil já habilitado continua utilizável.

## Critérios de aceite

- Novo Cliente; novo Advogado; ativação nos dois sentidos; interrupção; tentativa de cadastro duplicado.
- Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Onboarding concluído

**ID:** `client_onboarding_complete`  
**Área:** cliente / onboarding  
**Rota funcional:** `/cliente/onboarding/onboarding-concluido`

## 1. Finalidade e acesso

Etapa do onboarding cliente, após cadastro compartilhado e antes da Home. Preservar o perfil de origem. Não habilitar menu nem notificações antes da conclusão.

## 2. Header, título e layout

**H2-C** — marca original, subtítulo Cliente; sem hambúrguer, sino ou badge. Barra branca com título literal **Onboarding concluído**, sem botão Voltar. Voltar, se previsto, fica no Main. Header e título fixos em relação à rolagem do conteúdo.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Marca](../../../02-componentes/brand.md) · [Layout Base e identidade visual](../../../01-design-visual/identidade-visual.md)

## 3. Hierarquia visual e componentes

- **column** `layout_regions_0`

  - **scroll** `scroll_s0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=0, width=100%, textAlign=start

    - **container** `container_s0_1` — main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, minHeight=100%, width=100%, maxWidth=100%, textAlign=start

      - **container** `container_s0_1_0` · color=#172033, fontSize=16.0, fontWeight=400, width=100%, maxWidth=100%, paddingTop=0, paddingLeft=0, textAlign=start

        - **grid** `grid_s0_1_0_0` · backgroundColor=#10233f, color=#ffffff, fontSize=34.0, fontWeight=800, width=74, maxWidth=100%, borderTopLeftRadius=50%, marginBottom=18.0, alignItems=center, textAlign=start

          - **text** `text_s0_1_0_0_0` — ✓ · maxWidth=100%

        - **text** `text_s0_1_0_1` — Bem-vindo ao AdvogadoJá Plus · color=#b88932, fontSize=12.0, fontWeight=800, maxWidth=100%, marginBottom=10.0, textAlign=start

        - **text** `text_s0_1_0_2` — Tudo pronto! · color=#172033, fontSize=32.0, fontWeight=700, maxWidth=100%, marginBottom=21.44, textAlign=start

        - **text** `text_s0_1_0_3` — Agora você pode encontrar profissionais da advocacia e enviar solicitações de contato. · color=#172033, fontSize=16.0, fontWeight=400, maxWidth=100%, marginBottom=16.0, textAlign=start

        - **row** `row_s0_1_0_4` · backgroundColor=#f3f6fa, color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, borderTopLeftRadius=12.0, paddingTop=12.0, paddingLeft=13.0, gap=8.0, textAlign=start

          - **text** `text_s0_1_0_4_0` — Pronto para começar · color=#10233f, fontSize=11.0, fontWeight=700, maxWidth=100%, textAlign=start

          - **text** `text_s0_1_0_4_1` — Você pode alterar sua localização e suas preferências de contato em Configurações. · color=#667085, fontSize=11.0, fontWeight=400, maxWidth=100%, textAlign=start

        - **button** `ir_para_a_home_do_cliente_s0_1_0_5` — Começar · backgroundColor=#10233f, color=#ffffff, fontSize=14.0, fontWeight=800, minHeight=54, width=100%, maxWidth=100%, borderTopLeftRadius=13.0, paddingTop=14.0, paddingLeft=18.0, alignItems=center, textAlign=center

## 4. Campos e validações

| Campo / ID | Tipo | Obrigatório | Opções e observações |

|---|---|---|---|

| — | — | — | Sem campos editáveis nesta tela |

## 5. Entradas e saídas

Entradas: [Preferências de contato (opcional)](preferencias-de-contato-opcional.md), [Confirme sua localização](confirme-sua-localizacao.md), [Informe sua localização](informe-sua-localizacao.md).

| Ação | Destino | Condição |

|---|---|---|

| Começar | [Home Cliente](../inicio/home-cliente.md) | Conclusão do onboarding |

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
