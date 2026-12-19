# Controle — AdvogadoJá Plus

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

## Responsabilidade vigente
Atualizar decisões aprovadas, jornadas, estados e todas as ocorrências dos IDs; regenerar offline com gerar_offline.py e verificar sincronizar_documentacao.py --check quando compatível. Preservar motor independente. Registrar lacunas reais e suspender desenvolvimento se regra de negócio indefinida.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso. Acompanhar em `../central_execucao/JORNADAS.json`.

## Conteúdo dirigido por JSON
O catálogo visual usa `05_Revisao_Visual/data.json` (`index-data.__catalog`) para áreas, componentes, telas e estados. O menu de jornadas usa `05_Revisao_Visual/visualizador_jornadas/data/index.json`; cada item aponta para `data/<ID>.json`, e `ferramentas` relaciona os documentos adicionais visíveis no catálogo. Ao atualizar esses dados e suas referências, execute `python controle/gerar_offline.py` na raiz para incluir os arquivos de jornadas na cópia offline. `sincronizar_documentacao.py --check` compara os IDs das jornadas com o índice, sem lista fixa no código. Quando uma pergunta tem uma única decisão vinculada com `questionJourneys`, o sincronizador valida esses IDs e usa as jornadas e a nota da decisão. Isso preserva associações aprovadas durante a transição dos roteiros. Regras, decisões e capturas precisam ser conciliadas nas fontes responsáveis; o gerador não cria aprovações.

## Cópia offline compactada

Para abrir pelo gerenciador de arquivos, mantenha a pasta do Controle completa e abra `index.html` em um navegador com suporte a `DecompressionStream` para gzip. O carregador lê `shared/offline.js` uma vez e descompacta cada entrada solicitada. A árvore central usa os dados dos seis módulos. O visualizador lê as jornadas ao selecioná-las e reutiliza as que já abriu. Uma exportação completa solicita todas as jornadas. Por HTTP, o carregador acessa as fontes diretamente.

Na raiz, execute `python controle/gerar_offline.py` após editar as fontes. O gerador compacta cada texto UTF-8 separadamente, confere o inventário dos módulos e jornadas e compara o conteúdo descompactado com as fontes antes de substituir o pacote. Verifique a sincronização com `python controle/sincronizar_documentacao.py --check`.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# AdvogadoJá Plus — Controle modular

Abra `index.html` na raiz após extrair todo o ZIP. O menu lateral central apresenta os seis módulos, suas categorias e subitens. O segundo contém somente as definições por bloco.

Cada pasta possui `index.html` (estrutura), `style.css` (visual), `app.js` (comportamento) e `data.json` (dados). Os arquivos compartilhados ficam em `shared/`. Os documentos são fontes da interface de controle; as telas de aplicação continuam isoladas nas prévias.

## Edição
- Edite os arquivos de origem, não `shared/offline.js`.
- Para visualizar imediatamente as alterações nos JSONs e fontes, execute `python -m http.server 8000` nesta pasta e abra `http://localhost:8000`.
- Para atualizar o modo por duplo clique (`file://`), execute `python gerar_offline.py` após alterações. O navegador não permite fetch de JSON local em muitos ambientes. A cópia gerada contorna isso.
- O menu central utiliza adaptadores de navegação internos dos módulos, ocultos no índice. Abertura avulsa de cada módulo mostra sua própria árvore.
- A base oficial não depende de respostas locais; esta atualização não incorpora respostas do navegador.

As regras aprovadas estão na Central de decisões; telas e prévias não foram alteradas nesta atualização.

## Revisão visual sincronizada
O módulo 05 (Todas as telas) contém 130 telas e 332 estados do Protótipo vigente no momento da atualização. São prévias HTML independentes, armazenadas no `05_Revisao_Visual/data.json`. A exportação individual incorpora o CSS e o código de revisão local, sem acessar arquivos do Protótipo. As larguras são reais; as quatro faixas responsivas derivam das regras atuais da referência. O catálogo permite abrir menus, seções e navegar por destinos explícitos; não compartilha a sessão simulada do Protótipo. Os demais módulos possuem definições independentes conciliadas com o mesmo inventário visual. Meus Chamados e Detalhe do Chamado são históricos, fora dos roteiros ativos.

O relatório `VALIDACAO_REVISAO_VISUAL.json` registra as capturas de referência usadas na geração. A geração offline do Controle continua sendo feita com `python gerar_offline.py`.

## Organização das três implementações
A Central de decisões possui uma base comum (produto, identidade visual, estados e permissões) e três macroseções técnicas: HTML/JSON/JS, React/Node/MongoDB e Flutter/Firebase. Um registro aprovado conserva seu ID e pode ter mais de um escopo. As futuras implementações não precisam reproduzir os motores ou o formato físico do protótipo HTML. Consulte `ARQUITETURA_TRES_PROTOTIPOS.md`.

## Documentação conciliada
- Componentes: sete componentes e um macro layout; consumidores diretos e transitivos atualizados.
- Definições: 130 telas, 332 estados, 15 blocos e 11 jornadas oficiais + H01 transversal.
- Central: 107 registros aprovados, separados por escopo.
- Questionário: 97 questões respondidas; oito aprovações provisórias. Detalhes pendentes são discriminados por questão e na Central de Evolução. Q094–Q097 aprovadas quanto à estratégia; ferramentas e parâmetros técnicos ainda pendentes.
- A base oficial não depende de respostas locais. Registro aprovado permanece somente leitura.
- O módulo 05 preserva as capturas anteriores e indica referências legadas ou pendentes de adequação.

Ver `ATUALIZACAO_DOCUMENTAL.md` e `VALIDACAO_DOCUMENTAL.json` para o escopo da atualização e testes.

## Governança e evolução
A Central de evolução registra mudanças efetivamente realizadas, validações e pendências por ambiente. No projeto completo, use os procedimentos de `../governanca/README.md`. Para este Controle independente, execute `python sincronizar_documentacao.py` após curadoria e `python sincronizar_documentacao.py --check` para verificar projeções e cópia offline. A Central de decisões continua sendo a autoridade de aprovação; o módulo 06 é a linha do tempo única das mudanças.

## Jornadas oficiais
J01–J11 são a organização principal. Os roteiros são cenários independentes; o catálogo por bloco permanece disponível. H01 é homologação transversal. A correspondência histórica está em `study.journeyOrganization.mapping`. A migração não comprova transições reais.
