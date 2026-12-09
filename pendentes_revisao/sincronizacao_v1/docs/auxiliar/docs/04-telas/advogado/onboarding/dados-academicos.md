# Dados acadêmicos — V1

**ID:** `lawyer_academic` · **Rota de referência:** `/advogado/onboarding/dados-academicos` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Não bloquear onboarding por formação não informada.

- **DEC-PRO-001**: Todos os dados acadêmicos do advogado são opcionais na V1; podem ser preenchidos posteriormente. 

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Instituição | text | Não / condicional conforme regra |
| Cidade da instituição | text | Não / condicional conforme regra |
| Curso | text | Não / condicional conforme regra |
| Ano de conclusão | number | Não / condicional conforme regra |
| Especialização | text | Não / condicional conforme regra |

## Estados e transições

- Advogado · Criar escritório · estado 0

- Continuar ou pular — Opcional → `lawyer_professional`.

## Critérios de aceite

- Concluir onboarding sem formação preenchida.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
