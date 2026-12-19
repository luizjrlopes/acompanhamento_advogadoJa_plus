# AJ-01 — Inventário, contratos e navegação

**Estado inicial:** aberto; incremento parcial já entregue.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/lib/navigation.ts`
- `aplicacoes/nextjs/frontend/src/app/components/CommercialPage.tsx`
- `aplicacoes/nextjs/frontend/src/app/components/AreaGuard.tsx`
- `aplicacoes/nextjs/frontend/src/app/hooks/useRemoteData.ts`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Atualizar matrizes existentes com /confirmar-email, GET legal, POST confirm e logout-all; não reimplementar cadastro nem guard já existente.
2. Extrair rotas e handlers de ambos os servidores e chamadas dos gateways, registrar método, payload, retorno, erros, autorização e lacunas por AJ responsável.
3. Conferir menus, parâmetros duplicados, retorno contextual e rotas externas rejeitadas; reconciliar 27/108/356 do inventário com 29/110/364 do questionário sem fabricar IDs.
4. Registrar precedência API dupla em governança via scripts existentes; preservar histórico.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Para identidade, prevalece o contrato atualizado em `contratos/IDENTIDADE_ATUAL.md` sobre as linhas antigas do CSV.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: splash, welcome. Estados e caminhos em `referencias/AJ-01.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-01.json` contém os registros integrais das decisões Q094, Q095, Q096, Q097 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-01-T01: Matriz atualizada, nenhuma rota inexistente.
- [ ] AJ-01-T02: teste de parâmetro duplicado e retorno inválido.
- [ ] AJ-01-T03: divergências rastreadas sem mascarar gaps de domínio.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-01.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-01, DEC-V9-02. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-01.json`.
