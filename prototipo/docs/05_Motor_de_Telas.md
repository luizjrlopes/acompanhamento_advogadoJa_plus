# AdvogadoJá Plus — Motor de telas

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Responsabilidade e interface

`motores/motor_tela.js` implementa o renderizador canônico, sem conhecimento da barra inferior, jornadas do visualizador ou modais técnicos. A API pública é `window.ScreenRenderer`:

| Função | Responsabilidade |
|---|---|
| `readContract(source)` | Carregar/validar identificação e estrutura do contrato a partir de objeto, Blob ou URL. |
| `pageContract(registry, id)` | Extrair página, layout e componentes transitivos. |
| `renderScreen(frame, d, p, stateId, options)` | Renderizar página/estado no iframe, usando contexto, dados, estado local e stylesheet. |
| `visibleNodeRefs(d, p, stateId, data, local, context)` | Enumerar referências visíveis considerando condições e repetições. |

O visualizador resolve referências a assets antes da renderização. O iframe recebe `srcdoc` com viewport e CSS da aplicação. O motor mede a largura efetiva do documento interno; não usa a escala externa como breakpoint.

## 2. Fluxo de renderização

Resolver `states[].structureRef`; preparar contextos; projetar nós nos slots do layout; resolver componentes recursivamente; aplicar `repeat`, `visibleWhen`, bindings e regras de estilo; construir DOM semântico; montar o documento; associar seções expansíveis e callbacks. `styleRefs` são avaliadas na ordem do array; variantes e regras responsivas seguem a ordem interna de cada regra. Tokens da estrutura complementam os do layout.

O motor interpreta colunas e linhas como flex, grid como grade, stack como posicionamento relativo, scroll como região rolável. Texto e links têm semântica conforme propriedades; inputs refletem tipo e valor. A resolução de `componentRef` conserva `props` e `componentData`; protege contra referências circulares. Não introduza HTML bruto ou dependência de CSS externo do visualizador.

## 3. Eventos e estado

Opções do motor incluem `width`, `interactive`, `data`, `local`, `context`, `stylesheetURL`, `eventRef`, `canInspect`, `onChange`, `onNavigate`, `onInspect`, `onSectionChange`, `onRendered`. As callbacks constituem a fronteira com a camada externa. Ações locais, navegação declarada e inspeção são comunicadas por referência de nó; seção expansível usa o estado local sem criar outra página. Preserve `data-node-ref` e semântica de `aria-expanded`, `aria-controls`, `aria-pressed`.

## 4. Correções

Quando a mesma inconsistência aparece em vários JSONs, investigue primeiro a interpretação do motor: unidades, tokens, precedência, condicionais, projeção, flex/grid e tamanhos. Corrija o mecanismo de maneira genérica, com teste mínimo que reproduza a falha. Não crie caminhos especiais por ID de página para resolver um problema geral. Novas propriedades declarativas exigem atualização do contrato, schema, renderer, documentação e testes.

Toda alteração de renderização exige testar os consumidores, não somente a tela que motivou a mudança. O motor não deve executar chamadas reais, persistir credenciais ou inferir decisões de negócio.
