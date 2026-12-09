# Dados do escritório — V1

**ID:** `office_create_onboarding` · **Rota de referência:** `/advogado/onboarding/criar-escritorio` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Nome e responsável obrigatórios; endereço condicional e contatos opcionais.

- **DEC-ESC-001**: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Sem solicitação espontânea de ingresso. Mostrar módulo Escritório apenas após criação ou vínculo efetivo. OAB validada obrigatória para ambos.
- **DEC-ESC-002**: Advogado com OAB validada pode criar escritório individual ou coletivo, físico ou exclusivamente digital; criação na plataforma não constitui sociedade formal. Nome e advogado responsável obrigatórios; outros advogados opcionais. Endereço de atendimento obrigatório apenas se houver presencial; telefone, e-mail, WhatsApp institucionais opcionais, com possibilidade de reutilizar contatos profissionais. CNPJ opcional no cadastro; registro da sociedade na OAB exigido quando cadastrado como sociedade formal; logo e descrição opcionais.
- **DEC-ESC-003**: Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada. Encerrar vínculo anterior antes de ingressar em outro.
- **DEC-CAD-006**: Endereço residencial obrigatório e privado, com estrutura internacional; reutilização de endereço em outros contextos depende de confirmação e gera cópia independente. País, CEP/código postal, logradouro, número ou S/N, complemento, bairro/distrito, região/UF e cidade conforme contexto do país. ViaCEP no Brasil com preenchimento manual quando indisponível. Endereço residencial não é automaticamente localização de busca, profissional, escritório ou fiscal.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Nome do escritório | text | Sim |
| Modalidade de atendimento | select | Não / condicional conforme regra |
| CNPJ (opcional) | text | Não / condicional conforme regra |
| Sociedade formal? | select | Não / condicional conforme regra |
| Registro da sociedade na OAB (se formal) | text | Não / condicional conforme regra |
| UF do registro (se formal) | text | Não / condicional conforme regra |
| Logotipo | file | Não / condicional conforme regra |
| Descrição | multiline | Não / condicional conforme regra |
| Reutilizar contatos profissionais | checkbox | Não / condicional conforme regra |
| E-mail | email | Não / condicional conforme regra |
| Telefone | tel | Não / condicional conforme regra |
| WhatsApp | tel | Não / condicional conforme regra |
| Reutilizar endereço profissional mediante confirmação | checkbox | Não / condicional conforme regra |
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

- Salvar — Requisitos e autorização verificados → `lawyer_review`.

## Critérios de aceite

- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.
- Criar escritório digital individual sem telefone institucional; exigir endereço para presencial e registro quando sociedade formal.
- Impedir segundo vínculo ativo inclusive em concorrência.
- Alterar uma cópia sem alterar as demais; confirmar reutilização e testar fallback manual.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
