# Modelo de projeto universal — vazio

## Diretriz vigente — protótipo HTML e implementações nativas

O contrato universal reúne as definições comuns e as seções específicas por tecnologia, com IDs e referências preservados. O visualizador de prototipação usa exclusivamente as definições pertinentes e a implementação HTML, CSS e JavaScript, incluindo seus próprios recursos e bibliotecas. Next.js, Flutter e demais tecnologias são especificados separadamente e desenvolvidos em seus ambientes. Suas bibliotecas e códigos não são executados nem convertidos pelo visualizador HTML.

A matriz de similaridades documenta correspondências e particularidades por tecnologia. O fluxo parte de uma ideia em HTML autocontido, passa pela revisão de aparência, estados, rotas e interações, pela separação dos arquivos quando necessária e pelo registro no contrato e no JSON. A comparação das aplicações reais com o protótipo ocorre em homologação autorizada. Aprovação visual do protótipo e homologação real são situações distintas.

Não exigir tradução ou geração automática entre tecnologias. Adaptadores de integração internos às aplicações nativas continuam possíveis. Preservar decisões, IDs, histórico, seções existentes e política de fonte editável. Esta diretriz não muda automaticamente o motor, schema, autoridade documental, bibliotecas aprovadas ou fase de implementação. A situação do Flutter segue a fase documentada para cada projeto.

Contrato de representação: `Contrato_Universal_V6.md` (envelope V5 5.0.0 preservado). Protocolo documental: `Contrato_Universal_V6.md`. Editar por registro, não duplicar IDs. Seção vazia significa ainda não definida.

Antes de preencher: criar AGENTS.md como entrada, `roteamento/Roteamento_Projeto.md` com fontes e autoridade por assunto, rotas por IDs canônicos e gates, e índice/grafo derivados regeneráveis. Registrar cobertura, fontes, revisão/hash e estado de implementação separadamente da aprovação. Consultar apenas registros pertinentes com dependências; ampliar consulta em lacuna. O manifesto mantém contractVersion 5.0.0 até migração de schema aprovada.

## Norma consolidada — separação de responsabilidades (28/12/2026)

Esta norma prevalece sobre qualquer redação histórica que sugira um renderizador multitecnologia, conversão automática ou execução de código nativo no protótipo. O contrato continua universal; somente o ambiente de prototipação é HTML/CSS/JavaScript. O termo adaptador, quando usado em registros históricos, significa exclusivamente integração interna de uma tecnologia (API, biblioteca, dados ou serviço), nunca tradução de interface entre tecnologias. Extratores de código são ferramentas de inventário e evidência, não motores de renderização.

Fluxo obrigatório para novas propostas visuais: HTML autocontido → revisão de conteúdo, aparência, estados, rotas e interações → aprovação → separação modular quando necessária → atualização dos registros comuns e das seções tecnológicas → implementação própria de cada tecnologia no escopo autorizado → homologação real quando autorizada. Uma tela nova pode ser criada em HTML antes da modelagem; uma implementação existente pode ser analisada estaticamente para documentar o que está comprovado, sem convertê-la em HTML nem confundir reconstrução com captura real.

O visualizador lê somente os registros comuns pertinentes e os recursos HTML/CSS/JS. Deve permitir selecionar telas, estados, cenários, jornadas e viewports e executar interações simuladas. Não depende de JSX, TSX, Dart, pacotes React/Flutter, runtime Next.js ou APIs reais. A comparação com a aplicação real é uma atividade separada. O HTML autocontido pode usar recursos externos expressamente aprovados, com dependência e fallback documentados; autocontido não significa necessariamente offline.

O Markdown mestre é a fonte editável no fluxo documental adotado; o JSON integral é projeção estruturada. Na transição de um projeto existente, manter a autoridade operacional documentada e conciliar com a Central de Decisões antes de substituir dados. A edição visual deve produzir uma proposta ou atualização rastreável à fonte responsável, não uma segunda fonte concorrente. Preservar envelope 5.0.0, oito blocos, IDs, histórico, catálogos e 18 seções; não declarar migração de schema ou aprovação de bibliotecas por esta revisão. Novos campos estruturados devem ser validados antes de integração operacional.

Cada seção tecnológica distingue especificado, proposto, observado no código, implementado e homologado; registra bibliotecas e versões somente quando comprovadas ou explicitamente propostas. Não exigir preenchimento fictício de tecnologia ainda não definida. A matriz de similaridades é documentação de correspondências por ID, não um programa de conversão. A ausência de correspondência nativa não impede visualizar o HTML, mas permanece pendência para a implementação nativa correspondente.

## 01. Manifesto

### manifest / project

```json
{
  "kind": "manifest",
  "id": "project",
  "status": "draft",
  "source": null,
  "payload": {
    "projectId": null,
    "revision": 0,
    "contractVersion": "5.0.0",
    "nextDecision": 1,
    "status": "empty"
  }
}
```

## 02. Contexto e arquitetura

## 03. Decisões

## 04. Tokens e estilos

## 05. Layouts

## 06. Componentes

## 07. Recursos

## 08. Implementações por tecnologia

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


## 09. Entidades e campos

## 10. Estados e cenários

## 11. Ações e eventos

## 12. Permissões e rotas

## 13. Jornadas

## 14. Telas

## 15. Matriz de reutilização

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


## 16. Pendências

## 17. Importações e histórico

## 18. Fontes auxiliares e assets

