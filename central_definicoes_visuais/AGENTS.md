# Definições Visuais — instruções locais

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

Leia [../AGENTS.md](../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Segunda etapa visual. Manter contratos, elementos, propriedades e estados por ID coerentes com padrão textual aprovado. Regenerar fichas com gerar.py quando aplicável; rascunho não é aprovação. Preservar motor independente.

Registrar evidências e pendências em `../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

O conteúdo de telas, jornadas, categorias e situações deve evoluir nos JSONs descritos no README local; preserve o motor genérico e atualize derivados pelo procedimento documentado.
