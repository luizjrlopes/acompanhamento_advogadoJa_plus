# Cadastro profissional concluído — V1

**ID:** `lawyer_onboarding_complete` · **Rota de referência:** `/advogado/onboarding/cadastro-profissional-concluido` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Acessar Home com restrições se OAB não validada.

- **DEC-PRO-005**: Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito. Editar dados e acompanhar validação; revisão conforme DEC-CAD-011. Criar ou ingressar em escritório somente com OAB validada.
- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.

## Estados e transições

- Advogado · Criar escritório · estado 0

- Começar — Perfil concluído → `lawyer_home`.

## Critérios de aceite

- Concluir sem OAB e verificar bloqueios, mantendo perfil Cliente utilizável.
- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
