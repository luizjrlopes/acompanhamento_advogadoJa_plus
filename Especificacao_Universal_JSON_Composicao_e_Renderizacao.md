# Especificação universal de composição, representação e renderização de interfaces por JSON

## Diretriz vigente — protótipo HTML e implementações nativas

O contrato universal reúne as definições comuns e as seções específicas por tecnologia, com IDs e referências preservados. O visualizador de prototipação usa exclusivamente as definições pertinentes e a implementação HTML, CSS e JavaScript, incluindo seus próprios recursos e bibliotecas. Next.js, Flutter e demais tecnologias são especificados separadamente e desenvolvidos em seus ambientes. Suas bibliotecas e códigos não são executados nem convertidos pelo visualizador HTML.

A matriz de similaridades documenta correspondências e particularidades por tecnologia. O fluxo parte de uma ideia em HTML autocontido, passa pela revisão de aparência, estados, rotas e interações, pela separação dos arquivos quando necessária e pelo registro no contrato e no JSON. A comparação das aplicações reais com o protótipo ocorre em homologação autorizada. Aprovação visual do protótipo e homologação real são situações distintas.

Não exigir tradução ou geração automática entre tecnologias. Adaptadores de integração internos às aplicações nativas continuam possíveis. Preservar decisões, IDs, histórico, seções existentes e política de fonte editável. Esta diretriz não muda automaticamente o motor, schema, autoridade documental, bibliotecas aprovadas ou fase de implementação. A situação do Flutter segue a fase documentada para cada projeto.

**Natureza:** especificação arquitetural complementar ao Contrato Universal V6, envelope V5  
**Escopo:** aplicações, módulos, layouts, componentes, telas, estados, recursos, jornadas e implementações por tecnologia  
**Objetivo:** permitir que um único JSON de projeto descreva integralmente a interface e sirva de fonte comum para visualização, construção, reconstrução, comparação e auditoria em diferentes tecnologias.  
**Situação:** proposta de implementação derivada das diretrizes aprovadas na conversa; não substitui automaticamente o contrato vigente, decisões de negócio nem schemas existentes.

---

## Norma consolidada — separação de responsabilidades (28/12/2026)

Esta norma prevalece sobre qualquer redação histórica que sugira um renderizador multitecnologia, conversão automática ou execução de código nativo no protótipo. O contrato continua universal; somente o ambiente de prototipação é HTML/CSS/JavaScript. O termo adaptador, quando usado em registros históricos, significa exclusivamente integração interna de uma tecnologia (API, biblioteca, dados ou serviço), nunca tradução de interface entre tecnologias. Extratores de código são ferramentas de inventário e evidência, não motores de renderização.

Fluxo obrigatório para novas propostas visuais: HTML autocontido → revisão de conteúdo, aparência, estados, rotas e interações → aprovação → separação modular quando necessária → atualização dos registros comuns e das seções tecnológicas → implementação própria de cada tecnologia no escopo autorizado → homologação real quando autorizada. Uma tela nova pode ser criada em HTML antes da modelagem; uma implementação existente pode ser analisada estaticamente para documentar o que está comprovado, sem convertê-la em HTML nem confundir reconstrução com captura real.

O visualizador lê somente os registros comuns pertinentes e os recursos HTML/CSS/JS. Deve permitir selecionar telas, estados, cenários, jornadas e viewports e executar interações simuladas. Não depende de JSX, TSX, Dart, pacotes React/Flutter, runtime Next.js ou APIs reais. A comparação com a aplicação real é uma atividade separada. O HTML autocontido pode usar recursos externos expressamente aprovados, com dependência e fallback documentados; autocontido não significa necessariamente offline.

O Markdown mestre é a fonte editável no fluxo documental adotado; o JSON integral é projeção estruturada. Na transição de um projeto existente, manter a autoridade operacional documentada e conciliar com a Central de Decisões antes de substituir dados. A edição visual deve produzir uma proposta ou atualização rastreável à fonte responsável, não uma segunda fonte concorrente. Preservar envelope 5.0.0, oito blocos, IDs, histórico, catálogos e 18 seções; não declarar migração de schema ou aprovação de bibliotecas por esta revisão. Novos campos estruturados devem ser validados antes de integração operacional.

Cada seção tecnológica distingue especificado, proposto, observado no código, implementado e homologado; registra bibliotecas e versões somente quando comprovadas ou explicitamente propostas. Não exigir preenchimento fictício de tecnologia ainda não definida. A matriz de similaridades é documentação de correspondências por ID, não um programa de conversão. A ausência de correspondência nativa não impede visualizar o HTML, mas permanece pendência para a implementação nativa correspondente.

## 1. Princípio central

Uma aplicação deve ser representada por um modelo declarativo único, organizado de forma semelhante a um frontend componentizado, porém sem depender da linguagem, do framework ou da biblioteca utilizada para implementá-la.

O modelo descreve **o que deve existir, onde deve aparecer, como deve ser composto, qual aparência deve apresentar, quais dados recebe, quais estados pode assumir e como responde aos eventos**. A tecnologia escolhida define como executar essa descrição.

A unidade de entrega é o **JSON integral de projeto**, contendo todas as definições necessárias para resolver as telas de todos os módulos. Um módulo novo acrescenta registros ao mesmo modelo; não introduz um formato particular de JSON, um segundo motor visual ou uma cópia dos catálogos globais.

Regras fundamentais:

1. Tudo que é realmente reutilizável é definido uma única vez e referenciado pelos consumidores.
2. Tudo que é exclusivo permanece no registro da tela, do componente ou do módulo que o possui.
3. Um componente recebe informações específicas por propriedades, slots, bindings e contexto explicitamente declarados; retorna eventos e resultados tipados.
4. As telas são composições, não cópias completas do layout ou de componentes.
5. Aparência, estrutura semântica, comportamento, dados e implementação tecnológica devem ser distinguíveis.
6. A navegação e as mudanças de estado são descritas de forma declarativa, sem código executável arbitrário dentro do JSON.
7. As decisões aprovadas são preservadas. O motor não inventa regras de negócio, variantes, permissões, comportamentos ou estilos ausentes.
8. O mesmo contrato descreve a interface de uma página estática, tela interativa, jornada completa ou aplicativo com dados reais.
9. A equivalência entre tecnologias é medida pelo resultado esperado, não pela igualdade de código.
10. Completude documental não é prova de funcionamento: a conformidade precisa ser validada.

## 2. Fonte de verdade, JSON integral e derivados

No modo de trabalho já definido pelo Contrato Universal V5, o documento mestre em Markdown é a fonte editável, contendo registros estruturados em JSON. Seu exportador agrega esses registros em um único JSON canônico consumível por máquinas.

```text
Documento mestre editável (.md)
  └── Registros estruturados e decisões
      └── Exportador e validador
          └── JSON integral do projeto
              ├── Visualizador HTML
              ├── Especificação Next.js → implementação nativa
              ├── Especificação Flutter → implementação nativa
              ├── Documentação e inventários
              └── Auditoria, testes e comparação
```

Caso futuramente se decida editar diretamente o JSON, o Markdown passa a ser uma projeção dele. **Os dois formatos não devem ser fontes editáveis concorrentes.** A mudança dessa política exige decisão explícita e migração controlada.

Internamente, o projeto pode ser mantido em arquivos separados por responsabilidade para facilitar manutenção. O empacotamento gera um único documento JSON lógico e portátil, preservando IDs, referências e versões. Nenhuma tela deve precisar de consultas a arquivos particulares de outro módulo para reconstruir seu contrato: suas dependências canônicas devem estar no JSON agregado.

O projeto integral é um artefato interno. Geradores destinados ao navegador, documentação pública ou produção devem excluir informações internas não necessárias, segredos, dados pessoais reais e credenciais. Uma projeção por módulo ou por tela é derivada, nunca uma nova fonte oficial.

### 2.1 Envelope de projeto

Manter o envelope de registros previsto na V5:

- `kind`: categoria do registro.
- `id`: identidade estável dentro da categoria.
- `status`: situação do registro segundo o contrato.
- `source`: evidência e origem.
- `payload`: definição específica.

Como proposta de serialização do agregado (a formalizar no schema), o arquivo pode conter uma lista única `records`, incluindo exatamente um registro de manifesto. O índice por categoria/ID é gerado pelo leitor, não mantido em paralelo como outra definição.

```json
{
  "records": [
    {
      "kind": "manifest",
      "id": "example_project",
      "status": "draft",
      "source": null,
      "payload": {
        "projectId": "example_project",
        "revision": 1,
        "contractVersion": "5.0.0",
        "nextDecision": 1,
        "status": "draft"
      }
    }
  ]
}
```

O bloco acima é um exemplo mínimo da agregação, não um projeto renderizável. Os demais registros são acrescentados à mesma lista. Nomes de campos, categorias novas e exemplos deste documento que ainda não existam no schema devem ser tratados como propostas, não como capacidades comprovadas do motor.

### 2.2 Organização lógica dos registros

Preservar as 18 seções do modelo V5. Elas organizam a edição e o índice lógico do JSON, sem obrigar a duplicação de informações.

