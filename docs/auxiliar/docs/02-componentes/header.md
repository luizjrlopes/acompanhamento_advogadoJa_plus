# Cabeçalho compartilhado
**ID:** `header`
## Função e composição
Componente compartilhado. A tela informa as propriedades de contexto; preservar identidade e ordem visual.
## Propriedades
| Propriedade | Tipo | Obrigatória |
|---|---|---|
| `subtitle` | string | Não |
| `showMenu` | boolean | Não |
| `showNotifications` | boolean | Não |
| `menuNodeRef` | string | Não |
| `notificationsNodeRef` | string | Não |
| `notificationIcon` | string | Não |
| `notificationCount` | string | Não |

## Estrutura visual e estilo
- `header_root` · row · role: banner · backgroundColor=#10233f, color=#ffffff, gap=10, paddingTop=10, paddingRight=18, paddingBottom=10, paddingLeft=18, minHeight=64, width=100%, alignItems=center
- `menu_button` · button — Abrir menu · accessibleName: Abrir menu · backgroundColor=#ffffff14, color=#ffffff, borderRadius=10, gap=4, height=40, width=40, alignItems=center, justifyContent=center, position=relative
- `line_0` · container · backgroundColor=#ffffff, borderRadius=2, height=2, width=18
- `line_1` · container · backgroundColor=#ffffff, borderRadius=2, height=2, width=18
- `line_2` · container · backgroundColor=#ffffff, borderRadius=2, height=2, width=18
- `header_brand` · brand · subtitle: `props.subtitle`
- `header_space` · container
- `notifications_button` · button — Notificações · accessibleName: Notificações · backgroundColor=#ffffff14, color=#ffffff, borderRadius=10, gap=4, height=40, width=40, alignItems=center, justifyContent=center, position=relative
- `bell` · image · height=22, width=22
- `badge` · text — `props.notificationCount` · backgroundColor=#d9b65b, color=#10233f, fontSize=10, fontWeight=800, borderRadius=10, textAlign=center, position=absolute

## Variações de uso — revisão 1.1
| Modelo | Contexto | Subtítulo | Menu | Sino | Barra de título |
|---|---|---|---|---|---|
| H0 | Splash e boas-vindas | — | Não | Não | Não |
| H1 | AUTH, login e cadastro | Oculto | Não | Não | Sim |
| H2-C | Onboarding cliente | Cliente | Não | Não | Sim |
| H2-A | Onboarding advogado | Advogado | Não | Não | Sim |
| H3-C | Home/Pós-Home cliente | Cliente | Sim | Sim | Sim |
| H3-A | Home/Pós-Home advogado | Advogado | Sim | Sim | Sim |

Login: título literal **Login**. Escritório, Estudante e IA preservam perfil de origem. `office_create` estado 0 usa H2-A; estado 1 usa H3-A. Badge condicional; não ocultar sino na ausência de badge. As telas complementares internas seguem H3 sem exceção. Menu abre overlay sem trocar tela; sino abre Notificações. Header e barra de título não rolam com o Main. O botão Voltar, quando necessário, pertence ao Main.

[Definição visual completa v1.1](../../headers/AdvogadoJa_Headers_Definicao_v1.1.md).
