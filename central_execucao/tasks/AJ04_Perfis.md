# AJ-04 — Perfis, sessão e proteção de rotas

**Estado inicial:** aberto; incremento parcial já entregue.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/components/AreaGuard.tsx`
- `aplicacoes/nextjs/frontend/src/app/components/CommercialPage.tsx`
- `aplicacoes/nextjs/frontend/src/app/store/Context.ts`
- `aplicacoes/nextjs/frontend/src/app/store/Provider.tsx`
- `aplicacoes/nextjs/frontend/src/app/lib/navigation.ts`
- `aplicacoes/nextjs/frontend/src/app/conta/configuracoes/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/cliente/layout.tsx`
- `aplicacoes/nextjs/frontend/src/app/advogado/layout.tsx`
- `aplicacoes/nextjs/frontend/src/app/estudante/layout.tsx`
- `aplicacoes/nextjs/frontend/src/app/escritorio/layout.tsx`
- `aplicacoes/nextjs/backend/src/middlewares/authenticate.js`
- `aplicacoes/nextjs/backend/src/controller/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Separar identidade, primeiro perfil, área atual, estado de onboarding, plano e vínculo.
2. Habilitar perfil adicional somente autenticado em comando idempotente; guardar apenas etapas concluídas; não mudar perfil inicial nem bloquear áreas prontas.
3. Reusar guards atuais; menu e header conforme área; escritório subordinado à área profissional; estudante pré-contratação acessa somente fluxo permitido, conteúdo exige direito ativo.
4. Autorizar operações no servidor por papel, titularidade e elegibilidade; logout atual limpa privado, todos revoga identidade quando solicitado; cookies isolados.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/session | cookie | Session | opcional |
| POST | /v1/logout | {} | {} | sessão |

Para identidade, prevalece o contrato atualizado em `contratos/IDENTIDADE_ATUAL.md` sobre as linhas antigas do CSV.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: exit_confirm. Estados e caminhos em `referencias/AJ-04.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-04.json` contém os registros integrais das decisões Q007, Q067, Q091 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-04-T01: Cliente+Advogado na mesma identidade.
- [ ] AJ-04-T02: interromper onboarding adicional mantém área anterior.
- [ ] AJ-04-T03: URLs privadas negadas.
- [ ] AJ-04-T04: aluno sem plano não lê conteúdo.
- [ ] AJ-04-T05: logout em duas sessões e ambientes.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-04.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-02, DEC-V9-07, DEC-V9-14. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-04.json`.
