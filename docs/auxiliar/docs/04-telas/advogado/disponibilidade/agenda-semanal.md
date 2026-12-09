# Agenda semanal — V1

**ID:** `lawyer_agenda_semanal` · **Rota de referência:** `/advogado/disponibilidade/agenda-semanal` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Dias e múltiplos intervalos; fuso e não sobreposição.

- **DEC-DISP-001**: Agenda semanal alterna Online no início e Offline no fim; advogado pode mudar manualmente para qualquer estado a qualquer momento, inclusive fora da agenda, até a próxima transição programada. Alteração manual não muda a agenda. Sem OAB validada, não fica Online. Atendimentos já iniciados continuam; Offline impede novas solicitações.
- **DEC-DISP-002**: Configurar dias, múltiplos intervalos por dia, horários diferentes, cópia para outros dias e fuso horário. Impedir sobreposição.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Fuso horário (IANA) | text | Sim |
| Dia da semana | select | Sim |
| Início | time | Sim |
| Fim | time | Sim |

## Estados e transições

- Advogado · Agenda semanal · estado 0
- Advogado · Agenda semanal · estado 1

- Salvar — Agenda válida → `availability_ok`.

## Critérios de aceite

- Testar mudança manual nos dois sentidos, próxima transição, ausência de validação e atendimento existente.
- Testar dois turnos, cópia, conflito e transição no fuso configurado.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
