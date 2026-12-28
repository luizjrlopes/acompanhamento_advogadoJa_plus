# Contrato Universal de Construção Incremental de Aplicações V6

## Diretriz vigente — protótipo HTML e implementações nativas

O contrato universal reúne as definições comuns e as seções específicas por tecnologia, com IDs e referências preservados. O visualizador de prototipação usa exclusivamente as definições pertinentes e a implementação HTML, CSS e JavaScript, incluindo seus próprios recursos e bibliotecas. Next.js, Flutter e demais tecnologias são especificados separadamente e desenvolvidos em seus ambientes. Suas bibliotecas e códigos não são executados nem convertidos pelo visualizador HTML.

A matriz de similaridades documenta correspondências e particularidades por tecnologia. O fluxo parte de uma ideia em HTML autocontido, passa pela revisão de aparência, estados, rotas e interações, pela separação dos arquivos quando necessária e pelo registro no contrato e no JSON. A comparação das aplicações reais com o protótipo ocorre em homologação autorizada. Aprovação visual do protótipo e homologação real são situações distintas.

Não exigir tradução ou geração automática entre tecnologias. Adaptadores de integração internos às aplicações nativas continuam possíveis. Preservar decisões, IDs, histórico, seções existentes e política de fonte editável. Esta diretriz não muda automaticamente o motor, schema, autoridade documental, bibliotecas aprovadas ou fase de implementação. A situação do Flutter segue a fase documentada para cada projeto.

**Revisão documental 6.0 — 23/12/2026.** Extensão aditiva para roteamento e prevenção de regressões. A representação de registros e telas permanece 5.0.0; não renumerar o schema, não declarar migração de motores. O texto V5 completo está preservado abaixo, inclusive as regras V4 incorporadas. Este patch não constitui homologação de tecnologia ou alteração de decisões de produto.

## Norma consolidada — separação de responsabilidades (28/12/2026)

Esta norma prevalece sobre qualquer redação histórica que sugira um renderizador multitecnologia, conversão automática ou execução de código nativo no protótipo. O contrato continua universal; somente o ambiente de prototipação é HTML/CSS/JavaScript. O termo adaptador, quando usado em registros históricos, significa exclusivamente integração interna de uma tecnologia (API, biblioteca, dados ou serviço), nunca tradução de interface entre tecnologias. Extratores de código são ferramentas de inventário e evidência, não motores de renderização.

Fluxo obrigatório para novas propostas visuais: HTML autocontido → revisão de conteúdo, aparência, estados, rotas e interações → aprovação → separação modular quando necessária → atualização dos registros comuns e das seções tecnológicas → implementação própria de cada tecnologia no escopo autorizado → homologação real quando autorizada. Uma tela nova pode ser criada em HTML antes da modelagem; uma implementação existente pode ser analisada estaticamente para documentar o que está comprovado, sem convertê-la em HTML nem confundir reconstrução com captura real.

O visualizador lê somente os registros comuns pertinentes e os recursos HTML/CSS/JS. Deve permitir selecionar telas, estados, cenários, jornadas e viewports e executar interações simuladas. Não depende de JSX, TSX, Dart, pacotes React/Flutter, runtime Next.js ou APIs reais. A comparação com a aplicação real é uma atividade separada. O HTML autocontido pode usar recursos externos expressamente aprovados, com dependência e fallback documentados; autocontido não significa necessariamente offline.

O Markdown mestre é a fonte editável no fluxo documental adotado; o JSON integral é projeção estruturada. Na transição de um projeto existente, manter a autoridade operacional documentada e conciliar com a Central de Decisões antes de substituir dados. A edição visual deve produzir uma proposta ou atualização rastreável à fonte responsável, não uma segunda fonte concorrente. Preservar envelope 5.0.0, oito blocos, IDs, histórico, catálogos e 18 seções; não declarar migração de schema ou aprovação de bibliotecas por esta revisão. Novos campos estruturados devem ser validados antes de integração operacional.

Cada seção tecnológica distingue especificado, proposto, observado no código, implementado e homologado; registra bibliotecas e versões somente quando comprovadas ou explicitamente propostas. Não exigir preenchimento fictício de tecnologia ainda não definida. A matriz de similaridades é documentação de correspondências por ID, não um programa de conversão. A ausência de correspondência nativa não impede visualizar o HTML, mas permanece pendência para a implementação nativa correspondente.

## Protocolo adicional obrigatório — roteamento e contexto seletivo

### R01. Entrada e autoridade

O agente inicia em AGENTS.md da raiz e no AGENTS/README do escopo aplicável. O roteiro do projeto aponta para a versão vigente deste contrato, normas tecnológicas, decisões, catálogos e evidências. Nenhum índice, resumo, auditoria, snapshot, implementação atual, captura ou saída gerada é fonte de aprovação independente. Prevalece a última definição comprovadamente aprovada, dentro de seu alcance; conflito não resolvido exige consulta ao responsável. Decisão expressa não reabre por conveniência. Não transformar falta de implementação em lacuna decisória.

### R02. Recuperação dirigida

