# Projeto 16 — Implementação funcional pós-normalização visual

## Base e escopo
Base: último `projeto_16.zip` enviado pelo responsável, contendo `AUDITORIA_VISUAL.md` da normalização do Codex. Mantidos os 130 IDs de páginas, 344 estados, 108 roteiros, seis componentes e um macro layout. A edição não altera os arquivos CSS, o macro layout ou os assets. A especificação `docs/13_Interacoes_Navegacao_Estado_Compartilhado.md` foi utilizada como referência.

## Funcionamento
- `motor_tela.js` resolve a intenção declarada em `properties.action` e possui responsabilidade exclusiva sobre abertura/fechamento local do drawer. O visualizador recebe `onIntent` e coordena mudanças compartilhadas/navegação. Removida a captura genérica de cliques. Escape fecha o menu; o foco retorna ao botão de abertura. Controles nativos e seções mantêm o fluxo próprio.
- `componentes/header.json` e `componentes/menu_drawer.json` declaram intenções. Foram acrescentadas 56 referências ao drawer compartilhado em estruturas que exibiam o botão sem o respectivo componente; não foram duplicadas definições de menu. Elementos decorativos absolutos vazios não interceptam cliques.
- O visualizador mantém uma sessão em memória, com perfil inicial, perfis habilitados, perfil de origem/área, OAB, disponibilidade, plano Estudante, vínculo de escritório, coleção de notificações e entidades de demonstração. `states[].conditions` usa a expressão já suportada `{"ref":"context.<chave>","in":[...]}` para requisitos de sessão. As condições de login de origem permanecem separadas. A seleção explícita de cenário prepara requisitos; a navegação interna não eleva permissões automaticamente.
- Seletores compartilhados ficam em **Estados e cenários**. Restaurar tela não apaga a sessão; reiniciar sessão simulada é uma ação explícita. A primeira área preparada define o perfil inicial simulado; ativar a outra não apaga o primeiro. Os grupos do menu existentes são exibidos conforme perfis habilitados e condições. A OAB pendente impede disponibilidade online.
- O contador deriva da coleção de notificações. A central diferencia lista vazia de lista lida e oferece filtro de não lidas. Os itens AJ-1038 e AJ-1032 conduzem à lista de solicitações com a entidade correspondente em foco; a orientação de conta conduz às configurações do perfil. Não se inventou uma ficha detalhada para esses IDs: as fichas canônicas disponíveis representam outros exemplos. As ações não disparam serviços externos.
- A disponibilidade da Home, do drawer e da tela Disponibilidade compartilha o mesmo estado. A variante offline usa a cor e a posição do indicador correspondentes ao estado; os estilos online originais foram mantidos.
- O perfil público e o detalhe de solicitação que apresentam Dra. Ana Souza usam uma entidade fictícia de demonstração em comum (`demo_ana_souza`), sem associá-la a IDs reais de outros exemplos. Trata-se de inferência de cenário, não regra de produção.

## Execução e validação
```
python testes/validar.py
python docs/gerar_contrato.py --schema
python exportar.py
python docs/gerar_contrato.py --check --schema
python testes/interacoes.py
python testes/matriz_interacoes.py
```
Os dois últimos scripts requerem Playwright Python e Chromium (usar variável `CHROMIUM` se necessário). A matriz usa eventos de clique DOM em navegador em todos os estados, não apenas inspeção estática; `interacoes.py` complementa com cliques reais e Escape. O HTML autocontido foi carregado por `set_content` em Chromium. O ambiente bloqueou navegação `file://` e acesso a `http://127.0.0.1`; o teste modular via servidor local deve ser repetido no ambiente de desenvolvimento (`python -m http.server 8000`, `python testes/interacoes.py http://127.0.0.1:8000/index.html`).

A cobertura efetivamente executada está em `testes/matriz_interacoes.json`. As verificações são de interação e estrutura, não homologação visual pixel a pixel em todas as resoluções. Não se afirma que todos os eventos de negócio ou todos os efeitos de entidades de capturas independentes estejam implementados; condições sem associação semântica segura permanecem independentes. A navegação determinística pelo menu não eleva acesso; as ações de serviço com resultados ambíguos continuam simuladas. As escolhas de disponibilidade, plano e escritório usam os cenários de origem, sem validar OAB, pagamento ou vínculo de verdade.
