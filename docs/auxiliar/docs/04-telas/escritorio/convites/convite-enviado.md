# Convite enviado — V1

**ID:** `office_invited` · **Rota de referência:** `/advogado/escritorio/convites/convite-enviado` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Prazo inicia no envio; reenvio inicia novo prazo.

- **DEC-ESC-004**: Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo. Aceitar convite a pessoa ainda não cadastrada; encaminhar para cadastro/onboarding. Conta existente pode receber notificação interna. Não exigir CPF para convidar; vínculo definitivo referencia ID interno do advogado. Exigir inscrição correspondente validada, OAB principal validada para acesso profissional e ausência de outro vínculo ativo. Convite expirado ou cancelado não gera vínculo. Reenvio inicia novo prazo de 72 horas; se validação demorar, requer novo convite. Sem aceite manual adicional para efetivar ingresso.

## Estados e transições

- Advogado · Equipe jurídica · estado 0

- Ver convites — Consultar registros → `office_invites`.

## Critérios de aceite

- Testar não cadastrado, já validado, inscrição suplementar, expiração, cancelamento, reenvio, inscrição divergente e vínculo concorrente.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