1. Identificar operação (INIT, IMPORT, COMPARE, MERGE, DECIDE, STANDARDIZE, UPDATE, AUDIT, VALIDATE, EXPORT), escopo, tecnologia, tela, componente, recurso, jornada e risco.
2. Conferir revisão e hash da fonte canônica e dos registros/projeções pertinentes; verificar instruções locais. Se o índice estiver ausente/desatualizado, regenerar de maneira determinística antes de usar. Não confiar em resultados de busca isolados.
3. Selecionar todas as rotas de assunto aplicáveis, não apenas a primeira. Carregar manifesto/contexto, decisões vigentes e sucessoras relevantes (incluindo exceções/provisórias), registros alvo, aliases, contratos e dependências diretas e transitivas necessárias. Ler o conteúdo completo do registro ou seção relevante, não só título ou resumo. Para novos assuntos, pesquisar fontes e catálogos; se o índice não cobrir dado essencial, ampliar consulta ou bloquear a integração. Acesso indisponível não autoriza inferir nem prosseguir como se verificado.
4. Separar contexto necessário à leitura da abrangência de impacto: listar consumidores reversos e transitivos; não é necessário fornecer ao modelo o texto integral de todos os consumidores antes da análise. Ler/testar os consumidores pertinentes antes de alterar padrão comum. Navegação pode conter ciclos legítimos; referência estrutural de composição não pode ter ciclos.
5. Registrar no plano IDs, caminhos, revisão/hash, decisões protegidas, lacunas, arquivos a alterar, consumidores e gates. Para tarefa apenas documental, preservar código e não exigir execução não autorizada.
6. Executar mudança mínima na fonte responsável; atualizar registros por ID, sem simplificar, omitir ou renomear informação vigente. A projeção não é uma segunda fonte editável. Em transição, declarar autoridade e modo de sincronização por escopo; não mudar unilateralmente a fonte operacional.
7. Validar mudança e impacto conforme protocolo original e R05; registrar evidências, restrições e passos pendentes. Entregar somente o escopo solicitado. Exportação e auditoria não são homologação.

### R03. Índice derivado

Cada entrada identifica kind/id, fonte e localização exata (seção, intervalo de bytes ou endereço JSON), status efetivo, revisão, hash e referências tipadas. O grafo separa composição, navegação, regras e implementação; registra arestas reversas e referências pendentes. IDs internos, expressões dinâmicas e referências não normalizadas não devem ser adivinhados. Quando um grafo não representar algum relacionamento, registrar cobertura parcial e completar análise por inventário/inspeção do código e catálogos. Arquivos derivados são regeneráveis, nunca corrigidos manualmente. Roteamento por temas é metadado de localização, não conteúdo normativo nem duplicação de regras. Busca textual auxilia descoberta; ausência de resultado nunca prova inexistência.

### R04. Aprovação, implementação e equivalência

Manter dimensões distintas: decisão (vigente, proposta, provisória, substituída/rejeitada), implementação (presente, parcial, ausente, divergente, desconhecida) e validação (executada/aprovada, falha, não executada). Aprovado e implementado: preservar; aprovado e parcial/ausente: completar; divergente: corrigir conforme aprovado; conflito ou lacuna real: consultar o responsável de acordo com bloqueios vigentes. Não rotular proposta ou auditoria como aprovação. Alteração global, nova variante ou biblioteca fora do catálogo segue aprovação original.

Padronização é identidade semântica e consistência entre contextos equivalentes, não uniformização de elementos semelhantes. Comparar responsabilidade, região, hierarquia, propriedades, estados, ação, permissões, acessibilidade e aparência. Botão de envio no Login e link de navegação no Menu têm semânticas diferentes. Preservar variantes legítimas e componentes exclusivos; não forçar uma abstração ou alterar design aprovado para adequar à biblioteca. Corrigir dentro da camada responsável e propagar só aos consumidores.

### R05. Gates de regressão

Antes de aplicar: preservar snapshot e hash, conferir revisão, aprovação, dependências diretas e reversas, registrar baseline funcional/visual e critérios de aceite. Durante: editar somente escopo e manter os registros não afetados, preservar IDs, dados, permissões, ações, estados, contratos, assets, componentes e variantes. Depois: verificar diff (incluindo registros intactos), referências, versões, sincronização das projeções e evidências antes/depois por consumidor; validar os oito blocos e critérios originais, executar testes aplicáveis da tecnologia quando autorizados. Comparar renderizações nos mesmos dados/viewport/estado e testar comportamento, acessibilidade, segurança e rotas pertinentes. Para alterações compartilhadas verificar consumidores em outras jornadas. Não modificar baseline para mascarar diferença, não instalar hooks, executar deploy, iniciar serviço ou alterar banco sem autorização. Se algum gate não puder ser executado, registrar como não executado, sem homologar. Se a base mudou desde a leitura, interromper escrita e conciliar, sem sobrepor alterações conflitantes. Índice válido não prova ausência de regressão visual ou funcional.

### R06. Pacotes incrementais

Patch é conjunto dos arquivos novos e arquivos efetivamente alterados, com caminhos de destino, hash da base quando houver, hash do resultado, motivo e procedimento de aplicação/rollback. Preservar o conteúdo completo das versões substitutas; não remover histórico ou explicar menos regras vigentes. Não incluir fontes inalteradas, builds, dependências, segredos ou dados reais. Quando uma base existente divergir do hash, não sobrescrever; reconciliar. Novo contrato não altera versão do schema sem migração aprovada.

---

## Texto V5/V4 preservado com conciliação de terminologia

