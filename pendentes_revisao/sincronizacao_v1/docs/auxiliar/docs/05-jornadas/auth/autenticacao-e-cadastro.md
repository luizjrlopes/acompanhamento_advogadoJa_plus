# Autenticacao E Cadastro — Jornadas V1

Aprovado no recorte Q001–Q023, Q047–Q060 e Q072–Q074. Sequências são declarativas e não rotas reais homologadas.

## C01 · Cadastro e onboarding

Cadastro comum, entrada, onboarding Cliente e ativação independente. Pós-Home permanece pendente.

### principal · Cadastro + localização automática

`splash` → `welcome` → `login` → `account_type` → `identification` → `consents` → `registration_review` → `registration_complete` → `login` → `client_onboarding_location` → `client_location_confirm` → `client_contact_preferences` → `client_onboarding_complete` → `client_home`

### manual · Localização manual

`splash` → `welcome` → `login` → `account_type` → `identification` → `consents` → `registration_review` → `registration_complete` → `login` → `client_onboarding_location` → `client_location_manual` → `client_location_confirm` → `client_contact_preferences` → `client_onboarding_complete` → `client_home`

### negada · Permissão negada / caminho manual

`splash` → `welcome` → `login` → `account_type` → `identification` → `consents` → `registration_review` → `registration_complete` → `login` → `client_onboarding_location` → `client_location_unavailable` → `client_location_manual` → `client_location_confirm` → `client_contact_preferences` → `client_onboarding_complete` → `client_home`

### alterar · Ajustar referência detectada / outro endereço

`splash` → `welcome` → `login` → `account_type` → `identification` → `consents` → `registration_review` → `registration_complete` → `login` → `client_onboarding_location` → `client_location_confirm` → `client_location_manual` → `client_location_confirm` → `client_contact_preferences` → `client_onboarding_complete` → `client_home`

### recuperacao-senha · Subjornada — recuperação de senha

`login` → `password_recovery` → `password_reset` → `login`

### C01.04 · Termos de uso

`consents` → `registration_legal_document`

### C01.05 · Política de privacidade

`consents` → `registration_legal_document`

### reenvio-confirmacao-sucesso · Reenvio de confirmação · sucesso

`login` → `login` → `login`

### reenvio-confirmacao-falha · Reenvio de confirmação · falha

`login` → `login` → `login`

### residencial · Reutilizar endereço residencial

`client_onboarding_location` → `client_location_confirm` → `client_contact_preferences` → `client_onboarding_complete` → `client_home`

### C01.06 · Advogado ativa Cliente — sem repetir cadastro

`account_settings` → `profiles_areas` → `client_onboarding_location` → `client_location_confirm` → `client_contact_preferences` → `client_onboarding_complete` → `client_home`

### C01.menu · Menu unificado · estados de perfis e OAB (prévia)

`client_home` → `lawyer_home` → `lawyer_home` → `client_home` → `client_home`

## Regras e pendências

Consultar `modulo_10/estudo.json`, `modulo_10/decisoes/registro.json` e os MDs por tela. Gestão interna, demais funcionalidades e rotas novas permanecem a definir.
