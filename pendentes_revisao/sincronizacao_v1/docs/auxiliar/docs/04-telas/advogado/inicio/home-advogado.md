# Home Advogado — V1

**ID:** `lawyer_home` · **Rota de referência:** `/advogado/home` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.

- **DEC-OAB-002**: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório. Perfil Cliente permanece independente. Aplicar autorização real, não somente ocultação na interface.
- **DEC-NAV-002**: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Cliente inicial → Home Cliente; Advogado inicial → Home Advogado. A área corrente é independente do perfil inicial.
- **DEC-NAV-003**: O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo. Menu representa todos os acessos autorizados; header representa a tela corrente. Estudante não aparece no onboarding de Cliente/Advogado. Preservar cores, fundos, marca, ícones e componentes visuais existentes.

## Critérios de aceite

- Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.
- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.
- Navegar pelas três áreas, mantendo a mesma conta e Home inicial; conferir a mudança do subtítulo.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