| Seção | Conteúdo e responsabilidade |
|---|---|
| 01. Manifesto | Identidade do projeto, revisão, contrato, compatibilidade e controle de versões. |
| 02. Contexto e arquitetura | Perfis de aplicação, módulos, áreas, objetivos, padrões escolhidos e referências de arquitetura. |
| 03. Decisões | Regras e definições aprovadas, escopo, histórico, impactos e evidências. |
| 04. Tokens e estilos | Cores, tipografia, dimensões, espaçamentos, breakpoints, regras e temas. |
| 05. Layouts | Regiões, posicionamento, responsividade, políticas de ocupação e composição global. |
| 06. Componentes | Identidade, propriedades, slots, estrutura, variantes, estados e eventos reutilizáveis. |
| 07. Recursos | Capacidades funcionais compartilhadas, contratos e resultados. |
| 08. Implementações por tecnologia | Seções independentes de HTML/CSS/JS, Next.js, Flutter, Backend, MongoDB e Mock; correspondências, bibliotecas e limitações. |
| 09. Entidades e campos | Modelos semânticos de dados, tipos, formatos e referências de origem. |
| 10. Estados e cenários | Configurações observáveis, fixtures e combinações relevantes para teste e visualização. |
| 11. Ações e eventos | Intenções, entradas, pré-condições, resultados, efeitos e tratamento de falhas. |
| 12. Permissões e rotas | Requisitos de acesso, parâmetros, entradas, saídas e destinos reconhecidos. |
| 13. Jornadas | Sequências de telas, estados, decisões e transições. |
| 14. Telas | Composição específica de cada tela, referências e conteúdo exclusivo. |
| 15. Matriz de reutilização | Consumidores, dependências, similaridades tecnológicas documentais e impacto de alterações. |
| 16. Pendências | Lacunas, decisões não tomadas, limitações e bloqueios de conformidade. |
| 17. Importações e histórico | Proveniência, versões, migrações e conciliação de fontes. |
| 18. Fontes auxiliares e assets | Manifestos de imagens, fontes, ícones e outras evidências ou recursos referenciados. |

Não criar uma categoria paralela apenas porque uma definição se originou de HTML, React, Flutter, imagem ou outro formato.

### 2.3 Subdivisão tecnológica e matriz documental

#### 08.1 HTML/CSS/JavaScript — protótipo
Estrutura HTML, CSS (tokens, regras, variantes e responsividade), JavaScript (estado, eventos, rotas e cenários), componentes, recursos, assets, bibliotecas próprias, referências aos IDs comuns e origem da aprovação. Registrar HTML autocontido e arquivos modulares quando existirem; manter uma origem editável por escopo.

#### 08.2 Next.js — implementação web
Linguagem, framework, versões, rotas, layouts, componentes, estilos, propriedades, hooks/estado, eventos, clientes de API, bibliotecas, dependências, arquivos e evidências. Não fornecer código ao visualizador.

#### 08.3 Flutter — implementação em Dart
Widgets, composição, temas, propriedades, gerenciamento de estado, navegação, serviços, bibliotecas, arquivos e evidências, quando definidos. Preservar a fase documentada; especificar não implica implementar.

#### 08.4 Backend Node.js — implementação de serviços
Rotas/API, controladores, serviços, validação, autorização, regras, persistência, erros, contratos e integrações. Registrar somente o escopo aplicável e decisões comprovadas.

#### 08.5 MongoDB — persistência
Entidades, collections, campos, tipos, índices, vínculos, integridade, migrações, retenção e evidências conforme modelagem aprovada. Não inferir schema físico a partir do protótipo.

#### 08.6 Mock — simulação e assistência
Cenários, contratos, respostas, eventos, integrações simuladas e operações autorizadas. Não substituir regras de negócio ou persistência real na arquitetura V9. Outros alvos tecnológicos podem ser acrescentados sem renumerar as seções comuns.

#### 15.1 Reutilização de componentes
Manter relações entre IDs canônicos, variantes, instâncias, telas, estados, layouts e consumidores; registrar dependências e impacto. Índices deriváveis não são definições concorrentes.

#### 15.2 Matriz de similaridades tecnológicas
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

## 3. Hierarquia de montagem

A composição segue a hierarquia abaixo. Dependendo da aplicação, alguns níveis podem ser opcionais, mas suas responsabilidades não se misturam.

```text
Projeto
├── Definições globais e catálogos
│   ├── Tema, tokens, fontes e estilos
│   ├── Layouts e regiões
│   ├── Componentes e variantes
│   ├── Recursos, dados, ações, permissões
│   └── Implementações por tecnologia
└── Áreas e módulos
    ├── Jornadas e rotas
    └── Telas
        ├── Seleção da estrutura e estado
        ├── Referência ao layout
        ├── Região header → instância de componente
        ├── Região title → instância de componente
        ├── Região menu → instância de componente
        ├── Região main
        │   ├── Instâncias reutilizáveis e suas propriedades
        │   └── Elementos e composição exclusivos
        ├── Regiões adicionais / overlays quando previstas
        └── Bindings, dados, eventos, navegação e cenários
```

O layout determina **onde**. O componente determina **o que é reutilizável e como funciona**. A tela determina **o que ocupa cada região, com quais valores e em qual situação**. O cenário determina **as condições em que a composição será apresentada**. A seção tecnológica documenta **como implementar o contrato no ambiente próprio**; o visualizador monta exclusivamente HTML/CSS/JS.

## 4. Projeto, áreas e módulos

Um módulo é uma organização lógica de responsabilidades (por exemplo: cadastro, atendimento, catálogo ou conta). Não é um novo formato de tela.

O módulo deve:

- declarar sua identidade, finalidade, telas, rotas, jornadas e dependências reconhecidas;
- referenciar os catálogos globais sempre que consumir um padrão compartilhado;
- manter sob sua responsabilidade somente as estruturas, regras e dados específicos;
- utilizar as mesmas convenções de IDs, estados, eventos e referências de todos os demais módulos;
- evitar dependência circular e dependência implícita entre módulos.

Uma definição reaproveitável pode ter escopo global, de área ou módulo; seu escopo de aplicação é declarado. A reutilização transversal depende da identidade comprovada e das decisões vigentes, não da localização física do arquivo.

A inclusão de um módulo deve preservar a renderização e o comportamento dos módulos existentes. O motor não recebe tratamentos especiais para nomes de telas ou módulos; interpreta o contrato. Uma nova capacidade do protótipo exige extensão coordenada de schema, catálogo e implementação HTML, não exceção codificada por página. As implementações nativas evoluem separadamente.

## 5. Layout: estrutura que contorna e organiza a tela

O layout define a casca, a área útil e os pontos de montagem. Pode haver layout global e layouts de área quando sua responsabilidade for diferente. Devem se compor sem repetir Header, Menu, Title Header ou main.

Cada layout declara:

- identidade, finalidade e escopo;
- relações de composição com outros layouts, quando necessárias e acíclicas;
- regiões identificadas e ordem de apresentação;
- posicionamento, alinhamentos, espaçamento, largura e altura;
- regras de preenchimento, limites, scroll e comportamento responsivo;
- regiões obrigatórias, opcionais ou mutuamente exclusivas;
- política de ocupação: instância padrão do layout ou preenchimento pela tela;
- tratamento de overlays, empilhamento, foco e contenção;
- condições explícitas para mostrar, esconder ou substituir uma região.

Exemplo de responsabilidades (não é autorização para mudar o layout aprovado):

| Região | Responsabilidade |
|---|---|
| header | Cabeçalho da aplicação, marca, ações autorizadas. |
| title | Título da página, quando previsto. |
| menu | Navegação, com posição e comportamento próprios. |
| main | Conteúdo principal definido pela tela. |
| footer | Rodapé, somente quando previsto no layout. |
| overlays | Superposição de diálogos, alertas, menus flutuantes e outros recursos aprovados. |

Uma região deve ter um proprietário claro. Se o layout já instala o menu, a tela apenas fornece contexto ou parâmetros previstos; não cria uma segunda instância. Se a região for preenchida pela tela, esta fornece uma referência ao componente registrado.

A presença ou ausência de Header, Title Header ou Menu é determinada pelo contrato do contexto/estado. Não se cria uma nova versão de layout apenas para mudar um texto ou uma propriedade.

## 6. Componentes, variantes e reutilização

Um componente é uma definição canônica de uma responsabilidade de interface. Sua identidade não depende do nome de arquivo, do nome de uma classe ou da tecnologia.

### 6.1 Como identificar e consolidar

Ao encontrar três implementações de Header, por exemplo:

1. Inventariar a finalidade de cada uma, as regiões que ocupa, o conteúdo, entradas, saídas, estados, ações e restrições.
2. Consultar o catálogo, aliases e decisões vigentes.
3. Distinguir diferenças de dados (nome, título, número de notificações), configuração, variante estrutural e responsabilidade.
4. Reutilizar uma identidade quando houver equivalência comprovada.
5. Criar ou manter variantes somente se houver diferenças reais e autorizadas na apresentação ou composição.
6. Manter componentes separados quando existirem responsabilidades incompatíveis ou contratos funcionalmente distintos.
7. Registrar impacto nos consumidores antes de uma mudança compartilhada.

Um Header público e um Header autenticado **podem** ser variantes de um mesmo Header, se finalidade, contrato e identidade forem conciliáveis. Não se presume que todos devam ser fundidos. Title Header e Menu não são sinônimos do Header da aplicação.

### 6.2 Definição de componente

Preservar os blocos da V5 para componentes:

| Bloco | Responsabilidade |
|---|---|
| identity | ID, nome e natureza. |
| classification | Classificação, escopo e responsabilidade. |
| properties | Entrada tipada, obrigatoriedade, defaults e restrições. |
| structure | Árvore visual canônica e uso de componentes internos. |
| states | Configurações observáveis internas. |
| interactions | Eventos emitidos, comportamento compartilhado e ações permitidas. |
| data | Dados internos necessários e dependências declaradas. |
| mocks | Fixtures/cenários de verificação. |

Slots e variantes são complementos quando previstos no schema e aprovados. Uma variante tem identidade dentro do componente, critérios de seleção e alterações controladas. Não é uma cópia independente de toda a estrutura.

### 6.3 Instância na tela

Uma instância possui seu ID local, referencia o componente canônico, seleciona uma variante admitida e fornece apenas as propriedades e os slots necessários. Não redefine silenciosamente seus estilos ou lógica globais. O componente pode ser instanciado várias vezes, com dados e estados locais independentes.

Componentes não devem possuir conhecimento de IDs de telas consumidoras, salvo relação explicitamente justificada no contrato. Evitar condicionais como “se a tela for X, usar outro padrão”, quando uma variante ou propriedade semântica resolve a diferença.

### 6.4 Slots e passagem de conteúdo

Um slot é um ponto de inserção de conteúdo ou subárvore declarado pelo componente. Pode receber composição exclusiva da tela sem exigir a criação de um componente inteiro apenas para aquela tela.

