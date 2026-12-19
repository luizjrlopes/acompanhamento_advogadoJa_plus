# AJ-11 — Solicitação e fila compartilhada

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/cliente/profissional/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/cliente/solicitacoes/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/advogado/atendimentos/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/components/RequestList.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Registro único por par ativo pendente/aceita; índice parcial ou guard transacional compatível, idempotência por ator/comando.
2. Validar titularidade, elegibilidade, área, tipo, descrição e canais; prazo servidor 30min prioridade/24h consultoria.
3. Expirar atomicamente pendentes e liberar par; ordenar prioridade primeiro e antigas primeiro dentro de grupo, paginar 20.
4. Contador local somente visível, sem polling por segundo.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/requests | role | Request[] | sessão/titular |
| POST | /v1/requests | lawyerId,area,type,description,channels | Request | Cliente |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: client_requests, lawyer_atendimentos, lawyer_solicitacoes_recebidas, no_attend, requests_accepted, requests_refused. Estados e caminhos em `referencias/AJ-11.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-11.json` contém os registros integrais das decisões Q031, Q032, Q033, Q034, Q035, Q036, Q043 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-11-T01: Criações concorrentes mesmo par resultam em uma.
- [ ] AJ-11-T02: retry retorna mesmo ID.
- [ ] AJ-11-T03: prazos limite e histórico.
- [ ] AJ-11-T04: ordenação e paginação sem duplicar.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-11.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-04, DEC-V9-05, DEC-V9-08. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-11.json`.
