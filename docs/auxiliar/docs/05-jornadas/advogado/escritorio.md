# Escritorio — Jornadas V1

Aprovado no recorte Q001–Q023, Q047–Q060 e Q072–Q074. Sequências são declarativas e não rotas reais homologadas.

## A10 · Criação e gestão de escritório

Criação e ingresso conciliados; gestão interna Q075+ pendente.

### A10.01 · Criar escritório · OAB validada

`lawyer_configuracoes` → `office_link` → `office_create` → `office_created` → `office_home`

### A10.02 · Equipe jurídica

`office_home` → `office_equipe_juridica` → `office_adicionar_advogado` → `office_invited`

### A10.03 · Dados do integrante

`office_home` → `office_equipe_juridica` → `office_member`

### A10.04 · Convites

`office_home` → `office_invites`

### A10.05 · Distribuição interna

`office_home` → `office_distribuicao_interna` → `distribution_saved`

### A10.06 · Editar escritório

`office_home` → `office_data` → `office_edit` → `office_saved`

### A10.07 · Visão da distribuição

`office_overview_distribution`

### A10.08 · Visão da equipe

`office_overview_team`

### A10.09 · Integrantes

`office_team_full`

## A11 · Convites e vínculos

Convites por inscrição OAB + UF, validade 72h, ingresso automático se elegível.

### A11.01 · Convite válido → ingresso automático

`office_invitation` → `lawyer_validacao_da_oab` → `oab_ok` → `office_home`

### A11.02 · Convite expirado ou cancelado → sem vínculo

`office_invitation` → `office_link`

### A11.03 · Vínculo e criação posterior

`lawyer_configuracoes` → `office_link`

### A11.04 · Convidar OAB ainda não cadastrada

`office_adicionar_advogado` → `office_invited` → `office_invitation` → `account_type` → `identification` → `consents` → `registration_review` → `registration_complete` → `login` → `lawyer_academic` → `lawyer_professional` → `lawyer_oab` → `lawyer_areas` → `lawyer_public` → `lawyer_availability` → `office_intent` → `lawyer_review` → `lawyer_onboarding_complete` → `lawyer_validacao_da_oab` → `oab_review` → `oab_ok` → `office_home`

### A11.05 · Gerenciar prazo de 72 horas, cancelar e reenviar

`office_invites` → `office_adicionar_advogado` → `office_invited` → `office_invites`

## Regras e pendências

Consultar `modulo_10/estudo.json`, `modulo_10/decisoes/registro.json` e os MDs por tela. Gestão interna, demais funcionalidades e rotas novas permanecem a definir.
