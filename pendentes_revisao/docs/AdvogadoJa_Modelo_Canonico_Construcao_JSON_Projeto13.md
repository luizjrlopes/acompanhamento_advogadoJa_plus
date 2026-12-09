> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# AdvogadoJá Plus — Modelo canônico de construção de JSON de interfaces

**Projeto 13 · documentação da implementação atual · 03/12/2026**  
**Versão do contrato:** `2.0.0-visual-draft` · **Versão do estúdio:** `1`  
**Escopo:** arquitetura modular, composição de interfaces, gramática JSON e exportação. Exemplo completo único: Recuperação de senha (`password_recovery`).

> Este documento descreve os arquivos efetivamente presentes no Projeto 13. A versão continua experimental: implementação existente não equivale a schema definitivamente homologado. As propostas de evolução estão explicitamente separadas do comportamento disponível. Nenhum contrato ou motor foi alterado nesta atualização documental.

## 1. Princípio do modelo

O JSON descreve o que a interface contém, como se organiza, como se apresenta e como se comporta. Deve servir de representação canônica independente da implementação de um framework. HTML/CSS, React/Next.js ou Flutter são possíveis destinos de geração; neste projeto existe apenas o renderizador web de prévia.

**As telas são desenhadas individualmente.** Não se deve tornar seus conteúdos iguais. O que é comum (layout, marca, cabeçalho, barra de título e menu) possui uma definição única e é reutilizado por referência. Uma instância recebe dados diferentes sem copiar a árvore interna do componente. O conteúdo particular de cada tela permanece em sua própria árvore.

Separar identidade, classificação, estrutura, estilos, estados, navegação, interações, dados e mocks. Separar também o contrato funcional das informações auxiliares de edição e revisão. Não converter uma imagem inteira em um asset, nem registrar dimensões calculadas de um viewport como se fossem regras universais.

### 1.1. Inventário atual

| Entidade | Quantidade |
|---|---:|
| Layouts | 1 |
| Páginas | 81 |
| Estruturas de página | 129 |
| Estados de página | 143 |
| Componentes compartilhados | 4 |
| Registros de revisão de controles (estúdio) | 1.787 |

## 2. Arquitetura modular e estrutura macro

### 2.1. Organização dos arquivos

```text
projeto_13/
├── index.html
├── estilo.css
├── motor_estudio.js
├── motor_tela.js
├── contrato_aplicacao.json
├── estudio.json
└── docs/
    └── AdvogadoJa_Modelo_Canonico_Construcao_JSON.md
```

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura estática da interface do estúdio, catálogo, controles, área de prévia, inspetor, diálogos e abas. Carrega `motor_tela.js` antes de `motor_estudio.js`, ambos com `defer`. |
| `estilo.css` | Aparência do estúdio, sob `html.studio-document`, e reset isolado da prévia, sob `html.preview-document`. As regras visuais de páginas e componentes vêm do contrato. |
| `motor_estudio.js` | Orquestra carregamento, seleção de páginas/estados, histórico, catálogo, galeria, inspetor, revisão de navegação e exportação. |
| `motor_tela.js` | Lê e resolve o contrato; compõe o layout, interpreta elementos, estilos, componentes, bindings e eventos suportados; renderiza em um iframe fornecido pelo chamador. |
| `contrato_aplicacao.json` | Fonte das definições canônicas da aplicação: layouts, páginas e componentes. |
| `estudio.json` | Metadados do estúdio, formatos de prévia, ordem do catálogo e hipóteses de navegação para revisão. |

```text
index.html + estilo.css
         │
         ▼
motor_estudio.js ───── lê ───── estudio.json
         │
         │ seleção / iframe / callbacks
         ▼
ScreenRenderer (motor_tela.js) ─── lê ─── contrato_aplicacao.json
         │
         ▼
Layout Base + componentes + conteúdo da página selecionada
```

O primeiro motor controla o ambiente de trabalho; o segundo não depende de IDs de controles do estúdio, catálogo ou revisão. O motor visual não cria a interface do editor. Recebe um iframe e utiliza sua largura disponível para montar a tela. A dependência visual restante é o reset de prévia em `estilo.css`, cujo endereço pode ser fornecido pelo chamador.

Para abrir o projeto, extraia o ZIP. Abra `index.html` e use **Abrir pasta** para selecionar a pasta que contém os dois JSONs (o carregamento `fetch` pode ser bloqueado em `file://`). Com servidor HTTP estático local, o carregamento é automático. Exemplo: executar `python -m http.server 8000` na pasta e abrir `http://localhost:8000/`. Não é necessário backend da aplicação. O estúdio verifica o catálogo e a versão do contrato ao carregar. A abertura por pasta exige navegador compatível com seleção de diretório.

### 2.2. Contrato canônico da aplicação

Mesmo na exportação de uma única tela, preservar as cinco chaves da raiz:

```json
{
  "schema": "advogadoja",
  "schemaVersion": "2.0.0-visual-draft",
  "layouts": {},
  "pages": {},
  "components": {}
}
```

Os mapas vazios ilustram os tipos; não constituem documento renderizável. Incluir `layouts.base`, a(s) página(s) e suas dependências transitivas de componentes. Referências a destinos ausentes em um recorte são admitidas como referências, não como páginas fabricadas.

```text
contrato_aplicacao.json
├── schema
├── schemaVersion
├── layouts
│   └── base
│       ├── identity
│       └── structure
│           ├── elements
│           └── styles
├── pages
│   └── password_recovery
│       ├── identity
│       ├── classification
│       ├── structure[]
│       │   ├── id
│       │   ├── elements
│       │   └── styles
│       ├── states[]
│       ├── navigation[]
│       ├── interactions[]
│       ├── data
│       └── mocks[]
└── components
    ├── header
    ├── title_header
    ├── brand
    └── menu_drawer
```

Cada componente tem oito blocos: `identity`, `classification`, `properties[]`, `structure` (objeto com `elements` e `styles`), `states[]`, `interactions[]`, `data` e `mocks[]`. A árvore utiliza `children`, não uma lista plana com `parentRef`. O mapa é indexado pelo ID da entidade, e não pelo nome exibido.

### 2.3. JSON auxiliar do estúdio

```text
estudio.json
├── schema: advogadoja.studio
├── version: 1
├── contractVersion: 2.0.0-visual-draft
├── contractFile: contrato_aplicacao.json
├── referenceViewport
├── viewports[]
├── catalog[]
│   ├── id
│   ├── group
│   ├── sections[]
│   ├── sectionOrder
│   └── previewStates[]
└── review
    ├── schema
    ├── version
    ├── description
    └── controls[]
```

O catálogo referencia as páginas por `id`. Cada `previewStates` referencia o estado por `id`, e pode informar `menuOpen`, `profileRef` e `section`. Os agrupamentos `pre` e `post` são categorias do estúdio, não regras de autorização ou rotas reais. O nome e a classificação são obtidos do contrato. Os formatos de prévia atuais são 320 × 640, 360 × 720, 390 × 740 (referência), 540 × 900, 720 × 960 e 1024 × 800.

`review.controls[]` contém `pageRef`, `stateRef`, `nodeRef`, `eventRef`, `label`, `candidatePageRef`, `evidence` e, quando aplicável, `previewAction`. O destino candidato é uma hipótese, não um vínculo aprovado. O inspetor consulta também os estados, namespaces e saídas reais do contrato, sem replicar suas definições. A classificação e os dados funcionais da tela continuam no contrato; não devem ser transferidos ao JSON auxiliar.

### 2.4. API pública do motor visual

