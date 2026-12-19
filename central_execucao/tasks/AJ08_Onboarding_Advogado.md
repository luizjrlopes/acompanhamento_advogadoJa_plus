# AJ-08 — Onboarding Advogado

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/advogado/dados-profissionais/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/advogado/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/escritorio/criar/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/extended.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/extended.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Separar cadastro profissional em seções da referência, reutilizar identidade/foto; formação opcional; endereço profissional, áreas existentes e modalidade obrigatórios.
2. Inscrição principal pode ser posterior; suplementares múltiplas; guardar somente etapas concluídas e revisão.
3. Home restrita disponível sem OAB validada; escritório agora não ou criar se elegível; convite é ingresso posterior.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: lawyer_onboarding_complete, lawyer_professional, lawyer_review, office_create_onboarding, office_intent. Estados e caminhos em `referencias/AJ-08.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-08.json` contém os registros integrais das decisões Q020, Q047, Q048, Q049, Q050, Q051, Q052 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-08-T01: Concluir sem OAB ou formação.
- [ ] AJ-08-T02: retomar etapa.
- [ ] AJ-08-T03: preservar catálogo.
- [ ] AJ-08-T04: impedir criação de escritório e visibilidade sem validação.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-08.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-07, DEC-V9-15. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-08.json`.
