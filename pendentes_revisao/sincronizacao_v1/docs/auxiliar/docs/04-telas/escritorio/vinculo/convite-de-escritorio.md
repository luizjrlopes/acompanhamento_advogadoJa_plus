# Convite de escritório — V1

**ID:** `office_invitation` · **Rota de referência:** `/advogado/escritorio/vinculo/convite-de-escritorio` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Sem aceite manual. Convites expirados/cancelados não geram vínculo.

- **DEC-ESC-001**: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Sem solicitação espontânea de ingresso. Mostrar módulo Escritório apenas após criação ou vínculo efetivo. OAB validada obrigatória para ambos.
- **DEC-ESC-003**: Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada. Encerrar vínculo anterior antes de ingressar em outro.
- **DEC-ESC-004**: Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo. Aceitar convite a pessoa ainda não cadastrada; encaminhar para cadastro/onboarding. Conta existente pode receber notificação interna. Não exigir CPF para convidar; vínculo definitivo referencia ID interno do advogado. Exigir inscrição correspondente validada, OAB principal validada para acesso profissional e ausência de outro vínculo ativo. Convite expirado ou cancelado não gera vínculo. Reenvio inicia novo prazo de 72 horas; se validação demorar, requer novo convite. Sem aceite manual adicional para efetivar ingresso.
- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.

## Estados e transições

- Advogado · Convite de escritório · estado 0
- Convite expirado ou cancelado

- Validação — Convite válido e elegibilidade → `lawyer_validacao_da_oab`.
- Vínculo automático — Evento confiável com requisitos → `office_home`.
- Criar — OAB validada, sem vínculo → `office_create`.

## Critérios de aceite

- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.
- Impedir segundo vínculo ativo inclusive em concorrência.
- Testar não cadastrado, já validado, inscrição suplementar, expiração, cancelamento, reenvio, inscrição divergente e vínculo concorrente.
- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
