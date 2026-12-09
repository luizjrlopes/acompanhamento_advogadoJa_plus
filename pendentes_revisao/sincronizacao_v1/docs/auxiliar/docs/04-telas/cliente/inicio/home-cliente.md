# Home Cliente — V1

**ID:** `client_home` · **Rota de referência:** `/cliente/home` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo. A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.

- **DEC-ID-001**: Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo. Uma conta, uma sessão, sem duplicação de identidade ou credenciais. Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso. Ativar outro perfil não altera a identidade.
- **DEC-NAV-002**: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Cliente inicial → Home Cliente; Advogado inicial → Home Advogado. A área corrente é independente do perfil inicial.
- **DEC-NAV-003**: O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo. Menu representa todos os acessos autorizados; header representa a tela corrente. Estudante não aparece no onboarding de Cliente/Advogado. Preservar cores, fundos, marca, ícones e componentes visuais existentes.

## Critérios de aceite

- Conta com Cliente, Advogado ou ambos; acesso a Escritório e Estudante conforme elegibilidade.
- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.
- Navegar pelas três áreas, mantendo a mesma conta e Home inicial; conferir a mudança do subtítulo.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