`window.ScreenRenderer` expõe quatro funções:

| Função | Contrato de uso |
|---|---|
| `readContract(source)` | Assíncrona. Aceita objeto JSON, Blob/File ou URL textual. Verifica schema, versão, Layout Base e estrutura básica das páginas. |
| `pageContract(registry, id)` | Retorna o recorte da página com layouts e componentes transitivos; falha se uma dependência de componente não existir. |
| `renderScreen(frame, d, p, stateId, options)` | Monta a página `p` do contrato `d` em iframe acessível ao chamador; usa `srcdoc` e renderiza após `onload`. |
| `visibleNodeRefs(d, p, stateId, data, local)` | Retorna um `Set` de referências de nós visíveis, expandindo componentes, condições e repetições. |

Opções de `renderScreen`: `width`, `interactive`, `data`, `local`, `stylesheetURL`, `eventRef(nodeRef)`, `canInspect(nodeRef)`, `onInspect(nodeRef)`, `onChange({data, local})`, `onNavigate(pageRef, stateRef)` e `onRendered(frameDocument)`. O motor não exige os callbacks de inspeção para desenhar. `width` é referência de fallback; os breakpoints usam a largura efetiva do documento do iframe. O chamador deve fornecer o iframe em um espaço dimensionado e acessível; a integração do estúdio usa `sandbox="allow-same-origin"`.

Exemplo de integração mínima, reutilizando a tela de Recuperação de senha:

```js
const contract = await ScreenRenderer.readContract('contrato_aplicacao.json');
const d = ScreenRenderer.pageContract(contract, 'password_recovery');
ScreenRenderer.renderScreen(
  document.getElementById('preview'),
  d, d.pages.password_recovery, 0,
  { width: 390, interactive: false, stylesheetURL: 'estilo.css' }
);
```

O elemento `preview` deste exemplo deve ser um iframe previamente criado pelo HTML hospedeiro. O motor não depende de `estudio.json` para esse uso. Não há geração de código React ou Flutter implementada no ZIP.

## 3. Identidade e classificação

`identity` possui `id`, `type` (`layout`, `page`, `component`) e `name`. A chave do mapa e `identity.id` devem coincidir. Nome, posição e rota não são IDs. Cada página tem oito blocos; `classification` contém `profileRef`, `namespace` (array de segmentos) e `journeys`. Um componente tem `classification.namespace` próprio. O layout atual não possui classificação.

Namespace é organização canônica, não rota de acesso nem caminho de framework. Por exemplo, `['auth','password_recovery']` pode ser convertido pelo gerador em uma organização adequada a React, Next.js ou Flutter. Não inserir `src`, `app`, `lib` ou extensões de arquivo no namespace.

O modelo prevê que `journeys` contenha ocorrências com `id`, `order`, `subjourneys` (`id`, `order`, `pageOrder`, `occurrenceId`), permitindo reutilizar uma mesma página em múltiplas jornadas. No Projeto 13, a classificação das jornadas está pendente: não inferir uma jornada funcional a partir da ordem do catálogo. Não duplicar páginas para representar ocorrências.

## 4. Layout Base — regiões e espaçamento compartilhados

O layout é definido uma única vez em `layouts.base`. Ele não descreve o conteúdo individual das páginas. Sua estrutura atual é:

```text
base (column)
├── header_region → slot header
├── title_region → slot title
├── main_region → slot main
├── footer_region → slot footer
└── overlay_region → slot overlay
```

A propriedade `properties.layoutRegion` na raiz ou nos filhos imediatos da estrutura da página seleciona a região de destino. Quando a raiz é marcada `main`, é inserida por inteiro; nos demais casos são distribuídos os filhos diretos (região padrão `main` para filhos sem marcação). O motor não faz busca arbitrária por slots nas profundezas da página. Header, título e footer vazios são ocultados; o overlay ocupa a área inteira e não desloca o Main.

| Região | Regra efetiva |
|---|---|
| Base | Coluna, largura e altura 100%, `minWidth: 0`, `minHeight: 0`, posição relativa. |
| Header, título, footer | Largura 100%, `flexShrink: 0`. |
| Main | Largura 100%, `flexGrow: 1`, `flexBasis: "0%"`, mínimos zero, rolagem vertical; padding superior 20, direito 18, inferior 24, esquerdo 18; margens externas zero. |
| Overlay | Posição absoluta, quatro lados zero, `zIndex: 100`; filhos recebem eventos de ponteiro, região vazia não bloqueia o conteúdo. |

Splash e Boas-vindas utilizam `structure[].layoutVariant: "full_bleed"`; isso alimenta `layout.fullBleed` e a regra `main_full_bleed_conditional`, zerando somente o padding do Main. Não inventar exceções de layout para páginas comuns. A margem/padding internos de um card, formulário ou grupo continuam sendo responsabilidade da página; não confundir esses espaçamentos com o recuo externo padrão do Main. Uma revisão futura deve eliminar recuos externos duplicados e verificar a composição em todas as dimensões.

Tokens globais podem residir em `layouts.base.structure.styles.tokens`, sem criar uma coleção raiz adicional. No arquivo atual esse mapa está vazio; não afirmar que já existe um tema global completo.

## 5. Structure — árvore semântica

Para páginas, `structure` é um array de objetos identificados por `id`, com `elements` (uma raiz recursiva) e `styles`. Pode haver `layoutVariant`. Para layout e componentes, `structure` é um objeto, não um array. `states[].structureRef` aponta ao ID de uma estrutura da própria página.

### 5.1. Nós e hierarquia

| Campo | Significado |
|---|---|
| `id` | ID local do nó, único dentro da estrutura declarada. |
| `type` | Tipo semântico de nó nativo. |
| `componentRef` | ID de uma definição reutilizável; alternativa a `type`. |
| `properties` | Dados semânticos, parâmetros e metadados de composição. |
| `styleRefs` | Lista ordenada de IDs de regras locais. |
| `text`, `value` | Literal ou referência ao contexto. |
| `visibleWhen` | Condição de visibilidade declarativa. |
| `repeat` | Repetição de um modelo com `source` e `as`. |
| `children` | Filhos na ordem de composição. |

Não duplicar a árvore de um componente em `children` da instância. No contrato atual, as instâncias dos quatro componentes recebem propriedades. O motor possui projeção básica de filhos para slot de componente, mas não há contrato formal de múltiplos slots de componente; evitar utilizá-la como mecanismo de duplicação. Estilos externos de instâncias `componentRef` não são aplicados pelo motor atual; a aparência vem da definição e das propriedades que esta interpreta.

O ID local da instância não é o ID do componente. `properties.nodeRef` permite vincular nós internos renderizados aos IDs de ação da página; isso também permite distinguir itens de menu repetidos. A unicidade do ID do modelo dentro da árvore não implica que todos os elementos repetidos terão IDs DOM únicos: o modelo de repetição precisa de referências de ação próprias quando interativo.

### 5.2. Vocabulário visual

`container`, `column`, `row`, `stack`, `grid`, `scroll`, `text`, `image`, `form`, `input`, `button`, `link` e `slot` são os tipos encontrados na implementação. `column`/`row` são flex, `grid` utiliza grid, `stack` cria contexto relativo, `scroll` define rolagem e `slot` projeta conteúdo. Botões podem possuir filhos para combinar ícones e textos. `text` pode representar título com `properties.role: "heading"` e `level`; rótulo com `role: "label"`; outras funções semânticas têm suporte parcial.

O tipo `icon` como catálogo abstrato permanece proposta. No contrato atual os ícones são imagens. Um gerador futuro deve mapear tipos para controles equivalentes de sua tecnologia, sem assumir equivalência perfeita entre plataformas.

