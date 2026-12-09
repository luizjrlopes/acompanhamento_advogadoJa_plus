# Dados da OAB — V1

**ID:** `lawyer_oab` · **Rota de referência:** `/advogado/onboarding/dados-da-oab` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

OAB opcional no onboarding; principal necessária para operações. Número + UF únicos; suplementares múltiplas.

- **DEC-PRO-003**: A inscrição principal é necessária para validar e habilitar operações profissionais, mas pode ser informada após onboarding. Inscrições suplementares são opcionais, múltiplas e validadas individualmente. Número e UF identificam a inscrição; impedir duplicidade; status controlado pelo sistema. Comprovação adicional quando necessária; sem inscrição principal validada não criar nem receber atendimentos.
- **DEC-PRO-005**: Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito. Editar dados e acompanhar validação; revisão conforme DEC-CAD-011. Criar ou ingressar em escritório somente com OAB validada.
- **DEC-OAB-001**: Administração realiza validação manual por fonte oficial gratuita, sem contratação de serviços pagos na V1. Conferir dados e situação da inscrição; solicitar comprovação adicional quando necessária. Consulta cadastral isolada não comprova titularidade.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Número da OAB | text | Não / condicional conforme regra |
| UF da OAB | select | Não / condicional conforme regra |
| Comprovante (se necessário) | file | Não / condicional conforme regra |
| Número da OAB | text | Não / condicional conforme regra |
| UF da OAB | select | Não / condicional conforme regra |
| Comprovante (se necessário) | file | Não / condicional conforme regra |

## Estados e transições

- Advogado · Criar escritório · estado 0

- Continuar ou informar depois — Onboarding permitido sem validação → `lawyer_areas`.

## Critérios de aceite

- Onboarding sem OAB; validação independente de suplementares; impedir inscrição duplicada.
- Concluir sem OAB e verificar bloqueios, mantendo perfil Cliente utilizável.
- Registrar análise e resultado manual; verificar comprovação quando exigida.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
