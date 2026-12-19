# AJ-16 — Checkout, pagamentos e benefícios

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/planos/contratar/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Checkout por plano e método, validar elegibilidade/valor servidor; estudante comprovação inicial.
2. Estado pendente até evento confiável, expiração/falha/retry; não liberar por retorno do navegador.
3. Adapter Stripe sandbox com verificação de assinatura do webhook e idempotência por evento, correlação checkout e transação de benefício; sem cartão armazenado.
4. Mock gera pendência e operador confirma via mesma regra; sem cobrar real.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| POST | /v1/checkout | plan,method | id,url opcional | sessão/elegibilidade |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: lawyer_pagamento, student_checkout. Estados e caminhos em `referencias/AJ-16.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-16.json` contém os registros integrais das decisões Q062, Q063, Q068 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-16-T01: Pendente/falha não libera.
- [ ] AJ-16-T02: evento falso/repetido/fora de ordem.
- [ ] AJ-16-T03: confirmação única.
- [ ] AJ-16-T04: preço adulterado não prevalece.
- [ ] AJ-16-T05: sem configuração falha segura.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-16.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-04, DEC-V9-05. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-16.json`.
