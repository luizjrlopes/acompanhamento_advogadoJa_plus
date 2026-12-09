# Localização de busca — V1

**ID:** `client_onboarding_location` · **Rota de referência:** `/cliente/onboarding/localizacao` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Localização obrigatória; três origens, com confirmação.

- **DEC-LOC-001**: Para concluir o onboarding Cliente, escolher referência de busca por GPS, endereço residencial confirmado ou outro endereço manual. Não exigir GPS; se negado ou indisponível, usar uma opção manual.
- **DEC-LOC-002**: Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão. ViaCEP para apoio ao endereço brasileiro e Geoapify na camada de geocodificação, com prioridade ao plano gratuito. Reutilizar coordenadas até alteração do endereço; permitir ajuste do ponto no mapa se impreciso.
- **DEC-CAD-006**: Endereço residencial obrigatório e privado, com estrutura internacional; reutilização de endereço em outros contextos depende de confirmação e gera cópia independente. País, CEP/código postal, logradouro, número ou S/N, complemento, bairro/distrito, região/UF e cidade conforme contexto do país. ViaCEP no Brasil com preenchimento manual quando indisponível. Endereço residencial não é automaticamente localização de busca, profissional, escritório ou fiscal.

## Estados e transições

- Inicial

- GPS — Permissão concedida → `client_location_confirm`.
- GPS — Negado ou indisponível → `client_location_unavailable`.
- Residencial — Confirmar endereço completo → `client_location_confirm`.
- Outro endereço — Entrada manual → `client_location_manual`.

## Critérios de aceite

- Concluir com GPS negado, endereço residencial ou endereço distinto.
- Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor.
- Alterar uma cópia sem alterar as demais; confirmar reutilização e testar fallback manual.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
