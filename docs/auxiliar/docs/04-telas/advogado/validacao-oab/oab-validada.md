# OAB validada — V1

**ID:** `oab_ok` · **Rota de referência:** `/advogado/validacao-oab/oab-validada` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Notificar aprovação e liberar elegibilidade.

- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.
- **DEC-OAB-003**: Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado. Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding. Manter restrições até aprovação.
- **DEC-OAB-004**: Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação. Alterar foto/biografia não exige revalidação. Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis. Sem consulta automática periódica na V1.
- **DEC-ESC-004**: Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo. Aceitar convite a pessoa ainda não cadastrada; encaminhar para cadastro/onboarding. Conta existente pode receber notificação interna. Não exigir CPF para convidar; vínculo definitivo referencia ID interno do advogado. Exigir inscrição correspondente validada, OAB principal validada para acesso profissional e ausência de outro vínculo ativo. Convite expirado ou cancelado não gera vínculo. Reenvio inicia novo prazo de 72 horas; se validação demorar, requer novo convite. Sem aceite manual adicional para efetivar ingresso.

## Estados e transições

- Advogado · OAB validada · estado 0

- Voltar — Acesso profissional habilitado → `lawyer_home`.

## Critérios de aceite

- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.
- Testar aprovação, reprovação com e sem motivo e reenvio.
- Testar alterações, suspensão, notificação e restabelecimento.
- Testar não cadastrado, já validado, inscrição suplementar, expiração, cancelamento, reenvio, inscrição divergente e vínculo concorrente.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
