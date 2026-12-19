# AJ-18 — Escritório, dados e permissões

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/escritorio/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/escritorio/criar/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/extended.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/extended.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Criar escritório individual/coletivo físico/digital por advogado validado e elegível; vínculo único por índice/transação.
2. Proprietário/admin/membro com allowlist por ação; CNPJ opcional e validação conforme decisão.
3. Nome/modalidade/CNPJ proprietário, contato/endereço admin autorizado; reauth para sensível e auditoria.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/office | — | Office ou null | Advogado |
| PATCH | /v1/office | name,modality,distribution | Office ou null | Advogado |
| POST | /v1/office/create | name,modality | Office | Advogado/elegível |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: office_create, office_created, office_data, office_edit, office_home, office_link, office_saved. Estados e caminhos em `referencias/AJ-18.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-18.json` contém os registros integrais das decisões Q052, Q072, Q073, Q075, Q077, Q078 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-18-T01: Dois escritórios concorrentes não geram dois vínculos.
- [ ] AJ-18-T02: membro não edita dados de gestão.
- [ ] AJ-18-T03: admin sem delegação negado.
- [ ] AJ-18-T04: histórico de mudança.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-18.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-03, DEC-V9-11. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-18.json`.
