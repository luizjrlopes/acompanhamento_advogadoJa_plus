# Onboarding — Jornadas V1

Aprovado no recorte Q001–Q023, Q047–Q060 e Q072–Q074. Sequências são declarativas e não rotas reais homologadas.

## A01 · Cadastro e onboarding profissional

Onboarding profissional independente, OAB e escritório opcionais conforme gates.

### A01.01 · Cadastro → onboarding → Home com OAB não validada

`splash` → `welcome` → `login` → `account_type` → `identification` → `consents` → `registration_review` → `registration_complete` → `login` → `lawyer_academic` → `lawyer_professional` → `lawyer_oab` → `lawyer_areas` → `lawyer_public` → `lawyer_availability` → `office_intent` → `lawyer_review` → `lawyer_onboarding_complete` → `lawyer_home`

### A01.02 · Criar escritório — somente com OAB já validada

`lawyer_academic` → `lawyer_professional` → `lawyer_oab` → `lawyer_areas` → `lawyer_public` → `lawyer_availability` → `office_intent` → `office_create_onboarding` → `lawyer_review` → `lawyer_onboarding_complete`

### A01.03 · Cliente ativa Advogado — sem repetir cadastro

`account_settings` → `profiles_areas` → `lawyer_academic` → `lawyer_professional` → `lawyer_oab` → `lawyer_areas` → `lawyer_public` → `lawyer_availability` → `office_intent` → `lawyer_review` → `lawyer_onboarding_complete` → `lawyer_home`

## Regras e pendências

Consultar `modulo_10/estudo.json`, `modulo_10/decisoes/registro.json` e os MDs por tela. Gestão interna, demais funcionalidades e rotas novas permanecem a definir.