### 5.3. Propriedades, bindings e recursos gráficos

`properties` é um objeto. Entradas aceitam `type`, `name`, `required`, `placeholder`, `fieldName`, `options` para select, `multiple`; rótulos de texto podem usar `labelFor`. `value` associa um controle a `data.values`, por exemplo `{"ref":"data.n11"}`. `fieldName` define ID DOM, `labelFor` o vínculo com esse ID. `accessibleName`, `role`, `pressed` e `disabled` são interpretados em elementos aplicáveis.

O contexto atual contém `data` (valores da página), `local` (estado local), `state.id`, `props` (valores recebidos por instância) e `layout.fullBleed`. Dentro de `repeat`, existe ainda o alias declarado, como `item`. O motor resolve caminhos pontuados. Exemplos de expressões efetivamente suportadas:

```json
{"ref": "props.title"}
```

```json
{"ref": "state.id", "in": [0, 1]}
```

```json
{"all": [{"ref": "local.menuOpen"}, {"ref": "state.id", "in": [0]}]}
```

`repeat: {"source":{"ref":"props.items"},"as":"item"}` repete o nó conforme os dados. `visibleWhen` usa o resultado booleano (truthiness); `variants[].when` usa o mesmo resolvedor. `properties` recebe resolução recursiva de referências. Não há interpretador geral de `op`/`args`, avaliação de código, composição de expressões arbitrárias ou validação de tipos das propriedades no motor. Esses recursos continuam pendentes.

Imagens usam `properties.source` com data URI base64 incorporada ao contrato (`png`, `jpeg`, `svg+xml`, `webp`, `gif`), inclusive no recorte exportado; `alt` dá texto alternativo. O motor atual não lê caminhos de arquivos de imagem nem URLs remotas. O futuro catálogo de assets poderá ser discutido sem alterar essa condição silenciosamente.

## 6. Styles — regras estruturadas e responsivas

`styles.tokens` e `styles.rules` são mapas. Não inserir strings de CSS completo, classes, seletores ou JavaScript no JSON. Os nomes camelCase representam propriedades interpretadas pelo renderizador. O contrato ainda tem valores provenientes de captura visual e correções responsivas incrementais; a normalização estética não está encerrada.

### 6.1. Categorias suportadas pelo motor atual

| Categoria | Propriedades/recursos |
|---|---|
| Dimensões | `width`, `height`, `minWidth`, `minHeight`, `maxWidth`, `maxHeight` |
| Espaçamento | `padding`, `margin`, quatro lados explícitos, `gap`, `rowGap`, `columnGap` |
| Layout | `direction`, `layout`, `columns`, `rows`, `flexGrow`, `flexShrink`, `flexBasis`, `flexWrap`, `alignItems`, `justifyItems`, `justifyContent`, `alignSelf` |
| Fundo e borda | `backgroundColor`, `borderWidth`, `borderColor`, `borderRadius`, bordas e raios por lado/canto |
| Tipografia | `fontFamily`, `fontSize`, `fontWeight`, `fontStyle`, `lineHeight`, `letterSpacing`, `textAlign`, `textTransform`, `textDecorationLine`, `whiteSpace`, `overflowWrap`, `textOverflow`, `color`, `verticalAlign`, `listStyleType` |
| Posicionamento | `position`, `top`, `right`, `bottom`, `left`, `zIndex` |
| Visibilidade | `opacity`, `overflowX`, `overflowY`, `inline`, `block`, `contents` |
| Recursos gráficos | `objectFit`, `objectPosition`, `shadow`, `gradient`, `transform.matrix` |

A lista operacional é a allowlist e as extensões em `styleEl` de `motor_tela.js`. Campos desconhecidos não viram CSS automaticamente. `paddingHorizontal`, `paddingVertical` e `flex` abreviado, propostos anteriormente, não são implementados; usar lados explícitos e propriedades flex suportadas. Valores de `direction` são `row`/`column` etc.; alinhamentos semânticos `start`, `end`, `spaceBetween`, `spaceAround`, `spaceEvenly` são traduzidos quando aplicáveis.

### 6.2. Unidades, grid e valores

Números de medidas convertem-se em px lógicos na web. `fontWeight`, `opacity`, `flexGrow`, `flexShrink` e `zIndex` são adimensionais. Strings como `"100%"` e `"auto"` são aceitas nas propriedades correspondentes; a implementação atual também contém strings `calc(...)` em alguns estilos. Isso não constitui decisão definitiva de portabilidade para Flutter. Não adicionar expressões CSS arbitrárias como estratégia de modelagem.

Em `columns`, números representam pixels, `"auto"` é automático, `{ "size": "fixed", "value": 26 }` é largura fixa e `{ "size": "flex", "value": 1 }` produz `minmax(0,1fr)`. Em `rows`, números são pixels e demais valores tornam-se `auto`. Priorizar linhas automáticas e colunas flexíveis para conteúdo variável. `shadow` é array de objetos com `offsetX`, `offsetY`, `blur`, `spread`, `color` e `inset` opcional. `gradient` contém tipo e stops; posição dos stops usa unidade lógica ou fração, com ângulo/direção ou forma/centro conforme tipo. `transform.matrix` usa seis números.

### 6.3. Escopo e precedência efetivamente implementados

1. Os tokens locais sobrepõem os globais do layout; o resolvedor segue `tokenRef`. Um ciclo retorna valor indefinido (não há validação formal completa de tokens).
2. Cada `styleRef` resolve no mapa da estrutura que contém o nó. A lista é processada em ordem. Para cada regra, primeiro são mescladas suas propriedades, depois `variants` aplicáveis e, em seguida, `responsive` aplicáveis. Regras posteriores podem sobrepor as adaptações anteriores.
3. O motor estabelece estilos básicos pelo tipo e aplica o estilo mesclado. A prévia usa `box-sizing: border-box` e reset isolado. Uma regra ausente é ignorada durante a renderização; o inspetor sinaliza referências de estilo ausentes na árvore da página.
4. O componente resolve suas próprias regras, não as regras privadas da página. Não usar uma cópia da definição para alterar seu estilo por instância; declarar propriedades interpretadas pelo componente quando necessário.

A expansão semântica universal de abreviações de espaçamento e a validação formal de conflitos não estão implementadas.

### 6.4. Responsividade e estados visuais

`responsive` contém `minWidth`/`maxWidth` inclusivos e `style`. `variants` contém `when` e `style`. Exemplo de sintaxe admitida (trecho de regra ilustrativo, não alteração do contrato):

```json
{
  "width": "100%",
  "minWidth": 0,
  "maxWidth": 520,
  "paddingLeft": 24,
  "paddingRight": 24,
  "responsive": [{"maxWidth": 359, "style": {"paddingLeft": 16, "paddingRight": 16}}]
}
```

Não confundir estado da página, condições de visibilidade, estado local e aparência de foco/hover. `states` dentro de regras de estilo para hover/focus/pressed/disabled ainda não é interpretado genericamente. Há reset CSS de foco e tratamento de `disabled`; variantes condicionais são efetivamente utilizadas no menu. Priorizar regras de dimensão fluida, `minWidth: 0`, largura máxima e altura natural antes de adicionar estruturas por resolução. Respeitar o padding do Layout Base; não compensá-lo com margens negativas. O recorte horizontal escondido não comprova responsividade correta.

## 7. Components — definição única, instâncias parametrizadas

