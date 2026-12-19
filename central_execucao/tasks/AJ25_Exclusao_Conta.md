# AJ-25 — Exclusão de conta

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/conta/configuracoes/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/store/Provider.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/conta/index.ts`
- `aplicacoes/nextjs/backend/src/controller/conta/index.js`
- `aplicacoes/nextjs/backend/src/controller/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Solicitar exclusão com reauth/confirmação; prazo servidor 7 dias, desistência até prazo, impedir nova renovação e cobranças.
2. Cancelar pendentes, ocultar advogado, notificar atendimentos aceitos sem apagar obrigações; tratar estudante e escritório conforme decisão provisória.
3. Job idempotente ao vencer, anonimizar/excluir conforme retenção autorizada; não inventar prazo fiscal; auditar sem dados sensíveis.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: delete_confirm, delete_done. Estados e caminhos em `referencias/AJ-25.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-25.json` contém os registros integrais das decisões Q092, Q093 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-25-T01: Reauth inválida negada.
- [ ] AJ-25-T02: desistência antes prazo.
- [ ] AJ-25-T03: job repetido.
- [ ] AJ-25-T04: demais usuários intactos.
- [ ] AJ-25-T05: sem remoção indiscriminada.
- [ ] AJ-25-T06: retenção jurídica pendente.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-25.md`. Faça commit pequeno; não marcar concluído se faltar código.
