# OAB em análise — V1

**ID:** `oab_review` · **Rota de referência:** `/advogado/validacao-oab/em-analise` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Aguardar decisão administrativa; sem bloqueio de Cliente.

- **DEC-OAB-001**: Administração realiza validação manual por fonte oficial gratuita, sem contratação de serviços pagos na V1. Conferir dados e situação da inscrição; solicitar comprovação adicional quando necessária. Consulta cadastral isolada não comprova titularidade.
- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.
- **DEC-OAB-003**: Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado. Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding. Manter restrições até aprovação.

## Estados e transições

- Advogado · Corrigir documentação · estado 0

- Aprovação — Evento administrativo → `oab_ok`.
- Reprovação — Evento administrativo → `oab_fix`.

## Critérios de aceite

- Registrar análise e resultado manual; verificar comprovação quando exigida.
- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.
- Testar aprovação, reprovação com e sem motivo e reenvio.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
