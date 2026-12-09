# Disponibilidade — V1

**ID:** `lawyer_disponibilidade` · **Rota de referência:** `/advogado/disponibilidade/disponibilidade` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Agenda automática e override manual; sem OAB validada não fica Online.

- **DEC-DISP-001**: Agenda semanal alterna Online no início e Offline no fim; advogado pode mudar manualmente para qualquer estado a qualquer momento, inclusive fora da agenda, até a próxima transição programada. Alteração manual não muda a agenda. Sem OAB validada, não fica Online. Atendimentos já iniciados continuam; Offline impede novas solicitações.
- **DEC-DISP-002**: Configurar dias, múltiplos intervalos por dia, horários diferentes, cópia para outros dias e fuso horário. Impedir sobreposição.
- **DEC-DISP-003**: Na V1, raio presencial definido livremente pelo advogado, sem teto de produto; online sem restrição de distância; híbrido aplica raio apenas ao presencial. Preferências editáveis posteriormente.
- **DEC-DISP-004**: Utilizar endereço profissional cadastrado, GPS ou outro endereço manual como referência do raio presencial. Não expor publicamente coordenadas exatas.
- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.

## Estados e transições

- Advogado · Atendimento presencial · estado 0
- OAB validada · Offline

- Agenda — Configurar dias e intervalos → `lawyer_agenda_semanal`.
- Preferências — Modalidade → `lawyer_preferencias_de_atendimento`.
- Raio — Referência e raio → `radius`.

## Critérios de aceite

- Testar mudança manual nos dois sentidos, próxima transição, ausência de validação e atendimento existente.
- Testar dois turnos, cópia, conflito e transição no fuso configurado.
- Testar raio configurável e busca online sem limitação geográfica.
- Testar três origens de localização e cálculo do raio.
- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