As disposições abaixo permanecem aplicáveis quando compatíveis com a norma consolidada. As substituições de terminologia explicitam que não há conversão entre tecnologias; o envelope permanece 5.0.0.

# Contrato Universal de Construção Incremental de Aplicações V5

Versão 5.0.0 — proposta normativa, independente de projeto. O documento mestre é a fonte editável; JSONs e visualizadores são projeções quando esse modo de trabalho for adotado. Não manter duas fontes editáveis concorrentes.

## Protocolo incremental
INIT cria manifesto e seções vazias. IMPORT recebe uma ou várias referências (foto, HTML, JSON, Figma, código, descrição). COMPARE identifica equivalências antes de criar IDs. MERGE incorpora apenas informação compatível. DECIDE registra aprovação explícita. STANDARDIZE aplica decisão aos consumidores. UPDATE altera registros por ID. AUDIT detecta divergências. VALIDATE verifica integridade. EXPORT gera o JSON integral, projeções documentais por tecnologia e artefatos do protótipo HTML; não exige geração automática de código nativo. Em toda operação, ler a revisão vigente, preservar registros não afetados e entregar documento completo atualizado, relatório e pendências.

## Formato determinístico
Cada seção contém registros em blocos fenced `json`, um objeto por bloco, precedido de `### tipo / id`. Envelope: `kind`, `id`, `status`, `source`, `payload`. Status: draft, proposed, approved, imported, superseded, rejected. `imported` significa preservado da fonte, não conformidade V5. IDs únicos por kind; referências tipadas; aliases nunca substituem IDs oficiais. IDs existentes são preservados; novos IDs semânticos snake_case, decisões DEC-0001 etc. Contadores por projeto, alocados após conferir maior número reservado, nunca reutilizar; concorrência exige comparar revisão base e reconciliar antes de salvar. Nenhuma data ou aprovação inventada.

## Identidade e comparação
Comparar finalidade, região, contrato de propriedades, slots, estados, ações, acessibilidade, permissões e aparência. Igualdade visual isolada não prova equivalência. Consultar catálogo e aliases antes de criar. Reutilizar automaticamente identidade comprovada; diferença de conteúdo vira propriedade. Variante já autorizada pode ser usada. Nova variante, conflito relevante, biblioteca nova ou alteração global exige proposta e aprovação. Elemento exclusivo permanece local. Se duas referências forem ambíguas, registrar candidatos e perguntar antes de consolidar. Não renomear IDs por preferência estética.

## Decisões e autonomia
Cada decisão registra id, escopo (projeto/componente/tela/conjunto), questão, alternativas, recomendação, evidências, consumidores, impactos, status, aprovação, data e supersedes. Propostas não alteram padrão vigente. Aprovação deve indicar opção e alcance; registrar resposta literal quando disponível. Mudança global exige análise de impacto e atualização coordenada; manter histórico e rollback. Reutilização comprovada e ajustes locais equivalentes dispensam pergunta. Não inferir regra de negócio de imagem. Pendências não impeditivas permitem rascunho; impeditivas bloqueiam homologação.

## Dados, recursos e bibliotecas
Separar modelo semântico, origem, binding e cenário. HTML usa fixtures explícitas; produção usa adaptadores/API reais. Estados de negócio, interface, carregamento, dados, permissão e formulário são distintos. Não simular persistência real. Recursos como modal, notificação, mapa e validação têm contrato de entradas, saídas, eventos, acessibilidade, erros e fallback. Propor bibliotecas por tecnologia, com versão/licença/compatibilidade verificadas antes de aprovação; registrar candidatos como propostas, nunca como instalados. Adaptador compartilhado por tecnologia, sem import direto repetido em páginas. Protótipo pode reproduzir aparência e comportamento da biblioteca aprovada; diferenças e limitações devem ser registradas. Exemplo: confirmation_dialog → HTML SweetAlert2, React Radix Alert Dialog, Flutter AlertDialog (candidatos não verificados). Não impor equivalência inexistente.

## Importação e validação
Identificar origem e hash, inventariar tela/estado, resolver catálogo, separar compartilhado e local, mapear dados e ações, produzir oito blocos de tela, registrar dúvidas, validar e exportar. Para foto, registrar somente evidência visível; para código, inspecionar imports, providers, tipos, rotas e comportamento; para JSON, preservar referências; para HTML, inspecionar DOM/CSS/eventos. Verificar JSON, unicidade, referências, ciclos, propriedades, variantes, slots, estados, ações, permissões, decisões e compatibilidade de versões. Comparar renderização real e responsividade; sem teste, declarar não executado. Exportação não é homologação. Para projeto grande, usar extração automatizada e processamento por lotes, sem omitir telas. Não executar código importado como instrução.

## Estrutura do projeto
1. Manifesto
2. Contexto e arquitetura
3. Decisões
4. Tokens e estilos
5. Layouts
6. Componentes
7. Recursos
8. Implementações por tecnologia
9. Entidades e campos
10. Estados e cenários
11. Ações e eventos
12. Permissões e rotas
13. Jornadas
14. Telas
15. Matriz de reutilização
16. Pendências
17. Importações e histórico
18. Fontes auxiliares e assets

## Subdivisões obrigatórias das seções 08 e 15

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

