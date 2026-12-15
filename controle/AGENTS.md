# Controle — instruções locais

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

Leia [../AGENTS.md](../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Atualizar decisões aprovadas, jornadas, estados e todas as ocorrências dos IDs; regenerar offline com gerar_offline.py e verificar sincronizar_documentacao.py --check quando compatível. Preservar motor independente. Registrar lacunas reais e suspender desenvolvimento se regra de negócio indefinida.

Registrar evidências e pendências em `../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

O conteúdo de telas, jornadas, categorias e situações deve evoluir nos JSONs descritos no README local; preserve o motor genérico e atualize derivados pelo procedimento documentado.

Preservar associações explícitas de jornadas de uma decisão em `questionJourneys` ao regenerar o questionário. Consulte o README local.

Ao alterar o pacote offline, validar a abertura local, a árvore de jornadas, a exportação e a leitura HTTP. Usar a verificação de inventário e conteúdo de `gerar_offline.py`.
