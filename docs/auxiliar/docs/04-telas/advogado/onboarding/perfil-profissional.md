# Perfil profissional — V1

**ID:** `lawyer_public` · **Rota de referência:** `/advogado/onboarding/perfil-profissional` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Localização profissional obrigatória, contatos públicos opcionais.

- **DEC-PRO-002**: Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento. Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais.
- **DEC-DISP-004**: Utilizar endereço profissional cadastrado, GPS ou outro endereço manual como referência do raio presencial. Não expor publicamente coordenadas exatas.
- **DEC-CAD-006**: Endereço residencial obrigatório e privado, com estrutura internacional; reutilização de endereço em outros contextos depende de confirmação e gera cópia independente. País, CEP/código postal, logradouro, número ou S/N, complemento, bairro/distrito, região/UF e cidade conforme contexto do país. ViaCEP no Brasil com preenchimento manual quando indisponível. Endereço residencial não é automaticamente localização de busca, profissional, escritório ou fiscal.
- **DEC-LOC-002**: Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão. ViaCEP para apoio ao endereço brasileiro e Geoapify na camada de geocodificação, com prioridade ao plano gratuito. Reutilizar coordenadas até alteração do endereço; permitir ajuste do ponto no mapa se impreciso.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Biografia profissional | multiline | Não / condicional conforme regra |
| Site | url | Não / condicional conforme regra |
| LinkedIn | url | Não / condicional conforme regra |
| Instagram | url | Não / condicional conforme regra |
| Origem da localização | select | Sim |
| País / código do país | text | Não / condicional conforme regra |
| CEP / código postal | text | Não / condicional conforme regra |
| Logradouro | text | Não / condicional conforme regra |
| Número ou S/N | text | Não / condicional conforme regra |
| Complemento | text | Não / condicional conforme regra |
| Bairro | text | Não / condicional conforme regra |
| Distrito | text | Não / condicional conforme regra |
| Cidade | text | Não / condicional conforme regra |
| UF / região | text | Não / condicional conforme regra |

## Estados e transições

- Advogado · Criar escritório · estado 0

- Continuar — Localização confirmada → `lawyer_availability`.

## Critérios de aceite

- Concluir com os mínimos e sem foto ou biografia.
- Testar três origens de localização e cálculo do raio.
- Alterar uma cópia sem alterar as demais; confirmar reutilização e testar fallback manual.
- Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
