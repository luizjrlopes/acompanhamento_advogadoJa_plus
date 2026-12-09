# Informe sua localização — V1

**ID:** `client_location_manual` · **Rota de referência:** `/cliente/onboarding/informe-sua-localizacao` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Endereço completo, coordenadas e ajuste de ponto.

- **DEC-LOC-001**: Para concluir o onboarding Cliente, escolher referência de busca por GPS, endereço residencial confirmado ou outro endereço manual. Não exigir GPS; se negado ou indisponível, usar uma opção manual.
- **DEC-LOC-002**: Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão. ViaCEP para apoio ao endereço brasileiro e Geoapify na camada de geocodificação, com prioridade ao plano gratuito. Reutilizar coordenadas até alteração do endereço; permitir ajuste do ponto no mapa se impreciso.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| País / código do país | text | Sim |
| CEP / código postal | text | Sim |
| Logradouro | text | Sim |
| Número ou S/N | text | Sim |
| Complemento | text | Não / condicional conforme regra |
| Bairro | text | Não / condicional conforme regra |
| Distrito | text | Não / condicional conforme regra |
| Cidade | text | Sim |
| UF / região | text | Sim |

## Estados e transições

- Inicial

- Confirmar — Endereço válido e ponto confirmado → `client_location_confirm`.

## Critérios de aceite

- Concluir com GPS negado, endereço residencial ou endereço distinto.
- Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
