# AJ-26 — Painel Mock central completo

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/services/gateways.ts`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/mock/public/painel/central.html`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Reaproveitar painel existente; disponibilizar somente operações necessárias às jornadas, integrações e administração.
2. Consultar usuários, escritórios e pendências pela API do Backend; permitir representar atores autorizados, inclusive novos usuários.
3. Comandos validados e mesma máquina de estados, auth administrativa isolada, nenhuma chave no cliente.
4. Preservar referência inicial no Mock; restaurar somente usuários iniciais via consultas e updates normais, mantendo IDs e protegendo registros de novos usuários. Não criar rota de reset.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
Tarefa transversal; usar matrizes AJ01 existentes e os IDs afetados pelos itens de domínio.

## Regras vinculadas
`referencias/AJ-26.json` contém os registros integrais das decisões Q094, Q095, Q096, Q097 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-26-T01: Cadastro aparece painel.
- [ ] AJ-26-T02: operador resolve entidade certa.
- [ ] AJ-26-T03: falha técnica ≠ recusa.
- [ ] AJ-26-T04: reset não altera usuários novos nem registros alheios.
- [ ] AJ-26-T05: reinício preserva domínio no MongoDB.
- [ ] AJ-26-T06: usuário comercial não acessa admin.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-26.md`. Faça commit pequeno; não marcar concluído se faltar código.


## Diretrizes vigentes V9
DEC-V9-03/04/05/06/07/08/11. Lacunas de API devem ser registradas, não contornadas.


**Decisões V9 vinculadas:** DEC-V9-02, DEC-V9-03, DEC-V9-04, DEC-V9-05, DEC-V9-06, DEC-V9-07, DEC-V9-08, DEC-V9-11. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-26.json`.
