# AdvogadoJá Plus — Regras vigentes V1

**Autoridade:** `modulo_10/decisoes/registro.json` (45 registros, 40/93 questões). A regra aprovada prevalece sobre referências anteriores. Este documento não declara implementação ou homologação.

## Identidade e áreas

### Identidade única e perfis simultâneos — DEC-ID-001

Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo.

- Uma conta, uma sessão, sem duplicação de identidade ou credenciais.
- Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso.
- Ativar outro perfil não altera a identidade.

### Onboarding independente por perfil — DEC-JOR-001

Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis.

- Vale tanto Cliente → Advogado quanto Advogado → Cliente.
- Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la.
- A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado.
- Interromper o onboarding adicional não bloqueia áreas concluídas.

### Configurações independentes e segregadas — DEC-NAV-001

Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados.

- Configurações da conta e Perfis e áreas são permanentes.
- Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas.
- Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.

### Home inicial pelo primeiro perfil — DEC-NAV-002

A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão.

- Cliente inicial → Home Cliente; Advogado inicial → Home Advogado.
- A área corrente é independente do perfil inicial.

### Header contextual, sem soma de perfis — DEC-NAV-003

O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.

- Menu representa todos os acessos autorizados; header representa a tela corrente.
- Estudante não aparece no onboarding de Cliente/Advogado.
- Preservar cores, fundos, marca, ícones e componentes visuais existentes.

### Permissões independentes por área — DEC-SEG-001

O acesso e as operações dependem das permissões da respectiva área; possuir um perfil não concede todos os direitos de outra área ou de administração de escritório.

- Distinguir identidade, perfil inicial, contexto atual, vínculo, plano e permissão.
- Menu/header não substituem autorização da operação no sistema.

### Retomada por etapas concluídas — DEC-JOR-002

Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional.

- Etapa incompleta pode precisar ser preenchida novamente.
- Outro perfil já habilitado continua utilizável.

### Formação acadêmica opcional no onboarding — DEC-PRO-001

Todos os dados acadêmicos do advogado são opcionais na V1; podem ser preenchidos posteriormente.



### Dados e apresentação profissional — DEC-PRO-002

Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento.

- Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais.

### Inscrições OAB principal e suplementares — DEC-PRO-003

A inscrição principal é necessária para validar e habilitar operações profissionais, mas pode ser informada após onboarding. Inscrições suplementares são opcionais, múltiplas e validadas individualmente.

- Número e UF identificam a inscrição; impedir duplicidade; status controlado pelo sistema.
- Comprovação adicional quando necessária; sem inscrição principal validada não criar nem receber atendimentos.

### Preservar áreas e especialidades implementadas — DEC-PRO-004

Preservar o catálogo, a seleção de áreas de atuação e as especialidades já implementadas; não substituir por catálogo do HTML cadastral auxiliar.



### Conclusão profissional independente da OAB — DEC-PRO-005

Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito.

- Editar dados e acompanhar validação; revisão conforme DEC-CAD-011.
- Criar ou ingressar em escritório somente com OAB validada.

### Escritório opcional e ingresso somente por convite — DEC-ESC-001

No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite.

- Sem solicitação espontânea de ingresso.
- Mostrar módulo Escritório apenas após criação ou vínculo efetivo.
- OAB validada obrigatória para ambos.

### Validação manual da OAB na V1 — DEC-OAB-001

Administração realiza validação manual por fonte oficial gratuita, sem contratação de serviços pagos na V1.

- Conferir dados e situação da inscrição; solicitar comprovação adicional quando necessária.
- Consulta cadastral isolada não comprova titularidade.

### Matriz de acesso sem OAB validada — DEC-OAB-002

Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório.

- Perfil Cliente permanece independente.
- Aplicar autorização real, não somente ocultação na interface.

### Resultado, correção e reenvio da OAB — DEC-OAB-003

Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado.

- Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding.
- Manter restrições até aprovação.

### Revalidação e revogação da OAB — DEC-OAB-004

Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação.

- Alterar foto/biografia não exige revalidação.
- Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis.
- Sem consulta automática periódica na V1.

### Escritório individual, coletivo, físico ou digital — DEC-ESC-002

Advogado com OAB validada pode criar escritório individual ou coletivo, físico ou exclusivamente digital; criação na plataforma não constitui sociedade formal.

- Nome e advogado responsável obrigatórios; outros advogados opcionais.
- Endereço de atendimento obrigatório apenas se houver presencial; telefone, e-mail, WhatsApp institucionais opcionais, com possibilidade de reutilizar contatos profissionais.
- CNPJ opcional no cadastro; registro da sociedade na OAB exigido quando cadastrado como sociedade formal; logo e descrição opcionais.

### Vínculo exclusivo e papéis do escritório — DEC-ESC-003

Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada.

- Encerrar vínculo anterior antes de ingressar em outro.

### Convite por OAB e ingresso automático em 72 horas — DEC-ESC-004

Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo.

- Aceitar convite a pessoa ainda não cadastrada; encaminhar para cadastro/onboarding. Conta existente pode receber notificação interna.
- Não exigir CPF para convidar; vínculo definitivo referencia ID interno do advogado.
- Exigir inscrição correspondente validada, OAB principal validada para acesso profissional e ausência de outro vínculo ativo.
- Convite expirado ou cancelado não gera vínculo. Reenvio inicia novo prazo de 72 horas; se validação demorar, requer novo convite.
- Sem aceite manual adicional para efetivar ingresso.

Ver regras completas em [Regras vigentes V1](AdvogadoJa_Plus_Regras_Vigentes_V1.md). A versão v1.0 foi retirada da documentação vigente; não usar subtítulo combinado.
