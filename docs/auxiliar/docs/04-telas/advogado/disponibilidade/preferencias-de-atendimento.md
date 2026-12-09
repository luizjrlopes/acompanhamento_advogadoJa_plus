# Preferências de atendimento — V1

**ID:** `lawyer_preferencias_de_atendimento` · **Rota de referência:** `/advogado/disponibilidade/preferencias-de-atendimento` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Raio livre e origem da localização confirmada.

- **DEC-DISP-003**: Na V1, raio presencial definido livremente pelo advogado, sem teto de produto; online sem restrição de distância; híbrido aplica raio apenas ao presencial. Preferências editáveis posteriormente.
- **DEC-DISP-004**: Utilizar endereço profissional cadastrado, GPS ou outro endereço manual como referência do raio presencial. Não expor publicamente coordenadas exatas.
- **DEC-LOC-002**: Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão. ViaCEP para apoio ao endereço brasileiro e Geoapify na camada de geocodificação, com prioridade ao plano gratuito. Reutilizar coordenadas até alteração do endereço; permitir ajuste do ponto no mapa se impreciso.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Modalidade | select | Sim |
| Raio presencial (km) | number | Não / condicional conforme regra |
| Referência geográfica | select | Sim |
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

- Advogado · Preferências · estado 0

- Salvar — Dados válidos → `availability_ok`.

## Critérios de aceite

- Testar raio configurável e busca online sem limitação geográfica.
- Testar três origens de localização e cálculo do raio.
- Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