As definições ficam exclusivamente no mapa `components`. Uma declaração de propriedade possui `id`, `type`, `required`; `defaultValue` e validação de tipos/defaults são possibilidades futuras, não mecanismos executados pelo motor. Na instância `properties` é um objeto de valores. `layoutRegion` é metadado de composição, não uma propriedade funcional obrigatória do componente.

| Componente | Propriedades atuais |
|---|---|
| `header` | `subtitle`, `showMenu`, `showNotifications`, `menuNodeRef`, `notificationsNodeRef`, `notificationIcon`, `notificationCount` |
| `title_header` | `title` |
| `brand` | `subtitle` |
| `menu_drawer` | `initials`, `name`, `role`, `items`, `availability`, `closeNodeRef`, `logout`, `version`, `emergency` |

O Header único desenha marca (referência transitiva a `brand`), botão de menu e notificações quando habilitados. A barra `title_header` desenha o título recebido. A marca possui logo incorporado, nome, sufixo e subtítulo opcional. O menu desenha conta, disponibilidade opcional, lista rolável e rodapé. `items` fornece dados e não uma árvore de apresentação: `label`, `group`, `isButton`, `nodeRef`, `selected`, `disabled`, `icon` conforme item. `availability` contém dados como `nodeRef`, `online`, `label`, `description`; `logout`/`emergency` usam `nodeRef` e `label`. O motor não deduz permissões a partir desses dados; não inventar novos itens, hierarquia recursiva ou regras de acesso. Submenus complexos ainda precisam de formalização.

A instância abaixo existe no exemplo de Recuperação de senha:

```json
{
  "id": "shared_title_0",
  "componentRef": "title_header",
  "properties": {
    "title": "Recuperação de senha",
    "layoutRegion": "title"
  }
}
```

Em outra tela, muda o título recebido, não a definição nem o `componentRef`. O ID da instância pode repetir em outras estruturas porque seu escopo é local. O layout resolve a região; a definição resolve o desenho. A página continua responsável por seu Main. O menu deve ser uma instância na região `overlay` e sua exibição depende de `local.menuOpen` (e, conforme a página, do estado selecionado). Os itens, dados de conta e referências de ação variam conforme a instância; o componente não conhece o catálogo do estúdio.

Não confundir reutilização com imposição de uma estrutura de conteúdo idêntica em todas as telas. Ao exportar várias telas, uma definição de cada componente por ID, mesmo que haja muitas instâncias. A resolução inclui dependências transitivas (por exemplo, Header → Brand). As quatro definições atuais têm estado Padrão e não têm interações próprias executadas; as ações do Header e menu são vinculadas pela página por `nodeRef`.

## 8. States — variantes de uma mesma tela

Cada estado de página contém `id`, `name`, `conditions`, `structureRef`, `navigationRef`. ID inicial 0; IDs não precisam ser consecutivos. Referências resolvem pelo ID, não pelo índice no array. A imagem isolada não prova regras de permissão, sucesso, erro ou carregamento. No motor atual, o estado é selecionado pelo chamador; `conditions` não é um mecanismo automático de escolha de estado.

As quatro Homes mantêm uma identidade e uma única estrutura por página, com nós condicionados por `state.id`. Há 5 estados de Cliente, 4 de Advogado, 4 de Estudante e 5 de Escritório. A abertura do menu é `local.menuOpen`, independente do estado visual. O estúdio pode usar `previewStates.menuOpen` para inicializar a prévia; isso não cria um novo estado canônico. A classificação definitiva de Estudante/Escritório ainda não foi homologada. Componentes têm `states[]` próprios, mas o motor atual desenha sua estrutura única, sem mecanismo de transição autônoma do componente.

## 9. Navigation — relações de entrada e saída

Cada bloco contém `id`, `contexts`, `routes`, `entries`, `exits`. A intenção do modelo é registrar o contexto de jornada (`journeyRef`, `subjourneyRef`, `occurrenceRef`), rotas (`id`, `path`), entradas (`pageRef`, `stateRef`, `eventRef`, `conditions`, `routeRef`) e saídas (`id`, `eventRef`, `pageRef`, `stateRef`, `routeRef` opcional, `conditions`, `effects`). Rotas e namespaces têm funções diferentes. Não utilizar um status de existência para substituir a resolução por ID.

No contrato distribuído não há saídas de navegação confirmadas. As sugestões estão exclusivamente em `estudio.json`. No estúdio, **Simular** abre um destino sem gravar. **Confirmar ligação** cria a saída no bloco associado ao estado e uma interação `navigate`, com caminho de rota opcional. O destino e o estado são escolhidos pelo usuário; uma confirmação não cria automaticamente entrada recíproca nem contexto de jornada. O motor chama `onNavigate`; não altera URL de aplicação, não executa guards nem efeitos de negócio. Referências ausentes podem ser sinalizadas pelo chamador. O estúdio mantém uma pilha para retorno de prévia.

## 10. Interactions — eventos e ações

Uma interação tem `id`, `origin` (`nodeRef`, `event`), `conditions` e `actions[]` (`id`, `type`, `targetRef`, campos do tipo). No contrato atual, há 236 ações `set` de menu. O motor trata clique, procura a interação por `nodeRef` e, se fornecido, `eventRef`; executa somente a primeira ação de cada interação. Suporta `set` para `local.menuOpen` (chama `onChange`) e `navigate` para saída encontrada no bloco de navegação do estado (chama `onNavigate`). Para controles não resolvidos, pode chamar `onInspect` se o chamador habilitar inspeção.

`conditions`, múltiplas ações, `effects`, operações de backend, `toggle`, `execute`, `emit`, envio real de formulário e regras de negócio gerais são pendentes. O evento de submit é prevenido na prévia. Não interpretar a existência de um botão como prova de implementação funcional. As referências de ações internas de componente são recebidas pelas propriedades `nodeRef` da instância; não duplicar IDs de interação para ações distintas no mesmo contexto.

## 11. Data — valores, campos e operações

`data.values` guarda valores demonstrativos/inputs; `data.local` guarda controles de interface como `menuOpen`. `fields[]` descreve `id`, `nodeRef`, `type`, `required`, `retainDuringPreview`, `binding`. `sources[]` e `operations[]` reservam contratos de dados e operações. O motor atual recebe clones dos valores e do estado local (ou objetos do chamador). O evento input escreve no contexto `data` para bindings simples; checkbox/radio usam booleano. Senha e arquivo não são gravados pelo listener. O estúdio reinicializa valores ao navegar/restaurar; não há persistência automática em disco, chamada de serviço ou validação de negócio. O valor de `retainDuringPreview` não implementa por si uma política de persistência.

## 12. Mocks — cenários de simulação

`mocks[]` permanece no contrato para cenários associados a estados (modelo previsto: `id`, `name`, `stateRef`, `data`). Não duplicar estruturas no mock. No ZIP atual todos os arrays de mocks das páginas estão vazios e não há executor geral de mocks. As variantes visuais, valores demonstrativos e configurações `previewStates` não são mocks de backend. Não criar dados de negócio fictícios para completar funcionalidades não especificadas.

## 13. Método padrão: imagem → JSON → prévia → exportação

