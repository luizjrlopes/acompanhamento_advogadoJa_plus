# Integração V9 — protótipo e data

Base: acompanhamento_advogadoJa_plus-main.zip. 115 páginas canônicas atualizadas a partir do V9 UX/UI Leaflet (113 do refinamento e duas adicionais de mapa). As demais páginas e dados foram mantidos. Inclui shared/renderer porque o protótipo depende dessa pasta irmã.

- prototipo/index.html: entrada nativa preservada, com renderizador compartilhado atualizado para consumir locationMap.
- prototipo/dist/Visualizador_Autocontido.html: visualizador V9 já entregue, uma versão visual.
- prototipo/dist/Visualizador_Nativo.html: exportação nativa regenerada; não é alternativa estética do V9, mas exportação do motor nativo.
- O exportador nativo passa a gerar Visualizador_Nativo.html para não sobrescrever o V9.
- Mapas dependem de internet, coordenadas demonstrativas.
- Projeções de Controle e Central de Definições não regeneradas; podem divergir dos JSON canônicos. Não substituir aplicações.
- Validação estrutural e sintaxe do renderizador aprovadas; teste em navegador pendente. Ajustes específicos do visualizador V9 não foram todos migrados ao motor nativo.
- Aviso preexistente de hash asset_00.svg.
