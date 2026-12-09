# Configurações de Cliente — V1

**ID:** `client_settings` · **Rota de referência:** `/cliente/configuracoes` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados.

- **DEC-NAV-001**: Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados. Configurações da conta e Perfis e áreas são permanentes. Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas. Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.

## Critérios de aceite

- Simular só Cliente, só Advogado e ambos.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Configurações

**ID:** `client_settings`
**Área:** cliente / configuracoes
**Rota funcional:** `/cliente/configuracoes/configuracoes`

## 1. Finalidade e contexto
Tela de configurações. Textos de orientação apresentados: Preferências e opções de apoio da sua conta. · Preferências de contato · Defina como prefere receber contatos e comunicações. · WhatsApp.

## 2. Acesso e sinais de contexto
Sessão Cliente. Registros, solicitações e contatos são limitados à própria conta; contato somente após aceite quando aplicável.

## 3. Composição visual e componentes

**H3-C — Cliente:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header.
- `title_header`: title: Configurações; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Configurações; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_intro` — Preferências e opções de apoio da sua conta. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **container** `preferences` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `title` — Preferências de contato · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `intro` — Defina como prefere receber contatos e comunicações. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `channel_whatsapp` — WhatsApp · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=81.33, textAlign=left
            - **button** `channel_phone` — Ligação · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=67.36, textAlign=left
            - **button** `channel_email` — E-mail · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=58.02, textAlign=left
            - **grid** `time_label` · role: label · color=#344054, fontSize=13.0, fontWeight=600, lineHeight=18.85, gap=5.0, marginTop=12.0, marginBottom=12.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":322.0}], rows=["auto","auto"]
              - **text** `time_title` — Melhor horário · color=#344054, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=600, lineHeight=18.85, maxWidth=100%, width=100%, textAlign=start
              - **input** `time` — Ex.: 18h às 21h · type: text; placeholder: Ex.: 18h às 21h · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, borderTopLeftRadius=9.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=11.0, paddingBottom=11.0, paddingLeft=11.0, minHeight=42.84, height=auto, width=100%, textAlign=start, overflowY=clip
            - **text** `privacy` — Os dados de contato só são compartilhados após o profissional aceitar a solicitação. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **button** `save` — Salvar preferências · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `legal_links` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `legal_title` — Termos e privacidade · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **button** `terms` — Termos de uso  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
            - **button** `privacy_s0_2_0_0_0_0_1_3_2` — Política de privacidade  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
          - **container** `consents` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `title_s0_2_0_0_0_0_1_4_0` — Consentimentos · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_1_4_1_0_0` — Termos de uso — aceite obrigatório registrado · maxWidth=100%
            - **text** `text_s0_2_0_0_0_0_1_4_1_1_0` — Política de privacidade — ciência registrada · maxWidth=100%
            - **text** `notice` — As permissões de localização e notificações do dispositivo também dependem do sistema operacional. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `label_notifications` — Notificações operacionais · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **button** `switch_notifications` — Permitido · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=77.34, textAlign=left
            - **text** `label_location` — Localização pontual · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **button** `switch_location` — Não permitido · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=102.67, textAlign=left
            - **button** `save_s0_2_0_0_0_0_1_4_4` — Salvar autorizações · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **container** `support_links` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `support_title` — Suporte · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **button** `help` — Central de ajuda  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
            - **button** `contact_support` — Falar com o suporte  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
            - **button** `tickets` — Meus chamados  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| Ex.: 18h às 21h | text | Não marcado | type: text; placeholder: Ex.: 18h às 21h |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Preferências salvas](preferencias-salvas.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Termos de uso | [Documento legal](../../compartilhadas/conta/documento-legal.md) | 0 |
| Política de privacidade | [Documento legal](../../compartilhadas/conta/documento-legal.md) | 1 |
| Central de ajuda | [Central de ajuda](../../compartilhadas/suporte/central-de-ajuda.md) | 0 |
| Falar com o suporte | [Falar com o suporte](../../compartilhadas/suporte/falar-com-o-suporte.md) | 0 |
| Meus chamados | [Meus chamados](../../compartilhadas/suporte/meus-chamados.md) | 0 |
| Salvar | [Preferências salvas](preferencias-salvas.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Suporte](suporte.md) | 0 → 0 |
| [Documento legal](../../compartilhadas/conta/documento-legal.md) | 0 → 0, 0 → 1 |
| [Preferências salvas](preferencias-salvas.md) | 0 → 0 |
| [Meus chamados](../../compartilhadas/suporte/meus-chamados.md) | 0 → 1, 0 → 2 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Configurações | Título: Configurações; Textos: Preferências e opções de apoio da sua conta. · Preferências de contato · Defina como prefere receber contatos e comunicações. · WhatsApp · Ligação · E-mail · Melhor horário · Os dados de contato só são compartilhados após o profissional aceitar a solicitação. · Salvar preferências · Termos e privacidade · Termos de uso  › · Política de privacidade  › · Consentimentos · Termos de uso — aceite obrigatório registrado · Política de privacidade — ciência registrada · As permissões de localização e notificações do dispositivo também dependem do sistema operacional. · Notificações operacionais · Permitido · Localização pontual · Não permitido · Salvar autorizações · Suporte · Central de ajuda  › · Falar com o suporte  › · Meus chamados  › · Ações/campos: WhatsApp / Ligação / E-mail / Ex.: 18h às 21h / Salvar preferências / Termos de uso  › / Política de privacidade  › / Permitido / Não permitido / Salvar autorizações / Central de ajuda  › / Falar com o suporte  › / Meus chamados  › |
| 1 | Configurações · Menu aberto | Título: Configurações; Textos: Preferências e opções de apoio da sua conta. · Preferências de contato · Defina como prefere receber contatos e comunicações. · WhatsApp · Ligação · E-mail · Melhor horário · Os dados de contato só são compartilhados após o profissional aceitar a solicitação. · Salvar preferências · Termos e privacidade · Termos de uso  › · Política de privacidade  › · Consentimentos · Termos de uso — aceite obrigatório registrado · Política de privacidade — ciência registrada · As permissões de localização e notificações do dispositivo também dependem do sistema operacional. · Notificações operacionais · Permitido · Localização pontual · Não permitido · Salvar autorizações · Suporte · Central de ajuda  › · Falar com o suporte  › · Meus chamados  › · Ações/campos: WhatsApp / Ligação / E-mail / Ex.: 18h às 21h / Salvar preferências / Termos de uso  › / Política de privacidade  › / Permitido / Não permitido / Salvar autorizações / Central de ajuda  › / Falar com o suporte  › / Meus chamados  › |

### Estado 1 — Configurações · Menu aberto
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Configurações; layoutRegion: title
- `main_intro` text — Preferências e opções de apoio da sua conta.
- `title` text — Preferências de contato · role: heading
- `intro` text — Defina como prefere receber contatos e comunicações.
- `channel_whatsapp` button — WhatsApp · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=81.33, textAlign=left
- `channel_phone` button — Ligação · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=67.36, textAlign=left
- `channel_email` button — E-mail · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=58.02, textAlign=left
- `time_title` text — Melhor horário
- `time` input — Ex.: 18h às 21h · type: text; placeholder: Ex.: 18h às 21h · backgroundColor=#ffffff, color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, borderTopLeftRadius=9.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=11.0, paddingBottom=11.0, paddingLeft=11.0, minHeight=42.84, height=auto, width=100%, textAlign=start, overflowY=clip
- `privacy` text — Os dados de contato só são compartilhados após o profissional aceitar a solicitação.
- `save` button — Salvar preferências · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `legal_title` text — Termos e privacidade · role: heading
- `terms` button — Termos de uso  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
- `privacy_s1_2_0_0_0_0_1_3_2` button — Política de privacidade  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
- `title_s1_2_0_0_0_0_1_4_0` text — Consentimentos · role: heading
- `text_s1_2_0_0_0_0_1_4_1_0_0` text — Termos de uso — aceite obrigatório registrado
- `text_s1_2_0_0_0_0_1_4_1_1_0` text — Política de privacidade — ciência registrada
- `notice` text — As permissões de localização e notificações do dispositivo também dependem do sistema operacional.
- `label_notifications` text — Notificações operacionais
- `switch_notifications` button — Permitido · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=77.34, textAlign=left
- `label_location` text — Localização pontual
- `switch_location` button — Não permitido · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=12.0, fontWeight=650, lineHeight=17.4, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=8.0, paddingRight=10.0, paddingBottom=8.0, paddingLeft=10.0, marginTop=4.0, minHeight=35.39, height=auto, maxWidth=100%, width=102.67, textAlign=left
- `save_s1_2_0_0_0_0_1_4_4` button — Salvar autorizações · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=center
- `support_title` text — Suporte · role: heading
- `help` button — Central de ajuda  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
- `contact_support` button — Falar com o suporte  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left
- `tickets` button — Meus chamados  › · backgroundColor=#ffffff, color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#cbd5e1, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=100%, textAlign=left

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
- [cliente · Configurações](../../../05-jornadas/cliente/configuracoes.md): Preferências e permissões (etapa 1/2; estado 0); Termos de uso (etapa 1/2; estado 0); Política de privacidade (etapa 1/2; estado 0); Central de ajuda (etapa 1/3; estado 0); Abrir chamado (etapa 1/6; estado 0); Chamados · vazio (etapa 1/2; estado 0); Chamado encerrado (etapa 1/2; estado 0)

---
[Índice geral](../../../README.md)