1. Identificar tela e contexto, mantendo ID e namespace. Separar aparência observada de hipóteses de comportamento.
2. Identificar regiões e reaproveitar Layout Base. Não copiar header, título, marca ou menu para cada tela.
3. Desenhar a árvore do Main e demais conteúdos próprios. Referenciar componentes existentes e parametrizar seus dados. Se não houver equivalência semântica/visual, criar componente local ou propor nova definição com ID próprio; não forçar reutilização.
4. Definir estilos como regras estruturadas: preservar dimensões fixas de ícones quando necessário, mas usar tamanho relativo, mínimos, máximos e altura natural para containers. Avaliar diferentes larguras; não inferir regras permanentes a partir dos pixels de uma única captura.
5. Identificar estados e dados conhecidos, reutilizando estrutura onde fizer sentido. Menu aberto/fechado é estado local. Não inventar variantes funcionais.
6. Registrar navegação apenas após confirmação. Hipóteses de destino e dados do inspetor pertencem a `estudio.json`. A existência de uma hipótese não modifica `navigation`.
7. Renderizar pelo `motor_tela.js`, conferir no espaço real disponibilizado pelo estúdio, validar referências, comportamento e ausência de recortes. O motor do estúdio orquestra a prévia, não altera a composição visual do contrato.
8. Exportar o recorte ou aplicação completa; conferir dependências, IDs e ausência de duplicações. O JSON não é regenerado a partir da DOM.

### 13.1. Exportação e persistência

O estúdio oferece exportação da tela selecionada (todos seus estados), da aplicação e de telas selecionadas em conjunto. `pageContract` resolve as dependências transitivas. `mergeEntities` agrega `layouts`, `pages`, `components` por ID, verifica igualdade estrutural e rejeita definições divergentes. A exportação completa clona o registro carregado. As imagens incorporadas permanecem no JSON. Não exportar catálogo e revisão no contrato canônico.

**Exportar revisão** gera `estudio.json` com os controles e, quando alterados, `review.changedPages`. **Exportar páginas alteradas** gera um contrato canônico recortado. A revisão/confirmação é feita em memória; baixar o arquivo não sobrescreve o disco. Para persistir, substituir o arquivo correspondente por uma exportação completa ou mesclar recortes com validação de conflitos. Um recorte de páginas não deve substituir o contrato integral da aplicação. A importação do estúdio exige que o catálogo corresponda às páginas presentes.

## 14. Exemplo único — Recuperação de senha

O JSON a seguir é um recorte **real e integral** do `contrato_aplicacao.json` deste ZIP, equivalente ao resultado de `pageContract` para `password_recovery`. Inclui o Layout Base e todas as dependências transitivas: `header`, `brand`, `title_header`. Não inclui `menu_drawer`, pois a página não o utiliza. Nenhuma estrutura, estilo, dado ou interação foi reescrito para adequar o exemplo a uma proposta. As definições de Header e Brand são as mesmas do aplicativo, não versões simplificadas. O estado Inicial tem ID 0 e não há saída confirmada. A recuperação real de senha depende de implementação funcional futura.

