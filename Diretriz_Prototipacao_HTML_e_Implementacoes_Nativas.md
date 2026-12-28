# Diretriz arquitetural — Prototipação HTML e implementações nativas

**Projeto:** AdvogadoJá Plus / Contrato Universal  
**Finalidade:** registrar a definição do responsável pelo projeto para atualização posterior dos documentos e dos Projetos 20 e 21.  
**Situação:** diretriz consolidada nesta revisão documental de 28/12/2026; não implica alteração de código, schema, fase ou homologação.

## Norma consolidada — separação de responsabilidades (28/12/2026)

Esta norma prevalece sobre qualquer redação histórica que sugira um renderizador multitecnologia, conversão automática ou execução de código nativo no protótipo. O contrato continua universal; somente o ambiente de prototipação é HTML/CSS/JavaScript. O termo adaptador, quando usado em registros históricos, significa exclusivamente integração interna de uma tecnologia (API, biblioteca, dados ou serviço), nunca tradução de interface entre tecnologias. Extratores de código são ferramentas de inventário e evidência, não motores de renderização.

Fluxo obrigatório para novas propostas visuais: HTML autocontido → revisão de conteúdo, aparência, estados, rotas e interações → aprovação → separação modular quando necessária → atualização dos registros comuns e das seções tecnológicas → implementação própria de cada tecnologia no escopo autorizado → homologação real quando autorizada. Uma tela nova pode ser criada em HTML antes da modelagem; uma implementação existente pode ser analisada estaticamente para documentar o que está comprovado, sem convertê-la em HTML nem confundir reconstrução com captura real.

O visualizador lê somente os registros comuns pertinentes e os recursos HTML/CSS/JS. Deve permitir selecionar telas, estados, cenários, jornadas e viewports e executar interações simuladas. Não depende de JSX, TSX, Dart, pacotes React/Flutter, runtime Next.js ou APIs reais. A comparação com a aplicação real é uma atividade separada. O HTML autocontido pode usar recursos externos expressamente aprovados, com dependência e fallback documentados; autocontido não significa necessariamente offline.

O Markdown mestre é a fonte editável no fluxo documental adotado; o JSON integral é projeção estruturada. Na transição de um projeto existente, manter a autoridade operacional documentada e conciliar com a Central de Decisões antes de substituir dados. A edição visual deve produzir uma proposta ou atualização rastreável à fonte responsável, não uma segunda fonte concorrente. Preservar envelope 5.0.0, oito blocos, IDs, histórico, catálogos e 18 seções; não declarar migração de schema ou aprovação de bibliotecas por esta revisão. Novos campos estruturados devem ser validados antes de integração operacional.

Cada seção tecnológica distingue especificado, proposto, observado no código, implementado e homologado; registra bibliotecas e versões somente quando comprovadas ou explicitamente propostas. Não exigir preenchimento fictício de tecnologia ainda não definida. A matriz de similaridades é documentação de correspondências por ID, não um programa de conversão. A ausência de correspondência nativa não impede visualizar o HTML, mas permanece pendência para a implementação nativa correspondente.

## 1. Princípio fundamental

HTML, CSS e JavaScript são a tecnologia de prototipação visual. É nesse ambiente que o responsável pelo produto cria, visualiza, recria e revisa as ideias de telas, seus componentes, estilos, estados, rotas e interações.

As demais tecnologias são desenvolvidas diretamente em seus ambientes próprios. Não devem ser executadas, traduzidas ou adaptadas pelo visualizador HTML.

**Universal é o contrato do projeto, não o motor de renderização.**

## 2. Fluxo de trabalho

1. Criar um HTML autocontido para expressar a ideia.
2. Revisar o protótipo, definindo aparência, composição, estados, rotas e interações.
3. Separar HTML, CSS e JavaScript quando necessário para organização e reutilização, preservando o resultado aprovado.
4. Registrar as definições no Markdown Universal e na representação JSON estruturada correspondente.
5. Documentar, nas seções específicas de cada tecnologia, como implementar os mesmos elementos, quais bibliotecas utilizar e quais particularidades precisam ser consideradas.
6. Desenvolver as aplicações diretamente nas tecnologias escolhidas.
7. Na etapa de homologação autorizada, comparar a aplicação real com o protótipo aprovado.

## 3. Responsabilidades

| Camada | Responsabilidade |
|---|---|
| Markdown Universal | Definições comuns e especificações de cada tecnologia. |
| JSON Universal | Representação estruturada das definições, IDs e relações. |
| HTML | Estrutura e conteúdo visual do protótipo. |
| CSS | Estilos, layouts e responsividade do protótipo. |
| JavaScript | Estados, navegação e interações simuladas. |
| Visualizador | Montagem e revisão exclusiva do protótipo HTML. |
| Next.js | Implementação web real, com código e bibliotecas próprios. |
| Flutter | Implementação nativa, com código e bibliotecas próprios. |
| Backend e Mock | Implementações próprias de contratos, regras, persistência e simulações de integração. |

