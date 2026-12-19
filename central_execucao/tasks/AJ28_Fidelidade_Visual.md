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
3. Usar J01–J11 e H01 vigentes; comparar componentes compartilhados antes das telas e deliberar diferenças HTML/JSON e Next.js.
4. Não criar rota por estado nem executar HTML como aplicação.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: ia_credits, ia_empty, ia_history, ia_home, ia_limit, ia_read_1, ia_read_2, ia_results, ia_saved. Estados e caminhos em `referencias/AJ-28.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-28.json` contém os registros integrais das decisões Q097 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-28-T01: Cobertura rastreável dos 130 IDs/332 estados e jornadas aplicáveis.
- [ ] AJ-28-T02: evidência visual e acessibilidade.
- [ ] AJ-28-T03: nenhum desvio sem registro.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-28.md`. Faça commit pequeno; não marcar concluído se faltar código.


## Diretrizes vigentes V9
DEC-V9-12/13/14: preservar design aprovado e organização reutilizável; variantes por finalidade; menu original obrigatório. Não substituir telas antes da comparação.


**Decisões V9 vinculadas:** DEC-V9-01, DEC-V9-12, DEC-V9-13, DEC-V9-14. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-28.json`.
