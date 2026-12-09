# Recuperação de senha — V1

**ID:** `password_recovery` · **Rota de referência:** `/esqueceu-senha` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions.

- **DEC-AUTH-006**: Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions. Não forçar 60 minutos no Firebase. Preservar as regras de recuperação existentes.

## Critérios de aceite

- Verificar expiração de 60 minutos no Node e comportamento nativo no Firebase.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
