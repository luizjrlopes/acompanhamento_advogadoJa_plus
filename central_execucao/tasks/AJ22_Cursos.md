# AJ-22 — Cursos e The Members

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/estudante/catalogo/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/estudante/curso/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/estudante/meus-cursos/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/components/CourseList.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Catálogo e detalhes com módulos de apresentação; acesso automático a cursos incluídos, Meus Cursos iniciados e Meus Acessos elegíveis.
2. Adapter The Members para provisionar/suspender/restaurar, SSO/progresso somente conforme API homologada; não hospedar aulas duplicadas.
3. Persistir eventos idempotentes e histórico, preservar direitos independentes. Mock simula resposta correlacionada.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/courses | — | Course[] | sessão |
| GET | /v1/courses/:id | id | Course | sessão |
| POST | /v1/courses/:id/access | id | url | sessão |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: course_external, student_access, student_catalog, student_course, student_courses, student_history, student_home. Estados e caminhos em `referencias/AJ-22.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-22.json` contém os registros integrais das decisões Q069, Q070, Q071 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-22-T01: Sem matrícula individual.
- [ ] AJ-22-T02: plano expirado mantém histórico e bloqueia conteúdo.
- [ ] AJ-22-T03: reativação restaura.
- [ ] AJ-22-T04: evento repetido não duplica.
- [ ] AJ-22-T05: provedor indisponível não gera URL falsa.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-22.md`. Faça commit pequeno; não marcar concluído se faltar código.