```json
{
  "schema": "advogadoja",
  "schemaVersion": "2.0.0-visual-draft",
  "layouts": {
    "base": {
      "identity": {
        "id": "base",
        "type": "layout",
        "name": "Layout Base"
      },
      "structure": {
        "elements": {
          "id": "base",
          "type": "column",
          "styleRefs": [
            "base"
          ],
          "children": [
            {
              "id": "header_region",
              "type": "column",
              "styleRefs": [
                "top"
              ],
              "children": [
                {
                  "id": "header_slot",
                  "type": "slot",
                  "properties": {
                    "name": "header"
                  }
                }
              ]
            },
            {
              "id": "title_region",
              "type": "column",
              "styleRefs": [
                "top"
              ],
              "children": [
                {
                  "id": "title_slot",
                  "type": "slot",
                  "properties": {
                    "name": "title"
                  }
                }
              ]
            },
            {
              "id": "main_region",
              "type": "column",
              "styleRefs": [
                "main",
                "main_full_bleed_conditional"
              ],
              "children": [
                {
                  "id": "main_slot",
                  "type": "slot",
                  "properties": {
                    "name": "main"
                  }
                }
              ]
            },
            {
              "id": "footer_region",
              "type": "column",
              "styleRefs": [
                "top"
              ],
              "children": [
                {
                  "id": "footer_slot",
                  "type": "slot",
                  "properties": {
                    "name": "footer"
                  }
                }
              ]
            },
            {
              "id": "overlay_region",
              "type": "stack",
              "styleRefs": [
                "overlay"
              ],
              "children": [
                {
                  "id": "overlay_slot",
                  "type": "slot",
                  "properties": {
                    "name": "overlay"
                  }
                }
              ]
            }
          ]
        },
        "styles": {
          "tokens": {},
          "rules": {
            "base": {
              "width": "100%",
              "height": "100%",
              "minWidth": 0,
              "minHeight": 0,
              "position": "relative",
              "backgroundColor": "#eef2f6"
            },
            "top": {
              "width": "100%",
              "minWidth": 0,
              "flexShrink": 0
            },
            "main": {
              "width": "100%",
              "minWidth": 0,
              "minHeight": 0,
              "flexGrow": 1,
              "flexBasis": "0%",
              "overflowY": "auto",
              "paddingTop": 20,
              "paddingRight": 18,
              "paddingBottom": 24,
              "paddingLeft": 18,
              "overflowX": "hidden",
              "marginTop": 0,
              "marginRight": 0,
              "marginBottom": 0,
              "marginLeft": 0
            },
            "overlay": {
              "position": "absolute",
              "top": 0,
              "right": 0,
              "bottom": 0,
              "left": 0,
              "zIndex": 100
            },
            "main_full_bleed_conditional": {
              "variants": [
                {
                  "when": {
                    "ref": "layout.fullBleed"
                  },
                  "style": {
                    "paddingTop": 0,
                    "paddingRight": 0,
                    "paddingBottom": 0,
                    "paddingLeft": 0
                  }
                }
              ]
            }
          }
        }
      }
    }
  },
  "pages": {
    "password_recovery": {
      "identity": {
        "id": "password_recovery",
        "type": "page",
        "name": "Recuperação de senha"
      },
      "classification": {
        "profileRef": "common",
        "namespace": [
          "auth",
          "password_recovery"
        ],
        "journeys": []
      },
      "structure": [
        {
          "id": 0,
          "elements": {
            "id": "layout_regions_0",
            "type": "column",
            "children": [
              {
                "id": "shared_header_grid_s0_0_0",
                "componentRef": "header",
                "properties": {
                  "layoutRegion": "header",
                  "subtitle": "",
                  "showMenu": false,
                  "showNotifications": false
                }
              },
              {
                "id": "shared_title_0",
                "componentRef": "title_header",
                "properties": {
                  "title": "Recuperação de senha",
                  "layoutRegion": "title"
                }
              },
              {
                "id": "scroll_s0",
                "type": "scroll",
                "styleRefs": [
                  "style_1",
                  "responsive_scroll_s0",
                  "responsive_scroll_s0_1",
                  "responsive_scroll_s0_2"
                ],
                "children": [
                  {
                    "id": "n0",
                    "type": "container",
                    "styleRefs": [
                      "style_2",
                      "responsive_n0",
                      "responsive_n0_1"
                    ],
                    "children": [
                      {
                        "id": "n5",
                        "type": "container",
                        "styleRefs": [
                          "style_9",
                          "responsive_n5",
                          "layout_card_outer_margin"
                        ],
                        "children": [
                          {
                            "id": "n6",
                            "type": "text",
                            "styleRefs": [
                              "style_10",
                              "responsive_n6"
                            ],
                            "text": "Recuperação de acesso"
                          },
                          {
                            "id": "n7",
                            "type": "text",
                            "styleRefs": [
                              "style_11",
                              "responsive_n7"
                            ],
                            "text": "Esqueceu a senha?",
                            "properties": {
                              "role": "heading",
                              "level": 1
                            }
                          },
                          {
                            "id": "n8",
                            "type": "form",
                            "styleRefs": [
                              "style_12",
                              "responsive_n8"
                            ],
                            "children": [
                              {
                                "id": "n9",
                                "type": "container",
                                "styleRefs": [
                                  "style_13",
                                  "responsive_n9"
                                ],
                                "children": [
                                  {
                                    "id": "n10",
                                    "type": "text",
                                    "styleRefs": [
                                      "style_14",
                                      "responsive_n10"
                                    ],
                                    "text": "E-mail cadastrado"
                                  },
                                  {
                                    "id": "n11",
                                    "type": "input",
                                    "styleRefs": [
                                      "style_15",
                                      "responsive_n11"
                                    ],
                                    "value": {
                                      "ref": "data.n11"
                                    },
                                    "properties": {
                                      "type": "email",
                                      "name": "email",
                                      "required": true
                                    }
                                  }
                                ],
                                "properties": {
                                  "role": "label"
                                }
                              },
                              {
                                "id": "n12",
                                "type": "button",
                                "styleRefs": [
                                  "style_16",
                                  "responsive_n12"
                                ],
                                "text": "Enviar instruções"
                              }
                            ]
                          },
                          {
                            "id": "n13",
                            "type": "link",
                            "styleRefs": [
                              "style_17",
                              "responsive_n13"
                            ],
                            "text": "Voltar ao login"
                          }
                        ],
                        "properties": {
                          "role": "main"
                        }
                      }
                    ]
                  }
                ],
                "properties": {
                  "layoutRegion": "main"
                }
              }
            ]
          },
          "styles": {
            "tokens": {},
            "rules": {
              "style_1": {
                "minWidth": 320.0,
                "minHeight": "100%",
                "fontSize": 16.0,
                "lineHeight": "normal",
                "backgroundColor": "#eef2f6",
                "color": "#172033",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "overflowY": "auto",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 400,
                "width": "100%",
                "height": "100%",
                "position": "relative"
              },
              "style_2": {
                "minHeight": "100%",
                "fontSize": 16.0,
                "lineHeight": "normal",
                "backgroundColor": "#eef2f6",
                "color": "#172033",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 400,
                "width": "100%",
                "height": "100%"
              },
              "style_9": {
                "paddingTop": 24.0,
                "paddingRight": 24.0,
                "paddingBottom": 24.0,
                "paddingLeft": 24.0,
                "marginTop": 32.0,
                "marginBottom": 32.0,
                "maxWidth": 520.0,
                "borderTopLeftRadius": 16.0,
                "borderTopRightRadius": 16.0,
                "borderBottomLeftRadius": 16.0,
                "borderBottomRightRadius": 16.0,
                "fontSize": 16.0,
                "lineHeight": "normal",
                "backgroundColor": "#ffffff",
                "color": "#172033",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 400,
                "width": "100%",
                "marginLeft": "auto",
                "marginRight": "auto"
              },
              "style_10": {
                "marginBottom": 10.0,
                "fontSize": 12.0,
                "letterSpacing": 1.08,
                "lineHeight": "normal",
                "color": "#b88932",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "textTransform": "uppercase",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 800,
                "block": true
              },
              "style_11": {
                "marginTop": 21.44,
                "marginBottom": 21.44,
                "fontSize": 32.0,
                "lineHeight": "normal",
                "color": "#172033",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 700,
                "block": true
              },
              "style_12": {
                "fontSize": 16.0,
                "lineHeight": "normal",
                "color": "#172033",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 400
              },
              "style_13": {
                "fontSize": 16.0,
                "lineHeight": "normal",
                "color": "#172033",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 400,
                "inline": true,
                "width": "100%"
              },
              "style_14": {
                "fontSize": 16.0,
                "lineHeight": "normal",
                "color": "#172033",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 400,
                "contents": true
              },
              "style_15": {
                "paddingTop": 14.0,
                "paddingRight": 14.0,
                "paddingBottom": 14.0,
                "paddingLeft": 14.0,
                "marginTop": 8.0,
                "marginBottom": 16.0,
                "borderTopWidth": 1.0,
                "borderRightWidth": 1.0,
                "borderBottomWidth": 1.0,
                "borderLeftWidth": 1.0,
                "borderTopLeftRadius": 10.0,
                "borderTopRightRadius": 10.0,
                "borderBottomLeftRadius": 10.0,
                "borderBottomRightRadius": 10.0,
                "fontSize": 16.0,
                "lineHeight": "normal",
                "borderTopColor": "#dbe3ee",
                "borderTopStyle": "solid",
                "borderRightColor": "#dbe3ee",
                "borderRightStyle": "solid",
                "borderBottomColor": "#dbe3ee",
                "borderBottomStyle": "solid",
                "borderLeftColor": "#dbe3ee",
                "borderLeftStyle": "solid",
                "backgroundColor": "#ffffff",
                "color": "#000000",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "overflowX": "clip",
                "overflowY": "clip",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 400,
                "inline": true,
                "width": 340,
                "height": 48
              },
              "style_16": {
                "paddingTop": 14.0,
                "paddingRight": 18.0,
                "paddingBottom": 14.0,
                "paddingLeft": 18.0,
                "minHeight": 54.0,
                "borderTopLeftRadius": 13.0,
                "borderTopRightRadius": 13.0,
                "borderBottomLeftRadius": 13.0,
                "borderBottomRightRadius": 13.0,
                "fontSize": 14.0,
                "lineHeight": "normal",
                "backgroundColor": "#10233f",
                "color": "#ffffff",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "center",
                "alignItems": "center",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 800,
                "columns": [
                  304.0
                ],
                "rows": [
                  26.0
                ],
                "layout": "grid",
                "width": "100%",
                "height": 54
              },
              "style_17": {
                "marginTop": 16.0,
                "fontSize": 16.0,
                "lineHeight": "normal",
                "color": "#172033",
                "fontFamily": "Arial, sans-serif",
                "textAlign": "start",
                "objectFit": "fill",
                "objectPosition": "50% 50%",
                "textOverflow": "clip",
                "listStyleType": "disc",
                "fontWeight": 400,
                "block": true,
                "width": "100%"
              },
              "responsive_scroll_s0": {
                "minWidth": 0,
                "minHeight": 0,
                "overflowX": "hidden"
              },
              "responsive_n0": {
                "minWidth": 0,
                "maxWidth": "100%"
              },
              "responsive_n5": {
                "minWidth": 0,
                "maxWidth": "100%"
              },
              "responsive_n6": {
                "minWidth": 0,
                "maxWidth": "100%"
              },
              "responsive_n7": {
                "minWidth": 0,
                "maxWidth": "100%"
              },
              "responsive_n8": {
                "minWidth": 0,
                "maxWidth": "100%"
              },
              "responsive_n9": {
                "minWidth": 0,
                "maxWidth": "100%"
              },
              "responsive_n10": {
                "minWidth": 0,
                "maxWidth": "100%"
              },
              "responsive_n11": {
                "minWidth": 0,
                "width": "100%",
                "height": "auto",
                "minHeight": 48
              },
              "responsive_n12": {
                "minWidth": 0,
                "height": "auto",
                "minHeight": 54,
                "columns": [
                  {
                    "size": "flex",
                    "value": 304.0
                  }
                ],
                "rows": [
                  "auto"
                ],
                "maxWidth": "100%"
              },
              "responsive_n13": {
                "minWidth": 0,
                "maxWidth": "100%"
              },
              "responsive_scroll_s0_1": {
                "width": "100%",
                "height": "auto",
                "minHeight": "100%",
                "overflowY": "visible",
                "minWidth": 0
              },
              "responsive_n0_1": {
                "height": "auto",
                "minHeight": 0
              },
              "responsive_scroll_s0_2": {
                "height": "auto",
                "minHeight": 0,
                "flexGrow": 1,
                "flexBasis": "auto",
                "overflowY": "visible"
              },
              "layout_card_outer_margin": {
                "marginTop": 0,
                "marginBottom": 0
              }
            }
          }
        }
      ],
      "states": [
        {
          "id": 0,
          "name": "Inicial",
          "conditions": [],
          "structureRef": 0,
          "navigationRef": 0
        }
      ],
      "navigation": [
        {
          "id": 0,
          "contexts": [],
          "routes": [],
          "entries": [],
          "exits": []
        }
      ],
      "interactions": [],
      "data": {
        "values": {
          "n11": ""
        },
        "local": {},
        "fields": [
          {
            "id": "field_n11",
            "nodeRef": "n11",
            "type": "email",
            "required": true,
            "retainDuringPreview": false,
            "binding": "data.n11"
          }
        ],
        "sources": [],
        "operations": []
      },
      "mocks": []
    }
  },
  "components": {
    "header": {
      "identity": {
        "id": "header",
        "type": "component",
        "name": "Cabeçalho compartilhado"
      },
      "classification": {
        "namespace": [
          "components",
          "header"
        ]
      },
      "properties": [
        {
          "id": "subtitle",
          "type": "string",
          "required": false
        },
        {
          "id": "showMenu",
          "type": "boolean",
          "required": false
        },
        {
          "id": "showNotifications",
          "type": "boolean",
          "required": false
        },
        {
          "id": "menuNodeRef",
          "type": "string",
          "required": false
        },
        {
          "id": "notificationsNodeRef",
          "type": "string",
          "required": false
        },
        {
          "id": "notificationIcon",
          "type": "string",
          "required": false
        },
        {
          "id": "notificationCount",
          "type": "string",
          "required": false
        }
      ],
      "structure": {
        "elements": {
          "id": "header_root",
          "type": "row",
          "styleRefs": [
            "bar"
          ],
          "properties": {
            "role": "banner"
          },
          "children": [
            {
              "id": "menu_button",
              "type": "button",
              "styleRefs": [
                "icon_button"
              ],
              "properties": {
                "accessibleName": "Abrir menu",
                "nodeRef": {
                  "ref": "props.menuNodeRef"
                }
              },
              "children": [
                {
                  "id": "line_0",
                  "type": "container",
                  "styleRefs": [
                    "line"
                  ]
                },
                {
                  "id": "line_1",
                  "type": "container",
                  "styleRefs": [
                    "line"
                  ]
                },
                {
                  "id": "line_2",
                  "type": "container",
                  "styleRefs": [
                    "line"
                  ]
                }
              ],
              "visibleWhen": {
                "ref": "props.showMenu"
              }
            },
            {
              "id": "header_brand",
              "componentRef": "brand",
              "properties": {
                "subtitle": {
                  "ref": "props.subtitle"
                }
              }
            },
            {
              "id": "header_space",
              "type": "container",
              "styleRefs": [
                "space"
              ]
            },
            {
              "id": "notifications_button",
              "type": "button",
              "styleRefs": [
                "icon_button"
              ],
              "properties": {
                "accessibleName": "Notificações",
                "nodeRef": {
                  "ref": "props.notificationsNodeRef"
                }
              },
              "children": [
                {
                  "id": "bell",
                  "type": "image",
                  "styleRefs": [
                    "bell"
                  ],
                  "properties": {
                    "source": {
                      "ref": "props.notificationIcon"
                    },
                    "alt": ""
                  }
                },
                {
                  "id": "badge",
                  "type": "text",
                  "styleRefs": [
                    "badge"
                  ],
                  "text": {
                    "ref": "props.notificationCount"
                  },
                  "visibleWhen": {
                    "ref": "props.notificationCount"
                  }
                }
              ],
              "visibleWhen": {
                "ref": "props.showNotifications"
              }
            }
          ]
        },
        "styles": {
          "tokens": {},
          "rules": {
            "bar": {
              "width": "100%",
              "minHeight": 64,
              "paddingTop": 10,
              "paddingBottom": 10,
              "paddingLeft": 18,
              "paddingRight": 18,
              "alignItems": "center",
              "gap": 10,
              "backgroundColor": "#10233f",
              "color": "#ffffff",
              "flexShrink": 0
            },
            "space": {
              "flexGrow": 1,
              "minWidth": 0
            },
            "icon_button": {
              "direction": "column",
              "alignItems": "center",
              "justifyContent": "center",
              "gap": 4,
              "width": 40,
              "height": 40,
              "flexShrink": 0,
              "position": "relative",
              "borderRadius": 10,
              "backgroundColor": "#ffffff14",
              "color": "#ffffff"
            },
            "line": {
              "width": 18,
              "height": 2,
              "backgroundColor": "#ffffff",
              "borderRadius": 2
            },
            "bell": {
              "width": 22,
              "height": 22,
              "objectFit": "contain"
            },
            "badge": {
              "position": "absolute",
              "top": 1,
              "right": 1,
              "fontSize": 10,
              "fontWeight": 800,
              "color": "#10233f",
              "backgroundColor": "#d9b65b",
              "borderRadius": 10,
              "minWidth": 15,
              "textAlign": "center"
            }
          }
        }
      },
      "states": [
        {
          "id": 0,
          "name": "Padrão",
          "conditions": []
        }
      ],
      "interactions": [],
      "data": {
        "values": {},
        "local": {},
        "fields": [],
        "sources": [],
        "operations": []
      },
      "mocks": []
    },
    "brand": {
      "identity": {
        "id": "brand",
        "type": "component",
        "name": "Marca AdvogadoJá"
      },
      "classification": {
        "namespace": [
          "components",
          "brand"
        ]
      },
      "properties": [
        {
          "id": "subtitle",
          "type": "string",
          "required": false
        }
      ],
      "structure": {
        "elements": {
          "id": "brand_root",
          "type": "row",
          "styleRefs": [
            "brand"
          ],
          "children": [
            {
              "id": "brand_logo",
              "type": "image",
              "styleRefs": [
                "logo"
              ],
              "properties": {
                "source": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUiPg0KICA8dGl0bGUgaWQ9InRpdGxlIj5Tw61tYm9sbyBBZHZvZ2Fkb0rDoTwvdGl0bGU+DQogIDxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSIyLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+DQogICAgPHBhdGggZD0iTTUwIDdDMzQuOCA3IDIzIDE4LjcgMjMgMzQuMmMwIDE3IDI3IDQ2LjggMjcgNDYuOHMyNy0yOS44IDI3LTQ2LjhDNzcgMTguNyA2NS4yIDcgNTAgN1oiLz4NCiAgICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjM0IiByPSI5LjMiLz4NCiAgICA8cGF0aCBkPSJNMjggNjAuNUMxNS4xIDY0LjEgOCA3MC4yIDggNzcuMiA4IDg4LjYgMjYuOCA5NyA1MCA5N3M0Mi04LjQgNDItMTkuOGMwLTctNy4xLTEzLjEtMjAtMTYuNyIvPg0KICAgIDxwYXRoIGQ9Ik0zNS41IDY4LjJDMjcgNzAuNCAyMiA3NCAyMiA3OGMwIDYgMTIuNSAxMC41IDI4IDEwLjVTNzggODQgNzggNzhjMC00LTUtNy42LTEzLjUtOS44Ii8+DQogIDwvZz4NCjwvc3ZnPg0K",
                "alt": "AdvogadoJá Plus"
              }
            },
            {
              "id": "brand_labels",
              "type": "column",
              "styleRefs": [
                "labels"
              ],
              "children": [
                {
                  "id": "brand_name",
                  "type": "row",
                  "styleRefs": [
                    "name"
                  ],
                  "children": [
                    {
                      "id": "name",
                      "type": "text",
                      "styleRefs": [
                        "word"
                      ],
                      "text": "AdvogadoJá"
                    },
                    {
                      "id": "plus",
                      "type": "text",
                      "styleRefs": [
                        "plus"
                      ],
                      "text": "Plus"
                    }
                  ]
                },
                {
                  "id": "subtitle",
                  "type": "text",
                  "styleRefs": [
                    "subtitle"
                  ],
                  "text": {
                    "ref": "props.subtitle"
                  },
                  "visibleWhen": {
                    "ref": "props.subtitle"
                  }
                }
              ]
            }
          ]
        },
        "styles": {
          "tokens": {},
          "rules": {
            "brand": {
              "gap": 9,
              "alignItems": "center",
              "minWidth": 0
            },
            "logo": {
              "width": 28,
              "height": 28,
              "flexShrink": 0,
              "objectFit": "contain"
            },
            "labels": {
              "minWidth": 0,
              "justifyContent": "center"
            },
            "name": {
              "alignItems": "center",
              "gap": 2,
              "flexWrap": "wrap"
            },
            "word": {
              "fontSize": 16,
              "fontWeight": 800,
              "color": "#ffffff"
            },
            "plus": {
              "fontSize": 10,
              "fontWeight": 800,
              "color": "#d9b65b"
            },
            "subtitle": {
              "fontSize": 10,
              "color": "#dbe3ee",
              "fontWeight": 600
            }
          }
        }
      },
      "states": [
        {
          "id": 0,
          "name": "Padrão",
          "conditions": []
        }
      ],
      "interactions": [],
      "data": {
        "values": {},
        "local": {},
        "fields": [],
        "sources": [],
        "operations": []
      },
      "mocks": []
    },
    "title_header": {
      "identity": {
        "id": "title_header",
        "type": "component",
        "name": "Barra de título"
      },
      "classification": {
        "namespace": [
          "components",
          "title_header"
        ]
      },
      "properties": [
        {
          "id": "title",
          "type": "string",
          "required": true
        }
      ],
      "structure": {
        "elements": {
          "id": "title_header_root",
          "type": "row",
          "styleRefs": [
            "bar"
          ],
          "children": [
            {
              "id": "title_header_text",
              "type": "text",
              "text": {
                "ref": "props.title"
              },
              "styleRefs": [
                "label"
              ]
            }
          ]
        },
        "styles": {
          "tokens": {},
          "rules": {
            "bar": {
              "width": "100%",
              "minHeight": 40,
              "paddingTop": 9,
              "paddingBottom": 9,
              "paddingLeft": 18,
              "paddingRight": 18,
              "alignItems": "center",
              "flexShrink": 0,
              "backgroundColor": "#ffffff",
              "borderBottomWidth": 1,
              "borderBottomStyle": "solid",
              "borderBottomColor": "#dbe3ee"
            },
            "label": {
              "fontSize": 13,
              "fontWeight": 700,
              "color": "#10233f",
              "lineHeight": 19,
              "overflowWrap": "anywhere"
            }
          }
        }
      },
      "states": [
        {
          "id": 0,
          "name": "Padrão",
          "conditions": []
        }
      ],
      "interactions": [],
      "data": {
        "values": {},
        "local": {},
        "fields": [],
        "sources": [],
        "operations": []
      },
      "mocks": []
    }
  }
}
```