## 4. Organização do Markdown e do JSON

A organização deve distinguir três conjuntos de informações, preservando as seções, os IDs e a autoridade documental vigentes.

### 4.1 Definições comuns

Identidade, contexto, decisões, regras de negócio, tokens, layouts, regiões, componentes, variantes, telas, estados, entidades, campos, ações, eventos, rotas, permissões, jornadas, dependências, auditoria e histórico.

O que for compartilhado deve possuir definição única e referências estáveis. O que for exclusivo permanece associado ao registro que o possui.

### 4.2 Seção HTML/CSS/JavaScript

Deve conter a representação necessária para montar e revisar o protótipo: estrutura HTML, CSS, regras responsivas, eventos JavaScript, estados, navegação simulada, recursos gráficos e bibliotecas próprias do ambiente HTML, quando necessárias.

O visualizador consulta essa seção e as definições comuns pertinentes. Não depende das seções de Next.js, Flutter ou outras tecnologias para renderizar o protótipo.

### 4.3 Seções das demais tecnologias

Cada tecnologia possui sua seção independente, relacionada aos mesmos IDs comuns. Deve documentar:

- Linguagem, framework, bibliotecas e versões, quando definidas.
- Correspondência entre elementos, componentes, layouts, telas e estados.
- Propriedades, eventos, estilos, navegação e gerenciamento de estado próprios da tecnologia.
- Caminhos de implementação, dependências, contratos e limitações, quando conhecidos.
- Situação da especificação, implementação e homologação.

As escolhas ainda não aprovadas devem permanecer como propostas ou pendências. Não importar bibliotecas de outras tecnologias para dentro do protótipo apenas para representar sua aparência.

### 4.4 Subdivisão das seções existentes

### 08.1 HTML/CSS/JavaScript — protótipo
Estrutura HTML, CSS (tokens, regras, variantes e responsividade), JavaScript (estado, eventos, rotas e cenários), componentes, recursos, assets, bibliotecas próprias, referências aos IDs comuns e origem da aprovação. Registrar HTML autocontido e arquivos modulares quando existirem; manter uma origem editável por escopo.

### 08.2 Next.js — implementação web
Linguagem, framework, versões, rotas, layouts, componentes, estilos, propriedades, hooks/estado, eventos, clientes de API, bibliotecas, dependências, arquivos e evidências. Não fornecer código ao visualizador.

### 08.3 Flutter — implementação em Dart
Widgets, composição, temas, propriedades, gerenciamento de estado, navegação, serviços, bibliotecas, arquivos e evidências, quando definidos. Preservar a fase documentada; especificar não implica implementar.

### 08.4 Backend Node.js — implementação de serviços
Rotas/API, controladores, serviços, validação, autorização, regras, persistência, erros, contratos e integrações. Registrar somente o escopo aplicável e decisões comprovadas.

### 08.5 MongoDB — persistência
Entidades, collections, campos, tipos, índices, vínculos, integridade, migrações, retenção e evidências conforme modelagem aprovada. Não inferir schema físico a partir do protótipo.

### 08.6 Mock — simulação e assistência
Cenários, contratos, respostas, eventos, integrações simuladas e operações autorizadas. Não substituir regras de negócio ou persistência real na arquitetura V9. Outros alvos tecnológicos podem ser acrescentados sem renumerar as seções comuns.

## 5. Matriz de similaridades

A matriz registra equivalências conceituais e particularidades tecnológicas. Ela orienta o desenvolvimento, mas não converte código nem executa outras tecnologias.

| Elemento | HTML protótipo | Next.js (exemplo) | Flutter (exemplo) |
|---|---|---|---|
| Container | `div` e CSS | Componente React | `Container` |
| Coluna | Flexbox | Componente com estilos | `Column` |
| Campo textual | `input` | Componente de formulário | `TextFormField` |
| Botão | `button` | Componente React | Widget de botão |
| Modal | `dialog` | Componente de modal | `Dialog` |
| Estado | JavaScript | Estado React | Estado Dart/Flutter |
| Navegação | Rotas simuladas em JS | Roteamento Next.js | Navegação Flutter |
| Mapa | Leaflet/OSM, conforme definição vigente | Implementação definida na seção web | Biblioteca definida na seção Flutter |

Os exemplos não constituem novas aprovações de bibliotecas. A similaridade deve considerar finalidade, aparência, comportamento, estados e acessibilidade, não igualdade de código.

### 15.1 Reutilização de componentes
Manter relações entre IDs canônicos, variantes, instâncias, telas, estados, layouts e consumidores; registrar dependências e impacto. Índices deriváveis não são definições concorrentes.