- Usar `children` para conteúdo do slot padrão quando suportado.
- Usar `slots` nomeados quando a composição realmente exige regiões internas distintas, documentando nome, cardinalidade, tipos admitidos e obrigatoriedade.
- Não duplicar o mesmo conteúdo em `children` e no slot padrão.
- O conteúdo fornecido pela tela mantém seu contexto; o conteúdo interno do componente recebe propriedades e dados do componente.
- O motor rejeita referências inválidas, slots desconhecidos e ciclos.

Exemplo: o mesmo contêiner principal pode receber uma composição de filtros e mapa em uma tela e um formulário em outra, mantendo o layout e a identidade do contêiner.

## 7. Tokens, estilos e especificação visual

Os registros comuns definem propriedades semânticas e normas de apresentação. A seção HTML contém ou referencia HTML/CSS/JS próprios; as seções nativas documentam suas implementações sem serem executadas pelo visualizador.

### 7.1 Níveis de estilo

1. **Tokens globais:** cores, tipografia, espaçamentos, raios, bordas, sombras, elevações, dimensões, duração de animações e breakpoints.
2. **Tema e layout:** superfícies, fundo, área útil, escalas e condições globais.
3. **Componente:** aparência e estrutura visual comuns.
4. **Variante e estado:** diferenças aprovadas de apresentação.
5. **Estilos locais:** aparência exclusiva da tela ou de uma composição específica, sem interferência indevida em compartilhados.

A ordem efetiva de resolução e as exceções devem ser formalizadas no schema/motor; não depender da ordem incidental de importação de CSS. Regras responsivas e condicionais seguem precedência definida em seu nível. Divergências não solucionadas devem ser reportadas, não escolhidas silenciosamente.

### 7.2 Propriedades necessárias para fidelidade

- largura, altura, minima/máxima, proporção, preenchimento e overflow;
- direção de composição, alinhamentos, distribuição, ordem, espaçamento e margens;
- tipografia, fontes reais, peso, tamanho, altura de linha, quebra de texto e alinhamento;
- cores, bordas, raios, sombras, ícones, logos e imagens;
- estados de interação, foco, cursor, seleção, rolagem e acessibilidade;
- regras de ocupação por viewport, orientação, densidade e tamanho de conteúdo;
- animações e transições quando fazem parte do comportamento aprovado.

Adotar medidas lógicas canônicas, com unidade e política de conversão definidas. CSS px, pixels físicos e unidades lógicas de Flutter não são automaticamente a mesma medida; considerar escala de dispositivo, fonte, viewport e acessibilidade. Cada implementação própria deve respeitar essas regras e documentar diferenças de unidades e escala.

Assets são identificados por referências estáveis e manifesto, preservando formatos e aliases existentes. Para execução totalmente offline, os bytes e dependências autorizados precisam ser incorporados ou disponibilizados no pacote; um JSON com URL de mapa, fonte ou imagem não garante funcionamento sem rede.

## 8. Tela: composição específica e oito blocos

Cada tela mantém a identidade estável e os oito blocos do contrato V5:

| Bloco | O que deve conter |
|---|---|
| identity | ID estável, tipo page e nome. |
| classification | Perfil, namespace e referências de jornada, conforme catálogo. |
| structure | Estruturas com IDs, hierarquia de elementos, referências aos componentes e estilos exclusivos. |
| states | Configurações observáveis, referências às estruturas e à navegação, condições. |
| navigation | Destinos e saídas reconhecidos, identificadores e relação com estados. |
| interactions | Eventos, condições, payloads e ações da tela. |
| data | Modelo, bindings, dados locais e operações devidamente referenciados. |
| mocks | Cenários explícitos de demonstração e teste; vazio quando não aplicável. |

A estrutura da tela contém a seleção do layout ou a composição de regiões conforme a implementação aprovada, instâncias e nós exclusivos. Se a associação a um layout ainda não está prevista no schema, introduzir a referência e as validações de forma coordenada, não criar mais um bloco obrigatório ou duplicar a casca dentro de cada tela.

### 8.1 Nós da árvore visual

Cada nó possui `id` local e exatamente um de `type` ou `componentRef` conforme a V5.

- `type`: primitiva reconhecida (column, row, grid, stack, scroll, container, box, text, image, button, link, input, form, slot).
- `componentRef`: referência a componente catalogado.
- `properties`: parâmetros e valores específicos.
- `children` / `slots`: composição de conteúdo.
- `styleRefs`: referência a estilos, quando pertinente.
- `visibleWhen`: condição declarativa de visibilidade.
- `repeat`: repetição sobre coleção, com alias e identidade estável, sem duplicar manualmente cartões ou linhas.

A árvore representa o significado e a organização da interface, não o DOM de uma determinada biblioteca. O protótipo usa elementos HTML e CSS próprios; Next.js e Flutter implementam os conceitos com seus componentes e widgets próprios, sem tradução pelo visualizador.

### 8.2 Exemplo didático de composição de tela

O exemplo abaixo usa o envelope V5 de tela, como fragmento de um projeto maior. Os IDs iniciados por `example_` são fictícios; seus registros de catálogo, estilos e perfil precisariam existir no mesmo agregado antes da validação. Não substitui nenhuma tela oficial, nem cria variantes legítimas por si só.

```json
{
  "identity": {
    "id": "example_list",
    "type": "page",
    "name": "Lista demonstrativa"
  },
  "classification": {
    "profileRef": "example_profile",
    "namespace": ["example", "list"],
    "journeys": []
  },
  "structure": [
    {
      "id": 0,
      "elements": {
        "id": "root",
        "type": "column",
        "children": [
          {
            "id": "header",
            "componentRef": "example_header",
            "properties": {"layoutRegion": "header", "variant": "standard"}
          },
          {
            "id": "title",
            "componentRef": "example_title_header",
            "properties": {"layoutRegion": "title", "title": "Lista"}
          },
          {
            "id": "main",
            "componentRef": "example_main_container",
            "properties": {"layoutRegion": "main", "variant": "list"},
            "children": [
              {
                "id": "intro",
                "type": "text",
                "text": "Selecione um item."
              },
              {
                "id": "list",
                "componentRef": "example_item_list",
                "properties": {"items": {"ref": "data.items"}}
              }
            ]
          }
        ]
      },
      "styles": {"tokens": {}, "rules": {}}
    }
  ],
  "states": [
    {
      "id": 0,
      "name": "Inicial",
      "structureRef": 0,
      "navigationRef": 0
    }
  ],
  "navigation": [{"id": 0, "exits": []}],
  "interactions": [],
  "data": {
    "values": {"items": []},
    "local": {}
  },
  "mocks": []
}
```

Aspectos demonstrados:

- O Header, Title Header e contêiner são referências, não réplicas de suas definições.
- O layout vigente posiciona as instâncias nas regiões indicadas; o exemplo não duplica menu nem determina uma política de ocupação.
- O texto de introdução é específico da tela.
- A lista recebe os itens por binding; não define os dados de domínio nem contém uma ficha duplicada para cada item.
- O estado seleciona a estrutura por ID. Outros estados só precisam de nova estrutura quando a composição realmente mudar.

Uma instância pode enviar propriedades diferentes para o mesmo componente em outra tela sem mudar sua estrutura global.

## 9. Dados, bindings e comunicação com estruturas externas

Separar quatro responsabilidades:

1. **Modelo semântico:** define os campos e tipos que a interface entende.
2. **Origem:** serviço, API, armazenamento autorizado ou fixture.
3. **Binding:** relaciona um campo ao texto, propriedade, condição ou ação de uma instância.
4. **Cenário:** fornece dados e contexto de demonstração/teste.

Os dados específicos de uma tela pertencem à sua definição/estado, porém o formato de entidades compartilhadas e operações oficiais pertence aos respectivos catálogos. Não repetir schemas de dados em todas as telas.

Contextos de referência previstos na V5: `data`, `local`, `context`, `state`, `props`, `componentData` e `layout`, além de aliases de repeat. Respeitar o significado e a visibilidade desses contextos; formalizar escopo, valores ausentes e fallback. Diferenciar nulo, vazio, falso, zero, campo ausente e falha de carregamento.

### 9.1 Contrato de comunicação

Ao utilizar componente ou recurso reutilizável, a tela fornece as entradas específicas necessárias, sem repassar toda a sua árvore ou todos os seus dados privados.

| Fluxo | Exemplo |
|---|---|
| Tela → componente | Itens, título, variante, seleção atual, condições de habilitação. |
| Componente → tela | Item selecionado, submissão, fechamento, alteração de valor. |
| Tela → recurso | Parâmetros de confirmação, ponto selecionado, opções de mapa. |
| Recurso → tela | Confirmação/cancelamento, erro, resultado disponibilizado. |
| Tela → serviço autorizado | Intenção de consultar, salvar ou executar uma operação. |
| Serviço → tela | Resultado real tipado, falha ou atualização autorizada. |

O comportamento comum pertence ao componente ou recurso; o significado específico da ação pertence à tela, ação canônica e regra de negócio vigente. Um diálogo de confirmação, por exemplo, não executa por si só a operação confirmada.

O visualizador utiliza fixtures identificadas como simuladas. Em produção, adaptadores utilizam os serviços reais e suas permissões; não se replica uma regra de negócio inventada no mock. Não armazenar tokens de acesso, credenciais ou dados pessoais reais no JSON portátil.

## 10. Recursos funcionais compartilhados

Um recurso é uma capacidade de interface ou integração encapsulada, como mapa, modal, seleção de data, validação, máscara, notificação, upload ou formatação.

A definição canônica inclui identidade, entradas, saídas, variantes, estados, eventos, resultados, erros, acessibilidade, comportamento temporal, dependências e fallback previsto. A implementação tecnológica registra biblioteca, versão, licenciamento, configuração, adaptador e cobertura do contrato.

Uma tela referencia a capacidade pelo ID canônico e fornece parâmetros, não o nome de uma biblioteca específica. A biblioteca é registrada na implementação. Recursos usados em várias páginas não devem ser inicializados e configurados independentemente por cada página quando a responsabilidade for comum.

