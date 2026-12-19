# AJ-29 — Homologação local e entrega

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/**`
- `aplicacoes/nextjs/backend/src/**`
- `aplicacoes/mock/**`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Validar versões/locks conforme COMP, instalação reproduzível sem force; preparar env exemplo, MongoDB de homologação isolado com população fictícia realista e persistência real.
2. Rodar typecheck/lint/build, suíte HTTP do Backend e integrações auxiliares, navegador e jornadas cruzadas, testes de governança; corrigir falhas, não desativar gates.
3. Provedores sandbox somente autorizados; documentar configuração/limites, segurança e pendências.
4. Entrega via commits e instruções reproduzíveis; excluir segredos/runtime/build/dependências; sem deploy.

## Contratos
Usar operações existentes das áreas citadas; formalizar contratos faltantes no registro do item, sem inventar requisitos nem criar endpoints genéricos.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
Tarefa transversal; usar matrizes AJ01 existentes e os IDs afetados pelos itens de domínio.

## Regras vinculadas
`referencias/AJ-29.json` contém os registros integrais das decisões Q094, Q095, Q096, Q097 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-29-T01: Instalação limpa, build/testes aprovados ou pendência explícita.
- [ ] AJ-29-T02: evidências por comando/versão.
- [ ] AJ-29-T03: código faltante nunca concluído.
- [ ] AJ-29-T04: nenhum segredo versionado.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-29.md`. Faça commit pequeno; não marcar concluído se faltar código.


## Diretrizes vigentes V9
DEC-V9-02/03/06/07/08: testar cadastro novo integral, sessões independentes e assistência pelo Mock. Reset apenas população inicial; não marcar homologado sem evidências.


**Decisões V9 vinculadas:** DEC-V9-02, DEC-V9-03, DEC-V9-06, DEC-V9-07, DEC-V9-08. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-29.json`.