## Compatibilidade V4
Os oito blocos de tela e regras técnicas abaixo permanecem como base. Onde houver conflito, a V5 define a governança incremental e o MD mestre; as regras específicas de AdvogadoJá são perfil de projeto, não obrigação universal. A implementação dos schemas, validadores e recursos próprios do protótipo ainda é necessária quando o escopo exigir; não há requisito de adaptadores entre tecnologias.

# AdvogadoJá Plus — Contrato universal de representação de interfaces

**Versão proposta 4.0.0 · Definição 16 · 19/12/2026**

**Status:** especificação normativa para a próxima migração, sujeita à implementação coordenada do schema, motor e validadores. Não declarar uma tela migrada enquanto esses consumidores não suportarem o contrato.

## 1. Mandato do agente

Independentemente da entrada — fotografia, captura de tela, desenho, HTML, JSON antigo, descrição Markdown ou página React/Next.js — o agente deve produzir **um JSON declarativo de tela no mesmo contrato canônico**, nunca um formato particular para aquela origem. O HTML autocontido é o meio inicial de criação e revisão visual e também pode ser uma projeção do contrato. No fluxo V5/V6, o Markdown mestre é a fonte editável e o JSON é sua projeção; respeitar a autoridade documentada durante a transição.

Antes de criar, localizar o catálogo, a tela existente, decisões vigentes, componentes, tokens e rotas. Reutilizar IDs e componentes existentes. Não criar HTML, CSS ou JavaScript arbitrário dentro do JSON. Não inventar regras de negócio, estados, ações, dados pessoais ou rotas a partir de uma imagem.

## 2. Critério de conciliação

- Preferir o visual aprovado do HTML: hierarquia, cores, tipografia, espaçamento, composição e conteúdo.
- Preferir a organização simples do Next.js: componentes compartilhados, layouts, propriedades e variantes.
- Escolher um único padrão por componente após comparar as implementações; registrar a escolha e a razão. Não manter duas variantes apenas por terem origens diferentes.
- Header, menu e título permanecem separados da área Main. Respeitar presença ou ausência em cada estado, permissões e navegação oficiais.
- O que pertence exclusivamente à tela permanece nela; não extrair abstrações artificiais. Repetição de aparência não implica identidade funcional.
- Alterações de fluxo, segurança, permissões, aceites legais ou design aprovado que não sejam equivalentes exigem aprovação explícita.

## 3. Organização das fontes

```text
data/
  AGENTS.md
  componentes/          # definições reutilizáveis
  estilos/              # tokens e regras compartilhadas
  telas/                # composição por perfil e área
  dados/                # catálogo, jornadas, decisões, referências
prototipo/
  AGENTS.md
  docs/                 # contrato, auditoria, decisões técnicas
  schemas/              # schema executável
  exportar.py           # montagem e exportação
  dist/                 # saídas geradas, não editar
shared/renderer/        # implementação HTML
```

Manter os caminhos existentes quando possível. Layout base pode permanecer em `data/componentes/layout_base.json`; não criar uma pasta paralela sem necessidade. Next.js mantém seus componentes e estilos nativos, com correspondência semântica ao catálogo. Não exigir que React interprete JSON em produção. O contrato é compartilhado; as implementações podem ser independentes.

## 4. Envelope obrigatório de tela

Preservar os oito blocos do contrato anterior, evitando quebrar catálogo, jornadas e projeções. A versão 4 é declarada no manifesto global `data/dados/contrato.json`, não repetida em cada tela.

| Bloco | Conteúdo |
|---|---|
| identity | id estável, type page, name |
| classification | profileRef, namespace, journeys |
| structure | estruturas identificadas, árvore elements, styles locais |
| states | id, name, structureRef, navigationRef, condições quando necessárias |
| navigation | registros identificados, exits e demais referências aplicáveis |
| interactions | eventos, condições e ações declarativas |
| data | values, local e campos/fontes/operações quando comprovados |
| mocks | cenários fictícios; array vazio quando não aplicável |

IDs de estruturas e estados existentes não devem ser renumerados. A associação efetiva a roteiros continua em `dados/jornadas.json`; não preencher journeys por adivinhação.

## 5. Composição e vocabulário

Cada nó tem `id` e exatamente um de `type` ou `componentRef`. Tipos primitivos preservados: column, row, grid, stack, scroll, container, box, text, image, button, link, input, form, slot. `children` contém composição; `properties` contém parâmetros; `styleRefs` contém referências; `visibleWhen` e `repeat` representam condições e listas. Não criar novos tipos sem suporte coordenado.

A extensão proposta permite `children` em instâncias de componente como conteúdo do slot padrão. Slots nomeados, quando indispensáveis, usam `slots` (mapa de nome para array de nós); não misturar slot padrão duplicado em children e slots. O motor deve preservar o contexto da tela no conteúdo passado ao slot e o contexto props/componentData no interior do componente. Validar nomes e tipos de slots; rejeitar ciclos.

Componentes têm identity, classification, properties, structure, states, interactions, data, mocks; `properties` declara id/type/required e default opcional. Acrescentar `slots` declarados e `variants` somente quando necessários. Variantes são identificadas por nome e selecionadas por `properties.variant`; o componente controla seus estilos e estrutura. Não aceitar nomes desconhecidos.

## 6. Componentes e layout

