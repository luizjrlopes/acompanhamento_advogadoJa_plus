# Central de Execução — instruções locais

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

Leia [../AGENTS.md](../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Acompanhar J01–J11 e H01, telas únicas, evidências e pendências em JORNADAS.json. Preservar FILA.json e tarefas AJ como detalhamento, sem impor ordem antiga. Conclusão da fase Mock não exige backend real nem Flutter; não declarar teste ou aprovação fictícios. Suspender desenvolvimento em caso de regra de negócio indefinida.

Registrar evidências e pendências em `JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

O conteúdo de telas, jornadas, categorias e situações deve evoluir nos JSONs descritos no README local; preserve o motor genérico e atualize derivados pelo procedimento documentado.
