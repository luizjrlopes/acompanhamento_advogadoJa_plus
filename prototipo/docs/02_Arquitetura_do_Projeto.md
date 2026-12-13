# AdvogadoJá Plus — Arquitetura do projeto

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Princípio de organização

O Projeto 16 adota fonte modular e distribuição autocontida. O domínio da tela (JSON e estilos) permanece independente da interface documental. Uma tela pode participar de vários roteiros sem existir em vários arquivos. Uma área só precisa de subpastas quando há conteúdo correspondente.

```text
Fonte modular → montagem do modelo → motor de telas → iframe da aplicação
                         ↓                ↑ eventos / callbacks
                motor do visualizador ───┘
                         ↓
               controles externos e modais
```

## 2. Responsabilidades por pasta

| Caminho | Responsabilidade |
|---|---|
| `index.html` | Casca externa, prévia isolada, barra inferior e painéis temporários. |
| `componentes/` | `layout_base.json`, `header`, `title_header`, `brand`, `menu_drawer`, `plan_card`, `plan_detail`. |
| `telas/compartilhadas/` | Abertura, autenticação e cadastro comum. |
| `telas/cliente/` | Onboarding e Home Cliente. |
| `telas/advogado/` | Cadastro profissional, escritório pré-Home, revisão, conclusão e Home Advogado. |
| `dados/contrato.json`, `catalogo_telas.json` | Identificação e composição do contrato. |
| `dados/jornadas.json`, `blocos.json` | Roteiros e agrupamento funcional. |
| `dados/metadados.json`, `interacoes.json` | Documentação e dados de inspeção/simulação. |
| `dados/decisoes.json`, `decisoes_estudo.json` | Registro aprovado e referências do estudo, respectivamente. |
| `dados/origem.json` | Identificação da base. |
| `assets/manifesto.json` e arquivos | Índices, MIME, origem e imagens locais. |
| `motores/`, `estilos/` | Camadas independentes do aplicativo e do visualizador. |
| `docs/`, `testes/` | Normas e validações. |
| `dist/` | Artefatos gerados. |

## 3. Montagem e isolamento

No modo modular, o visualizador carrega o catálogo, o cabeçalho do contrato e os JSONs referenciados por HTTP. `exportar.py` usa `assemble()` para reunir os mesmos dados no HTML. `ScreenRenderer.pageContract()` extrai a página com layout e componentes transitivos. A prévia tem documento e CSS próprios; não depende das classes da barra inferior.

O contrato completo contém `layouts`, `components` e `pages`, enquanto o modelo do visualizador agrega grupos, jornadas, metadados, blocos, decisões, registro, interações, origem e assets. Não misture os dois níveis. Não use HTML gerado, cópia de referência ou captura como fonte de edição concorrente.

## 4. Regras de mudança

Uma alteração visual deve ser feita na menor camada responsável. Componentes comuns e estilo base têm precedência sobre ajustes repetidos. Uma alteração no catálogo preserva IDs anteriores; uma alteração de schema requer atualização coordenada dos consumidores, validadores e documentação. Particularidades Flutter, Next.js, Node.js, MongoDB, Firebase e infraestrutura são documentadas por escopo, sem acoplá-las ao motor visual compartilhado.
