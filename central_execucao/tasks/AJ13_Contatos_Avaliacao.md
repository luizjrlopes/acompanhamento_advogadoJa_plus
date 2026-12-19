# AJ-13 — Contatos liberados e avaliação

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/cliente/contatos/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/components/RequestDetail.tsx`
- `aplicacoes/nextjs/frontend/src/app/cliente/solicitacoes/detalhe/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/extended.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/extended.js`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Expor valores de contato somente titular de solicitação aceita conforme canais autorizados; links externos seguros, confirmar ligação, retorno sem alterar estado.
2. Sem log por clique e sem API WhatsApp paga.
3. Avaliação pós-encerramento de atendimento aceito, uma por ID, geral 1–5, critérios opcionais e comentário privado até 600; edição/exclusão e agregado incremental.
4. Revisão jurídica da publicação de estrelas pendente.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| POST | /v1/ratings | requestId,score,comment | {} | Cliente/titular |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: call_confirm, client_contacts, contact_external, experience_review, external_contact_notice, external_return, lawyer_contato_liberado. Estados e caminhos em `referencias/AJ-13.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-13.json` contém os registros integrais das decisões Q037, Q038, Q042 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-13-T01: Contato antes aceite negado.
- [ ] AJ-13-T02: canal não comum negado.
- [ ] AJ-13-T03: clicar/voltar sem escrita.
- [ ] AJ-13-T04: avaliação duplicada ou alheia negada.
- [ ] AJ-13-T05: edição/exclusão atualiza média.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-13.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-08. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-13.json`.
