# Disponibilidade inicial — V1

**ID:** `lawyer_availability` · **Rota de referência:** `/advogado/onboarding/disponibilidade-inicial` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Modalidade obrigatória; sem teto de raio.

- **DEC-PRO-002**: Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento. Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais.
- **DEC-DISP-001**: Agenda semanal alterna Online no início e Offline no fim; advogado pode mudar manualmente para qualquer estado a qualquer momento, inclusive fora da agenda, até a próxima transição programada. Alteração manual não muda a agenda. Sem OAB validada, não fica Online. Atendimentos já iniciados continuam; Offline impede novas solicitações.
- **DEC-DISP-003**: Na V1, raio presencial definido livremente pelo advogado, sem teto de produto; online sem restrição de distância; híbrido aplica raio apenas ao presencial. Preferências editáveis posteriormente.
- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Modalidade de atendimento | select | Sim |
| Raio presencial em km | number | Não / condicional conforme regra |
| Receber notificações | checkbox | Não / condicional conforme regra |

## Estados e transições

- Advogado · Criar escritório · estado 0

- Continuar — Modalidade selecionada → `office_intent`.

## Critérios de aceite

- Concluir com os mínimos e sem foto ou biografia.
- Testar mudança manual nos dois sentidos, próxima transição, ausência de validação e atendimento existente.
- Testar raio configurável e busca online sem limitação geográfica.
- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
