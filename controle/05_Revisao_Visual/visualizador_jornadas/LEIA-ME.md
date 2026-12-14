# Visualizador integrado de jornadas

Acesse `controle/index.html` → 05 · Índice de revisão visual → Visualizador de jornadas. O menu central é o único menu lateral. O `index.html` desta pasta também pode ser aberto separadamente, com seletor de jornada.

- `index.html`: estrutura e controles.
- `style.css`: apresentação e orientação das sequências.
- `app.js`: seleção, carregamento por jornada, validação de importações e exportação.
- `telas.js`: renderização das prévias e dimensões do viewport.
- `data/index.json`: índice das jornadas.
- `data/J01.json` a `data/J11.json` e `data/H01.json`: conteúdo completo individual (schema `advogadoja.jornadas.visual`, versão 1).

Mobile 390 px: horizontal. Tablet 720 px, Desktop 1024/1280 px: vertical. As prévias originais são preservadas e carregadas ao expandir os roteiros. A largura de desktop é real; se necessário, use a rolagem horizontal do roteiro ou recolha o menu central.

Importações substituem as jornadas de mesmo ID após confirmação, em memória. Para persistir no projeto, exporte cada jornada modificada e substitua o JSON correspondente em `data/` pelo arquivo exportado (renomeie para Jxx.json ou H01.json). Em seguida, execute `python gerar_offline.py` na raiz de controle. A exportação completa e o HTML autocontido podem ser utilizados como backups. Não há escrita automática no sistema de arquivos pelo navegador.

O catálogo individual por perfil permanece disponível no menu central. O antigo item Todas as telas e a árvore duplicada de jornadas foram substituídos. Nenhuma regra de negócio, contrato ou captura foi redesenhada. Fonte das sequências: AdvogadoJa_11_Jornadas_Mobile_Horizontal_Desktop_Vertical.html.

Validação: sintaxe JavaScript, correspondência exata dos dados com o HTML de origem, integridade do ZIP e renderização isolada da J01 com troca para Desktop. Teste de integração completo não concluído (localhost bloqueado e teste incorporado excedeu o tempo); importação/exportação e abertura direta local precisam ser homologadas.