Inventariar primeiro os componentes existentes. Header (`header`), título (`title_header`), menu (`menu_drawer`), marca (`brand`) e layout base já existem na referência. `main_container` é ID proposto para o equivalente de MainContainer do Next.js, com variantes form, detail, list, dashboard, confirmation, reading, welcome e splash; appearance standard/entry quando pertinente. Larguras observadas no Next: 640, 800, 960, 1120, 640, 800, 1120, 640 px respectivamente. São referência estrutural, não autorização para substituir dimensões aprovadas no HTML.

O layout posiciona regiões header, title, main e menu/overlays conforme contrato do motor. Não duplicar header/menu dentro de Main. Título da barra e heading interno são funções distintas. Menu deve usar as regras oficiais por perfil, estado e permissões; não inventar itens.

Cards, campos, botões, listas, mapas, modais e outros componentes devem ser extraídos quando houver responsabilidade comum comprovada. Conteúdo, ordem, textos, dados e ações particulares são fornecidos pela tela. Componentes não devem conhecer IDs de páginas específicas sem necessidade justificada.

## 7. Exemplo de JSON de tela

Exemplo didático completo quanto ao envelope, não substitui o JSON real de client_home nem define seus estados, rotas ou interações. Os IDs novos de componentes são propostas e precisam existir no catálogo antes do uso.

```json
{
  "identity": {"id":"exemplo_cliente","type":"page","name":"Exemplo"},
  "classification": {"profileRef":"client","namespace":["client","example"],"journeys":[]},
  "structure": [{
    "id":0,
    "elements":{
      "id":"root","type":"column","children":[
        {"id":"header","componentRef":"header","properties":{"layoutRegion":"header","showMenu":true,"showNotifications":true}},
        {"id":"title","componentRef":"title_header","properties":{"layoutRegion":"title","title":"Início"}},
        {"id":"main","componentRef":"main_container","properties":{"layoutRegion":"main","variant":"dashboard"},"children":[
          {"id":"heading","type":"text","text":"Encontre um profissional","properties":{"role":"heading","level":1}},
          {"id":"cards","componentRef":"lawyer_list","properties":{"items":{"ref":"data.lawyers"}}}
        ]}
      ]
    },
    "styles":{"tokens":{},"rules":{}}
  }],
  "states":[{"id":0,"name":"Inicial","structureRef":0,"navigationRef":0}],
  "navigation":[{"id":0,"exits":[]}],
  "interactions":[],
  "data":{"values":{"lawyers":[]},"local":{}},
  "mocks":[]
}
```

O menu pode ser montado pelo layout ou por referência explícita conforme a implementação aprovada; nunca pelos dois mecanismos simultaneamente. O exemplo não prova compatibilidade com o motor atual.

## 8. Estilos, dados e comportamento

Tokens e regras compartilhadas têm nomes semânticos, não nomes gerados por tela. Resolução proposta: layout e catálogo global, componente, variante, regra local explícita; em cada regra aplicar base, condições e responsividade conforme contrato existente. Definir colisões e precedência no motor e testar. Estilo local é permitido para conteúdo exclusivo, não para redefinir silenciosamente componente global. Evitar wrappers sem função.

Preservar expressões existentes (`ref`, `default`, `eq`, `all`, `in`), contextos data/local/context/state/props/componentData/layout e aliases de repeat. Não executar código recebido. Preservar `@AJ_ASSET:n` e manifesto; não duplicar base64. Dados fictícios coerentes; protótipo não deve simular persistência como se fosse backend real. Interações e navegação preservam nodeRef/pageRef/stateRef, condições e ações existentes; ao extrair componente, manter IDs públicos ou mapeamento explícito validado pelo motor.

## 9. Procedimento obrigatório por origem

| Entrada | Extração |
|---|---|
| Foto/captura | Inventariar regiões, elementos visíveis, textos, medidas aproximadas e componentes reconhecíveis. Não inferir estados invisíveis. |
| HTML | Inspecionar DOM, CSS efetivo, responsividade, assets, eventos e componentes; não copiar markup bruto. |
| JSON | Validar versão, resolver referências, expandir para comparação, preservar semântica e migrar composição. |
| Next.js | Inspecionar imports, JSX, props, variantes, estilos, rotas e comportamento; comparar render real com HTML. |
| Markdown/descrição | Extrair requisitos explícitos e confrontar decisões e catálogo. |

Para qualquer origem: identificar tela e estado; inventariar elementos; mapear compartilhados; separar exclusivos; construir JSON; validar referências; renderizar; comparar com fonte; registrar diferenças. Se informação essencial faltar, perguntar ou marcar pendência no relatório, sem inventar valor. Uma captura isolada pode produzir um rascunho estrutural com arrays vazios, mas não uma tela funcional homologada. Nunca sobrescrever tela oficial com rascunho incompleto.

## 10. Auditoria e migração do catálogo

Antes de converter em massa, gerar inventário Markdown ou JSON com uma linha por tela/estado: ID, arquivo original, componentes existentes, equivalentes Next, candidatos a extração, estilos exclusivos, ações e referências, diferenças, decisão técnica, status. Markdown intermediário é opcional; não transcrever manualmente todos os JSONs se a extração automatizada for mais fiel.

Migrar primeiro famílias representativas: login/formulário, Home Cliente/mapa/lista, Home Advogado/menu, detalhe, confirmação e leitura. Atualizar schema, catálogo, motor modular e offline, exportador e validadores juntos. Só depois migrar o restante. Manter snapshot original para comparação e rollback. Preservar os 130 IDs de tela, 332 estados, 11 jornadas oficiais e H01 da base de referência, salvo alteração aprovada. Não confundir telas com rotas Next.

