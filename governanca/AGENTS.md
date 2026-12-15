# Governança técnica preservada — instruções locais

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

Leia [../AGENTS.md](../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Preservar scripts, manifesto e histórico como diagnóstico legado. Sem fluxo administrativo obrigatório, instalação de hooks, gravação automática ou declaração de hashes conciliados. Não excluir ferramentas sem autorização.

Registrar evidências e pendências em `../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

O Controle mantém o verificador da cópia compactada em `controle/gerar_offline.py`. Reutilize essa verificação no diagnóstico de consistência.
