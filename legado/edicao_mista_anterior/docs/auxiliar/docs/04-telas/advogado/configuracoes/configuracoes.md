# Configurações de Advogado — V1

**ID:** `lawyer_configuracoes` · **Rota de referência:** `/advogado/configuracoes/configuracoes` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados. No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite.

- **DEC-NAV-001**: Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados. Configurações da conta e Perfis e áreas são permanentes. Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas. Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.
- **DEC-ESC-001**: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Sem solicitação espontânea de ingresso. Mostrar módulo Escritório apenas após criação ou vínculo efetivo. OAB validada obrigatória para ambos.

## Critérios de aceite

- Simular só Cliente, só Advogado e ambos.
- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Configurações

**ID:** `lawyer_configuracoes`
**Área:** advogado / configuracoes
**Rota funcional:** `/advogado/configuracoes/configuracoes`

## 1. Finalidade e contexto
Tela de configurações. Textos de orientação apresentados: Área profissional · Preferências operacionais, validação profissional, documentos e suporte. · A · Agenda.

## 2. Acesso e sinais de contexto
Sessão Advogado. A validação OAB controla atuação individual e Online/Offline; não bloquear a edição de dados cadastrais por falta de OAB.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Configurações; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Configurações; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, marginBottom=16.0, maxWidth=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_0` — Área profissional · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=900, lineHeight=normal, marginBottom=6.0, maxWidth=100%, width=100%, textAlign=start
          - **text** `text_s0_2_0_0_0_0_0_0_0_2` — Preferências operacionais, validação profissional, documentos e suporte. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=6.0, maxWidth=100%, width=100%, textAlign=start
        - **grid** `grid_s0_2_0_0_0_0_0_0_1` — Opções de Configurações · role: region; accessibleName: Opções de Configurações · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=9.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":362.0}], rows=["auto","auto","auto","auto","auto"]
          - **button** `a_agenda_dias_horarios_habituais_e__s0_2_0_0_0_0_0_0_1_0` — A · Agenda · Dias, horários habituais e indisponibilidades pontuais. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_1_0_0` — A · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=11.0, maxWidth=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":40.0}], rows=[40.0]
            - **text** `text_s0_2_0_0_0_0_0_0_1_0_1_0` — Agenda · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_0_1_1` — Dias, horários habituais e indisponibilidades pontuais. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_0_2` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=25.0, fontWeight=900, lineHeight=25.0, maxWidth=100%, textAlign=left
          - **button** `preferencias_atendimento_disponibil_s0_2_0_0_0_0_0_0_1_1` — ✓ · Preferências Atendimento · Disponibilidade, modalidades, região, raio e especialidades. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=73, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_1_1_0` — ✓ · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=11.0, maxWidth=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":40.0}], rows=[40.0]
            - **text** `text_s0_2_0_0_0_0_0_0_1_1_1_0` — Preferências Atendimento · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_1_1_1` — Disponibilidade, modalidades, região, raio e especialidades. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_1_2` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=25.0, fontWeight=900, lineHeight=25.0, maxWidth=100%, textAlign=left
          - **button** `o_validacao_da_oab_consulte_o_statu_s0_2_0_0_0_0_0_0_1_2` — O · Validação da OAB · Consulte o status e atualize os dados usados na validação profissional. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=73, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_1_2_0` — O · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=11.0, maxWidth=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":40.0}], rows=[40.0]
            - **text** `text_s0_2_0_0_0_0_0_0_1_2_1_0` — Validação da OAB · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_2_1_1` — Consulte o status e atualize os dados usados na validação profissional. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_2_2` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=25.0, fontWeight=900, lineHeight=25.0, maxWidth=100%, textAlign=left
          - **button** `termos_e_privacidade_termos_de_uso__s0_2_0_0_0_0_0_0_1_3` — § · Termos e privacidade · Termos de uso, política de privacidade e consentimentos da conta profissional. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=73, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_1_3_0` — § · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=11.0, maxWidth=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":40.0}], rows=[40.0]
            - **text** `text_s0_2_0_0_0_0_0_0_1_3_1_0` — Termos e privacidade · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_3_1_1` — Termos de uso, política de privacidade e consentimentos da conta profissional. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_3_2` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=25.0, fontWeight=900, lineHeight=25.0, maxWidth=100%, textAlign=left
          - **button** `suporte_central_de_ajuda_contato_co_s0_2_0_0_0_0_0_0_1_4` — ? · Suporte · Central de ajuda, contato com suporte e chamados. · › · backgroundColor=#ffffff, color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=11.0, paddingTop=12.0, paddingRight=12.0, paddingBottom=12.0, paddingLeft=12.0, minHeight=66, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, columns=[{"size":"fixed","value":42.0},{"size":"flex","value":260.22},{"size":"fixed","value":11.78}], rows=["auto"]
            - **text** `text_s0_2_0_0_0_0_0_0_1_4_0` — ? · backgroundColor=#eef3f8, color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=900, lineHeight=normal, borderTopLeftRadius=11.0, maxWidth=100%, textAlign=left, alignItems=center, columns=[{"size":"flex","value":40.0}], rows=[40.0]
            - **text** `text_s0_2_0_0_0_0_0_0_1_4_1_0` — Suporte · color=#10233f, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_4_1_1` — Central de ajuda, contato com suporte e chamados. · color=#667085, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=14.0, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `text_s0_2_0_0_0_0_0_0_1_4_2` — › · color=#b88932, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=25.0, fontWeight=900, lineHeight=25.0, maxWidth=100%, textAlign=left
    - **button** `office_link_settings` — Vínculo com escritório › · backgroundColor=#ffffff, color=#10233f, fontSize=14, fontWeight=700, borderRadius=12, borderColor=#dbe3ee, borderWidth=1, padding=14, minHeight=48, width=100%, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Preferências salvas](preferencias-salvas.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Agenda | [Agenda semanal](../disponibilidade/agenda-semanal.md) | 0 |
