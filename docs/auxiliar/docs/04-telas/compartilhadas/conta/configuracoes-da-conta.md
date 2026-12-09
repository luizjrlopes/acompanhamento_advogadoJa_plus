# Configurações da conta — V1

**ID:** `account_settings` · **Rota de referência:** `Rota a definir` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Seção independente; preservar destinos existentes. Conteúdo detalhado pendente.

- **DEC-NAV-001**: Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados. Configurações da conta e Perfis e áreas são permanentes. Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas. Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.
- **DEC-ID-001**: Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo. Uma conta, uma sessão, sem duplicação de identidade ou credenciais. Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso. Ativar outro perfil não altera a identidade.

## Estados e transições

- Advogado · Vínculo com escritório · estado 0

- Perfis e áreas — Conta autenticada → `profiles_areas`.

## Critérios de aceite

- Simular só Cliente, só Advogado e ambos.
- Conta com Cliente, Advogado ou ambos; acesso a Escritório e Estudante conforme elegibilidade.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
