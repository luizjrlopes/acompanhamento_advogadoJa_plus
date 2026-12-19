# AJ-14 — Perfil privado e edição

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/conta/perfil/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/conta/index.ts`
- `aplicacoes/nextjs/frontend/src/app/advogado/dados-profissionais/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/estudante/dados-academicos/main.tsx`
- `aplicacoes/nextjs/backend/src/controller/conta/index.js`
- `aplicacoes/nextjs/backend/src/controller/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/utils/mail.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. GET/PATCH perfil por identidade autenticada, allowlist de alteração.
2. Nome/nascimento com reautenticação e validação, CPF protegido via suporte excepcional; contato confirmado conforme decisão.
3. Email novo único fica pendente até token 24h; login antigo continua, confirmar troca atomicamente, avisar antigo e revogar outras sessões.
4. Publicar apenas campos públicos autorizados; OAB alterada revalida inscrição.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/profile | — | Profile | sessão |
| PATCH | /v1/profile | name (demais campos pendentes) | Profile | sessão |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: academic_edit, client_profile, lawyer_meu_perfil, professional_edit, profile_edit, profile_ok, profile_saved. Estados e caminhos em `referencias/AJ-14.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-14.json` contém os registros integrais das decisões Q044, Q045, Q046 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-14-T01: Mudança sensível sem reauth negada.
- [ ] AJ-14-T02: email novo duplicado/expirado não troca.
- [ ] AJ-14-T03: confirmação única.
- [ ] AJ-14-T04: sessão e CPF preservados.
- [ ] AJ-14-T05: sem vazamento privado.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-14.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-03. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-14.json`.