| Preferências atendimento | [Preferências de atendimento](../disponibilidade/preferencias-de-atendimento.md) | 0 |
| Validação da OAB | [Validação da OAB](../validacao-oab/validacao-da-oab.md) | 0 |
| Termos e privacidade | [Termos e privacidade](termos-e-privacidade.md) | 0 |
| Suporte | [Central de suporte](central-de-suporte.md) | 0 |
| Vínculo com escritório | [Vínculo com escritório](../../escritorio/vinculo/vinculo-com-escritorio.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Central de suporte](central-de-suporte.md) | 0 → 0 |
| [Agenda semanal](../disponibilidade/agenda-semanal.md) | 0 → 0 |
| [Preferências de atendimento](../disponibilidade/preferencias-de-atendimento.md) | 0 → 0 |
| [Termos e privacidade](termos-e-privacidade.md) | 0 → 0 |
| [Validação da OAB](../validacao-oab/validacao-da-oab.md) | 0 → 0 |
| [Vínculo com escritório](../../escritorio/vinculo/vinculo-com-escritorio.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Configurações | Título: Configurações; Textos: Área profissional · Preferências operacionais, validação profissional, documentos e suporte. · A · Agenda · Dias, horários habituais e indisponibilidades pontuais. · ✓ · Preferências Atendimento · Disponibilidade, modalidades, região, raio e especialidades. · O · Validação da OAB · Consulte o status e atualize os dados usados na validação profissional. · § · Termos e privacidade · Termos de uso, política de privacidade e consentimentos da conta profissional. · ? · Suporte · Central de ajuda, contato com suporte e chamados. · Vínculo com escritório › · Ações/campos: A · Agenda · Dias, horários habituais e indisponibilidades pontuais. · › / ✓ · Preferências Atendimento · Disponibilidade, modalidades, região, raio e especialidades. · › / O · Validação da OAB · Consulte o status e atualize os dados usados na validação profissional. · › / § · Termos e privacidade · Termos de uso, política de privacidade e consentimentos da conta profissional. · › / ? · Suporte · Central de ajuda, contato com suporte e chamados. · › / Vínculo com escritório › |

## 8. Feedback e comportamento responsivo
Aplicar o padrão de estados transitórios do documento de componentes. Não apresentar sucesso antes da confirmação da ação. Em erro, preservar os dados editados quando seguro; em restrição, manter explicação e retorno. A área principal deve rolar sem encobrir ações; em mobile, manter os controles em largura adequada.

## 9. Critérios de aceite
- [ ] Título, header e menu respeitam o contexto e a composição descrita.
- [ ] Ordem dos elementos, labels, campos e estados correspondem às variações documentadas.
- [ ] Ações de saída abrem a tela correta com o estado e entidade selecionados.
- [ ] Cancelar/voltar preserva o contexto sem registrar sucesso indevido.
- [ ] Restrições de perfil e assinatura respeitam as regras de acesso.
- [ ] Campos e elementos interativos têm rótulo acessível e feedback claro.

## 10. Jornadas relacionadas
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Agenda (etapa 1/3; estado 0); Preferências (etapa 1/3; estado 0); Validação da OAB (etapa 1/3; estado 0); Termos de uso (etapa 1/3; estado 0); Privacidade (etapa 1/3; estado 0); Consentimentos (etapa 1/4; estado 0); Central de ajuda (etapa 1/3; estado 0); Abrir chamado (etapa 1/6; estado 0); Meus chamados (etapa 1/3; estado 0); Vínculo com escritório (etapa 1/5; estado 0)
- [advogado · Escritório](../../../05-jornadas/advogado/escritorio.md): Criar escritório (etapa 1/5; estado 0); Aceitar convite (etapa 1/5; estado 0); Recusar convite (etapa 1/4; estado 0); Convite pendente (etapa 1/3; estado 0); Vínculo suspenso (etapa 1/3; estado 0)
- [advogado · Validar OAB](../../../05-jornadas/advogado/validar-oab.md): Consultar pela configuração (etapa 1/3; estado 0)

---
[Índice geral](../../../README.md)
