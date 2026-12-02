# AdvogadoJá Plus — Portal de Engenharia e Acompanhamento

Portal estático independente da aplicação comercial. Versão 0.1. Laboratório de IA jurídica preservado da versão 0.2.

## Executar localmente

Na pasta que contém `index.html`, execute `python -m http.server 8000` (ou `python3 -m http.server 8000`) e acesse `http://localhost:8000/`. Não exige npm, dependências externas, backend ou credenciais. Não abra via `file://`: os dados são carregados por HTTP.

## Publicar no GitHub Pages

1. Crie um repositório público, por exemplo `advogadoja-plus-lab`.
2. Extraia o ZIP e envie **o conteúdo** da pasta `advogadoja-plus-lab`, inclusive `.nojekyll`, à raiz da branch `main`.
3. Em Settings → Pages → Build and deployment, selecione Deploy from a branch, `main` e `/(root)`; salve.
4. Acesse o endereço que o GitHub informar, normalmente `https://USUARIO.github.io/advogadoja-plus-lab/`.

Não há deploy realizado neste pacote. Caminhos relativos permitem publicação sob o nome do repositório.

## Módulos

- Visão geral: indicadores derivados dos JSONs.
- Cronograma: tabela, calendário, Gantt, status, percentuais, edição, adição e exclusão de atividades. Datas e progresso comercial inicial não homologados.
- Laboratórios: IA jurídica implementada como simulador; outros três módulos apenas propostos.
- Orçamentos: acesso ao simulador de IA, com sub-abas por fornecedor e comparação.
- Documentação e entregas: registros iniciais dos artefatos, sem aceite formal do cliente.

## Atualizar dados

Os arquivos publicados ficam em `dados/`. Na interface, exporte o JSON do módulo ativo (ou do laboratório pela barra própria). Para compartilhar alterações, substitua o JSON correspondente e faça commit. O importador permite mesclar por ID ou substituir o conjunto. Documentação e entregas podem ser editadas diretamente no JSON e importadas na aba correspondente. O armazenamento local é isolado por revisão dos dados publicados: quando os dados do servidor mudarem, o navegador carrega a nova revisão. Exporte ajustes locais antes de atualizar. Use a restauração de dados para descartar mudanças locais. A exportação PDF utiliza a impressão do navegador; no portal, imprime a aba atual, no laboratório, o conteúdo conforme o estilo de impressão original.

## Arquitetura

`index.html` é o ponto de entrada; `css/` contém estilos globais, componentes e impressão; `js/` contém carregamento de dados, navegação, exportação e interface; `modulos/cronograma/motor.js` é o módulo de cronograma; `modulos/laboratorios/ia-juridica/` contém HTML, CSS e JS do laboratório; `dados/` concentra os JSONs. Para acrescentar um módulo funcional, registre seu ID em `dados/portal.json` e implemente a renderização em `js/app.js` (ou importe um novo módulo). Cadastrar um ID sozinho gera apenas uma entrada de navegação.

## Limites e segurança

Não há backend, autenticação, colaboração multiusuário ou gravação direta no GitHub. Dados publicados são públicos; nunca inclua segredos, dados privados ou documentos jurídicos sigilosos. O laboratório não chama APIs reais: tarifas e hipóteses foram preservadas do estudo e precisam ser verificadas antes de contratação. Nenhuma data real de entrega foi definida. O portal é destinado a planejamento/demonstração, não ao SaaS comercial.
