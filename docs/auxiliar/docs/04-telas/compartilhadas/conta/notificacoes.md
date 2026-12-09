# Notificações — V1

**ID:** `notifications` · **Rota de referência:** `/cliente/notificacoes` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Notificar aprovação, reprovação e revogação; motivo opcional.

- **DEC-OAB-003**: Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado. Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding. Manter restrições até aprovação.
- **DEC-OAB-004**: Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação. Alterar foto/biografia não exige revalidação. Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis. Sem consulta automática periódica na V1.

## Estados e transições

- Cliente · Notificações recebidas · estado 0
- Cliente · Sem notificações · estado 1
- Exemplos de notificações de OAB (aprovação, reprovação, revogação)
- Advogado · Sem notificações · estado 1
- Exemplos de notificações de OAB (aprovação, reprovação, revogação)

- Consultar — Resultado e correção → `lawyer_validacao_da_oab`.

## Critérios de aceite

- Testar aprovação, reprovação com e sem motivo e reenvio.
- Testar alterações, suspensão, notificação e restabelecimento.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
