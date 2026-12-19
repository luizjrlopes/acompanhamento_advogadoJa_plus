# AJ-27 — Paridade de APIs e segurança transversal

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/services/api.tsx`
- `aplicacoes/nextjs/frontend/src/app/services/gateways.ts`
- `aplicacoes/nextjs/frontend/src/app/auth/**`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/nextjs/backend/src/middlewares/authenticate.js`
- `aplicacoes/nextjs/backend/src/controller/**`
- `aplicacoes/nextjs/backend/src/model/**`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/src/domain.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Matriz HTTP final por operação, mesmo schema/status/erros/efeitos nas duas APIs; harness parametrizado por URL com seeds fictícias isoladas.
2. Testar autenticação, titularidade, papéis, CORS/CSRF, cookies, limites, validação, concorrência, idempotência e persistência.
3. Eliminar 503 de código faltante, manter indisponibilidade explícita de provedor não homologado; nenhum proxy/fallback.
4. Revisar logs, segredos, dados privados e índices.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
Tarefa transversal; usar matrizes AJ01 existentes e os IDs afetados pelos itens de domínio.

## Regras vinculadas
`referencias/AJ-27.json` contém os registros integrais das decisões Q043, Q077, Q094, Q095, Q096, Q097 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-27-T01: Mesma suíte contrato nos dois servidores, acesso cruzado negado, mutação inválida sem efeito, backend não importa Mock, falha de provedor segura.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-27.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-02, DEC-V9-05, DEC-V9-08, DEC-V9-14. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-27.json`.
