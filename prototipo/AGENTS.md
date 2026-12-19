# Protótipo — instruções locais

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

Leia [../AGENTS.md](../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Editar fontes modulares HTML/JSON/JS, preservar oito blocos, IDs, componentes e motores independentes. Executar python testes/validar.py e python exportar.py quando aplicável; não editar só dist/Visualizador_Autocontido.html. Atualizar index.html se HTML publicado mudar. Validar navegação, estados e responsividade; propagar alterações a todas as jornadas consumidoras.

Registrar evidências e pendências em `../data/central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

A navegação de apresentação deriva de `data/dados/jornadas.json`. Mantenha as repetições originais para a simulação. Confira os controles no modo modular e no HTML autocontido com `prototipo/testes/apresentacao.py`.


## Vigencia V9
Consultar `data/controle/03_Central_de_Decisoes/data.json` (DEC-V9-01 a 15) e `aplicacoes/docs/DEFINICOES_V9_APROVADAS.md`. As deliberações expressas prevalecem sobre instruções anteriores conflitantes; não inferir implementação ou aprovação visual. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso.
