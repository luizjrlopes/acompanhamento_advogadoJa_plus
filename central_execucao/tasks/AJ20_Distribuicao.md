# AJ-20 — Distribuição interna

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/escritorio/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/advogado/atendimentos/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/components/RequestList.tsx`
- `aplicacoes/nextjs/backend/src/controller/comercial/extended.js`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Manual padrão, especialidade, disponibilidade e rodízio; selecionar apenas elegíveis do escritório.
2. Sem candidato direcionar fila responsável e notificar.
3. Atribuição/reatribuição atômica por solicitação, cursor rodízio persistido; histórico e visibilidade mínima por papel.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: distribution_saved, office_distribuicao_interna, office_overview_distribution. Estados e caminhos em `referencias/AJ-20.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-20.json` contém os registros integrais das decisões Q076, Q077 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-20-T01: Cada estratégia com elegíveis e nenhum elegível.
- [ ] AJ-20-T02: duas atribuições concorrentes.
- [ ] AJ-20-T03: membro removido perde acesso.
- [ ] AJ-20-T04: contatos não vazam.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-20.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-08. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-20.json`.
