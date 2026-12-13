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
O módulo 05 (Todas as telas) contém 130 telas e 344 estados do Protótipo vigente no momento da atualização. São prévias HTML independentes, armazenadas no `05_Revisao_Visual/data.json`. A exportação individual incorpora o CSS e o código de revisão local, sem acessar arquivos do Protótipo. As larguras são reais; as quatro faixas responsivas derivam das regras atuais da referência. O catálogo permite abrir menus, seções e navegar por destinos explícitos; não compartilha a sessão simulada do Protótipo. Os demais módulos possuem definições independentes conciliadas com o mesmo inventário visual.

O relatório `VALIDACAO_REVISAO_VISUAL.json` registra as capturas de referência usadas na geração. A geração offline do Controle continua sendo feita com `python gerar_offline.py`.

## Organização das três implementações
A Central de decisões possui uma base comum (produto, identidade visual, estados e permissões) e três macroseções técnicas: HTML/JSON/JS, React/Node/MongoDB e Flutter/Firebase. Um registro aprovado conserva seu ID e pode ter mais de um escopo. As futuras implementações não precisam reproduzir os motores ou o formato físico do protótipo HTML. Consulte `ARQUITETURA_TRES_PROTOTIPOS.md`.

## Documentação conciliada
- Componentes: seis componentes e um macro layout; consumidores diretos e transitivos atualizados.
- Definições: 130 telas, 344 estados, 15 blocos e 29 jornadas documentais (incluem acesso e recuperação do Cliente).
- Central: 65 registros aprovados, separados por escopo.
- Questionário: 97 questões, 57 cobertas por aprovações e 40 pendentes. Próxima questão: Q039. Q038 e Q040 conciliadas por decisões já aprovadas. Q094–Q097 permanecem abertas quanto a detalhes técnicos.
- A base oficial não depende de respostas locais. Registro aprovado permanece somente leitura.
- O módulo 05 permanece exatamente como na atualização visual anterior.

Ver `ATUALIZACAO_DOCUMENTAL.md` e `VALIDACAO_DOCUMENTAL.json` para o escopo da atualização e testes.

## Governança e evolução
A Central de evolução registra mudanças efetivamente realizadas, validações e pendências por ambiente. Use os procedimentos de `../governanca/README.md`. A Central de decisões continua sendo a autoridade de aprovação; o módulo 06 é a linha do tempo única das mudanças.
