# Perfil inicial — V1

**ID:** `account_type` · **Rota de referência:** `/cadastro/tipo-conta` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Escolher primeiro perfil, não limitar identidade a um perfil.

- **DEC-ID-001**: Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo. Uma conta, uma sessão, sem duplicação de identidade ou credenciais. Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso. Ativar outro perfil não altera a identidade.
- **DEC-JOR-001**: Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis. Vale tanto Cliente → Advogado quanto Advogado → Cliente. Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la. A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado. Interromper o onboarding adicional não bloqueia áreas concluídas.
- **DEC-NAV-002**: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Cliente inicial → Home Cliente; Advogado inicial → Home Advogado. A área corrente é independente do perfil inicial.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Como deseja começar? | select | Sim |

## Estados e transições

- Inicial
- Advogado · Criar conta · estado 0

- Continuar — Perfil inicial selecionado → `identification`.

## Critérios de aceite

- Conta com Cliente, Advogado ou ambos; acesso a Escritório e Estudante conforme elegibilidade.
- Novo Cliente; novo Advogado; ativação nos dois sentidos; interrupção; tentativa de cadastro duplicado.
- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
