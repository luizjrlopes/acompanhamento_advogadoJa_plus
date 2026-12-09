# Perfis e áreas — V1

**ID:** `profiles_areas` · **Rota de referência:** `Rota a definir` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Ativar outro perfil autenticado; reaproveitar dados e manter perfil ativo.

- **DEC-ID-001**: Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo. Uma conta, uma sessão, sem duplicação de identidade ou credenciais. Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso. Ativar outro perfil não altera a identidade.
- **DEC-JOR-001**: Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis. Vale tanto Cliente → Advogado quanto Advogado → Cliente. Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la. A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado. Interromper o onboarding adicional não bloqueia áreas concluídas.
- **DEC-NAV-001**: Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados. Configurações da conta e Perfis e áreas são permanentes. Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas. Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.
- **DEC-NAV-002**: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Cliente inicial → Home Cliente; Advogado inicial → Home Advogado. A área corrente é independente do perfil inicial.
- **DEC-JOR-002**: Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional. Etapa incompleta pode precisar ser preenchida novamente. Outro perfil já habilitado continua utilizável.

## Estados e transições

- Advogado · Vínculo com escritório · estado 0
- Advogado → Cliente

- Ativar Advogado — Cliente ativo; onboarding independente → `lawyer_academic`.
- Ativar Cliente — Advogado ativo; onboarding independente → `client_onboarding_location`.

## Critérios de aceite

- Conta com Cliente, Advogado ou ambos; acesso a Escritório e Estudante conforme elegibilidade.
- Novo Cliente; novo Advogado; ativação nos dois sentidos; interrupção; tentativa de cadastro duplicado.
- Simular só Cliente, só Advogado e ambos.
- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.
- Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