Exemplo: um mapa pode utilizar Leaflet no HTML e uma implementação equivalente aprovada em outra tecnologia. O contrato deve preservar centro, zoom/escala, círculo, marcadores, seleção, filtros, eventos e dimensões visuais. Para comparação controlada, usar dados e referência cartográfica equivalentes. A aparência exata de mapas externos depende de tiles, provedores, fontes, rede e políticas aplicáveis.

## 11. Estados, variantes e apresentação dinâmica

### 11.1 Separar os tipos de estado

| Dimensão | Exemplos conceituais |
|---|---|
| Negócio | Disponibilidade, elegibilidade, situação de uma solicitação. |
| Interface | Menu aberto/fechado, diálogo, item selecionado. |
| Carregamento | Inicial, carregando, sucesso, erro. |
| Dados | Lista preenchida, vazia, atualizada. |
| Permissão | Permitido, negado, ainda não verificado. |
| Formulário | Editando, inválido, enviando, concluído. |

Esses exemplos não são novos enums de negócio. Os valores oficiais vêm do contrato e decisões do projeto.

Não criar uma nova tela para cada combinação de estados. Uma tela conserva o mesmo ID e aplica condições que modificam a apresentação, a variante, o conjunto de dados ou a estrutura referenciada. Criar outro ID de tela somente quando houver uma responsabilidade diferente ou destino reconhecido, respeitando a identidade existente.

### 11.2 Seleção de estrutura

- Estado referência estrutura e navegação pelos respectivos IDs.
- Condições são avaliadas por expressões suportadas (por exemplo, `ref`, `default`, `eq`, `all`, `in`), nunca por avaliação de JavaScript em strings.
- Formalizar estado inicial, prioridades, conflitos, combinações permitidas e tratamento de condições não resolvidas.
- Se a mudança afeta apenas um nó (texto, visibilidade, propriedade ou variante), atualizar apenas esse nó ou sua composição dependente.
- Se a mudança altera de fato a composição da tela, selecionar outra estrutura identificada, compartilhando componentes e estilos.
- Preservar foco, seleção, scroll ou dados de formulário quando exigido pelo contrato. Não reinicializar toda a tela a cada evento sem necessidade.

### 11.3 Cenários nomeados

Cenários fixam uma combinação relevante de dados, contexto, estado local, recursos, respostas simuladas e resultados esperados. Permitem reproduzir uma configuração sem percorrer toda a jornada.

Um cenário não cria uma regra de negócio, nem representa prova de que o sistema real realizou a operação.

Exemplo de cenário conceitual compatível com a ideia de V5 (IDs/resultados demonstrativos):

```json
{
  "id": "example_list_empty",
  "data": {"items": []},
  "local": {"menuOpen": false},
  "expected": {"stateRef": 0}
}
```

Para validar um estado de lista preenchida, usar outro cenário sobre a mesma tela, referenciando a configuração válida. Para validar menu aberto, alterar o estado local e verificar a região ou overlay previsto. A composição não é duplicada por causa desses dados.

## 12. Eventos, ações e transições na mesma tela ou entre telas

O JSON descreve eventos observáveis, ações permitidas, condições, destinatários, payloads, resultados e efeitos. O motor fornece um despachante de ações conhecido. Não executar texto arbitrário ou comandos recebidos no JSON.

```text
Evento do usuário/sistema
  → resolver identidade e contexto do evento
  → localizar ação declarada
  → validar entrada e pré-condições
  → verificar permissões aplicáveis
  → executar adaptador / operação autorizada
  → resolver sucesso, erro ou cancelamento
  → atualizar estado e dados dependentes
  → renderizar alterações e apresentar feedback
  → navegar somente se previsto
```

No visualizador, o resultado provém do cenário ou adaptador de simulação. Em produção, a autorização e a persistência são confirmadas pelo backend competente. Um guard visual não substitui autorização do servidor.

### 12.1 Tipos de transição

| Tipo | Exemplo conceitual | Resultado |
|---|---|---|
| Alteração de propriedade | Mudar um filtro | O componente recebe novo valor. |
| Alteração de estado local | Abrir/fechar menu | Mesmo ID de tela; novo estado de interface. |
| Alteração de dados | Receber resultados de pesquisa | Mesmo ID; árvore dependente atualizada. |
| Seleção de estrutura | Passar para confirmação dentro da tela | Estado muda e estrutura referenciada é montada. |
| Overlay | Solicitar confirmação | Camada exibida sem duplicar a página que a contém. |
| Navegação | Abrir detalhe | Outra tela/rota reconhecida é carregada. |
| Transição de contexto/módulo | Alternar área permitida | Resolver nova casca/contexto, permissão e destino. |

A jornada é o grafo declarado de telas, estados, condições e transições. A tela mantém as saídas e ações particulares; a jornada organiza a sequência. Não criar um conjunto separado de páginas estáticas para representar cada passo em uma apresentação.

### 12.2 Navegação e histórico

Manter as referências canônicas de página, estado, nó, rota e jornada. Parâmetros de destino são tipados e validados. O adaptador de navegação implementa histórico, voltar/avançar, deep link, cancelamento e preservação de contexto quando previsto.

Em transição entre duas telas com a mesma casca, conservar o layout e os componentes compartilhados que devem persistir; remontar apenas o conteúdo necessário. Quando o destino tem outro layout, aplicar o layout correto e regras de sessão/contexto. Estado que deve ser descartado não deve vazar para a próxima tela.

O seletor de cenários do visualizador pode acessar estados diretamente para inspeção. Isso não altera a navegação, as permissões ou as transições reais do produto e não deve aparecer na aplicação de produção.

## 13. Motor HTML de leitura e montagem

O motor HTML interpreta as definições comuns e a seção HTML/CSS/JavaScript para montar o protótipo; não executa nem traduz implementações nativas.

### 13.1 Leitura e resolução

1. Carregar o JSON e validar sintaxe, manifesto, versão e integridade.
2. Construir índice por categoria e ID; garantir unicidade no escopo.
3. Resolver referências tipadas e aliases registrados; verificar compatibilidade e status.
4. Identificar a tela, estado, perfil, cenário, modo de visualização e dimensões solicitadas.
5. Descobrir a cadeia de layouts, componentes, variantes, recursos, entidades, ações, estilos e assets requeridos pela tela.
6. Verificar referências órfãs, dependências circulares, propriedades, slots, cardinalidade, escopos e capacidades da implementação HTML.
7. Carregar contexto inicial, dados locais e dados externos/simulados conforme modo.
8. Selecionar estado e estrutura pela regra determinística do contrato.
9. Montar a árvore semântica nas regiões do layout; aplicar propriedades, bindings, condições, repetição e slots.
10. Resolver estilos e responsividade em ordem explícita.
11. Criar uma árvore de renderização normalizada com regiões, identidades de instância, conteúdo, propriedades efetivas e recursos.
12. Montar essa árvore com a implementação HTML/CSS/JS e conectar eventos e atualizações da prévia.
13. Renderizar, emitir diagnósticos e preservar rastreabilidade entre nó canônico e elemento renderizado.

A árvore normalizada é um resultado intermediário gerado em memória, útil para auditoria. Não deve virar outra fonte editável. Referências são resolvidas conforme escopo, e IDs de instâncias repetidas são qualificados para evitar colisões.

### 13.2 Falhas e determinismo

- Ausência de registro obrigatório, versão não suportada ou expressão desconhecida impede declaração de conformidade.
- Fallback só pode ser aplicado quando previsto no contrato.
- Na visualização exploratória, faltas podem ser marcadas de forma explícita; não substituir um componente ausente por outro parecido silenciosamente.
- A mesma revisão, estado, dados, contexto, preferências e dimensões deve produzir composição semanticamente equivalente.
- Recursos dependentes de relógio, rede ou aleatoriedade devem ser controlados em cenários de teste quando necessário.
- Nunca interpretar código importado como instrução; validar e permitir somente expressões, eventos e ações reconhecidos. Tratar textos e URLs como dados, evitando injeção.

### 13.3 Área de destino

A visualização pode ser incorporada em uma região predeterminada, sem exigir uma página exclusiva por tela. Conceitualmente, uma API do visualizador poderia receber:

```javascript
renderScreen({
  target: "#area_de_visualizacao",
  screenId: "example_list",
  scenarioId: "example_list_empty",
  mode: "interactive"
});
```

Essa é uma interface proposta, não função implementada. O projeto JSON é carregado anteriormente ou fornecido a partir da mesma revisão. O motor resolve dependências usando o índice e monta no destino escolhido.

Para prévias responsivas precisas, um iframe pode isolar estilos e oferecer um viewport real com largura e altura independentes. Montagem direta em uma div não altera automaticamente media queries baseadas na janela do navegador. Em ambos os casos, cuidar do contêiner de overlays, foco, navegação e distribuição de assets. Várias instâncias da mesma tela em destinos diferentes devem possuir estado local isolado.

## 14. Diversos modos de visualização a partir do mesmo JSON

Nenhum dos modos abaixo exige criar outra descrição de tela. Eles selecionam, reorganizam ou projetam os mesmos registros.

| Modo | Entrada selecionada | Resultado |
|---|---|---|
| Estático | Tela, estado, cenário e dimensões | Uma composição congelada, para documento, captura ou revisão. |
| Dinâmico interativo | Tela, estado inicial, cenário e adaptadores de eventos | Tela utilizável, com evolução de estados, formulários, menu, filtros e demais recursos suportados. |
| Por estados | Tela e lista de cenários oficiais | Grade ou seletor de configurações observáveis da mesma tela. |
| Por jornada | ID de jornada e cenário inicial | Sequência navegável de telas/estados, com condições e saídas definidas. |
| Por módulo | Módulo/área e suas referências | Inventário e navegação entre telas daquele conjunto. |
| Responsivo | Tela/estado e múltiplos viewports | Variações lado a lado, respeitando regras de responsividade. |
| Catálogo | Componente e variantes/cenários | Exibição isolada de definições compartilhadas e seus estados. |
| Comparativo | Duas revisões ou implementações, mesma referência de cenário | Diferenças semânticas, geométricas, visuais e funcionais. |
| Documental | Registros e referências selecionados | Markdown, tabelas, diagramas, matrizes e especificações rastreáveis. |
| Aplicação real (fora do visualizador) | Projeto/revisão, rota, sessão efetiva, serviços reais | Interface implementada e executada no ambiente próprio para homologação autorizada. |

