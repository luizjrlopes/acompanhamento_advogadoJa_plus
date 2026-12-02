# AdvogadoJá Plus — Portal de Engenharia e Acompanhamento

Portal estático independente da aplicação comercial. Versão 0.2. Laboratório de IA jurídica preservado da versão 0.2.

## Executar localmente

Na pasta que contém `index.html`, execute `python -m http.server 8000` (ou `python3 -m http.server 8000`) e acesse `http://localhost:8000/`. Não exige npm, dependências externas, backend ou credenciais. Não abra via `file://`: os dados são carregados por HTTP.

## Publicar no GitHub Pages

1. Crie um repositório público, por exemplo `acompanhamento_advogadoJa_plus`.
2. Extraia o ZIP e envie **o conteúdo** da pasta `acompanhamento_advogadoJa_plus`, inclusive `.nojekyll`, à raiz da branch `main`.
3. Em Settings → Pages → Build and deployment, selecione Deploy from a branch, `main` e `/(root)`; salve.
4. Acesse o endereço que o GitHub informar, normalmente `https://luizjrlopes.github.io/acompanhamento_advogadoJa_plus/`.

Não há deploy realizado neste pacote. Caminhos relativos permitem publicação sob o nome do repositório.

## Módulos

- Visão geral: indicadores derivados dos JSONs.
- Cronograma: tabela, calendário, Gantt, status, percentuais, edição, adição e exclusão de atividades. Datas e progresso comercial inicial não homologados.
- Tarefas e pesquisas: mesma fonte de dados do cronograma (`dados/cronograma.json`); AJ-005 contém o estudo e os simuladores. Outras pesquisas propostas aparecem somente no modo interno.
- Entregas: registros de artefatos sem aceite formal; estudo vinculado à tarefa AJ-005.

## Atualizar dados

Os arquivos publicados ficam em `dados/`. Na interface, exporte o JSON do módulo ativo (ou do laboratório pela barra própria). Para compartilhar alterações, substitua o JSON correspondente e faça commit. O importador permite mesclar por ID ou substituir o conjunto. Documentação e entregas podem ser editadas diretamente no JSON e importadas na aba correspondente. O armazenamento local é isolado por revisão dos dados publicados: quando os dados do servidor mudarem, o navegador carrega a nova revisão. Exporte ajustes locais antes de atualizar. Use a restauração de dados para descartar mudanças locais. A exportação PDF utiliza a impressão do navegador; no portal, imprime a aba atual, no laboratório, o conteúdo conforme o estilo de impressão original.

## Arquitetura

`index.html` é o ponto de entrada; `css/` contém estilos globais, componentes e impressão; `js/` contém carregamento de dados, navegação, exportação e interface; `modulos/cronograma/motor.js` é o módulo de cronograma; `modulos/laboratorios/ia-juridica/` contém HTML, CSS e JS do laboratório; `dados/` concentra os JSONs. Para acrescentar um módulo funcional, registre seu ID em `dados/portal.json` e implemente a renderização em `js/app.js` (ou importe um novo módulo). Cadastrar um ID sozinho gera apenas uma entrada de navegação.

## Limites e segurança

Não há backend, autenticação real, colaboração multiusuário ou gravação direta no GitHub. Dados publicados são públicos; nunca inclua segredos, dados privados ou documentos jurídicos sigilosos. O laboratório não chama APIs reais: tarifas e hipóteses foram preservadas do estudo e precisam ser verificadas antes de contratação. Nenhuma data real de entrega foi definida. O portal é destinado a planejamento/demonstração, não ao SaaS comercial.


## Visibilidade por senha (demonstração)

Edite `js/access-config.js`. A senha inicial de demonstração é `AJPlusDemo2026`. Troque-a antes de apresentar; nunca use uma senha pessoal. A senha e todas as regras podem ser lidas por qualquer pessoa. `publico` exibe sem senha, `senha` exibe a entrada bloqueada, `oculto` oculta a entrada até desbloquear. As regras de pai são herdadas pelos filhos. Regras de tarefas usam o formato `tarefas/AJ-005`; artefatos usam `tarefas/AJ-005/estudo` e `tarefas/AJ-005/orcamento`. O visitante pode imprimir o conteúdo exibido e simular valores em áreas públicas; a edição estrutural, importação/exportação e restauração ficam disponíveis no modo interno. Sessão interna dura enquanto a sessão da aba for mantida; use Sair do modo interno para bloquear novamente. Ajustes de visibilidade são publicados por commit. Não há login seguro: todos os arquivos, inclusive JSON, permanecem acessíveis diretamente no repositório público e no Pages. Não publique informações confidenciais. Se liberar somente o estudo, os capítulos de preços, simulador, fontes e orçamento ficam fora da interface até desbloqueio; se liberar somente o orçamento, o estudo não é renderizado. As regras dos dois artefatos são fixadas no código; novos artefatos que apontem a páginas HTML próprias precisam implementar a mesma verificação visual. A exportação completa do laboratório em modo interno preserva as 12 seções originais.
