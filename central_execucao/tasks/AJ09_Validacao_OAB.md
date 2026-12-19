# AJ-09 — Validação OAB

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/advogado/dados-profissionais/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/extended.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/extended.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Estender GET/POST verification/oab para inscrições e estado por inscrição, documentos somente conforme regra.
2. Operador autorizado analisa fonte oficial gratuita, aprova/reprova/revoga comando auditado; cliente não decide.
3. Alteração principal revalida e restringe direitos imediatamente; suplementar afeta só inscrição.
4. Notificar resultado; justificativa obrigatória da administração, apresentada ao advogado; Mock usa pendência correlacionada.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/verification/:kind | oab/academic | validated,pending | perfil conforme kind |
| POST | /v1/verification/:kind | oab:number,uf,areas; academic:institution,course,period,enrollment | id | perfil conforme kind |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: lawyer_validacao_da_oab, oab_fix, oab_ok, oab_review. Estados e caminhos em `referencias/AJ-09.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-09.json` contém os registros integrais das decisões Q044, Q049, Q053, Q054, Q055, Q056 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-09-T01: Aprovar/reprovar/revogar usuário específico.
- [ ] AJ-09-T02: outro intacto.
- [ ] AJ-09-T03: mudança UF/número.
- [ ] AJ-09-T04: tentativa de autoaprovação 403.
- [ ] AJ-09-T05: Home restrita preservada.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-09.md`. Faça commit pequeno; não marcar concluído se faltar código.


## Diretrizes vigentes V9
DEC-V9-09/10/11: rejeição com justificativa obrigatória; revalidação e revogação administrativas manuais mediante justificativa. Mock consome operações normais do produto.


**Decisões V9 vinculadas:** DEC-V9-09, DEC-V9-10, DEC-V9-11. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-09.json`.
