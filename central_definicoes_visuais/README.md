# Definições Visuais — AdvogadoJá Plus

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

## Responsabilidade vigente
Segunda etapa visual. Manter contratos, elementos, propriedades e estados por ID coerentes com padrão textual aprovado. Regenerar fichas com gerar.py quando aplicável; rascunho não é aprovação. Preservar motor independente.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso. Acompanhar em `../central_execucao/JORNADAS.json`.

## Catálogo e prévia dirigidos por JSON
`data/index.json` contém `telas` (cada item possui `id`, `nome` e `area`) e `areas` (ID para rótulo). Cadastre a ficha `data/<id>.json`, preservando `id` e os oito blocos em `tela`, e inclua-a no índice. `data/padroes_compartilhados.json` conserva a documentação estruturada das referências; `data/compartilhados.json` contém o schema, layouts e componentes usados pelo motor de prévia. Execute `python central_definicoes_visuais/gerar.py` na raiz para reconstruir `data/preview.json` a partir das fichas selecionadas; o comando valida IDs, preserva fichas e utiliza layouts e componentes de `data/compartilhados.json`, e resolve assets do catálogo modular na construção. A central não carrega o motor do Protótipo em execução. Uma ficha nova depende de componentes existentes em `data/compartilhados.json` e de referências válidas; modificações de componentes compartilhados exigem conciliação explícita. A consolidação identificada não é homologação visual.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Central de definições visuais

Central independente de consulta das 11 telas iniciais de abertura, entrada, cadastro e recuperação, selecionadas por ID no catálogo existente. A inclusão no catálogo de consulta não define permissões de acesso: algumas telas também participam de jornadas autenticadas.

Execute `python central_definicoes_visuais/gerar.py` na raiz para gerar `data/index.json` e uma ficha por tela a partir dos JSONs modulares e metadados existentes. A central possui HTML, CSS e JavaScript próprios e lê somente as fichas geradas em execução; use um servidor local e abra `central_definicoes_visuais/index.html`.

As fichas são projeções técnicas, não uma nova fonte de verdade ou aprovação. Consulte a Central de decisões para regras aprovadas, o Questionário para pendências e a Central de Padrões Visuais para revisão e aprovação. A fonte responsável continua em `prototipo/`; preserve IDs, componentes, contrato e motores independentes. A situação de implementação e a aprovação visual não são inferidas dos metadados.

A ficha incorpora o hash da tela de origem, mas não garante atualização dos metadados ou componentes compartilhados. Regere após alterações e siga a sincronização de governança. A central oferece árvore, inspeção por elemento, estados, larguras e consulta ou download do contrato. A prévia é de inspeção, sem navegação funcional. O JSON pode ser alterado temporariamente na sessão, aplicado à prévia, restaurado, importado ou exportado como rascunho; nada é gravado na fonte oficial. Ao gerar, uma cópia do renderizador e dos estilos é materializada localmente na pasta da central; em execução ela não carrega o motor nem arquivos do Protótipo. A cópia gerada deve ser atualizada quando suas fontes mudarem. A comparação oficial e a aprovação visual permanecem na Central de Padrões Visuais.
