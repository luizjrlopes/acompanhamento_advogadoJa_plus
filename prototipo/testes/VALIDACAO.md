# Apresentação da V2

A execução de `apresentacao.py` no Chrome cobriu o servidor local e o HTML autocontido. As 11 jornadas tiveram 49 posições nos roteiros de abertura e 10 transições para a jornada seguinte. A comparação de todos os 127 roteiros contemplou 342 posições, avanço, retorno, grupos, tela e estado. As 364 ocorrências originais continuam na fonte.

Foram exercitados os estados de Login a 390, 768 e 1366 px, a retomada após ação no aplicativo simulado e a passagem pelas prévias de aceite sem gerar registros. Os testes `interacoes.py` e `data/testar_fluxos.py` verificaram a simulação. A evidência é de navegação e não implica homologação visual ou integração real.

# Verificação da entrega

- JSON recomposto a partir dos arquivos modulares comparado com o modelo integral da edição v1.2: igualdade confirmada na edição v1.0; v1.1 acrescenta somente os três blocos de classificação descritos abaixo. `motor_tela.js` e CSS de prévia preservados; a casca externa foi substituída.
- Sintaxe dos dois motores validada com `node --check`.
- Validação estrutural com `python testes/validar.py`: passou na v1.1 sem avisos. Os três blocos `classification` foram inferidos a partir do padrão da tela `client_onboarding_location` e da participação na jornada C01, confirmada em `dados/jornadas.json`. Agora a presença e o formato de `classification` são obrigatórios em todas as páginas.
- Teste do conteúdo HTML gerado na edição v1.0 no Chromium/Playwright: renderização das 24 telas, expansão/recolhimento no cadastro pessoal (4 seções), cadastro profissional (6 seções), largura real 1280 px, retorno a 390 px, modal técnico, seleção de roteiro A03 e avanço, condições da Home Advogado e viewport móvel de 390 px. Nenhum erro JavaScript observado. Conferência visual de Login e Cadastro profissional.
- A navegação direta por `file://` foi bloqueada pela política do navegador de teste (`ERR_BLOCKED_BY_ADMINISTRATOR`); o teste executou o conteúdo autocontido via `page.set_content`. A execução da variante modular por Live Server não foi testada nesse ambiente. Recomenda-se verificar ambas após extrair o ZIP.
- As operações são simulações e as decisões ainda não aplicadas ao contrato das Homes não foram implementadas neste pacote.

- V1.1: distribuição autocontida regenerada e comparada ao conjunto de JSONs modulares. Motores, CSS, assets, demais páginas e roteiros preservados. Não foi repetida a homologação no navegador nesta revisão exclusivamente de metadados.


## Auditoria visual Projeto 16 — 11/12/2026

- `python testes/validar.py`: passou — 130 telas, 108 roteiros, 6 componentes e 17 assets.
- `python docs/gerar_contrato.py`: passou; gerado `dist/contrato_aplicacao.json` com 130 páginas.
- `python docs/gerar_contrato.py --check --schema`: passou; contrato equivalente às fontes e schema válido.
- `node --check motores/motor_tela.js` e `node --check motores/motor_visualizador.js`: passaram.
- `python exportar.py`: passou; `dist/Visualizador_Autocontido.html` regenerado (6.250.837 bytes).
- A matriz em `AUDITORIA_VISUAL.md` lista 344 linhas; 35 combinações com marca visual (`V`/`C`). Das 106 telas adicionadas, 19 combinações têm observação registrada. Isso não é homologação integral.
- CUA abriu `ia_home` em 390 px e confirmou header, botão de notificações, título, campos e ações pela árvore acessível. A captura do sino falhou; aparência do ícone permanece sem validação visual final.
- Barra inferior e ferramentas externas continuaram no visualizador. Interações e seções colapsáveis não foram percorridas exaustivamente.
- Permanecem lacunas/decisões de conteúdo legal, composição desktop/tablet, dados de prévia, rolagem aninhada e as combinações não marcadas na matriz.

## Minutas de Termos de Uso e Política de Privacidade

- O validador estrutural passou com 130 telas, 108 roteiros, 7 componentes e 17 assets. A checagem do schema e a equivalência com o contrato gerado também passaram. O HTML autocontido foi regenerado.
- No HTML autocontido via Live Server, foram abertos os dois documentos do cadastro para cada perfil em 390 px. O título, os trechos por perfil e o retorno à seleção foram conferidos.
- Nas configurações de Cliente e Advogado, os dois botões abriram os documentos internos do perfil correspondente. O retorno também foi acionado.
- Em 320 px, os Termos de Uso do Cliente no cadastro permitiram rolagem vertical e o conteúdo coube na largura útil. As demais combinações de estado e largura não foram verificadas nesta revisão.

## V2 · cenários por jornada

- `cenarios.py` verifica exemplos de J01 a J11 no Chrome, incluindo os dois perfis da J01 e da J11, revisão, campos editáveis, ausência de anexos e aceites automáticos, equipe do escritório e pesquisa salva. A troca de modo recupera o valor digitado na mesma tela.
- `apresentacao.py` percorreu 127 roteiros e 342 posições no HTML autocontido. As verificações de estados e tela compartilhada passaram em 390, 768 e 1366 px.
- A cobertura é por amostragem dos campos de cada jornada. Não inclui a integração das aplicações ou a validação de documentos reais.

## V2 · estados por jornada e perfil

- `apresentacao.py` conferiu a seleção do estado em 342 posições de 127 roteiros oficiais, com verificações de navegação em 390, 768 e 1366 px.
- `cenarios.py` conferiu os controles visíveis, a separação dos planos e documentos, a disponibilidade profissional, os vínculos do escritório e a troca de perfil na Área Estudante.
- `interacoes.py` verificou o menu, as mudanças de disponibilidade, a continuidade do plano e as notificações. `data/testar_fluxos.py` conferiu cadastro, aceites e suporte. A validação é local e exclusiva do protótipo.
