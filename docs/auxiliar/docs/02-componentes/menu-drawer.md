# Menu lateral
**ID:** `menu_drawer`
## Função e composição
Componente compartilhado. A tela informa as propriedades de contexto; preservar identidade e ordem visual.
## Propriedades
| Propriedade | Tipo | Obrigatória |
|---|---|---|
| `closeNodeRef` | string | Sim |
| `logout` | object | Sim |
| `version` | string | Sim |
| `emergency` | object | Não |

## Estrutura visual e estilo
- `menu_root` · row · height=100%, width=100%, justifyContent=start, position=relative
- `backdrop` · button — Fechar menu · accessibleName: Fechar menu · backgroundColor=#07101e99, position=absolute
- `panel` · column · backgroundColor=#394675, color=#ffffff, minHeight=, height=100%, maxWidth=88%, width=300, position=relative
- `account` · row · backgroundColor=#394675, color=#ffffff, gap=12, paddingTop=26, paddingRight=18, paddingBottom=17, paddingLeft=18, alignItems=center
- `initials` · text — `context.initials` · backgroundColor=#dbeafe, color=#1e3a8a, fontSize=18, fontWeight=800, borderRadius=50%, height=52, width=52, alignItems=center
- `account_text` · column · gap=4
- `name` · text — `context.accountName` · fontSize=15, fontWeight=800
- `role` · text — `context.accountRole` · color=#bfd4f4, fontSize=10, fontWeight=700
- `availability` · button — `context.availabilityLabel` · `context.availabilityDescription` · backgroundColor=#f1f5f9, color=#10233f, borderRadius=10, gap=10, padding=12, marginTop=12, textAlign=left, alignItems=center
- `status_dot` · container · backgroundColor=#64748b, borderRadius=9, height=9, width=9
- `availability_text` · column
- `status` · text — `context.availabilityLabel` · fontSize=13, fontWeight=800
- `status_description` · text — `context.availabilityDescription` · color=#61738a, fontSize=10
- `switch` · row · backgroundColor=#94a3b8, borderRadius=10, padding=3, height=20, width=34, alignItems=center
- `knob` · container · backgroundColor=#ffffff, borderRadius=14, height=14, width=14
- `navigation` · scroll · role: navigation · paddingTop=12, paddingRight=12, paddingBottom=12, paddingLeft=12, minHeight=, overflowY=auto
- `clientItems` · column
- `clientItems_entry` · column
- `clientItems_group_label` · text — `item.label` · color=#b8c8e8, fontSize=10, fontWeight=800, paddingTop=12, paddingBottom=7, paddingLeft=8
- `clientItems_item_button` · button — `item.label` · disabled: `item.disabled` · color=#ffffff, borderRadius=9, gap=13, paddingTop=10, paddingRight=10, paddingBottom=10, paddingLeft=10, minHeight=48, width=100%, textAlign=left, alignItems=center
- `clientItems_item_icon` · image · height=20, width=20
- `clientItems_item_label` · text — `item.label` · fontSize=13, fontWeight=600
- `lawyerItems` · column
- `lawyerItems_entry` · column
- `lawyerItems_group_label` · text — `item.label` · color=#b8c8e8, fontSize=10, fontWeight=800, paddingTop=12, paddingBottom=7, paddingLeft=8
- `lawyerItems_item_button` · button — `item.label` · disabled: `item.disabled` · color=#ffffff, borderRadius=9, gap=13, paddingTop=10, paddingRight=10, paddingBottom=10, paddingLeft=10, minHeight=48, width=100%, textAlign=left, alignItems=center
- `lawyerItems_item_icon` · image · height=20, width=20
- `lawyerItems_item_label` · text — `item.label` · fontSize=13, fontWeight=600
- `restrictedItems` · column
- `restrictedItems_entry` · column
- `restrictedItems_group_label` · text — `item.label` · color=#b8c8e8, fontSize=10, fontWeight=800, paddingTop=12, paddingBottom=7, paddingLeft=8
- `restrictedItems_item_button` · button — `item.label` · disabled: `item.disabled` · color=#ffffff, borderRadius=9, gap=13, paddingTop=10, paddingRight=10, paddingBottom=10, paddingLeft=10, minHeight=48, width=100%, textAlign=left, alignItems=center
- `restrictedItems_item_icon` · image · height=20, width=20
- `restrictedItems_item_label` · text — `item.label` · fontSize=13, fontWeight=600
- `studentItems` · column
- `studentItems_entry` · column
- `studentItems_group_label` · text — `item.label` · color=#b8c8e8, fontSize=10, fontWeight=800, paddingTop=12, paddingBottom=7, paddingLeft=8
- `studentItems_item_button` · button — `item.label` · disabled: `item.disabled` · color=#ffffff, borderRadius=9, gap=13, paddingTop=10, paddingRight=10, paddingBottom=10, paddingLeft=10, minHeight=48, width=100%, textAlign=left, alignItems=center
- `studentItems_item_icon` · image · height=20, width=20
- `studentItems_item_label` · text — `item.label` · fontSize=13, fontWeight=600
- `officeItems` · column
- `officeItems_entry` · column
- `officeItems_group_label` · text — `item.label` · color=#b8c8e8, fontSize=10, fontWeight=800, paddingTop=12, paddingBottom=7, paddingLeft=8
- `officeItems_item_button` · button — `item.label` · disabled: `item.disabled` · color=#ffffff, borderRadius=9, gap=13, paddingTop=10, paddingRight=10, paddingBottom=10, paddingLeft=10, minHeight=48, width=100%, textAlign=left, alignItems=center
- `officeItems_item_icon` · image · height=20, width=20
- `officeItems_item_label` · text — `item.label` · fontSize=13, fontWeight=600
- `footer` · column · backgroundColor=#00000019, borderTopColor=#ffffff20, gap=10, padding=12
- `footer_row` · row · gap=8, alignItems=center, justifyContent=spaceBetween
- `logout` · button — `props.logout.label` · color=#ffffff, fontSize=13, fontWeight=800, padding=8
- `version` · text — `props.version` · color=#afc2df, fontSize=10
- `emergency` · button — `props.emergency.label` · backgroundColor=#ffffff19, color=#ffffff, fontSize=13, fontWeight=800, borderRadius=30, minHeight=38, width=100%