### 14.1 Reorganização de uma visualização

Reorganizar uma apresentação não significa reorganizar a definição oficial da tela. Uma grade de três cenários, uma lista de telas por módulo ou um catálogo de Headers são projeções do modelo, com agrupamento, seleção e ordem próprios do visualizador. Cada instância renderiza a composição canônica selecionada.

Alterar a ordem interna de componentes de uma tela, mudar o layout ou criar uma variante de produto é uma alteração de contrato, não uma preferência do visualizador. Deve retornar ao registro de origem após avaliação de impacto.

### 14.2 Exemplo de evolução

Uma tela de lista é congelada no cenário inicial, em seguida exibida interativamente. O usuário aciona um filtro; o motor atualiza o estado e a coleção vinculada; a lista reflete os dados simulados; a abertura de um detalhe aciona uma saída prevista e monta a tela de destino. A mesma tela inicial pode ser comparada em duas resoluções e apresentada em um documento. Nenhum modo exige uma nova árvore de tela: muda a seleção, o cenário, o estado, o destino ou a projeção.

## 15. Implementações por tecnologia e independência de framework

O contrato canônico não escolhe elementos nativos por aparência isolada. Define significado, comportamento e resultado esperado; cada tecnologia possui especificações de correspondência e implementações próprias reutilizáveis, sem adaptadores entre tecnologias.

| Conceito canônico | HTML / JavaScript | React / Next.js | Flutter |
|---|---|---|---|
| Layout e regiões | Containers, templates e CSS | Layouts e componentes de composição | Widgets de layout |
| Row, column, grid | Flexbox/Grid | Componentes e estilos equivalentes | Row, Column, Grid ou widgets equivalentes |
| Texto/ação | Elementos semânticos de texto e botão | Componentes React e elementos acessíveis | Text, botões ou widgets equivalentes |
| Estilos | CSS e variáveis | Styled Components ou padrão existente | ThemeData/estilos e temas aprovados |
| Estado | Store/eventos do motor | Props, Context, hooks/store ou padrão existente | Estado/widgets/controladores aprovados |
| Navegação | Adaptador de rotas/histórico | App Router ou adaptador vigente | Navegação conforme padrão escolhido |
| Recursos | Adaptadores JS | Componentes/providers/adaptadores | Serviços/widgets/adaptadores |
| Dados | Fixture ou serviço conforme modo | Modelos e APIs reais | Modelos e APIs reais |

Os exemplos são correspondências possíveis, não novas bibliotecas aprovadas nem substituições obrigatórias da arquitetura existente.

Para uma tecnologia nativa, documentar os IDs comuns, bibliotecas, propriedades, eventos, estados, rotas, dependências e particularidades aplicáveis. Desenvolver essa implementação em seu próprio ambiente e registrar capacidades, limitações e resultados de validação. A matriz documenta equivalências, sem executar uma tecnologia dentro de outra.

### 15.1 Desenvolvimento de implementações nativas

As equipes desenvolvem as aplicações diretamente na tecnologia escolhida, consultando as definições comuns e a seção específica. O protótipo HTML fornece a referência visual aprovada. Não há exigência de conversão automática, gerador ou adaptador entre tecnologias no visualizador. Integrações internas das aplicações permanecem sob seus próprios contratos.

### 15.2 Montagem e homologação

O visualizador monta somente o protótipo HTML/CSS/JavaScript. A homologação autorizada compara as aplicações reais, executadas em seus ambientes, com o protótipo aprovado. A aprovação visual do protótipo e a homologação da aplicação real são registros distintos.

## 16. Comparação, auditoria e equivalência entre tecnologias

A comparação não é entre sintaxes, classes CSS, elementos HTML ou nomes de widgets. É entre uma definição canônica e a estrutura/comportamento efetivamente entregues por cada implementação.

### 16.1 Matriz de correspondência

Cada implementação registra o ID canônico, sua origem tecnológica, propriedades mapeadas, variantes, regiões, dependências, capacidades e consumidores. Inventários e extratores estáticos podem documentar uma representação normalizada do que é observável; não presumir equivalência a partir de um nome parecido.

### 16.2 Níveis de verificação

| Nível | Verificar |
|---|---|
| Integridade | Sintaxe, schema, referências, unicidade, ciclos, versões. |
| Identidade semântica | Responsabilidade, escopo, propriedades, eventos e permissões. |
| Estrutura | Mesmas regiões, ordem, instâncias, hierarquia funcional e dados. |
| Visual | Fontes, cores, geometria, alinhamento, espaçamento, bordas, assets, scroll, visibilidade. |
| Dinâmico | Mesmos estados relevantes, entradas, condições, ações, saídas e feedback. |
| Navegação | Mesmos destinos/fluxos autorizados, histórico e contexto relevante. |
| Acessibilidade | Semântica, foco, teclado, nomes acessíveis, contraste e interações pertinentes. |
| Produção | Integração real, erros, permissões, recursos externos e configuração representativa. |

### 16.3 Procedimento comparativo

1. Escolher a decisão e revisão de referência.
2. Selecionar a mesma tela, cenário, contexto, estado inicial, dados, tema e dimensões.
3. Controlar resolução, escala, fontes, imagens, idioma, renderização assíncrona e recursos instáveis.
4. Comparar a árvore canônica resolvida com a extração semântica de cada implementação.
5. Medir propriedades efetivas e geometria de elementos correspondentes; em navegador, estilos computados e posições são evidências úteis. Em Flutter, utilizar métricas/layout e capturas equivalentes, quando acessíveis.
6. Capturar as telas após estabilização; comparar imagens e regiões, distinguindo variações tipográficas/rasterização de diferenças de composição.
7. Executar as mesmas sequências de ações e comparar estados, resultados e transições.
8. Classificar divergência por tela, região, componente, instância, propriedade, variante ou estado; identificar causa e consumidores impactados.
9. Corrigir na fonte de responsabilidade apropriada, regenerar as projeções e repetir a validação.
10. Registrar evidência, limitações, revisão e decisão sobre cada divergência relevante.

As tolerâncias visuais e diferenças inevitáveis entre ambientes precisam ser acordadas e justificadas; não adotar tolerância genérica que esconda regressões. Se a exigência for identidade pixel a pixel, condições de renderização e recursos precisam ser equivalentes, podendo haver limitações de plataformas distintas.

Comparação apenas de JSON ou código não comprova aparência real. Capturas isoladas não comprovam interação. Resultado sem executado recebe status de análise estática ou pendente, nunca homologado.

## 17. Como corrigir, atualizar e evoluir sem regressão

O local da alteração é decidido pela responsabilidade, não pelo lugar onde o problema aparece:

| Necessidade | Alterar |
|---|---|
| Texto, sequência de conteúdo ou parâmetro exclusivo | Registro da tela. |
| Campo de dados específico | Binding/modelo da tela ou entidade apropriada. |
| Estilo de todas as instâncias de um componente | Definição e estilos compartilhados, após análise de impacto. |
| Alteração prevista de variante | Definição/autorização da variante ou seleção na tela. |
| Posição/presença global de uma região | Layout e regras aplicáveis. |
| Comportamento de um recurso reutilizável | Contrato do recurso e implementações afetadas. |
| Transição de fluxo ou regra de negócio | Decisão competente, ação/jornada/rota e consumidores. |
| Diferença exclusiva de implementação | Seção tecnológica e código próprio, sem duplicar o modelo. |
| Novo módulo | Registros do módulo e referências aos catálogos existentes. |
| Nova capacidade do motor | Proposta coordenada de schema, validação, implementação e migração. |

Consultar rota documental dirigida, catálogo e decisões vigentes antes de editar. A análise de impacto usa a matriz de reutilização e o grafo de referências para localizar todos os consumidores.

Ordem de trabalho:

1. Ler a revisão vigente, fontes relevantes, IDs e evidências.
2. Auditar o item e classificar a responsabilidade.
3. Resolver equivalências e verificar decisões aplicáveis.
4. Propor alterações que exijam aprovação; não alterar padrão consolidado por preferência.
5. Atualizar a fonte oficial, preservando registros não atingidos.
6. Validar contrato, referências e migração.
7. Gerar novamente o JSON integral e as projeções afetadas.
8. Executar validação semântica, visual e funcional conforme a etapa autorizada.
9. Registrar resultados, pendências, histórico e rollback.

Não simplificar documentação vigente que contenha regras detalhadas. Não atualizar silenciosamente IDs, variantes, jornadas, decisões, permissões ou fontes de referência. Novos IDs seguem o contrato e catálogo. A revisão do projeto identifica o conteúdo exportado; divergência de versões exige conciliação, sem sobrescrever alterações alheias.

## 18. Importação e normalização de diferentes fontes

O processo funciona independentemente de qual módulo ou tecnologia deu origem à tela.

| Entrada | Coleta e interpretação |
|---|---|
| Código HTML/CSS/JS | DOM, estilos efetivos quando executado, estrutura, eventos, assets e componentes reconhecíveis. |
| Next.js/React | Rotas, layouts, imports, providers, props, estilos, componentes, dados e comportamento; distinguir análise estática de execução. |
| Flutter | Árvore de widgets, composição, temas/medidas, modelos, estados, navegação e recursos. |
| JSON legado | Identidades, estrutura, valores, estados, referências e vocabulário existente. |
| Captura, imagem ou desenho | Elementos e propriedades observáveis; não inferir comportamento invisível, permissão ou regra de negócio. |
| Texto/Markdown | Requisitos declarados, decisões, estrutura e referências verificáveis. |

Protocolo: identificar origem/revisão → resolver catálogos → inventariar → separar compartilhados e exclusivos → conciliar identidades e variantes → mapear dados e interações → produzir/atualizar registros → validar → renderizar → comparar → registrar resultados.