O exemplo não inclui `estudio.json`, porque o motor visual não precisa dele. Para exibir o inspetor no estúdio, os registros correspondentes são referenciados por `pageRef`, `stateRef`, `nodeRef` e `eventRef`. O recorte auxiliar abaixo apresenta apenas os registros existentes para esta página, sem fabricar ligações:

```json
[
  {
    "pageRef": "password_recovery",
    "stateRef": 0,
    "nodeRef": "n12",
    "eventRef": "action_s0_n12",
    "label": "Enviar instruções",
    "candidatePageRef": "password_reset",
    "evidence": "Sequência do catálogo e ação visual (hipótese)"
  },
  {
    "pageRef": "password_recovery",
    "stateRef": 0,
    "nodeRef": "n13",
    "eventRef": "action_s0_n13",
    "label": "Voltar ao login",
    "candidatePageRef": "login",
    "evidence": "Texto do controle"
  }
]
```

## 15. Validação e critérios de fechamento

### 15.1. Verificações implementadas

- `readContract`: schema/version, presença de layouts/base, páginas e componentes, coincidência de IDs e existência de `elements`, `styles` e estados básicos. Não é um validador JSON Schema completo.
- `loadProject`: schema e versão do estúdio, arquivo de contrato esperado, versão correspondente, IDs únicos do catálogo, existência dos estados de prévia e correspondência integral entre catálogo e páginas.
- Inspetor: IDs repetidos da árvore da página, regras ausentes, componentes ausentes, bloco de navegação e destinos referenciados; lista de controles visíveis obtida do motor. Não valida todas as definições e propriedades transitivas de forma exaustiva.
- Motor: referência de componente ausente ou ciclo em sua expansão produz indicação de componente não resolvido; estilo ausente é ignorado; regras condicionais e dimensões são interpretadas em tempo de renderização.
- Exportação de seleção: dependências resolvidas, entidades únicas por ID e conflito de conteúdo rejeitado.

