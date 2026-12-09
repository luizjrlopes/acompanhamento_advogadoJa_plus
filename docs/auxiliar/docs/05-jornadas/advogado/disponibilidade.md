# Disponibilidade — Jornadas V1

Aprovado no recorte Q001–Q023, Q047–Q060 e Q072–Q074. Sequências são declarativas e não rotas reais homologadas.

## A04 · Disponibilidade e localização

Agenda, estado manual e automático, modalidade e localização.

### A04.01 · Agenda semanal · intervalos, cópia e fuso

`lawyer_disponibilidade` → `lawyer_agenda_semanal` → `lawyer_agenda_semanal`

### A04.02 · Preferências

`lawyer_disponibilidade` → `lawyer_preferencias_de_atendimento` → `availability_ok`

### A04.03 · Atendimento presencial

`lawyer_disponibilidade` → `radius` → `availability_ok`

### A04.04 · Online/Offline manual com OAB validada

`lawyer_disponibilidade` → `lawyer_agenda_semanal`

## Regras e pendências

Consultar `modulo_10/estudo.json`, `modulo_10/decisoes/registro.json` e os MDs por tela. Gestão interna, demais funcionalidades e rotas novas permanecem a definir.