Um agente não deve inventar equivalências por semelhança visual. Quando duas fontes divergirem, consultar a prioridade e decisões vigentes. No perfil AdvogadoJá, a preferência visual pelo HTML/protótipo aprovado e a preferência estrutural pela componentização do Next.js não autorizam desfazer decisões posteriores nem substituir o visual já aprovado do frontend.

## 19. Aplicação ao projeto AdvogadoJá Plus

O modelo existente constitui a base:

- `Contrato_Universal_V5.md`: governança incremental, identidades, decisões, oito blocos de tela, componentes, cenários, recursos, adaptadores e validação.
- `Modelo_Projeto_Universal.md`: organização das 18 seções.
- `AdvogadoJa_Projeto_Universal.md`: mestre de projeto com registros já importados; declara 130 telas e 332 estados na revisão consultada. A condição de importado não equivale a validação V5.
- Frontend Next.js V6: referência estrutural já componentizada, sem necessidade de descartá-la para adotar a arquitetura.

O catálogo consultado no MD de projeto já possui registros `brand`, `header`, `title_header`, `menu_drawer`, `layout_base`, `legal_draft`, `plan_card` e `plan_detail`. Isso é inventário dos registros daquele arquivo, não auditoria integral de todos os componentes do frontend ou comprovação de equivalência. Reutilizar IDs existentes e conciliar os demais com as centrais e decisões vigentes.

A primeira implementação pode estabelecer um motor novo, sem reutilizar o motor antigo do protótipo, e aproveitar a organização e os componentes do frontend onde compatíveis. A definição universal permanece independente da tecnologia. Não introduzir regras de negócio novas, nem modificar Header, Menu ou layouts aprovados sem justificativa e autorização.

A migração deve ser incremental: piloto de login/formulário, Home Cliente com filtros/mapa/lista, Home Advogado, detalhe, confirmação, leitura e navegação entre telas. Essas famílias exercitam layouts, variantes, slots, estados, recursos externos e transições antes da ampliação para toda a base.

## 20. Critérios de aceite da solução universal

A implementação deve comprovar que:

- [ ] Um único JSON válido agrega os registros de todos os módulos e resolve as dependências de cada tela sem definição concorrente.
- [ ] Um novo módulo utiliza os mesmos catálogos, contrato e leitor, sem regras específicas no motor.
- [ ] O layout organiza as regiões e não duplica Header, Menu, título ou main.
- [ ] Uma instância recebe suas propriedades, slots, dados e variante sem reescrever o componente.
- [ ] Elementos exclusivos permanecem nos respectivos registros, e referências são verificadas.
- [ ] Uma alteração de componente é propagada aos consumidores corretos, com análise de regressão.
- [ ] A mesma tela é renderizada estática, interativa, por cenários e responsivamente sem cópias de sua definição.
- [ ] Há transições locais e navegação entre telas/módulos de acordo com o contrato, preservando estados quando previsto.
- [ ] As ações e recursos funcionam no protótipo por JavaScript e bibliotecas HTML próprias, com simulação separada da produção.
- [ ] O agregado documenta as correspondências de cada tecnologia sem exigir outro renderizador ou conversão automática; a ausência de código nativo não bloqueia o protótipo.
- [ ] A renderização aponta cada instância para sua origem canônica e permite diagnosticar divergências.
- [ ] As definições visuais e funcionais são comparadas em condições equivalentes; nos viewports do contrato V5, inclusive 360, 390, 430, 768, 1024 e 1440 px, quando aplicáveis.
- [ ] O ajuste de dados, conteúdo, composição e variantes suportadas pode ser visualizado sem recompilar o Next.js.
- [ ] Versão, evidência, decisões, pendências, testes e impactos são rastreáveis.
- [ ] Ausência de suporte, dado ou recurso é informada; nenhum motor mascara lacunas como conformidade.
- [ ] A exportação pública/produção não expõe segredos nem dados pessoais internos.

## 21. Resultado esperado

O JSON integral passa a representar o projeto como uma **interface declarativa componentizada, completa, referenciada, versionada e independente de tecnologia**.

A tela é montada pelo layout que a contorna, pelas regiões que o layout define, pelos componentes e variantes que a tela referencia, pelos elementos exclusivos que ela fornece e pelos dados, estados e ações que governam sua apresentação.

A mesma definição pode orientar uma imagem estática, uma tela HTML interativa, um catálogo, uma jornada, uma visualização comparativa e o desenvolvimento de uma implementação nativa. Não importa qual módulo originou a tela; o formato, as referências e o protocolo de montagem são os mesmos. Não importa se uma tecnologia usa elementos diferentes internamente; ela deverá entregar a mesma composição observável, aparência prevista e comportamento contratado, ressalvadas diferenças técnicas verificadas e tratadas explicitamente.

**Compartilhar o contrato e a identidade entre tecnologias; compartilhar a implementação dentro da tecnologia quando viável; validar o resultado em todas as implementações relevantes.**


## 22. Contrato de extração estática, catálogos, relacionamento e rastreabilidade

### 22.1 Objetivo e limite da extração

Identificar e compreender as telas de um frontend existente por inspeção estática, registrando evidências e limites. Criar ou recriar o protótipo HTML em seu próprio ambiente e comparar a aplicação real na homologação autorizada.

O inventário deve inspecionar as fontes reais e identificar dependências de cada tela. A seção HTML registra a implementação própria do protótipo; os códigos nativos permanecem documentados por tecnologia e não são interpretados pelo visualizador.

A análise deve distinguir:

- a **definição canônica** do que a interface deve entregar, determinada pelo contrato e decisões vigentes;
- a **evidência observada no código** do que uma implementação declara ou permite concluir estaticamente;
- a **árvore de composição resolvida** para um cenário determinado;
- a **execução efetiva** da interface, que comprova o resultado visual e funcional em condições reais.

Não confundir essas quatro camadas. É possível identificar estaticamente uma grande parte da estrutura, dos estilos, das condições e das interações. Não é possível garantir, para todo programa arbitrário, o resultado exato de código que depende de execução, APIs, sessão, tempo, ambiente ou recursos externos. A reconstrução independente não deve ser apresentada como captura ou teste do frontend original.

### 22.2 Arquitetura do extrator e do renderizador

```text
Fontes de UI em qualquer tecnologia
  → Inventário e extrator específico da tecnologia
  → Grafo de rotas, layouts, imports, componentes e recursos
  → Extração de propriedades, estados, estilos, eventos e relações
  → Normalização para o contrato universal
  → Conciliação com catálogo, decisões e identidades existentes
  → Validação de evidências, referências e pendências
  → Registros canônicos no documento mestre
  → Exportador do JSON integral
  → Definições comuns e seção HTML/CSS/JavaScript
  → Motor HTML para visualização e revisão
  → Implementações nativas em ambientes próprios; auditoria e comparação
```

O inventário identifica informações e dependências nas fontes nativas. O visualizador usa a implementação HTML e as definições comuns. O inventário não converte nem executa código nativo para montar o protótipo. As implementações próprias de cada tecnologia preservam os IDs comuns.

A atividade de extração e conciliação é distinta da atividade de alteração das fontes. O extrator não modifica o frontend, nem executa scripts de instalação, build ou desenvolvimento durante a auditoria estática. O uso de analisadores de sintaxe e resolução estática local é permitido dentro do escopo autorizado.

### 22.3 Tabelas lógicas do JSON integral

As tabelas a seguir são organizadores lógicos e visões indexadas dos registros, relações e evidências do mesmo JSON. Não são necessariamente tabelas de um banco relacional, arquivos de planilha ou novos blocos obrigatórios de tela.

Quando a informação já existir em um bloco ou catálogo da V5, o índice deve referenciá-la e a tabela deve ser gerada. Não repetir a definição em outra seção editável. As relações que não puderem ser derivadas de maneira inequívoca devem ser declaradas na origem responsável e registradas de forma tipada.

Os campos descritos são responsabilidades mínimas de informação para modelagem do schema e das visões. Os nomes exatos dos campos/IDs são conciliados com o contrato e o catálogo vigente; esta especificação não inventa novas categorias oficiais nem invalida o schema atual.

