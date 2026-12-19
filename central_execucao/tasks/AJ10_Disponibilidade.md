# AJ-10 — Disponibilidade e agenda

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/advogado/agenda/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/advogado/disponibilidade/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/conta/index.ts`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts`
- `aplicacoes/nextjs/backend/src/controller/conta/index.js`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Agenda 7 dias, múltiplos intervalos e fuso; validar horários, sobreposição e cópia.
2. Calcular estado pela transição mais recente; override manual válido até próxima transição, relógio servidor independente de app aberto.
3. Raio presencial livre sem teto arbitrário, online sem distância; referência profissional/GPS/manual.
4. Elegibilidade OAB/plano para online e novos atendimentos; existentes continuam.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/agenda | — | Day[] | Advogado |
| PATCH | /v1/agenda | days:Day[7] | Day[] | Advogado |
| GET | /v1/availability | — | GET: flags; PATCH: {} | Advogado |
| PATCH | /v1/availability | online,priority,consultation | GET: flags; PATCH: {} | Advogado |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: availability_ok, home_empty, lawyer_agenda_semanal, lawyer_disponibilidade, lawyer_home, lawyer_preferencias_de_atendimento, radius. Estados e caminhos em `referencias/AJ-10.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-10.json` contém os registros integrais das decisões Q027, Q057, Q058, Q059, Q060 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-10-T01: Testar transições antes/no limite/depois, fuso, override até próxima transição, intervalo inválido e plano vencido.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-10.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-14. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-10.json`.
