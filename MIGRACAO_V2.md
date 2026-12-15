# Migração da V2 · 15 de dezembro de 2026

Abra `controle/index.html` e `prototipo/dist/Visualizador_Autocontido.html` diretamente no Chrome atualizado. Para acessar todas as centrais, sirva a raiz com `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/. A pasta foi recebida sem .git. Não há publicação externa.

## Fontes e distribuições

- Edite o catálogo em `data/dados/catalogo_telas.json`, as telas em `data/telas`, os componentes em `data/componentes` e as jornadas em `data/dados/jornadas.json`. O renderizador fica em `shared/renderer`. As imagens originais permanecem em `prototipo/assets`.
- Os dados locais de cada central ficam em `data/<ambiente>`. O mapeamento anterior está em `data/index.json`. As fichas guardam metadados. A prévia e a ficha completa para download recebem o contrato em memória. Capturas e evidências datadas descrevem a versão em que foram coletadas.
- Na raiz execute `python -B data/gerar_compatibilidade.py`. O comando atualiza assets incorporados, contrato, HTML autocontido, questionário, catálogo e offline. Para conferir sem gerar, use `python -B data/validar.py`.
- O build `node publicacao/gerar.cjs` usa o Git quando disponível. Na cópia sem Git, revise `publicacao/arquivos-v2.json` quando adicionar ou remover arquivos públicos. Informe um diretório de saída novo. Não publique a raiz.
- O manifesto da governança anterior não foi recalculado. O diagnóstico legado pode apontar os caminhos antigos e a ausência de `central_padroes_visuais/validar.py`. Use o verificador da V2 para as fontes atuais.

## Conferência com a V1

A V1 de referência é adbc71d. As aplicações foram preservadas. O catálogo contém 130 telas, 332 estados, 7 componentes e 17 imagens. A divergência de hash original de asset_00.svg já existia na V1. As 97 perguntas e as 108 decisões continuam no Controle.

Dos 108 roteiros nos 27 grupos anteriores do Protótipo, 105 têm origem identificada nos roteiros oficiais. C12.05, C12.10 e A14.05 pertenciam ao acompanhamento interno de chamados dispensado pela DEC-SUP-001. As duas telas históricas permanecem consultáveis no Controle. O Estúdio e a execução acompanham 128 telas ativas. A rastreabilidade por origem não comprova equivalência de cada interação.

J01 segue para revisão sem aceites. J03 e J05 apresentam os documentos específicos do perfil. O simulador registra conta fictícia, versão de demonstração e horário por documento na sessão. Não há persistência real. Os dois roteiros de leitura de cliente foram transferidos e dois de advogado foram acrescentados. O total é de 130 roteiros e 393 passos em J01–J11 e H01. O suporte simula o protocolo e a resposta por e-mail.

## Evidências e limites

Chrome no Windows, sem rede para os arquivos locais. Foram conferidos os seis módulos, pesquisa e troca de jornada, revisão de Login, HTML autocontido, JSON de todas as jornadas e reimportação. O teste `python -B data/testar_fluxos.py` usa Playwright Python e Chrome para verificar cadastro, aceites separados, bloqueio com aceite pendente e suporte dos dois perfis. A montagem estática foi testada por HTTP local nas centrais de Definições, Padrões, Execução, Controle e Protótipo. Login foi aberto a 390, 768 e 1280 px.

Não houve revisão visual individual dos 332 estados, homologação, envio de e-mail, integração real ou alteração nas aplicações. Minutas e protocolos são demonstrativos. O aviso inicial de tratamento dos dados no cadastro continua pendente de definição.
