# AdvogadoJá Plus — Macro layout e componentes

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Regiões

`componentes/layout_base.json` define `base` com coluna de largura e altura 100%, fundo do aplicativo e cinco regiões ordenadas:

| Região | Slot | Comportamento |
|---|---|---|
| `header_region` | `header` | Cabeçalho compartilhado, largura disponível, sem encolhimento. |
| `title_region` | `title` | Barra de título independente, sem encolhimento. |
| `main_region` | `main` | Conteúdo, flexGrow 1, flexBasis 0%, minHeight/minWidth 0 e rolagem vertical. |
| `footer_region` | `footer` | Conteúdo inferior quando usado, sem encolhimento. |
| `overlay_region` | `overlay` | Camada absoluta sobre o layout, zIndex 100. |

A projeção de nós usa `properties.layoutRegion`; sem indicação, o destino é `main`. Uma raiz explicitamente marcada `main` é projetada inteira. As regiões vazias de topo/rodapé não devem reservar altura. O layout usa `layoutVariant: full_bleed` quando a composição exige eliminar o padding de Main (via `layout.fullBleed`), sem introduzir novo layout. Splash e Boas-vindas têm composição própria. Não force header ou título nessas telas.

## 2. Componentes compartilhados

| ID | Parâmetros principais |
|---|---|
| `header` | `subtitle`, `showMenu`, `showNotifications`, `menuNodeRef`, `notificationsNodeRef`, `notificationIcon`, `notificationCount` |
| `brand` | `subtitle`; logo e marca definidos uma única vez |
| `title_header` | `title` obrigatório |
| `menu_drawer` | `closeNodeRef`, `logout`, `version`, `emergency`; propriedades declaradas e contexto do menu |
| `plan_card` | `plan`, `kind`, `status`, `hasStatus` e demais parâmetros definidos no JSON |
| `plan_detail` | `plan` e parâmetros de condições de conteúdo conforme JSON |

Consulte `properties` em cada arquivo para o conjunto completo. Instâncias usam `componentRef` e passam propriedades, nunca copiam a estrutura interna.

## 3. Composições do header

| Composição | Subtítulo | Menu/sino |
|---|---|---|
| H0 — abertura | Sem header compartilhado | Não |
| H1 — autenticação/cadastro comum | Ausente | Não |
| H2 — onboarding | Contexto Cliente ou Advogado | Não |
| H3 — áreas internas | Área atual autorizada | Sim, conforme contexto |

H1/H2/H3 são configurações da mesma definição. Aplicar a decisão `DEC-NAV-003`: não usar soma de perfis. O título da tela é independente do subtítulo. Não inferir autorização pelo texto do header.

## 4. Seções expansíveis

Cada cadastro é uma página, com cabeçalhos e corpos de seção na própria árvore. O cabeçalho declara `sectionTarget` com ID do corpo e `defaultExpanded`; o motor associa a região e o estado local `section_<id>`. A expansão deve preservar os dados do formulário. O cadastro pessoal tem quatro seções e o profissional seis, incluindo dados acadêmicos. Não converter seção em página nem duplicar formulário por estado de expansão.

## 5. Alterações

Corrigir a região responsável antes do conteúdo de uma tela. Não aplicar padding duplicado entre macro layout e Main; não deslocar header/título para Main; não forçar alturas que eliminem a rolagem. Após alteração de componente, verificar todas as páginas que o referenciam e as referências transitivas (por exemplo `header` → `brand`).

## Proteção de componentes na composição
A avaliação da composição de uma tela deve respeitar as regiões e variantes aprovadas de header, título e menu, inclusive sua presença ou ausência por contexto. Reutilize as definições compartilhadas e não altere sua estrutura, identidade ou comportamento para corrigir uma tela isolada. Se houver necessidade de mudança compartilhada, identifique seus consumidores, impactos e decisão necessária antes de alterá-la; valide as telas e estados afetados.

## Layouts da J01

O Layout A de Boas-vindas usa duas colunas iguais a partir de 768 px. A Central de Padrões Visuais define o Layout B da J01. O container é fluido e centralizado, com largura máxima de 640 px. A main reserva 18 px de cada lado. O card ocupa toda a largura disponível do container e inclui borda e padding nessa medida. As estruturas classificadas em j01_macro_layout controlam o limite do bloco interno. A main do layout base mantém os recuos comuns.
