# Validação da OAB — V1

**ID:** `lawyer_validacao_da_oab` · **Rota de referência:** `/advogado/validacao-oab/validacao-da-oab` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Validação individual manual; alteração principal suspende operações. Motivo opcional.

- **DEC-PRO-003**: A inscrição principal é necessária para validar e habilitar operações profissionais, mas pode ser informada após onboarding. Inscrições suplementares são opcionais, múltiplas e validadas individualmente. Número e UF identificam a inscrição; impedir duplicidade; status controlado pelo sistema. Comprovação adicional quando necessária; sem inscrição principal validada não criar nem receber atendimentos.
- **DEC-OAB-001**: Administração realiza validação manual por fonte oficial gratuita, sem contratação de serviços pagos na V1. Conferir dados e situação da inscrição; solicitar comprovação adicional quando necessária. Consulta cadastral isolada não comprova titularidade.
- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.
- **DEC-OAB-003**: Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado. Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding. Manter restrições até aprovação.
- **DEC-OAB-004**: Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação. Alterar foto/biografia não exige revalidação. Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis. Sem consulta automática periódica na V1.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Número da OAB | text | Sim |
| UF da OAB | select | Sim |
| Comprovante (se necessário) | file | Não / condicional conforme regra |
| Número da OAB | text | Não / condicional conforme regra |
| UF da OAB | select | Não / condicional conforme regra |
| Comprovante (se necessário) | file | Não / condicional conforme regra |

## Estados e transições

- Advogado · Corrigir documentação · estado 0

- Enviar — Inscrição informada; análise manual → `oab_review`.

## Critérios de aceite

- Onboarding sem OAB; validação independente de suplementares; impedir inscrição duplicada.
- Registrar análise e resultado manual; verificar comprovação quando exigida.
- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.
- Testar aprovação, reprovação com e sem motivo e reenvio.
- Testar alterações, suspensão, notificação e restabelecimento.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
