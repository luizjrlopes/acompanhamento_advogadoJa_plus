# Confirme sua localização — V1

**ID:** `client_location_confirm` · **Rota de referência:** `/cliente/onboarding/confirme-sua-localizacao` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Confirmar referência geocodificada, reutilizar até mudar endereço.

- **DEC-LOC-001**: Para concluir o onboarding Cliente, escolher referência de busca por GPS, endereço residencial confirmado ou outro endereço manual. Não exigir GPS; se negado ou indisponível, usar uma opção manual.
- **DEC-LOC-002**: Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão. ViaCEP para apoio ao endereço brasileiro e Geoapify na camada de geocodificação, com prioridade ao plano gratuito. Reutilizar coordenadas até alteração do endereço; permitir ajuste do ponto no mapa se impreciso.

## Estados e transições

- Inicial

- Confirmar — Referência escolhida → `client_contact_preferences`.
- Alterar — Novo endereço → `client_location_manual`.

## Critérios de aceite

- Concluir com GPS negado, endereço residencial ou endereço distinto.
- Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
