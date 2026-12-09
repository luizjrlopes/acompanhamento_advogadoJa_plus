# Dados pessoais — V1

**ID:** `identification` · **Rota de referência:** `/cadastro/dados-pessoais/identificacao` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Cadastro comum único. Não pedir nome de usuário nem RG.

- **DEC-CAD-001**: Nome, sobrenome, CPF e nascimento obrigatórios; nome do meio, nome social, gênero, foto, nacionalidade e estado civil opcionais. Nome e sobrenome aceitam termos compostos. Nome completo é derivado, sem campo independente. RG não é solicitado no cadastro comum.
- **DEC-CAD-002**: Remover nome de usuário do cadastro; utilizar e-mail para login e ID interno para referência da conta. 
- **DEC-CAD-003**: CPF único por identidade, normalizado e validado por dígitos verificadores, sem consulta oficial paga nem prova de titularidade na V1. Compartilhar CPF entre os perfis de uma conta. Validação matemática não comprova titularidade; tratar duplicidade sem vincular contas automaticamente.
- **DEC-CAD-004**: Na V1, todos os perfis exigem idade mínima de 18 anos. 
- **DEC-CAD-005**: Celular obrigatório, Brasil como padrão, formato internacional E.164; sem autenticação ou verificação por SMS na V1. Validação de formato por biblioteca gratuita; permitir outros DDIs. Confirmação de e-mail permanece independente.
- **DEC-CAD-006**: Endereço residencial obrigatório e privado, com estrutura internacional; reutilização de endereço em outros contextos depende de confirmação e gera cópia independente. País, CEP/código postal, logradouro, número ou S/N, complemento, bairro/distrito, região/UF e cidade conforme contexto do país. ViaCEP no Brasil com preenchimento manual quando indisponível. Endereço residencial não é automaticamente localização de busca, profissional, escritório ou fiscal.
- **DEC-CAD-007**: Foto pessoal opcional e compartilhada entre áreas; iniciais quando ausente. Imagem institucional do escritório independente. 
- **DEC-CAD-008**: Mínimo de oito caracteres, sem exigências de composição e sem troca periódica obrigatória; 2FA fora da V1. Permitir colar, mostrar/ocultar, usar gerenciadores e confirmar a senha. Manter recuperação por e-mail conforme decisões de autenticação.
- **DEC-CAD-012**: Preservar dados preenchidos em falha e permitir nova tentativa segura, sem duplicar conta. Erros de campo retornam ao bloco afetado; duplicidade orienta login ou recuperação. Bloquear envios concorrentes e permitir continuidade segura.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Nome | text | Sim |
| Nome do meio | text | Não / condicional conforme regra |
| Sobrenome | text | Sim |
| Nome social | text | Não / condicional conforme regra |
| CPF | text | Sim |
| Data de nascimento | date | Sim |
| Gênero | text | Não / condicional conforme regra |
| Nacionalidade | text | Não / condicional conforme regra |
| Estado civil | text | Não / condicional conforme regra |
| Foto de perfil | file | Não / condicional conforme regra |
| E-mail | email | Sim |
| Celular com DDI | tel | Sim |
| País / código do país | text | Sim |
| CEP / código postal | text | Sim |
| Logradouro | text | Sim |
| Número ou S/N | text | Sim |
| Complemento | text | Não / condicional conforme regra |
| Bairro | text | Não / condicional conforme regra |
| Distrito | text | Não / condicional conforme regra |
| Cidade | text | Sim |
| UF / região | text | Sim |
| Senha | password | Sim |
| Confirmar senha | password | Sim |

## Estados e transições

- Inicial
- Advogado · Criar conta · estado 0

- Continuar — Campos válidos → `consents`.

## Critérios de aceite

- Cadastrar com campos mínimos; aceitar nome composto e ausência dos opcionais.
- Não exigir nem exibir campo username no cadastro.
- Rejeitar CPF inválido e duplicado inclusive em criação concorrente.
- Bloquear cadastro de menor de 18 anos e aceitar a partir do aniversário de 18 anos.
- Validar números nacionais e internacionais; fluxo sem SMS.
- Alterar uma cópia sem alterar as demais; confirmar reutilização e testar fallback manual.
- Trocar foto da conta e verificar reflexo em Cliente e Advogado sem alterar logo do escritório.
- Validar limite mínimo e confirmação; não bloquear senha válida por ausência de símbolos.
- Simular falha transitória, erro de campo e envio duplo.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
