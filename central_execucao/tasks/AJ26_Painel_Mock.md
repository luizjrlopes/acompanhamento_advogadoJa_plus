# AJ-26 — Painel Mock central completo

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/services/gateways.ts`
- `aplicacoes/nextjs/backend/src/routes/index.js`
- `aplicacoes/mock/public/painel/central.html`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Manter painel original index.html como referência; evoluir central.html conectado, sete seções do contrato.
2. Usuários e escritórios com relações reais, pendências por operação, serviços manual/auto/falha, histórico, relógio controlado e consulta de banco somente leitura.
3. Comandos validados e mesma máquina de estados, auth administrativa isolada, nenhuma chave no cliente.
4. JSON versionado, backup/reset explícito e import valida schema/referências antes de atomic rename; preservar base e reinício.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar ambas as APIs e consumidores juntos.

## Referência visual e rastreabilidade
Tarefa transversal; usar matrizes AJ01 existentes e os IDs afetados pelos itens de domínio.

## Regras vinculadas
`referencias/AJ-26.json` contém os registros integrais das decisões Q094, Q095, Q096, Q097 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 têm adendo de topologia em API_DUPLA.md; não restaurar arquitetura antiga. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-26-T01: Cadastro aparece painel.
- [ ] AJ-26-T02: operador resolve entidade certa.
- [ ] AJ-26-T03: falha técnica ≠ recusa.
- [ ] AJ-26-T04: import inválido não altera base.
- [ ] AJ-26-T05: reinício preserva domínio.
- [ ] AJ-26-T06: usuário comercial não acessa admin.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-26.md`. Faça commit pequeno; não marcar concluído se faltar código.
