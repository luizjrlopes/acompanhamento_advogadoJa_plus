# AJ-07 — Perfil público do advogado e contato inicial

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/cliente/profissional/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/components/ChannelSelection.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Retornar projeção pública whitelist e estado de disponibilidade; evitar CPF, endereço exato, email/telefone e documentos.
2. Renderizar campos obrigatórios/opcionais e estados de referência; formulário tipo/área/descrição opcional até 500 e canais não preselecionados.
3. Enviar ID real, verificar online e área elegível e interseção de canais no servidor; retornar solicitação real.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/professionals/:id | id | Professional | Cliente |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: contact_confirm, professional_profile. Estados e caminhos em `referencias/AJ-07.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-07.json` contém os registros integrais das decisões Q030, Q031, Q036 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-07-T01: Perfil de outro usuário não revela dados privados.
- [ ] AJ-07-T02: profissional offline não recebe nova solicitação.
- [ ] AJ-07-T03: descrição extensa rejeitada.
- [ ] AJ-07-T04: sem canal comum não envia.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-07.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-03. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-07.json`.