### 15.2 Matriz de similaridades tecnológicas
Cada linha identifica um ID canônico (ou conceito explicitamente ilustrativo), tecnologia, símbolo/arquivo, biblioteca e versão, propriedades/slots, estilos, estados, ações, rotas, dependências, divergências, evidência e situação de especificação/implementação/validação. Correspondências podem ser muitos-para-muitos; não exigir equivalência de nomes ou sintaxe. Não usar esta matriz como configuração executável do visualizador.

| Conceito ilustrativo | HTML/CSS/JS | Next.js | Flutter |
|---|---|---|---|
| Contêiner | div e CSS | Componente React | Container |
| Linha / coluna | Flexbox | Composição e estilos | Row / Column |
| Campo | input | Componente de formulário | TextFormField |
| Botão | button | Componente React | Widget de botão |
| Modal | dialog | Componente de diálogo | Dialog |
| Estado | JavaScript | Hooks/estado conforme padrão | Estado conforme padrão |
| Navegação | Rotas simuladas JS | App Router conforme projeto | Navegação conforme padrão |
| Mapa | Leaflet/OSM conforme definição | Implementação web aprovada | Implementação a definir |

Os exemplos não aprovam bibliotecas, versões, IDs novos ou substituições. Para Backend, MongoDB e Mock, registrar correspondências de ações, contratos, dados e resultados, não equivalências visuais.

## 6. Arquitetura de referência

```text
Markdown Universal / representação JSON estruturada
├── Definições comuns e decisões
├── Prototipação HTML/CSS/JavaScript
│   └── Visualizador HTML: criação, revisão e navegação
├── Especificação Next.js
│   └── Desenvolvimento nativo Next.js
├── Especificação Flutter
│   └── Desenvolvimento nativo Flutter
└── Outras seções tecnológicas
    └── Desenvolvimento nos respectivos ambientes
```

As implementações nativas não passam pelo visualizador HTML. Todas são orientadas pelas definições comuns do projeto.

## 7. Restrições explícitas

- Não construir adaptadores de React, Next.js ou Flutter para o visualizador de prototipação.
- Não exigir conversão automática do protótipo em código de outras tecnologias.
- Não misturar bibliotecas das implementações nativas com as bibliotecas do protótipo.
- Não duplicar contratos comuns em fontes independentes e concorrentes.
- Não confundir aprovação visual do protótipo com homologação da aplicação real.

A restrição a adaptadores refere-se à conversão e execução entre tecnologias no contexto da prototipação. Não impede serviços ou adaptadores de integração internos às aplicações nativas.

## 8. Projetos 20 e 21

Preservar os contratos, JSONs, telas, estados, componentes, estilos, decisões, jornadas e recursos válidos do visualizador HTML.

Na revisão posterior, identificar e corrigir estruturas que confundam a visualização HTML com execução ou adaptação de outras tecnologias. Reclassificar as informações das demais tecnologias como especificações de implementação e correspondências documentais. Não excluir arquivos ou alterar motores automaticamente sem análise das dependências.

## 9. Documentos conciliados e próximos artefatos

| Documento ou artefato | Adequação |
|---|---|
| Contrato Universal vigente | Explicitar a separação entre contrato, protótipo e implementação. |
| Modelo de Projeto Universal | Organizar as seções comuns e específicas por tecnologia. |
| Especificação Universal JSON de Composição e Renderização | Restringir a renderização do protótipo ao HTML/CSS/JS. |
| Markdown mestre do AdvogadoJá | Registrar definições e similaridades tecnológicas. |
| JSON Universal e schemas | Refletir as relações e seções após conciliação. |
| Instruções de continuidade e AGENTS.md | Orientar prototipação HTML e implementação independente. |
| Projetos 20 e 21 | Conciliar o visualizador e os dados com esta diretriz. |

Preservar decisões, IDs, histórico, rastreabilidade e política de fonte editável existentes. A organização descrita neste documento não implica renumeração automática das seções.

## 10. Critérios de conformidade

- [ ] O visualizador monta o protótipo exclusivamente em HTML/CSS/JavaScript.
- [ ] As seções nativas não são necessárias para visualizar o protótipo.
- [ ] É possível criar e recriar telas, estados e rotas no ambiente HTML.
- [ ] Componentes e definições comuns possuem IDs e referências estáveis.
- [ ] Cada tecnologia documenta suas bibliotecas e correspondências.
- [ ] Não há motor de conversão entre tecnologias.
- [ ] A implementação nativa é independente do visualizador.
- [ ] A homologação real permanece distinta da aprovação do protótipo.
- [ ] A revisão documental preserva as decisões e o histórico não afetados.

## 11. Limites deste registro

Este documento formaliza o esclarecimento arquitetural apresentado pelo responsável do projeto. Não constitui nova versão do Contrato Universal, aprovação de bibliotecas específicas, auditoria técnica dos Projetos 20 e 21 ou alteração do código. Esta revisão concilia os seis documentos entregues. JSONs operacionais, schemas, índices, visualizadores e aplicações permanecem para atualização coordenada posterior, conforme autoridade e autorização.