| Tabela ou visão lógica | Campos e relações mínimos | Origem e finalidade |
|---|---|---|
| Projeto e versões | ID do projeto, revisão, versão do contrato/schema, perfil, revisões das fontes e hashes | Manifesto: identificar a base de extração e impedir mistura de versões. |
| Áreas e módulos | ID, escopo, perfis, telas, rotas, jornadas e dependências | Contexto/arquitetura: organizar sem duplicar catálogos. |
| Inventário de telas | ID canônico, nome, classificação, finalidade, estados, layout, rotas, módulos e evidências | Telas: localizar cada unidade de interface e seus consumidores. |
| Inventário de rotas | Identidade, tecnologia, padrão de rota, parâmetros, guardas, layout, origem e destinos possíveis | Rotas/permissões/mapeamentos: relacionar entrada técnica e tela lógica. |
| Layouts e regiões | Layout, variante, layout pai, região, ordem, política de ocupação, medidas, condições e responsividade | Layouts/componentes: determinar a estrutura que contorna cada tela. |
| Catálogo de componentes | ID, responsabilidade, escopo, propriedades, slots, estrutura, eventos, variantes, estados e recursos | Componentes: definição canônica única. |
| Variantes | Componente, ID da variante, condições, propriedades específicas, mudanças de estrutura/estilo e decisões | Componentes: diferenças legítimas sem duplicar identidades. |
| Instâncias e composição | Tela, estrutura, região, caminho do nó, ID local, pai, ordem, componentRef ou type, variante, propriedades, slots, bindings e condições | Structure das telas/componentes: reconstruir a árvore contextual. |
| Tokens e estilos | ID, escopo, propriedade, valor/unidade, referência, tema, condição, breakpoint, precedência e evidência | Tokens/estilos e regras locais: determinar aparência esperada. |
| Assets | ID, natureza, origem, versão/hash, tamanho, família/peso de fonte quando aplicável, licença e fallback previsto | Fontes auxiliares/assets: resolver recursos visuais sem duplicação. |
| Recursos funcionais | ID, entradas, saídas, eventos, variantes, estados, erros, acessibilidade e dependências | Recursos: contratos independentes de biblioteca. |
| Bibliotecas por tecnologia | ID de implementação, tecnologia, pacote, versão declarada/resolvida, compatibilidade, dependência, configuração, capacidade, licença, situação e evidência | Implementações tecnológicas: identificar como o recurso é efetivamente implementado. |
| Correspondência tecnológica | ID canônico, tecnologia, símbolo técnico, arquivo, tipo de mapeamento, propriedades, slots, variantes, eventos, limitações e evidência | Implementações/aliases: relacionar semântica e código nativo. |
| Entidades e campos | Entidade, campo, tipo, cardinalidade, formato/restrições, origem e referência de contrato | Dados: compartilhar modelos sem acoplar a interface ao banco físico. |
| Bindings de instância | Nó, propriedade de destino, contexto, origem, transformação permitida, fallback, condição e tipo esperado | Data/structure: resolver valores de uma instância específica. |
| Estados e cenários | Tela/componente, estado, dimensões envolvidas, condições, estrutura, parâmetros/simulação e resultado esperado | States/mocks/cenários: reproduzir configurações observáveis. |
| Eventos e ações | Emissor, evento, ação, payload, pré-condição, recurso/serviço, resultado, efeitos, permissão e transição | Interactions e catálogos de ações: conectar componentes e lógica. |
| Navegação e jornadas | Origem tela/estado, evento/ação, destino, parâmetros, condição, permissão e regra de histórico | Navigation/rotas/jornadas: reproduzir movimento e fluxos autorizados. |
| Dependências e consumidores | Origem, destino, tipo de relação, condição de uso, versão, consumidor explícito e evidência | Grafo derivado: localizar fechamento de dependências e impacto de alterações. |
| Decisões e evidências | Decisão, objeto afetado, situação, referência, origem, revisão, símbolo, arquivo, trecho e grau de determinação | Decisões/fontes: comprovar o fundamento de cada propriedade ou equivalência. |
| Pendências e capacidades | Objeto/campo, lacuna, tecnologia, cenário, causa, impacto, alternativas, situação e resolução | Pendências: impedir inferências silenciosas e conformidade indevida. |

Os registros das tabelas de composição, bindings, dependências e evidências podem apontar para partes de uma definição por caminho normalizado do nó ou campo. Uma linha de tabela não é uma nova definição independente de um componente.

#### 22.3.1 Chaves e cardinalidade

O leitor deve gerar índices por categoria/ID e por relações de origem/destino, respeitando o escopo do projeto e da revisão.

- A identidade de componente é única em sua categoria. Sua instância é identificada separadamente na estrutura da tela ou componente que a utiliza.
- Instâncias repetidas por dados necessitam de identidade contextual/estável que preserve a referência à definição comum.
- A associação de tela, estrutura e estado usa IDs canônicos; índices de array ou ordem incidental de arquivos não substituem identidades oficiais.
- Um layout pode servir a muitas telas; uma tela pode utilizar uma cadeia de layouts e configurações condicionais.
- Um componente pode aparecer em muitas telas e até em várias regiões/instâncias da mesma tela; propriedades de uma instância não alteram o catálogo global.
- Uma implementação pode corresponder a mais de uma configuração de componente canônico e vice-versa. A equivalência deve ser comprovada por responsabilidade e contrato. Não impor relação um para um entre arquivos e telas ou entre classes e componentes.
- Uma rota pode selecionar diferentes estruturas, estados ou telas canônicas por condições documentadas. Uma mesma tela pode ter mais de uma rota reconhecida.
- Bibliotecas, recursos e implementações mantêm relações muitos-para-muitos formalizadas. Importar uma biblioteca não prova que ela é consumida em todas as telas.
- Referências a componentes/layouts para expansão estrutural não podem formar ciclos inválidos; grafo de navegação pode ter ciclos legítimos, como voltar para a Home. Validar os tipos de aresta de forma distinta.

### 22.4 Tabela de composição e cadeia de montagem por tela

Para saber o que montar, consultar a identidade da tela, o estado, o layout aplicável e sua estrutura. A tabela de composição deve ser derivável da árvore canônica e, quando disponível, da árvore extraída de cada tecnologia. A ordem é explícita dentro de cada região/caminho da árvore.

Exemplo ilustrativo para uma Home Cliente; não configura nem substitui os registros oficiais da aplicação:

| Região/caminho | Nó ou responsabilidade | Entrada específica da tela | Resolução |
|---|---|---|---|
| Casca | Layout da área | Contexto/perfil aplicável | Layout + tema + regras de região |
| header | Header | Variante e propriedades autorizadas | ID canônico + definição de componente |
| title | Title Header | Título específico | Propriedade + definição |
| menu | Menu | Contexto e permissões | Política de ocupação do layout; menus e ações oficiais |
| main | Contêiner principal | Variante de composição | Layout, variante e estilos registrados |
| main / filtros | Filtros | Valores, opções e ações | Componente ou composição exclusiva existente |
| main / mapa | Mapa | Centro, raio, marcadores e seleção | Componente + recurso de mapa + implementação |
| main / lista | Resultados | Coleção, seleção e eventos | Composição repetível + binding + estado |

Se alguma responsabilidade já for instalada pela casca, a tabela registra quem realiza a montagem; não autoriza duplicar a instância na tela. Cada linha deve ter um caminho de origem, referências resolvidas e os campos ainda indeterminados quando existirem.

### 22.5 Registro de bibliotecas: dependência não é identidade visual

O catálogo de bibliotecas é parte das implementações por tecnologia. Ele deve permitir conhecer a biblioteca empregada, a configuração que influencia o resultado e a função que ela exerce, sem alterar o componente canônico.

Para cada registro, distinguir:

1. **Identidade técnica:** ecossistema, nome do pacote, versão declarada e versão resolvida quando verificável.
2. **Proveniência:** manifesto, lockfile, importação, configuração, dependência local, asset ou script externo; revisão e evidência.
3. **Tipo de dependência:** direta, transitiva, de compilação/desenvolvimento, de runtime, opcional, externa ou interna.
4. **Situação de evidência:** declarada no manifesto, efetivamente encontrada nas fontes, versão resolvida por lockfile, uso comprovado em adaptador ou ambiente confirmado. Estes graus são distintos. Um intervalo de versões declarado não comprova uma versão instalada.
5. **Contrato de capacidade:** IDs dos componentes/recursos atendidos, propriedades, variantes, eventos, resultados e limitações.
6. **Mapeamento:** símbolo, adaptador, configuração global, inicialização, imports de estilos, temas, fontes, assets, regras específicas e consumidores.
7. **Condições externas:** plataforma, requisitos do ambiente, rede, compatibilidade e fallback documentado.
8. **Governança:** situação de aprovação, versão/licença verificadas quando exigidas, decisões, riscos de incompatibilidade e impacto de mudança.

A identificação de uma biblioteca em um projeto não determina que todos os seus componentes usem essa biblioteca nem garante a aparência padrão da documentação pública. Inspecionar overrides, tema, parâmetros, CSS, providers, wrappers e adaptadores locais.

Exemplos de correspondência conceitual, sujeitos ao inventário real e às decisões vigentes:

| Recurso/conceito | Implementação HTML | Implementação Next.js | Implementação Flutter |
|---|---|---|---|
| Mapa | Adaptador de mapa, por exemplo Leaflet | Adaptador/componente de mapa do projeto | Widget/adaptador equivalente aprovado |
| Layout | Regras CSS e containers | Layout e componentes com os estilos do projeto | Widgets de layout e tema |
| Diálogo | Adaptador JS | Componente/provider React | Widget/serviço de diálogo |
| Campo de entrada | Elemento semântico + adaptador | Componente de formulário | Widget de formulário |

As linhas acima não são lista de dependências instaladas. Elas mostram que a capacidade canônica continua a mesma apesar das diferenças de implementação. Versões e pacotes reais devem ser comprovados pela fonte correspondente, sem inferir ou instalar bibliotecas.

### 22.6 Algoritmo de extração estática

#### A. Preparação dirigida

- Determinar a revisão das fontes, a tecnologia, a configuração do projeto e o escopo (projeto, módulo, jornada, rota ou tela).
- Consultar o roteamento documental existente, manifesto, contrato, catálogos, padrões e decisões que se aplicam ao escopo.
- Identificar arquivos de dependências, lockfiles, aliases de imports, configuração do compilador, rotas e entradas da aplicação.
- Ler somente os arquivos necessários à cadeia de dependências e às decisões relevantes; se a solicitação for inventário integral, percorrer todas as raízes conhecidas por lotes, sem omitir rotas ou módulos.
- Nunca executar scripts ou código importado para interpretar instruções; processar as fontes como dados.

#### B. Descoberta de telas e contextos

- Identificar rotas, entradas, grupos, parâmetros, condições, redirecionamentos e navegação pela estrutura reconhecida da tecnologia.
- Resolver layouts ancestrais, providers/temas, guardas, shells e composição principal.
- Identificar responsabilidade semântica e procurar ID existente antes de criar qualquer candidato.
- Registrar correspondências de rota a tela e condições. Não presumir que todo arquivo, rota ou view seja nova tela oficial; considerar estados e estruturas compartilhadas.
- Se duas implementações realmente corresponderem à mesma tela, mantê-las como mapeamentos tecnológicos da identidade canônica.
- Se a fronteira de uma tela depender de lógica não determinável, registrar a condição e a evidência faltante.

#### C. Grafo de composição

Usar analisadores sintáticos/AST (árvore de sintaxe abstrata) quando aplicável, complementados por leitura dirigida. Buscar imports, includes, exports/reexports, composição de componentes, wrappers, contextos, dependências, expressões, callbacks, estilos e assets.

Resolver transitivamente os nós exigidos por cada tela, preservando:

- layout global, de área e elementos comuns;
- componente de entrada e componentes aninhados;
- chamadas e seus parâmetros, props, defaults, children/slots e ordem;
- condições, repetição, alternativas de estrutura e estados observáveis;
- dados requeridos, origem e bindings;
- eventos, ações, transições e recursos;
- configurações de biblioteca e estilos relevantes.

