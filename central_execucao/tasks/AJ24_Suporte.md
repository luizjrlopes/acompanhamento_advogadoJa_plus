# AJ-24 — Ajuda, documentos e suporte

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/conta/suporte/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/cadastro/documento-legal/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/conta/index.ts`
- `aplicacoes/nextjs/backend/src/controller/conta/index.js`
- `aplicacoes/nextjs/backend/src/utils/mail.js`
- `aplicacoes/nextjs/backend/src/utils/legal.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Central de Ajuda e formulário assunto/mensagem, nome/email autenticado; protocolo único, recibo imediato por email e resposta mesma thread.
2. Sem Meus Chamados, sem anexos ou canal extra.
3. Mock caixa fictícia; real adapter email correlacionado, retry idempotente, não afirmar entrega se falha; textos legais pelo responsável.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| POST | /v1/support | subject,message | protocol | sessão |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: client_support, law_support, lawyer_termos_e_privacidade, legal_document, registration_legal_document, support_contact, support_help, support_tickets, ticket_detail, ticket_sent. Estados e caminhos em `referencias/AJ-24.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-24.json` contém os registros integrais das decisões Q017, Q089, Q090 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-24-T01: Campos vazios rejeitados.
- [ ] AJ-24-T02: protocolo único.
- [ ] AJ-24-T03: falha de envio visível.
- [ ] AJ-24-T04: sem duplicar mensagem no retry.
- [ ] AJ-24-T05: sem histórico comercial de chamados.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-24.md`. Faça commit pequeno; não marcar concluído se faltar código.