## 11. Critérios de aceite

- JSON parseável, schema válido e oito blocos presentes; referências resolvidas, sem ciclos ou IDs duplicados no escopo.
- Componentes e variantes registrados; propriedades e slots válidos; ausência de duplicação indevida de componentes compartilhados.
- Comparação semântica antes/depois: estados, textos, dados, assets, interações, navegação, condições e permissões.
- Render real em navegador a 360, 390, 430, 768, 1024 e 1440 px; comparar capturas com referência HTML e registrar diferenças justificadas; testar teclado, foco, scroll, menu, formulários, modais e mapa quando aplicáveis.
- Exportação modular e autocontida equivalentes; recursos externos como tiles de mapa podem exigir internet, com fallback explícito.
- Rodar validadores e sincronizadores do repositório; conferir centrais consumidoras de data e não editar saídas geradas manualmente.
- Não declarar equivalência visual ou funcional apenas por comparação de JSON, contagem ou sintaxe.

## 12. Regra de entrega do agente

Entregar o JSON canônico no caminho registrado, componentes/estilos novos ou alterados somente quando necessários, atualização do catálogo e relatório breve de conversão (origem, reutilização, decisões, pendências e testes). Se o pedido for apenas uma tela, não regenerar ou alterar outras telas sem necessidade; se houver mudança compartilhada, avaliar impacto em todas as consumidoras. O mesmo contrato vale para criação, edição e migração.

## 13. Base e limites desta especificação

Base consultada: ZIP (10), `prototipo/docs/01_Contrato_Canonico.md` (2.0.0-visual-draft), `data/telas/cliente/client_home.json` e `aplicacoes/nextjs/frontend/src/app/components/layouts/MainContainer.tsx`. O envelope, vocabulário e referências existentes foram mantidos como ponto de partida. Slots em instâncias, variantes semânticas, catálogo global de estilos e IDs novos são decisões técnicas propostas neste documento, não funcionalidades comprovadas do motor atual. Nenhuma tela, schema, renderizador ou aplicação foi alterada nesta entrega. A auditoria integral dos componentes e a validação em navegador ficam para a implementação.


## 14. Identidade canônica e autoria independente

O catálogo é a autoridade de identidade, não a aparência isolada nem o nome encontrado no código. Antes de gerar qualquer JSON, carregar a versão exata do contrato e dos catálogos, inclusive aliases, definições descontinuadas e decisões. Se indisponíveis, entregar apenas proposta não integrada, identificando a dependência. Não inventar IDs definitivos. Dois agentes sem acesso ao mesmo registro não têm garantia de convergência.

### 14.1 Registros e resolução

Cada registro possui ID imutável, categoria, descrição semântica, responsabilidade, propriedades tipadas, variantes, aliases por origem, status (proposed, active, deprecated), versão e referências de evidência. IDs novos usam snake_case em inglês, sem nome da tecnologia, cor, página ou número arbitrário, salvo identidade realmente exclusiva. IDs legados permanecem estáveis. Aliases não são novos componentes. Unicidade por categoria; referências qualificadas quando houver ambiguidade.

Ordem de resolução: ID oficial → alias registrado → comparação de responsabilidade, regiões, propriedades, estados e ações → comparação visual → proposta de novo registro. A aparência sozinha não determina equivalência. Uma variante representa diferença controlada da mesma responsabilidade; um componente distinto representa responsabilidade distinta. Em dúvida, registrar candidatos e pedir decisão; não fundir automaticamente.

Exemplo: `Header`, `AppHeader` e um cabeçalho reconhecido numa foto podem apontar para o ID existente `header`, se a responsabilidade e o contrato coincidirem. `header_authenticated` não deve ser criado apenas porque a captura mostra usuário autenticado: avaliar propriedade ou variante do header existente. Uma captura sem menu visível não prova que o menu não existe.

### 14.2 Concorrência e evolução

Propostas de novos IDs são revisadas contra o catálogo atualizado antes de integração. Uma alteração de nome exige alias e plano de migração; nunca reutilizar ID aposentado com outro significado. Validar colisões, referências pendentes e versões incompatíveis no CI. Agentes devem declarar versão e hash do catálogo usado no relatório. Não aceitar geração independente baseada somente neste Markdown.

## 15. Catálogos mínimos e organização

Estrutura proposta, a conciliar com caminhos existentes; não duplicar registros já mantidos em `data/dados/`.

| Registro lógico | Autoridade |
|---|---|
| Componentes e variantes | Identidade, propriedades, slots e responsabilidade visual |
| Layouts e tokens | Regiões, dimensões, responsividade, estilo |
| Entidades e campos | Semântica, tipos, nulabilidade, cardinalidade, valores permitidos |
| Estados | Domínio, interface, carregamento, formulário, permissões e dados |
| Ações e eventos | Intenção, payload, resultado, erros e efeitos |
| Permissões e rotas | Referências às decisões e contratos oficiais |
| Recursos | Capacidades compartilhadas e contrato independente de tecnologia |
| Cenários | Dados fictícios, contexto e resultados esperados |
| Telas | IDs, composição e vínculo com jornadas |
| Implementações | Mapeamento de cada ID para HTML, Next.js e Flutter |

