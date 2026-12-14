# AJ-28 — Fidelidade visual, cobertura e documentação

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/**`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Usar matriz tela/estado e jornadas por ID; conferir controles, textos, modal, menu/header, foco, erros, vazio e carregamento, responsividade nas larguras da referência.
2. Capturar comparação mesma viewport/estado/dados; preservar assets/Plus e baseline, registrar divergência sem aprovar automaticamente.
3. Conciliar fontes de jornada 27/108 vs 29/110 pela governança, justificar exclusões IA futura e chamados.
4. Não criar rota por estado nem executar HTML como aplicação.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar ambas as APIs e consumidores juntos.

## Referência visual e rastreabilidade
IDs: ia_credits, ia_empty, ia_history, ia_home, ia_limit, ia_read_1, ia_read_2, ia_results, ia_saved. Estados e caminhos em `referencias/AJ-28.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-28.json` contém os registros integrais das decisões Q097 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 têm adendo de topologia em API_DUPLA.md; não restaurar arquitetura antiga. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-28-T01: Cobertura rastreável dos 130 IDs/332 estados e jornadas aplicáveis.
- [ ] AJ-28-T02: evidência visual e acessibilidade.
- [ ] AJ-28-T03: nenhum desvio sem registro.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-28.md`. Faça commit pequeno; não marcar concluído se faltar código.
