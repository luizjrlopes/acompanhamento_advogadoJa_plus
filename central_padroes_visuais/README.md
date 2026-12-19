# Padrões Visuais — AdvogadoJá Plus

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

## Responsabilidade vigente
Primeira etapa visual. Manter data.json único, navegador somente leitura, todas as telas como seções com subseções colapsáveis e numeração automática sem símbolos Markdown. Consolidar padrões compartilhados e referenciar por tela. Preencher antecipadamente com fontes existentes; distinguir aprovado, identificado e pendente. Documentar identificação, herança, main, textos, particularidades, responsividade, estados e aceite. Não inventar especificações.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso. Acompanhar em `../central_execucao/JORNADAS.json`.

## Conteúdo dirigido por JSON
`data.json` é a fonte textual: `padroes_compartilhados` e `telas` aceitam seções e subseções recursivas com `title`, `content` e `children` (ou os nomes equivalentes previstos pelo motor). IDs estáveis referenciam padrões; a navegação, numeração e contagens são geradas a partir dos dados. Uma tela é adicionada atualizando o JSON; não é necessário alterar o motor. Identificação na referência e aprovação são situações distintas.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Central de Padrões Visuais — somente leitura

Abra a pasta pelo Live Server (VS Code) ou execute `python -m http.server 8000` nesta pasta e acesse http://localhost:8000. O navegador bloqueia fetch de JSON em muitos acessos file://.

Edite exclusivamente data.json. Acrescente objetos em telas, usando id, title, sections; cada seção aceita title, content e children recursivos. Também são aceitos titulo, secoes, conteudo e subsecoes. Recarregue a página ou clique Recarregar JSON. A numeração e o índice são gerados automaticamente. O conteúdo antigo usa formatação Markdown simples, renderizada sem marcadores na interface. Referências visuais originais permanecem no JSON, mas não são exibidas. Não há editor, importação nem armazenamento local.

Apenas Planos possui documentação no pacote de origem; as demais telas podem ser acrescentadas ao mesmo JSON. Nenhuma regra comercial foi atualizada.
