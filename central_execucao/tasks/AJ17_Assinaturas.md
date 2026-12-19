# AJ-17 — Ciclo de assinatura e histórico financeiro

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/planos/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/extended.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/extended.js`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Separar cancelamento de renovação e término de vigência; confirmar cancelamento no provedor, preservar período pago.
2. Expirar sem carência por relógio servidor; suspender somente benefícios correspondentes, preservar atendimentos aceitos e progresso.
3. Renovar/restaurar só após evento válido; manter histórico/recibo/status e estudante independente.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/subscriptions | — | Subscription[] | sessão |
| POST | /v1/subscriptions/:id/cancel | id | {} | titular |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: lawyer_assinatura, lawyer_historico_de_assinatura, student_subscription. Estados e caminhos em `referencias/AJ-17.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-17.json` contém os registros integrais das decisões Q064, Q065, Q066, Q071 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-17-T01: Cancelar hoje mantém direito até prazo.
- [ ] AJ-17-T02: falha provedor não confirma cancelamento.
- [ ] AJ-17-T03: vencimento bloqueia novas ações.
- [ ] AJ-17-T04: histórico após vencimento.
- [ ] AJ-17-T05: reativação não duplica.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-17.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-04, DEC-V9-05. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-17.json`.
