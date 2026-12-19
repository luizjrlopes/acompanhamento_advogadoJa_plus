# AJ-12 — Aceitar, recusar, cancelar e encerrar

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/components/RequestDetail.tsx`
- `aplicacoes/nextjs/frontend/src/app/cliente/solicitacoes/detalhe/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/advogado/atendimentos/detalhe/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Máquina de estados: pendente→aceita/recusada/cancelada/expirada; aceita→encerrada.
2. Advogado aceita com interseção não vazia ou recusa com motivo privado; cliente cancela pendente; qualquer parte encerra aceita.
3. CAS por estado/prazo/titularidade, primeiro commit válido vence; conflito retorna estado atual sem repetir evento.
4. Painel Mock responde como ator autorizado no mesmo comando; notificação genérica para recusa/encerramento.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/requests/:id | id | Request | sessão/titular |
| POST | /v1/requests/:id/:action | action accept/refuse/cancel/close; channels/reason | Request | sessão/titular |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: accepted, cancel_confirm, client_request_detail, close_lawyer, closed_lawyer, lawyer_aceitar_contato, lawyer_analise_da_solicitacao, lawyer_recusar_solicitacao, ongoing, refused, request_close. Estados e caminhos em `referencias/AJ-12.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-12.json` contém os registros integrais das decisões Q033, Q036, Q039, Q040, Q041, Q043 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-12-T01: Aceite vs cancelamento/expiração concorrentes.
- [ ] AJ-12-T02: terceiro negado.
- [ ] AJ-12-T03: motivo não exposto.
- [ ] AJ-12-T04: mesma solicitação nos dois lados.
- [ ] AJ-12-T05: nenhuma transição terminal reversível.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-12.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-04, DEC-V9-05, DEC-V9-08. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-12.json`.
