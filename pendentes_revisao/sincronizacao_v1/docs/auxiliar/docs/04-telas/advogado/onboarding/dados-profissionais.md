# Dados profissionais — V1

**ID:** `lawyer_professional` · **Rota de referência:** `/advogado/onboarding/dados-profissionais` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Nome reutilizado e personalizável; descrição e experiência opcionais.

- **DEC-PRO-002**: Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento. Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais.
- **DEC-CAD-007**: Foto pessoal opcional e compartilhada entre áreas; iniciais quando ausente. Imagem institucional do escritório independente. 

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Nome profissional | text | Sim |
| Ano de início | number | Não / condicional conforme regra |
| Descrição da atuação | multiline | Não / condicional conforme regra |
| Experiência profissional | multiline | Não / condicional conforme regra |

## Estados e transições

- Advogado · Criar escritório · estado 0

- Continuar — Nome disponível → `lawyer_oab`.

## Critérios de aceite

- Concluir com os mínimos e sem foto ou biografia.
- Trocar foto da conta e verificar reflexo em Cliente e Advogado sem alterar logo do escritório.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