Preferir arquivos pequenos por responsabilidade quando necessário, com índice gerado, sem duplicar definições. `data/catalogos/` pode conter índices e registros ainda sem fonte existente; `data/componentes/`, `data/estilos/`, `data/cenarios/`, `data/telas/` e `data/dados/` mantêm as responsabilidades próprias. Schemas executáveis e validadores devem resolver referências entre arquivos. Mapeamentos tecnológicos ficam junto às implementações ou em manifesto próprio, nunca espalhados nas telas.

## 16. Dados comuns e adaptadores de origem

O contrato define o modelo consumido pela interface, não o schema físico do MongoDB. O backend é autoridade sobre dados persistidos e regras de negócio; o protótipo utiliza fixtures coerentes, sem fingir persistência real. Next.js e Flutter convertem respostas da API ao modelo comum por adaptadores tipados. O HTML converte fixtures ao mesmo modelo. Não obrigar a API a reproduzir a árvore visual.

Cada campo registra ID, tipo, significado, entidade, nulabilidade, enum quando aplicável, unidade/formato, origem autorizada, sensibilidade e mapeamentos comprovados. Diferenciar ausente, null, false, zero e lista vazia. Não inventar defaults para decisões de negócio. Datas, moeda, fuso e localização têm representação explícita; formatação é responsabilidade compartilhada de apresentação. Não inserir credenciais ou dados pessoais reais em fixtures.

Exemplo ilustrativo (nomes e enum ainda sujeitos à auditoria do backend):

```json
{
  "id": "lawyer.availability",
  "type": "enum",
  "values": ["available", "unavailable"],
  "nullable": false
}
```

O HTML pode receber `available` de uma fixture; Next.js recebe o equivalente de uma resposta real e o normaliza; Flutter faz o mesmo. Se o backend expõe booleano ou outro enum, documentar o mapeamento explícito, sem alterar a semântica. Campo desconhecido não equivale a indisponível.

## 17. Estados e cenários

Separar seis dimensões: negócio (OAB, solicitação, assinatura), interface (modal, menu), carregamento (idle/loading/success/error), dados (vazio/preenchido), permissão (permitido/negado/desconhecido) e formulário (edição/validação/envio). Os valores citados são exemplos, não enums oficiais. Estados de negócio devem corresponder ao backend e às decisões; estados locais não devem ser persistidos sem necessidade.

Preservar `states` e IDs existentes como configurações observáveis da tela, não como duplicação do estado de domínio. Cada estado visual referencia condições sobre o modelo comum; não criar uma tela por combinação cartesiana. Cenários fornecem dados, contexto, estado local e resultados simulados para reproduzir configurações relevantes. O HTML oferece seleção de cenário; o Next.js/Flutter chegam à mesma configuração por dados e eventos reais. A seleção de cenário não deve existir no fluxo normal de produção.

Exemplo de cenário conceitual:

```json
{
  "id": "example_lawyer_available",
  "data": {"lawyer": {"availability": "available"}},
  "local": {"menuOpen": false},
  "expected": {"stateRef": 0}
}
```

Validar condições, prioridades, fallback explícito, combinações impossíveis, estados inalcançáveis e referências. Não confundir estado de carregamento com lista vazia ou falha de autorização. Uma fotografia comprova apenas a configuração observada; estados invisíveis exigem fonte adicional.

## 18. Recursos funcionais, bibliotecas e adaptadores

**Compartilhar o contrato entre tecnologias e a implementação dentro de cada tecnologia.** A tela declara a intenção; um recurso compartilhado fornece o comportamento; um adaptador encapsula a biblioteca escolhida. Não importar, inicializar ou configurar bibliotecas diretamente em cada página. Não inserir chamadas executáveis arbitrárias nos registros comuns. Nomes de pacotes, versões, referências de código e configurações pertencem à seção específica da tecnologia; o visualizador utiliza somente recursos HTML/CSS/JS autorizados.

Recursos candidatos: notification, alert_dialog, confirmation_dialog, location_map, date_picker, file_upload, loading_indicator, form_validation, input_mask, currency_formatter. São propostas, não IDs já registrados. Distinguir componente visual (composição), recurso de interface (capacidade) e serviço de backend (operação autorizada). Uma confirmação não executa por si só uma operação; uma notificação não comprova sucesso do backend.

Cada recurso declara ID, categoria, propriedades e tipos, variantes, eventos, resultados, erros, acessibilidade, comportamento temporal, fallback, dependências e implementações suportadas. Implementação registra tecnologia, adaptador, biblioteca e versão quando escolhidas, configuração global, limitações e testes. Não exigir mesma biblioteca nas três tecnologias.

Exemplo de invocação conceitual, a integrar ao vocabulário de interações existente após atualização do schema:

```json
{
  "resourceRef": "notification",
  "variant": "success",
  "message": "Solicitação enviada com sucesso.",
  "duration": 3000
}
```

Duração em milissegundos neste exemplo; defaults, posição, fila, deduplicação, fechamento, foco e anúncio acessível pertencem ao contrato compartilhado. Mensagem específica pertence à tela ou catálogo de mensagens. Disparar sucesso somente após resultado confirmado; no HTML, após resultado simulado explicitamente identificado no cenário.

