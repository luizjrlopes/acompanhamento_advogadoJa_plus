# Onboarding concluído — V1

**ID:** `client_onboarding_complete` · **Rota de referência:** `/cliente/onboarding/onboarding-concluido` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis. Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional.

- **DEC-JOR-001**: Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis. Vale tanto Cliente → Advogado quanto Advogado → Cliente. Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la. A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado. Interromper o onboarding adicional não bloqueia áreas concluídas.
- **DEC-JOR-002**: Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional. Etapa incompleta pode precisar ser preenchida novamente. Outro perfil já habilitado continua utilizável.

## Critérios de aceite

- Novo Cliente; novo Advogado; ativação nos dois sentidos; interrupção; tentativa de cadastro duplicado.
- Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
