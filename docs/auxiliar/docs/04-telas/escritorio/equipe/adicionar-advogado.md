# Convidar advogado — V1

**ID:** `office_adicionar_advogado` · **Rota de referência:** `/advogado/escritorio/equipe/adicionar-advogado` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Convite por inscrição principal ou suplementar, sem CPF; autorização granular Q075 pendente.

- **DEC-ESC-003**: Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada. Encerrar vínculo anterior antes de ingressar em outro.
- **DEC-ESC-004**: Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo. Aceitar convite a pessoa ainda não cadastrada; encaminhar para cadastro/onboarding. Conta existente pode receber notificação interna. Não exigir CPF para convidar; vínculo definitivo referencia ID interno do advogado. Exigir inscrição correspondente validada, OAB principal validada para acesso profissional e ausência de outro vínculo ativo. Convite expirado ou cancelado não gera vínculo. Reenvio inicia novo prazo de 72 horas; se validação demorar, requer novo convite. Sem aceite manual adicional para efetivar ingresso.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Número da OAB | text | Sim |
| UF da inscrição | select | Sim |
| E-mail do convidado | email | Sim |

## Estados e transições

- Advogado · Equipe jurídica · estado 0

- Enviar — Operador autorizado; validade 72h → `office_invited`.

## Critérios de aceite

- Impedir segundo vínculo ativo inclusive em concorrência.
- Testar não cadastrado, já validado, inscrição suplementar, expiração, cancelamento, reenvio, inscrição divergente e vínculo concorrente.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