### 15.2. Critérios para homologação futura

Formalizar schema versionado e catálogos de propriedades, expressões, ações, tipos, tokens e assets. Verificar unicidade e escopo dos IDs, referências de estados/estruturas/navegação, dependências transitivas, ciclos, parâmetros obrigatórios e bindings. Validar regras de acesso e jornada sem dedução pelo catálogo. Revisar espaçamentos internos remanescentes, títulos, mapas, listas, textos longos, responsividade e acessibilidade em diferentes dimensões. Validar execução de interações e persistência antes de alegar aplicação funcional. Manter o contrato como fonte única; diferenças entre o JSON e a prévia devem ser corrigidas no motor ou no contrato, não escondidas por ajustes exclusivos do estúdio.

## 16. Base de referência e limites desta atualização

Fonte: `projeto_13.zip`, arquivos `index.html`, `estilo.css`, `motor_estudio.js`, `motor_tela.js`, `contrato_aplicacao.json`, `estudio.json` e a versão anterior deste documento. Esta revisão substitui a descrição de `1.0.0-draft` e do slot único `page_content`, alinhando-a à gramática `2.0.0-visual-draft` e à arquitetura de dois motores e dois JSONs. Mantém o objetivo original de construir árvores semânticas portáveis, sem apresentar propostas não implementadas como funcionalidades prontas.

O exemplo integral foi extraído do contrato, com dependências verificadas. A atualização é documental: não modifica o código, o catálogo, os JSONs da aplicação, as telas ou o comportamento de navegação; não constitui nova homologação visual ou teste de execução de todos os estados. Não houve alteração no GitHub.


## Revisão posterior — Homes e menus condicionais

Consulte [Atualizacao_Homes_e_Contextos.md](Atualizacao_Homes_e_Contextos.md) para as alterações deste pacote. As descrições anteriores de itens por instância e ausência de contexto compartilhado representam o contrato anterior à revisão.
