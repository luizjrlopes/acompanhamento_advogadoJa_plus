# AdvogadoJá Plus — Contrato canônico

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Fonte e versão

O contrato define estrutura declarativa, não HTML de tela. O formato vigente é `schema: advogadoja`, `schemaVersion: 2.0.0-visual-draft`. `dados/contrato.json` guarda a identificação; `dados/catalogo_telas.json` resolve os arquivos. `exportar.assemble()` e o carregamento modular montam a mesma estrutura lógica. `dist/contrato_aplicacao.json` é a representação agregada gerada com assets resolvidos. O schema estrutural está em `schemas/contrato.schema.json`.

```json
{
  "schema": "advogadoja",
  "schemaVersion": "2.0.0-visual-draft",
  "layouts": { "base": {} },
  "components": { "header": {}, "title_header": {}, "brand": {} },
  "pages": { "login": {} }
}
```

Exemplo abreviado de organização, não um documento completo para renderização. As chaves dos mapas correspondem a `identity.id`. Os IDs existentes são estáveis. Versão do schema é distinta da versão da distribuição.

## 2. Oito blocos obrigatórios de página

| Bloco | Tipo | Regra |
|---|---|---|
| `identity` | objeto | `id`, `type: page`, `name`. ID estável e igual ao catálogo. |
| `classification` | objeto | `profileRef`, `namespace` (array de segmentos), `journeys` (array). |
| `structure` | array | Um ou mais registros com `id`, `elements`, `styles`; `layoutVariant` quando necessário. |
| `states` | array | `id`, `name`, `structureRef`, `navigationRef`; `conditions` e dados adicionais quando pertinentes. |
| `navigation` | array | Registro por `id`, com `exits`; `contexts`, `routes`, `entries` quando aplicáveis. |
| `interactions` | array | Evento, condições e ações declarativas. Array vazio representa ausência de registros nesse bloco. |
| `data` | objeto | `values`, `local`; `fields`, `sources`, `operations` quando aplicáveis. |
| `mocks` | array | Cenários fictícios, sem dados pessoais reais. |

Uma página pode compartilhar a mesma estrutura entre estados. Referências de estrutura e navegação são IDs, não índices de posição; IDs de estado não precisam ser consecutivos. A relação efetiva com roteiros vem de `dados/jornadas.json`; preserve a convenção de `classification.journeys: []` quando não houver referência declarada nesse campo. Inferência de classificação deve usar a área e a finalidade comprovadas.

## 3. Estrutura de layouts e componentes

- Layout: `identity` (`type: layout`) e `structure` como objeto único com `elements`, `styles`.
- Componente: `identity` (`type: component`), `classification`, `properties`, `structure`, `states`, `interactions`, `data`, `mocks`. `properties` declara `{id,type,required}`. A estrutura do componente é um objeto único, não o array de estruturas da página.
- Cada árvore tem uma raiz e filhos em `children`. Um nó é identificado por `id` e possui `type` ou `componentRef`. `styleRefs` referencia regras no próprio bloco de estrutura. `properties` contém propriedades e parâmetros, `text` e `value` aceitam valores e expressões. `visibleWhen` condiciona exibição; `repeat` usa `source` e `as`.

Tipos do vocabulário vigente: `column`, `row`, `grid`, `stack`, `scroll`, `container`, `box`, `text`, `image`, `button`, `link`, `input`, `form`, `slot`. Use tipos existentes; ampliação de vocabulário exige atualização coordenada do motor e schema.

Exemplo de instância de componente (fragmento de nó em `elements`):

```json
{
  "id": "header_instancia",
  "componentRef": "header",
  "properties": {
    "layoutRegion": "header",
    "subtitle": "Cliente",
    "showMenu": false,
    "showNotifications": false
  }
}
```

O título é outra instância, `componentRef: title_header`, `properties: {"layoutRegion":"title","title":"Localização"}`. Não reproduza a árvore interna dos componentes. As propriedades são resolvidas no contexto `props`; os dados internos no contexto `componentData`.

## 4. Estilos declarativos

`styles` contém `tokens` (mapa) e `rules` (mapa). As regras de `styleRefs` são aplicadas na ordem declarada, com sobreposição de propriedades posteriores. Valores numéricos dimensionais são interpretados em px lógicos; propriedades sem unidade, como `fontWeight`, `opacity`, `flexGrow`, `flexShrink`, `zIndex`, `order`, não recebem px. Strings CSS representam unidades ou valores semânticos. Tokens usam `{ "tokenRef": "nome" }`, resolvidos primeiro a partir dos tokens do layout e da estrutura atual. Evite ciclos.

`variants: [{"when":{"ref":"local.menuOpen"},"style":{...}}]` e `responsive: [{"minWidth":700,"style":{...}}]` pertencem à regra. `maxWidth` pode ser usado no mesmo intervalo. A aplicação ocorre por referência: regra, variantes compatíveis, regras responsivas compatíveis, e próxima referência.

Expressões de valores aceitas pelo motor: `{"ref":"data.email"}`, `{"ref":"state.id","in":[0,1]}`, `{"eq":[{"ref":"context.pageRef"},"login"]}`, `{"all":[...]}`. Uma referência pode declarar `default` para fornecer um valor quando o caminho não resolve ou resulta em `null`/string vazia (por exemplo, parâmetro opcional de componente); a precedência continua sendo do valor explícito. Contextos relevantes: `data`, `local`, `context`, `state`, `props`, `componentData`, `layout`; o alias de repetição amplia o contexto. São expressões declarativas, não código executável.

## 5. Referências e integridade

O catálogo lista `pages` com `id`, `grupo`, `arquivo`, e `groups` como pares nome/lista de IDs. `layouts` e `components` mapeiam ID → arquivo. Registre cada página uma vez e mantenha IDs de estados e referências válidos. A navegação identifica `pageRef` e `stateRef`; o `nodeRef` identifica o elemento interativo (propriedade explícita ou `id` do nó). Referências a componentes devem resolver sem ciclos. Seções colapsáveis usam `properties.sectionTarget` e `defaultExpanded`; alvo deve existir na mesma estrutura.

Assets na fonte modular são `@AJ_ASSET:n`, com índice do manifesto e arquivo local. Não reordene índices existentes. A montagem resolve esses valores em data URI; não cole o mesmo base64 manualmente em várias fontes. JSON não deve incorporar `html` ou `css` de tela em `structure`.

## 6. Validação

O JSON Schema valida a forma estrutural das três categorias, incluindo os oito blocos de página e a árvore recursiva. Propriedades de domínio extensíveis permanecem permitidas. A validação de relações (unicidade, IDs de catálogo, estados de roteiro, resolução de assets e componentes) pertence aos validadores semânticos e revisão do motor; a validação estrutural não substitui a visual.

Execute `python testes/validar.py`, `python docs/gerar_contrato.py`, e `python docs/gerar_contrato.py --check --schema` antes de distribuir. O contrato completo é regenerado, não editado diretamente.