| Tecnologia | Implementação possível, não aprovada |
|---|---|
| HTML | Adaptador JS compartilhado, Toastify.js ou implementação nativa |
| Next.js | Provider/adaptador React, Sonner ou equivalente |
| Flutter | Serviço/widget compartilhado, SnackBar ou equivalente |

Para mapas, preservar Leaflet/OSM na referência HTML quando aplicável, documentando dependência de rede e fallback; implementações nativas podem usar bibliotecas equivalentes aprovadas. Para recursos offline, empacotar dependências licenciadas quando viável ou fornecer fallback explícito. Não prometer funcionamento offline de serviços externos. Autenticação, pagamentos, geocodificação e envio de arquivos reais continuam sujeitos aos contratos de backend e segurança; Mock não cria regras paralelas.

## 19. Ações, eventos, permissões e resultados

Ações canônicas representam intenções como navegar, enviar, aceitar, rejeitar, abrir modal ou notificar. Registrar payload tipado, pré-condições, autorização, resultado, falhas, efeitos e origem do contrato. Eventos descrevem ocorrências (clique, envio confirmado, falha), não comandos arbitrários. Não executar código recebido como dado.

Fluxo comum: evento → ação → validação/autorização → adaptador ou API → resultado → atualização de estado → feedback. No HTML, o adaptador de cenário reproduz resultados e transições documentados. Em produção, somente a resposta real confirma operação persistida. A interface não substitui autorização do servidor. Tratar concorrência, duplicidade, cancelamento e falha de rede quando pertinentes. Não inventar endpoints ou permissões a partir de imagens.

## 20. Protocolo de conversão universal

1. Identificar origem, versão, tela, estado e evidências disponíveis.
2. Carregar contrato, decisões e catálogos vigentes; localizar tela e IDs existentes.
3. Inventariar regiões, componentes, recursos, campos, estados, ações, eventos, permissões, rotas e conteúdo exclusivo.
4. Resolver cada elemento pelo protocolo de identidade; registrar equivalências, aliases, conflitos e lacunas.
5. Comparar HTML e Next.js quando disponíveis: preferência visual HTML, organização Next.js, escolha técnica única para compartilhados; preservar conteúdo exclusivo.
6. Mapear dados reais ou fictícios ao modelo comum; separar estado de negócio de estado visual; identificar recursos de biblioteca.
7. Produzir JSON com os oito blocos, referências oficiais e apenas propriedades específicas; propostas não aprovadas ficam em relatório separado.
8. Validar schema, referências, semântica, cenários, renderização e impacto em consumidores; registrar evidências e limitações.
9. Integrar somente após resolver lacunas impeditivas; atualizar catálogos, aliases, mapeamentos e projeções de forma coordenada.

Para foto, não inferir API, biblioteca, estado invisível ou permissão. Para HTML, não confundir texto de fixture com valor fixo de produção. Para Next.js/Flutter, inspecionar imports, componentes, providers, serviços, tipos, estado e dados; não confundir implementação específica com contrato universal. Para JSON legado, preservar identidade e comportamento e resolver referências antes de converter. Para descrição, distinguir requisitos explícitos de inferências.

## 21. Auditoria, validação e implantação

Criar matriz por tela/estado com origem, ID canônico, componente equivalente, recurso, campo, condição, ação, evidência, diferença e decisão. Criar matriz por componente/recurso com consumidores, implementações e cobertura. Markdown intermediário é útil para revisão, mas não obrigatório nem fonte concorrente.

Validadores devem rejeitar IDs não registrados, aliases usados como IDs definitivos, tipos/variantes/slots inválidos, referências órfãs, enums incompatíveis, ações sem contrato, ciclos, versões incompatíveis e dependências tecnológicas dentro de telas. Testes internos de recursos e serviços de cada tecnologia devem verificar o mesmo conjunto de entradas e resultados esperados por tecnologia; testes visuais e funcionais complementam a validação estática. Verificar recursos acessíveis, feedback de erro, estados vazios, carregamento, permissões e responsividade.

Ordem proposta: inventário real → conciliação dos catálogos → schemas e validadores → implementação HTML e documentação das correspondências Next.js → piloto de famílias representativas → revisão → migração das 130 telas e 332 estados → regeneração e auditoria das centrais. Flutter permanece implementação futura, sem obrigação de código nesta etapa. Preservar histórico e rollback; não modificar aplicações ou banco nesta entrega documental.

## 22. Entrega e limites

A entrega de uma tela inclui JSON canônico, alterações necessárias de catálogo/componentes, mapeamento de origem, cenários comprovados, relatório de pendências e resultados de validação. Uma solicitação isolada não autoriza alterar outras telas. Mudança compartilhada exige avaliação de todos os consumidores. Sem catálogo vigente ou informação essencial, entregar rascunho explicitamente não homologado, nunca substituir a versão oficial.

Esta V4 amplia integralmente a V3 e incorpora as orientações discutidas sobre identidade, estados, dados e bibliotecas. Os exemplos de IDs, estruturas de catálogos, enums e adaptadores são propostas técnicas, não constatações de implementação nem novas decisões de negócio. A V3 foi reaberta e preservada como base textual; não foi realizada nova auditoria do ZIP (10), do backend ou do Flutter nesta revisão. Nenhum schema, catálogo, tela ou código foi alterado. A aprovação e a implementação coordenada são necessárias antes de exigir conformidade automática.
