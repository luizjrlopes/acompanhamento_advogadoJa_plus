# Escritório (opcional) — V1

**ID:** `office_intent` · **Rota de referência:** `/advogado/onboarding/escolha-de-escritorio-opcional` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Sem OAB validada, criação bloqueada; pular permitido.

- **DEC-ESC-001**: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Sem solicitação espontânea de ingresso. Mostrar módulo Escritório apenas após criação ou vínculo efetivo. OAB validada obrigatória para ambos.
- **DEC-ESC-003**: Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada. Encerrar vínculo anterior antes de ingressar em outro.
- **DEC-PRO-005**: Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito. Editar dados e acompanhar validação; revisão conforme DEC-CAD-011. Criar ou ingressar em escritório somente com OAB validada.

## Estados e transições

- Advogado · Criar escritório · estado 0
- OAB validada e sem vínculo

- Criar — OAB validada e sem vínculo ativo → `office_create_onboarding`.
- Agora não — Qualquer situação → `lawyer_review`.

## Critérios de aceite

- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.
- Impedir segundo vínculo ativo inclusive em concorrência.
- Concluir sem OAB e verificar bloqueios, mantendo perfil Cliente utilizável.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
