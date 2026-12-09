# Notificacoes — Jornadas V1

Aprovado no recorte Q001–Q023, Q047–Q060 e Q072–Q074. Sequências são declarativas e não rotas reais homologadas.

## A02 · Validação da OAB

Validação manual e notificações.

### A02.01 · Enviar inscrição → análise

`lawyer_validacao_da_oab` → `oab_review`

### A02.02 · Reprovação → notificação → correção

`notifications` → `oab_fix` → `oab_review`

### A02.03 · Aprovação → notificação → Home

`notifications` → `oab_ok` → `lawyer_home`

### A02.04 · OAB não validada → consultar

`lawyer_home` → `lawyer_validacao_da_oab`

### A02.05 · Revogação → acesso restrito

`notifications` → `lawyer_home` → `lawyer_validacao_da_oab`

## Regras e pendências

Consultar `modulo_10/estudo.json`, `modulo_10/decisoes/registro.json` e os MDs por tela. Gestão interna, demais funcionalidades e rotas novas permanecem a definir.
