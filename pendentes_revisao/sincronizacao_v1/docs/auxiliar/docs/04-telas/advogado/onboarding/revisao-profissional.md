# Revisão profissional — V1

**ID:** `lawyer_review` · **Rota de referência:** `/advogado/onboarding/revisao-profissional` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Concluir sem OAB validada; editar e retornar à revisão.

- **DEC-CAD-011**: Abrir a tela original do bloco escolhido na revisão; ao continuar com dados válidos, retornar diretamente à revisão. Preservar os demais blocos. Aplicar também na revisão profissional.
- **DEC-PRO-005**: Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito. Editar dados e acompanhar validação; revisão conforme DEC-CAD-011. Criar ou ingressar em escritório somente com OAB validada.
- **DEC-PRO-001**: Todos os dados acadêmicos do advogado são opcionais na V1; podem ser preenchidos posteriormente. 
- **DEC-PRO-002**: Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento. Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais.
- **DEC-ESC-001**: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Sem solicitação espontânea de ingresso. Mostrar módulo Escritório apenas após criação ou vínculo efetivo. OAB validada obrigatória para ambos.

## Estados e transições

- Advogado · Criar escritório · estado 0

- Concluir — Etapas obrigatórias válidas e persistidas → `lawyer_onboarding_complete`.

## Critérios de aceite

- Editar bloco sem percorrer novamente todas as etapas.
- Concluir sem OAB e verificar bloqueios, mantendo perfil Cliente utilizável.
- Concluir onboarding sem formação preenchida.
- Concluir com os mínimos e sem foto ou biografia.
- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