Identificar o **fechamento de dependências** da tela: todos os objetos necessários para interpretar sua estrutura em determinado contexto. Distinguir dependências obrigatórias, opcionais e condicionais. A árvore de uma tela para determinado cenário é a resolução desse grafo, não a cópia manual dos arquivos.

#### D. Resolução de propriedades e estilos

Analisar constantes, literais, valores padrão, tokens, tema, regras de estilo, seletores, composição e parâmetros que possam ser resolvidos de forma segura. Propagar valores determinados dentro do escopo conhecido.

Preservar condições que dependam de props, estado, dados, contexto, viewport ou tema, em vez de escolher arbitrariamente um caminho. Quando uma função, callback, estilo gerado, importação dinâmica, consulta ou efeito não puder ser resolvido por análise estática, armazenar a expressão/origem de forma não executável como evidência, vinculada a uma capacidade conhecida ou pendência.

Não afirmar que CSS declarado é CSS computado. A cascata, especificidade, fonte efetiva, dimensões dependentes do conteúdo e runtime do navegador podem exigir validação adicional. Quando as regras forem determináveis, gerar a propriedade normalizada esperada; quando não forem, registrar a dependência e como verificá-la.

#### E. Normalização e conciliação

- Traduzir os elementos específicos da tecnologia em primitivas, regiões, referências e propriedades canônicas.
- Comparar identidade funcional, propriedades, slots, variantes, estados, eventos, permissões e aparência esperada com o catálogo.
- Reutilizar definições comprovadamente equivalentes; vincular evidências de origem e aliases legítimos.
- Manter conteúdo específico na tela; enviar aos componentes e recursos apenas os parâmetros próprios da instância.
- Preservar diferenças técnicas no mapeamento de implementação; colocar conflitos reais na auditoria/pendências, não criar variante silenciosamente.
- Obedecer às decisões e preferências visuais vigentes. Uma divergência detectada no frontend não modifica automaticamente a definição oficial.
- Produzir os oito blocos da tela e as referências aos registros compartilhados, conforme a revisão do contrato.
- Atualizar o modelo editável e gerar o JSON integral/projeções somente conforme a operação autorizada.

#### F. Validação e saída

Validar sintaxe, IDs, referências, propriedades/slots, estados, condições, ações, escopos, versões e cobertura de mapeamentos. Calcular evidências e pendências por tela/estado/propriedade.

Entregar o protótipo HTML reconstruído, as matrizes de relação e o relatório de divergências. O visualizador usa somente a seção HTML/CSS/JavaScript e definições comuns. Registrar configurações reconstruídas, condicionais, indeterminadas e aquelas que exigem execução nativa para comprovação.

### 22.7 Inventários e extratores estáticos por tecnologia

| Tecnologia | Inspecionar prioritariamente |
|---|---|
| HTML/CSS/JavaScript | Entradas, templates, includes, markup semântico, CSS e ordem de importação, JS declarativo, eventos, assets e dependências. Conteúdo produzido em tempo de execução pode exigir condição ou pendência. |
| React/Next.js | Rotas e layouts efetivos, módulos, page/main quando aplicável, componentes JSX/TSX, imports e aliases, props, Context/providers, guardas, estilos, tema, handlers, hooks, serviços e condições de renderização. |
| Flutter | Rotas, widgets, composição declarada, construtores, temas, providers/controladores, estado, propriedades, serviços, recursos, dependências e condições de build. |
| Outras tecnologias | Inventário ou extrator estático que identifique entradas, árvore de UI, estilos, estados, eventos, dependências e mapeamentos semânticos no mesmo contrato. |

Não usar uma ferramenta específica de linguagem como fonte de verdade universal. Cada extrator produz evidência normalizada com as mesmas identidades e relações, independentemente da sintaxe original.

Em Next.js, analisar uma página sem seus layouts ancestrais, providers e dependências de estilo pode produzir uma imagem incorreta. Em Flutter, analisar o widget principal sem tema, restrições ancestrais e estado também seria insuficiente. A cadeia contextual de montagem é obrigatória.

### 22.8 Tabela de rastreabilidade e grau de determinação

Cada afirmação relevante extraída deve permitir remontar ao elemento do código, decisão ou registro de origem que a fundamenta.

Campos mínimos de evidência: projeto/revisão, tecnologia, arquivo e hash ou referência versionada, símbolo/trecho ou intervalo determinável, identidade canônica alvo, caminho do campo ou nó, tipo de evidência, dependências da conclusão, condição de aplicabilidade e grau de determinação.

A classificação abaixo é proposta para a evidência de extração, ortogonal aos status oficiais V5 (draft, proposed, imported, approved etc.). Não cria um novo status de decisão nem substitui a aprovação.

| Grau de determinação | Critério |
|---|---|
| Comprovada por declaração | Há uma definição explícita na fonte ou decisão identificada. |
| Resolvida estaticamente | O valor ou relação foi deduzido de referências, constantes, parâmetros e regras determináveis, com cadeia de evidência. |
| Condicional | A estrutura ou valor depende de condição conhecida, mas requer contexto, estado, dados, viewport ou ambiente para escolher o resultado. |
| Não determinada | A fonte é insuficiente, o recurso não é suportado ou a conclusão dependeria de execução não realizada. |
| Verificada em execução | Evidência separada, somente quando obtida por execução/captura/teste autorizado em condições registradas. |

Exemplo conceitual de registro de evidência (formato e enums a conciliar no schema):

```json
{
  "target": {"kind": "screen", "id": "example_list"},
  "fieldPath": "structure[0].elements.children[2].properties.variant",
  "source": {
    "technology": "example_technology",
    "file": "example/path",
    "symbol": "ExampleMain",
    "revision": "example_revision"
  },
  "determination": "conditional",
  "conditionSummary": "Variante depende de propriedade do contexto.",
  "verifiedInExecution": false
}
```

O exemplo demonstra rastreabilidade, não comprovação sobre um arquivo, tela ou framework real.

O relatório de cobertura deve informar quantidades de propriedades/relações comprovadas, resolvidas, condicionais, não determinadas e efetivamente verificadas, discriminando as críticas (layout, componentes, fluxo, segurança, dados e identidade visual). Percentual de cobertura não é percentual de fidelidade visual. Uma única dependência crítica ausente pode bloquear a declaração de completude da tela.

### 22.9 Leitura dirigida e análise de impacto

Com os índices e o grafo de dependências, o agente, extrator ou visualizador pode consultar uma única tela sem ler manualmente a descrição inteira do projeto.

Consultas mínimas previstas:

- obter uma tela por ID, módulo, rota, jornada e estado;
- resolver a cadeia de layouts e as regiões que ocupam;
- listar todos os componentes, variantes, recursos e assets usados em uma estrutura;
- retornar as propriedades e condições efetivas da instância no cenário escolhido;
- localizar entidades, operações, eventos e destinos associados;
- localizar a implementação correspondente em cada tecnologia e suas evidências;
- consultar o catálogo de bibliotecas e suas configurações efetivamente relacionadas à tela;
- percorrer consumidores diretos e indiretos de um estilo, componente, recurso ou decisão;
- localizar lacunas, divergências e dependências que exigem leitura ou validação complementar.

A mudança de um Header, de uma variante ou de uma configuração de biblioteca exige consulta reversa de consumidores e impacto. A mudança de texto exclusivo em uma tela não deve gerar análise ou alteração indevida de todo o projeto. O grafo também permite verificar o que mudou entre duas revisões e regenerar somente as projeções afetadas, mantendo o agregado canônico completo.

A extração pode usar cache identificado por revisão, hash e versão do extrator. Alteração em dependência compartilhada invalida as saídas que a consomem; entradas não alteradas podem ser reutilizadas. Cache, relatório e índices são derivados e não substituem a fonte de verdade.

### 22.10 Critérios adicionais de aceite

- [ ] O inventário associa as telas às rotas, layouts, módulos, componentes, estados e jornadas corretos, preservando IDs oficiais e explicitando ambiguidades.
- [ ] O extrator resolve imports, dependências transitivas, wrappers, temas, slots, bindings e configurações pertinentes à tela.
- [ ] Há tabelas de composição, bibliotecas, mapeamentos tecnológicos, evidências, dependências e consumidores consultáveis a partir do mesmo modelo.
- [ ] Bibliotecas e versões são identificadas com a evidência disponível, sem confundir dependência declarada, resolvida, utilizada e efetivamente instalada.
- [ ] Diferenças entre tecnologias são documentadas sem duplicar a definição semântica de tela ou componente.
- [ ] A análise estática preserva condições e registra lacunas; não inventa valores para obter um resultado aparentemente completo.
- [ ] O renderizador consegue montar as estruturas suportadas a partir do JSON resolvido, sem build ou servidor dos frontends de origem.
- [ ] A análise de impacto permite localizar diretamente consumidores e arquivos afetados sem ler indistintamente todo o projeto.
- [ ] O relatório diferencia extração estática, reconstrução visual independente e verificação da aplicação real.
- [ ] O sistema não declara equivalência visual exata ou funcional sem evidência compatível, nem modifica fontes ou decisões fora da operação autorizada.

O extrator, as tabelas relacionais, os índices e o motor são capacidades a implementar e validar. A presença desta seção não comprova que a extração automatizada já exista ou que os frontends atuais tenham sido integralmente auditados.

---

### Referências e limites desta especificação

Base documental consultada: Contrato Universal V5 (incluindo compatibilidade V4), Modelo Projeto Universal e AdvogadoJa_Projeto_Universal.md do projeto. As orientações complementares refletem a discussão sobre arquitetura declarativa, JSON integral, montagem em regiões e modos de visualização. O envelope de agregação, API do motor e procedimentos propostos precisam de compatibilização executável com o schema e o catálogo vigentes.

Este documento não entrega um novo JSON de produção nem implementa o motor, schemas, adaptadores, conversores ou testes. Não altera arquivos do projeto, decisões de negócio, aplicações ou o padrão visual aprovado; não declara telas homologadas, equivalência pixel a pixel ou suporte a toda tecnologia sem implementação e validação.
