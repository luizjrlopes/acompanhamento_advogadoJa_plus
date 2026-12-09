# Splash — V1

**ID:** `splash` · **Rota de referência:** `/app` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional.

- **DEC-NAV-002**: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Cliente inicial → Home Cliente; Advogado inicial → Home Advogado. A área corrente é independente do perfil inicial.
- **DEC-JOR-002**: Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional. Etapa incompleta pode precisar ser preenchida novamente. Outro perfil já habilitado continua utilizável.

## Critérios de aceite

- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.
- Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
