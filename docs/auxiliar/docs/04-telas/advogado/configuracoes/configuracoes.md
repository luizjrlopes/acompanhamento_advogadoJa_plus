# Configurações de Advogado — V1

**ID:** `lawyer_configuracoes` · **Rota de referência:** `/advogado/configuracoes/configuracoes` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados. No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite.

- **DEC-NAV-001**: Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados. Configurações da conta e Perfis e áreas são permanentes. Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas. Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.
- **DEC-ESC-001**: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Sem solicitação espontânea de ingresso. Mostrar módulo Escritório apenas após criação ou vínculo efetivo. OAB validada obrigatória para ambos.

## Critérios de aceite

- Simular só Cliente, só Advogado e ambos.
- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
