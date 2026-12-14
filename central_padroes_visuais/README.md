# Central de Padrões Visuais — somente leitura

Abra a pasta pelo Live Server (VS Code) ou execute `python -m http.server 8000` nesta pasta e acesse http://localhost:8000. O navegador bloqueia fetch de JSON em muitos acessos file://.

Edite exclusivamente data.json. Acrescente objetos em telas, usando id, title, sections; cada seção aceita title, content e children recursivos. Também são aceitos titulo, secoes, conteudo e subsecoes. Recarregue a página ou clique Recarregar JSON. A numeração e o índice são gerados automaticamente. O conteúdo antigo usa formatação Markdown simples, renderizada sem marcadores na interface. Referências visuais originais permanecem no JSON, mas não são exibidas. Não há editor, importação nem armazenamento local.

Apenas Planos possui documentação no pacote de origem; as demais telas podem ser acrescentadas ao mesmo JSON. Nenhuma regra comercial foi atualizada.
