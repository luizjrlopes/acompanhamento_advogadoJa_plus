# Padrões Visuais — instruções locais

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

Leia [../AGENTS.md](../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Primeira etapa visual. Manter data.json único, navegador somente leitura, todas as telas como seções com subseções colapsáveis e numeração automática sem símbolos Markdown. Consolidar padrões compartilhados e referenciar por tela. Preencher antecipadamente com fontes existentes; distinguir aprovado, identificado e pendente. Documentar identificação, herança, main, textos, particularidades, responsividade, estados e aceite. Não inventar especificações.

Registrar evidências e pendências em `../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

O conteúdo de telas, jornadas, categorias e situações deve evoluir nos JSONs descritos no README local; preserve o motor genérico e atualize derivados pelo procedimento documentado.


## Vigencia V9
Consultar `data/controle/03_Central_de_Decisoes/data.json` (DEC-V9-01 a 15) e `aplicacoes/docs/DEFINICOES_V9_APROVADAS.md`. As deliberações expressas prevalecem sobre instruções anteriores conflitantes; não inferir implementação ou aprovação visual. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso.
