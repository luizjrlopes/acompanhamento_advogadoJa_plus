# AJ-15 — Catálogo de planos

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/lib/plans.ts`
- `aplicacoes/nextjs/frontend/src/app/planos/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/planos/contratar/main.tsx`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Consolidar seis planos e benefícios de Q061 em catálogo autoritativo; preços de referência rotulados conforme fonte.
2. Cliente Essencial gratuito; Sociedade não herda Plus; estudante independente; IA futura não liberar/pretender disponível.
3. Mostrar catálogo e detalhes aprovados, elegibilidade no servidor, não usar preço vindo do navegador.
4. Limites provisórios não promover a regra definitiva.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: plans, student_plan. Estados e caminhos em `referencias/AJ-15.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-15.json` contém os registros integrais das decisões Q061 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-15-T01: Comparar seis IDs, preços e benefícios com Q061.
- [ ] AJ-15-T02: nenhum plano legado.
- [ ] AJ-15-T03: checkout usa preço servidor.
- [ ] AJ-15-T04: sem IA fictícia.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-15.md`. Faça commit pequeno; não marcar concluído se faltar código.