## Itens e regras de exibição
### clientItems
- Área Cliente
- Início → [Home Cliente](../04-telas/cliente/inicio/home-cliente.md)
- Minhas solicitações → [Minhas solicitações](../04-telas/cliente/solicitacoes/minhas-solicitacoes.md)
- Contatos liberados → [Contatos liberados](../04-telas/cliente/contatos-liberados/contatos-liberados.md)
- Meu perfil → [Meu perfil](../04-telas/cliente/perfil/meu-perfil.md)
- Planos → [Planos e benefícios](../04-telas/compartilhadas/planos/planos-e-beneficios.md)
- Configurações → [Configurações](../04-telas/cliente/configuracoes/configuracoes.md)
### lawyerItems
- Área profissional
- Início → [Home Advogado](../04-telas/advogado/inicio/home-advogado.md)
- Atendimentos → [Atendimentos](../04-telas/advogado/atendimentos/atendimentos.md)
- Meu perfil → [Meu perfil](../04-telas/advogado/perfil/meu-perfil.md)
- Disponibilidade → [Disponibilidade](../04-telas/advogado/disponibilidade/disponibilidade.md)
- Planos → [Planos e benefícios](../04-telas/compartilhadas/planos/planos-e-beneficios.md)
- Configurações → [Configurações](../04-telas/advogado/configuracoes/configuracoes.md)
### restrictedItems
- Área profissional
- Início → [Home Advogado](../04-telas/advogado/inicio/home-advogado.md)
- Validar OAB → [Validação da OAB](../04-telas/advogado/validacao-oab/validacao-da-oab.md)
- Meu perfil → [Meu perfil](../04-telas/advogado/perfil/meu-perfil.md)
- Disponibilidade → [Disponibilidade](../04-telas/advogado/disponibilidade/disponibilidade.md)
- Planos → [Planos e benefícios](../04-telas/compartilhadas/planos/planos-e-beneficios.md)
- Configurações → [Configurações](../04-telas/advogado/configuracoes/configuracoes.md)
### studentItems
- Área Estudante
- Início Estudante → [Home Estudante](../04-telas/estudante/inicio/home-estudante.md)
- Catálogo de cursos → [Catálogo de cursos](../04-telas/estudante/cursos/catalogo-de-cursos.md)
- Meus cursos → [Meus cursos](../04-telas/estudante/cursos/meus-cursos.md)
- Dados acadêmicos → [Dados acadêmicos](../04-telas/estudante/dados/dados-academicos.md)
### officeItems
- Área Escritório
- Início Escritório → [Escritório](../04-telas/escritorio/inicio/home-escritorio.md)
- Equipe jurídica → [Equipe jurídica](../04-telas/escritorio/equipe/equipe-juridica.md)
- Convites → [Convites](../04-telas/escritorio/convites/convites.md)
- Distribuição interna → [Distribuição interna](../04-telas/escritorio/distribuicao/distribuicao-interna.md)
- Dados do escritório → [Dados do escritório](../04-telas/escritorio/dados/dados-do-escritorio.md)

- Cliente: lista clientItems; Estudante somente com plano ativo.
- Advogado com OAB validada: lawyerItems e Online/Offline. Sem OAB validada: restrictedItems, sem Online/Offline.
- Escritório: macroitem só após vínculo ativo; criar ou aceitar convite por Configurações antes da ativação.
- Área Estudante: macroitem só com plano ativo; contratação acessível em Planos.
- IA Jurídica: acesso independente, somente plano ativo que inclui IA; não substituir Home.
- Sair no rodapé; Disque 190 abre confirmação/canal externo, sem disparar chamada por simples visualização.
- Permissões internas do escritório e eventual OAB obrigatória para IA/Escritório não foram definidas; não assumir novas restrições.

## Padronização de apresentação
Usar a mesma composição em toda área autenticada: identificação, disponibilidade quando aplicável, itens permanentes, bloco Áreas adicionais condicional e rodapé. Escritório e Estudante começam recolhidos; clicar expande os quatro/cinco subitens, sem navegar. IA Jurídica é item direto. Não exibir módulos não ativos. Não exibir menu em H0, H1 ou H2. Consulte [menu cliente](menu-cliente.md) e [menu advogado](menu-advogado.md).
