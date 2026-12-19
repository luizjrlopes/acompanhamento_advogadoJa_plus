# AJ-03 — Confirmação, login e recuperação

**Estado inicial:** aberto; incremento parcial já entregue.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/entrar/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/confirmar-email/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/esqueceu-senha/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/redefinir-senha/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/hooks/useResendCountdown.ts`
- `aplicacoes/nextjs/frontend/src/app/services/gateways.ts`
- `aplicacoes/nextjs/frontend/src/app/store/Provider.tsx`
- `aplicacoes/nextjs/backend/src/controller/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/utils/mail.js`
- `aplicacoes/nextjs/backend/src/middlewares/authenticate.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`
- `aplicacoes/mock/public/painel/central.html`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Preservar token de uso único e sessão revogável existentes.
2. Fazer consumo atômico de token por finalidade/hash/validade; confirmar em 24h, reset em 60min, invalidar sessões após reset.
3. Aplicar 60s e 5/h por conta com armazenamento atômico e relógio controlado; limitar abuso de login/recuperação sem enumeração, respostas neutras e logs sem segredos.
4. Mock cria pendência de email correlacionada; relay real só configurado, erro não simula entrega.
5. Destino inicial do primeiro perfil, retomada do onboarding; testar links expirados/reutilizados e falha do relay.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| POST | /v1/login | email,password | LoginResult | público |
| POST | /v1/resend | email | {} | público |
| POST | /v1/recover | email | {} | público |
| POST | /v1/reset | token,password | {} | público |

Para identidade, prevalece o contrato atualizado em `contratos/IDENTIDADE_ATUAL.md` sobre as linhas antigas do CSV.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: login, password_recovery, password_reset. Estados e caminhos em `referencias/AJ-03.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-03.json` contém os registros integrais das decisões Q001, Q002, Q003, Q004, Q005, Q006, Q007 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-03-T01: Testar 59/60s, sexta tentativa/h, expiração e concorrência do token, credenciais inválidas, conta pendente, recuperação indistinguível, reset revoga sessões.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-03.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-07, DEC-V9-08. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-03.json`.
