# Escritório — V1

**ID:** `office_home` · **Rota de referência:** `/advogado/escritorio/home` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada.

- **DEC-ESC-001**: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Sem solicitação espontânea de ingresso. Mostrar módulo Escritório apenas após criação ou vínculo efetivo. OAB validada obrigatória para ambos.
- **DEC-ESC-003**: Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada. Encerrar vínculo anterior antes de ingressar em outro.

## Critérios de aceite

- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.
- Impedir segundo vínculo ativo inclusive em concorrência.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
