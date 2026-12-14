# Aplicações — instruções locais

Leia [../AGENTS.md](../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Preservar CONTRATO_MOCK.md, docs/API_DUPLA.md, matriz COMP e fronteiras. Frontend usa API Mock direta exclusivamente nesta fase; backend por configuração explícita somente em fase futura. Sem proxy/fallback, fixtures operacionais no cliente ou dados administrativos expostos.

Registrar evidências e pendências em `../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

Execução e deploy são independentes; o frontend usa somente Mock, que admite homologação remota HTTPS isolada. Backend e Flutter permanecem suspensos. Não publicar a raiz do repositório.
