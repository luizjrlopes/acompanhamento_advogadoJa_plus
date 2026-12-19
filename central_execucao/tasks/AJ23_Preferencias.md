# AJ-23 — Preferências, consentimentos e notificações

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/conta/configuracoes/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/conta/notificacoes/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/conta/index.ts`
- `aplicacoes/nextjs/frontend/src/app/lib/navigation.ts`
- `aplicacoes/nextjs/backend/src/controller/conta/index.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Rascunho local, diff por campo, salvar só mudanças em uma requisição; aviso saída suja, erro mantém rascunho.
2. Consentimentos opcionais revogáveis, essenciais não desligáveis.
3. Notificações por evento deduplicadas, marcar leitura ao abrir/individual/lote, persistir contador, validar destino.
4. FCM/e-mail adapter sem polling redundante ou envio real no Mock.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/preferences | — | Preferences | sessão |
| PATCH | /v1/preferences | Partial<Preferences> | Preferences | sessão |
| GET | /v1/notifications | — | Notification[] | sessão |
| POST | /v1/notifications/read | ids[] | {} | sessão |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: client_settings, consents_saved, lawyer_configuracoes, lawyer_consentimentos, notifications, settings_saved. Estados e caminhos em `referencias/AJ-23.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-23.json` contém os registros integrais das decisões Q027, Q085, Q086, Q087, Q088 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-23-T01: Salvar sem alteração zero requests.
- [ ] AJ-23-T02: falha preserva rascunho.
- [ ] AJ-23-T03: leitura em lote e duas sessões.
- [ ] AJ-23-T04: evento repetido único.
- [ ] AJ-23-T05: essenciais preservados.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-23.md`. Faça commit pequeno; não marcar concluído se faltar código.
