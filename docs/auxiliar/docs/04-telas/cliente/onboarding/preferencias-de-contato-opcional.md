# Preferências de contato — V1

**ID:** `client_contact_preferences` · **Rota de referência:** `/cliente/onboarding/preferencias-de-contato-opcional` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Canais opcionais; salvar etapa concluída.

- **DEC-CLI-001**: WhatsApp, ligação e e-mail opcionais, múltipla escolha, sem canal selecionado por padrão. Não autoriza marketing nem exposição automática do contato.
- **DEC-JOR-002**: Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional. Etapa incompleta pode precisar ser preenchida novamente. Outro perfil já habilitado continua utilizável.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| WhatsApp | checkbox | Não / condicional conforme regra |
| Ligação | checkbox | Não / condicional conforme regra |
| E-mail | checkbox | Não / condicional conforme regra |
| Melhor horário (opcional) | text | Não / condicional conforme regra |

## Estados e transições

- Inicial

- Continuar — Preferências opcionais → `client_onboarding_complete`.

## Critérios de aceite

- Concluir sem canais e com múltiplos canais.
- Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
