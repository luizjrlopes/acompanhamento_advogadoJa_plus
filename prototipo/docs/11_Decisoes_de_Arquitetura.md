# AdvogadoJá Plus — Decisões de arquitetura e produto

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Registro e governança

Decisões não são perguntas pendentes. O registro oficial do visualizador contém decisões aprovadas em `dados/decisoes.json`, com identificador independente do questionário, categoria, escopos, origem, decisão, regras e critérios de aceite. A associação Qxxx é rastreabilidade opcional; outras decisões podem surgir diretamente de discussões técnicas. Escopos podem abranger geral, Flutter, Next.js, Node.js, MongoDB, Firebase e infraestrutura. Não presumir aprovação de tecnologia, endpoint ou modelagem a partir do escopo.

## 2. Diretrizes arquiteturais do Projeto 16

As diretrizes abaixo consolidam a organização acordada para o visualizador. Os IDs são identificadores documentais desta edição, sem modificar o registro JSON de produto.

| ID documental | Decisão | Escopo |
|---|---|---|
| ARQ-001 | Separar o motor de telas do motor do visualizador. | Visualizador |
| ARQ-002 | Preservar o contrato JSON canônico e manter uma definição modular por tela, layout e componente. | Visualizador / compartilhado |
| ARQ-003 | Renderizar a aplicação em região isolada da interface externa. | Visualizador |
| ARQ-004 | Priorizar a tela, com controles externos temporários e barra inferior. | Visualizador |
| ARQ-005 | Tratar seções e estados como partes da página e jornadas como referências; não duplicar telas. | Compartilhado |
| ARQ-006 | Exportar artefatos autocontidos a partir de uma única fonte modular vigente; não acumular versões legadas. | Visualizador / distribuição |

## 3. Decisões de produto registradas

Transcrição do conteúdo aprovado na base v1.1. Para edição estruturada, consulte o registro JSON; os IDs e escopos originais foram mantidos.

### DEC-AUTH-001 — Intervalo de reenvio da confirmação

**Escopo:** geral. **Origem:** Q001, C01-D13.

Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail.

- Apresentar a espera antes de disponibilizar novo reenvio.
- Preservar as demais regras de confirmação existentes.

### DEC-AUTH-002 — Limite de reenvios por conta

**Escopo:** node, firebase. **Origem:** Q002, C01-D13.

Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase.

- Controle por conta no Node.
- Preservar cotas e mecanismos nativos do Firebase.

### DEC-AUTH-003 — Validade do link de confirmação

**Escopo:** node. **Origem:** Q003, C01-D10, C01-D13.

Link de confirmação de e-mail válido por 24 horas no Node.

- Separar confirmação de e-mail da recuperação de senha.
- Não liberar acesso protegido sem confirmação válida.

### DEC-AUTH-004 — Feedback do reenvio

**Escopo:** geral. **Origem:** Q004, C01-D13.

Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa.

- Não afirmar entrega efetiva do e-mail apenas pela aceitação da solicitação.
- Nova tentativa respeita intervalo e limite.

### DEC-AUTH-005 — Links expirados, inválidos ou já confirmados

**Escopo:** geral. **Origem:** Q005, C01-D13.

Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login.

- Não liberar acesso a partir de link inválido.
- Reenvio condicionado a credenciais válidas e limites aplicáveis.

### DEC-AUTH-006 — Validade da recuperação de senha

**Escopo:** node, firebase. **Origem:** Q006, C01-D09.

Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions.

- Não forçar 60 minutos no Firebase.
- Preservar as regras de recuperação existentes.

### DEC-ID-001 — Identidade única e perfis simultâneos

**Escopo:** geral. **Origem:** Q007.

Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo.

- Uma conta, uma sessão, sem duplicação de identidade ou credenciais.
- Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso.
- Ativar outro perfil não altera a identidade.

### DEC-JOR-001 — Onboarding independente por perfil

**Escopo:** geral. **Origem:** Q007.1, Q007.

Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis.

- Vale tanto Cliente → Advogado quanto Advogado → Cliente.
- Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la.
- A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado.
- Interromper o onboarding adicional não bloqueia áreas concluídas.

### DEC-NAV-001 — Configurações independentes e segregadas

**Escopo:** geral. **Origem:** Q007.2.

Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados.

- Configurações da conta e Perfis e áreas são permanentes.
- Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas.
- Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.

### DEC-NAV-002 — Home inicial pelo primeiro perfil

**Escopo:** geral. **Origem:** Discussão posterior à Q007.2.

A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão.

- Cliente inicial → Home Cliente; Advogado inicial → Home Advogado.
- A área corrente é independente do perfil inicial.

### DEC-NAV-003 — Header contextual, sem soma de perfis

**Escopo:** geral. **Origem:** Discussão posterior à Q007.2.

O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.

- Menu representa todos os acessos autorizados; header representa a tela corrente.
- Estudante não aparece no onboarding de Cliente/Advogado.
- Preservar cores, fundos, marca, ícones e componentes visuais existentes.

### DEC-SEG-001 — Permissões independentes por área

**Escopo:** geral. **Origem:** Discussão posterior à Q007.2.

O acesso e as operações dependem das permissões da respectiva área; possuir um perfil não concede todos os direitos de outra área ou de administração de escritório.

- Distinguir identidade, perfil inicial, contexto atual, vínculo, plano e permissão.
- Menu/header não substituem autorização da operação no sistema.

## 4. Evolução

Novas decisões são registradas após aprovação com ID estável, data, escopo, justificativa, regras, referências e critérios de aceite. Não inclua perguntas abertas no catálogo de decisões. Diferencie definição aprovada de implementação e homologação. Uma decisão substituída deve ser atualizada de forma rastreável na fonte oficial, sem incluir cópias de telas antigas na distribuição.
