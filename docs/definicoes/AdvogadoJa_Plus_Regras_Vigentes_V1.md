# AdvogadoJá Plus — Regras vigentes V1

**Autoridade:** `modulo_10/decisoes/registro.json` (45 registros, 40/93 questões). A regra aprovada prevalece sobre referências anteriores. Este documento não declara implementação ou homologação.

## Identidade e navegação

### DEC-ID-001 — Identidade única e perfis simultâneos (Q007)

Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo.

- Uma conta, uma sessão, sem duplicação de identidade ou credenciais.
- Escritório é subordinado à Área Profissional; Estudante é uma área independente por direito de acesso.
- Ativar outro perfil não altera a identidade.

**Aceite:** Conta com Cliente, Advogado ou ambos; acesso a Escritório e Estudante conforme elegibilidade.

**Observação:** Campos obrigatórios definidos em DEC-CAD-001 a DEC-CAD-010. Autorização interna de escritório e contratação de IA não definidas.

### DEC-JOR-001 — Onboarding independente por perfil (Q007.1, Q007)

Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis.

- Vale tanto Cliente → Advogado quanto Advogado → Cliente.
- Tentativa de novo cadastro com identidade existente deve orientar acesso à conta existente, não duplicá-la.
- A habilitação acontece após autenticação válida; não vincular perfil só com CPF/e-mail informado.
- Interromper o onboarding adicional não bloqueia áreas concluídas.

**Aceite:** Novo Cliente; novo Advogado; ativação nos dois sentidos; interrupção; tentativa de cadastro duplicado.

**Observação:** Retomada definida em DEC-JOR-002; escritório opcional em DEC-ESC-001. Destino imediato após conclusão adicional ainda não fechado.

### DEC-NAV-001 — Configurações independentes e segregadas (Q007.2)

Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados.

- Configurações da conta e Perfis e áreas são permanentes.
- Configurações de Cliente somente para Cliente; Configurações de Advogado somente para Advogado. Com ambos, mostrar ambas.
- Retirar Configurações duplicadas das áreas. Preservar os destinos específicos existentes.

**Aceite:** Simular só Cliente, só Advogado e ambos.

**Observação:** Conteúdo exato das configurações comuns e de Escritório, centralização de Planos/Meu perfil e novos identificadores não foram aprovados.

### DEC-NAV-002 — Home inicial pelo primeiro perfil (Discussão posterior à Q007.2)

A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão.

- Cliente inicial → Home Cliente; Advogado inicial → Home Advogado.
- A área corrente é independente do perfil inicial.

**Aceite:** Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.

**Observação:** Não define contingência para perfil inicial indisponível nem deep links.

### DEC-NAV-003 — Header contextual, sem soma de perfis (Discussão posterior à Q007.2)

O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.

- Menu representa todos os acessos autorizados; header representa a tela corrente.
- Estudante não aparece no onboarding de Cliente/Advogado.
- Preservar cores, fundos, marca, ícones e componentes visuais existentes.

**Aceite:** Navegar pelas três áreas, mantendo a mesma conta e Home inicial; conferir a mudança do subtítulo.

**Observação:** Escritório e telas compartilhadas ainda não têm rótulo aprovado. A preferência discutida para onboarding é exibir somente o perfil em ativação; não promover essa preferência a regra fechada.

### DEC-SEG-001 — Permissões independentes por área (Discussão posterior à Q007.2)

O acesso e as operações dependem das permissões da respectiva área; possuir um perfil não concede todos os direitos de outra área ou de administração de escritório.

- Distinguir identidade, perfil inicial, contexto atual, vínculo, plano e permissão.
- Menu/header não substituem autorização da operação no sistema.

**Aceite:** Verificar acesso direto não autorizado e restrição de operações internas de escritório.

**Observação:** Matriz sem OAB em DEC-OAB-002; vínculo exclusivo em DEC-ESC-003. Endpoints, regras físicas e gestão interna Q075 ainda não definidos.

### DEC-JOR-002 — Retomada por etapas concluídas (Q020, C01-P04)

Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional.

- Etapa incompleta pode precisar ser preenchida novamente.
- Outro perfil já habilitado continua utilizável.

**Aceite:** Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

**Observação:** Substitui a premissa anterior de rascunho local e gravação apenas ao final; persistência física e mecanismo de retomada a conciliar com C01-D02/D08.

## Autenticação

### DEC-AUTH-001 — Intervalo de reenvio da confirmação (Q001, C01-D13)

Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail.

- Apresentar a espera antes de disponibilizar novo reenvio.
- Preservar as demais regras de confirmação existentes.

**Aceite:** Verificar intervalo de 60 segundos e que a nova tentativa respeita os demais limites.

**Observação:** Detalhes de armazenamento do controle e contador devem ser conciliados com C01-D13; não implicam aprovação de schema.

### DEC-AUTH-002 — Limite de reenvios por conta (Q002, C01-D13)

Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase.

- Controle por conta no Node.
- Preservar cotas e mecanismos nativos do Firebase.

**Aceite:** Verificar o bloqueio da sexta tentativa no período e respeito às cotas do provedor.

**Observação:** A janela, atomicidade e persistência do limite são detalhes técnicos a definir.

### DEC-AUTH-003 — Validade do link de confirmação (Q003, C01-D10, C01-D13)

Link de confirmação de e-mail válido por 24 horas no Node.

- Separar confirmação de e-mail da recuperação de senha.
- Não liberar acesso protegido sem confirmação válida.

**Aceite:** Conferir o tratamento de links válidos e expirados.

**Observação:** O prazo nativo do Firebase não é redefinido aqui.

### DEC-AUTH-004 — Feedback do reenvio (Q004, C01-D13)

Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa.

- Não afirmar entrega efetiva do e-mail apenas pela aceitação da solicitação.
- Nova tentativa respeita intervalo e limite.

**Aceite:** Simular sucesso, falha e nova tentativa.

### DEC-AUTH-005 — Links expirados, inválidos ou já confirmados (Q005, C01-D13)

Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login.

- Não liberar acesso a partir de link inválido.
- Reenvio condicionado a credenciais válidas e limites aplicáveis.

**Aceite:** Conferir os três cenários de link.

**Observação:** Redação final e proteção contra enumeração de contas devem ser conciliadas com as regras de segurança.

### DEC-AUTH-006 — Validade da recuperação de senha (Q006, C01-D09)

Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions.

- Não forçar 60 minutos no Firebase.
- Preservar as regras de recuperação existentes.

**Aceite:** Verificar expiração de 60 minutos no Node e comportamento nativo no Firebase.

**Observação:** Nenhuma ativação de serviço pago; prazo nativo exato não foi auditado.

## Cadastro comum

### DEC-CAD-001 — Identificação pessoal no cadastro comum (Q008, C01-P05)

Nome, sobrenome, CPF e nascimento obrigatórios; nome do meio, nome social, gênero, foto, nacionalidade e estado civil opcionais.

- Nome e sobrenome aceitam termos compostos. Nome completo é derivado, sem campo independente.
- RG não é solicitado no cadastro comum.

**Aceite:** Cadastrar com campos mínimos; aceitar nome composto e ausência dos opcionais.

**Observação:** Campos adicionais de perfis não são automaticamente obrigatórios.

### DEC-CAD-002 — Identificador de acesso sem username (Q009, C01-P05)

Remover nome de usuário do cadastro; utilizar e-mail para login e ID interno para referência da conta.



**Aceite:** Não exigir nem exibir campo username no cadastro.

### DEC-CAD-003 — CPF obrigatório, único e validado matematicamente (Q010, C01-P05)

CPF único por identidade, normalizado e validado por dígitos verificadores, sem consulta oficial paga nem prova de titularidade na V1.

- Compartilhar CPF entre os perfis de uma conta.
- Validação matemática não comprova titularidade; tratar duplicidade sem vincular contas automaticamente.

**Aceite:** Rejeitar CPF inválido e duplicado inclusive em criação concorrente.

**Observação:** Controles de risco antes do lançamento; evolução no documento AdvogadoJa_Q010_Validacao_CPF_Evolucao_Pos_V1.md (pós-V1).

### DEC-CAD-004 — Idade mínima de 18 anos (Q011, C01-P05)

Na V1, todos os perfis exigem idade mínima de 18 anos.



**Aceite:** Bloquear cadastro de menor de 18 anos e aceitar a partir do aniversário de 18 anos.

### DEC-CAD-005 — Telefone com DDI sem verificação SMS (Q012, C01-P05)

Celular obrigatório, Brasil como padrão, formato internacional E.164; sem autenticação ou verificação por SMS na V1.

- Validação de formato por biblioteca gratuita; permitir outros DDIs.
- Confirmação de e-mail permanece independente.

**Aceite:** Validar números nacionais e internacionais; fluxo sem SMS.

**Observação:** Bibliotecas discutidas, sem dependência instalada: libphonenumber-js e alternativas Flutter phone_form_field/phone_numbers_parser.

### DEC-CAD-006 — Endereço residencial e reaproveitamento independente (Q013, C01-P05, Q013.1, Q013.2, Q013.3)

Endereço residencial obrigatório e privado, com estrutura internacional; reutilização de endereço em outros contextos depende de confirmação e gera cópia independente.

- País, CEP/código postal, logradouro, número ou S/N, complemento, bairro/distrito, região/UF e cidade conforme contexto do país.
- ViaCEP no Brasil com preenchimento manual quando indisponível.
- Endereço residencial não é automaticamente localização de busca, profissional, escritório ou fiscal.

**Aceite:** Alterar uma cópia sem alterar as demais; confirmar reutilização e testar fallback manual.

### DEC-CAD-007 — Foto única da conta (Q014, C01-P05)

Foto pessoal opcional e compartilhada entre áreas; iniciais quando ausente. Imagem institucional do escritório independente.



**Aceite:** Trocar foto da conta e verificar reflexo em Cliente e Advogado sem alterar logo do escritório.

### DEC-CAD-008 — Política de senha V1 (Q015, C01-P05)

Mínimo de oito caracteres, sem exigências de composição e sem troca periódica obrigatória; 2FA fora da V1.

- Permitir colar, mostrar/ocultar, usar gerenciadores e confirmar a senha.
- Manter recuperação por e-mail conforme decisões de autenticação.

**Aceite:** Validar limite mínimo e confirmação; não bloquear senha válida por ausência de símbolos.

### DEC-CAD-009 — Aceites obrigatórios e versionados (Q016, C01-P05)

Termos e Política de Privacidade obrigatórios; exibir cada documento em modal e registrar aceites separadamente.

- Botão de aceite disponível sem exigir rolagem; marcar checkbox ao aceitar.
- Registrar versão, data/hora e conta para cada documento.
- Sem marketing, notícias ou ofertas na V1.

**Aceite:** Impedir conclusão sem ambos os aceites; verificar versões e registros separados.

### DEC-CAD-010 — Documentos legais sob responsabilidade do responsável pelo produto (Q017, C01-P05)

Dispensar uma definição funcional adicional para autoria/publicação de documentos legais: o responsável pelo produto escreverá e alterará os textos.

- A aplicação exibe os documentos e registra os aceites conforme DEC-CAD-009.

**Aceite:** Confirmar disponibilidade dos textos oficiais antes da publicação.

**Observação:** Q017 dispensada como pergunta adicional, não como obrigação legal; textos não foram produzidos nem publicados.

### DEC-CAD-011 — Editar bloco e retornar à revisão (Q018, C01-P05)

Abrir a tela original do bloco escolhido na revisão; ao continuar com dados válidos, retornar diretamente à revisão.

- Preservar os demais blocos. Aplicar também na revisão profissional.

**Aceite:** Editar bloco sem percorrer novamente todas as etapas.

### DEC-CAD-012 — Falha e duplicidade no cadastro (Q019, C01-P05)

Preservar dados preenchidos em falha e permitir nova tentativa segura, sem duplicar conta.

- Erros de campo retornam ao bloco afetado; duplicidade orienta login ou recuperação.
- Bloquear envios concorrentes e permitir continuidade segura.

**Aceite:** Simular falha transitória, erro de campo e envio duplo.

## Onboarding Cliente

### DEC-LOC-001 — Localização de busca obrigatória com GPS opcional (Q021, C01-P01)

Para concluir o onboarding Cliente, escolher referência de busca por GPS, endereço residencial confirmado ou outro endereço manual.

- Não exigir GPS; se negado ou indisponível, usar uma opção manual.

**Aceite:** Concluir com GPS negado, endereço residencial ou endereço distinto.

### DEC-LOC-002 — Geocodificação de endereço completo na V1 (Q022, C01-P02, Q022.1)

Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão.

- ViaCEP para apoio ao endereço brasileiro e Geoapify na camada de geocodificação, com prioridade ao plano gratuito.
- Reutilizar coordenadas até alteração do endereço; permitir ajuste do ponto no mapa se impreciso.

**Aceite:** Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor.

**Observação:** Cotas, chaves, privacidade e condições vigentes devem ser verificadas antes de integrar; sem contratação automática.

### DEC-CLI-001 — Preferências de contato opcionais sem seleção inicial (Q023, C01-P03)

WhatsApp, ligação e e-mail opcionais, múltipla escolha, sem canal selecionado por padrão.

- Não autoriza marketing nem exposição automática do contato.

**Aceite:** Concluir sem canais e com múltiplos canais.

## Onboarding Advogado

### DEC-PRO-001 — Formação acadêmica opcional no onboarding (Q047, A01)

Todos os dados acadêmicos do advogado são opcionais na V1; podem ser preenchidos posteriormente.



**Aceite:** Concluir onboarding sem formação preenchida.

**Observação:** Não define obrigatoriedade interna de campos de uma formação adicionada.

### DEC-PRO-002 — Dados e apresentação profissional (Q048, A01)

Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento.

- Descrição, biografia, experiência, ano inicial, site, LinkedIn e Instagram opcionais.

**Aceite:** Concluir com os mínimos e sem foto ou biografia.

**Observação:** Seleção e catálogo de áreas permanecem conforme implementação existente (DEC-PRO-004).

### DEC-PRO-003 — Inscrições OAB principal e suplementares (Q049, A01/A02)

A inscrição principal é necessária para validar e habilitar operações profissionais, mas pode ser informada após onboarding. Inscrições suplementares são opcionais, múltiplas e validadas individualmente.

- Número e UF identificam a inscrição; impedir duplicidade; status controlado pelo sistema.
- Comprovação adicional quando necessária; sem inscrição principal validada não criar nem receber atendimentos.

**Aceite:** Onboarding sem OAB; validação independente de suplementares; impedir inscrição duplicada.

### DEC-PRO-004 — Preservar áreas e especialidades implementadas (Q050, A01)

Preservar o catálogo, a seleção de áreas de atuação e as especialidades já implementadas; não substituir por catálogo do HTML cadastral auxiliar.



**Aceite:** Comparar catálogo e regras existentes antes e depois da futura implementação.

**Observação:** Não aprova novos limites, área principal ou subáreas; implementação existente não foi auditada neste lote.

### DEC-PRO-005 — Conclusão profissional independente da OAB (Q051, A01)

Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito.

- Editar dados e acompanhar validação; revisão conforme DEC-CAD-011.
- Criar ou ingressar em escritório somente com OAB validada.

**Aceite:** Concluir sem OAB e verificar bloqueios, mantendo perfil Cliente utilizável.

## Validação e restrições OAB

### DEC-OAB-001 — Validação manual da OAB na V1 (Q053, A02)

Administração realiza validação manual por fonte oficial gratuita, sem contratação de serviços pagos na V1.

- Conferir dados e situação da inscrição; solicitar comprovação adicional quando necessária.
- Consulta cadastral isolada não comprova titularidade.

**Aceite:** Registrar análise e resultado manual; verificar comprovação quando exigida.

**Observação:** Referência discutida: Cadastro Nacional dos Advogados (https://cna.oab.org.br/); sem integração automática.

### DEC-OAB-002 — Matriz de acesso sem OAB validada (Q054, A02/A03)

Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório.

- Perfil Cliente permanece independente.
- Aplicar autorização real, não somente ocultação na interface.

**Aceite:** Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.

### DEC-OAB-003 — Resultado, correção e reenvio da OAB (Q055, A02)

Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado.

- Notificação direciona à validação; preservar dados, permitir correção e reenvio sem novo onboarding.
- Manter restrições até aprovação.

**Aceite:** Testar aprovação, reprovação com e sem motivo e reenvio.

### DEC-OAB-004 — Revalidação e revogação da OAB (Q056, A02/A08)

Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação.

- Alterar foto/biografia não exige revalidação.
- Irregularidade da principal suspende permissões profissionais; nova aprovação restabelece permissões aplicáveis.
- Sem consulta automática periódica na V1.

**Aceite:** Testar alterações, suspensão, notificação e restabelecimento.

## Disponibilidade

### DEC-DISP-001 — Disponibilidade automática e manual (Q057, A04)

Agenda semanal alterna Online no início e Offline no fim; advogado pode mudar manualmente para qualquer estado a qualquer momento, inclusive fora da agenda, até a próxima transição programada.

- Alteração manual não muda a agenda.
- Sem OAB validada, não fica Online.
- Atendimentos já iniciados continuam; Offline impede novas solicitações.

**Aceite:** Testar mudança manual nos dois sentidos, próxima transição, ausência de validação e atendimento existente.

### DEC-DISP-002 — Agenda semanal por intervalos e fuso (Q058, A04)

Configurar dias, múltiplos intervalos por dia, horários diferentes, cópia para outros dias e fuso horário.

- Impedir sobreposição.

**Aceite:** Testar dois turnos, cópia, conflito e transição no fuso configurado.

**Observação:** Tratamento técnico de virada do dia e horário de verão a especificar.

### DEC-DISP-003 — Modalidades e raio presencial livre (Q059, A04)

Na V1, raio presencial definido livremente pelo advogado, sem teto de produto; online sem restrição de distância; híbrido aplica raio apenas ao presencial.

- Preferências editáveis posteriormente.

**Aceite:** Testar raio configurável e busca online sem limitação geográfica.

### DEC-DISP-004 — Referência de localização profissional (Q060, A04)

Utilizar endereço profissional cadastrado, GPS ou outro endereço manual como referência do raio presencial.

- Não expor publicamente coordenadas exatas.

**Aceite:** Testar três origens de localização e cálculo do raio.

## Escritório e convites

### DEC-ESC-001 — Escritório opcional e ingresso somente por convite (Q052, A01/A10/A11)

No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite.

- Sem solicitação espontânea de ingresso.
- Mostrar módulo Escritório apenas após criação ou vínculo efetivo.
- OAB validada obrigatória para ambos.

**Aceite:** Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.

### DEC-ESC-002 — Escritório individual, coletivo, físico ou digital (Q072, A10/A11)

Advogado com OAB validada pode criar escritório individual ou coletivo, físico ou exclusivamente digital; criação na plataforma não constitui sociedade formal.

- Nome e advogado responsável obrigatórios; outros advogados opcionais.
- Endereço de atendimento obrigatório apenas se houver presencial; telefone, e-mail, WhatsApp institucionais opcionais, com possibilidade de reutilizar contatos profissionais.
- CNPJ opcional no cadastro; registro da sociedade na OAB exigido quando cadastrado como sociedade formal; logo e descrição opcionais.

**Aceite:** Criar escritório digital individual sem telefone institucional; exigir endereço para presencial e registro quando sociedade formal.

**Observação:** Requisitos jurídicos de uma sociedade formal devem ser verificados antes da implementação.

### DEC-ESC-003 — Vínculo exclusivo e papéis do escritório (Q073, A10/A11)

Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada.

- Encerrar vínculo anterior antes de ingressar em outro.

**Aceite:** Impedir segundo vínculo ativo inclusive em concorrência.

**Observação:** Matriz granular, saída do proprietário e transferência não aprovadas (Q075).

### DEC-ESC-004 — Convite por OAB e ingresso automático em 72 horas (Q074, A10/A11)

Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo.

- Aceitar convite a pessoa ainda não cadastrada; encaminhar para cadastro/onboarding. Conta existente pode receber notificação interna.
- Não exigir CPF para convidar; vínculo definitivo referencia ID interno do advogado.
- Exigir inscrição correspondente validada, OAB principal validada para acesso profissional e ausência de outro vínculo ativo.
- Convite expirado ou cancelado não gera vínculo. Reenvio inicia novo prazo de 72 horas; se validação demorar, requer novo convite.
- Sem aceite manual adicional para efetivar ingresso.

**Aceite:** Testar não cadastrado, já validado, inscrição suplementar, expiração, cancelamento, reenvio, inscrição divergente e vínculo concorrente.

**Observação:** Permissões detalhadas de envio e gestão de integrantes permanecem para Q075. Como proteção técnica a validar, ingresso deve exigir identidade autenticada e vínculo inequívoco com inscrição validada; não confiar no e-mail ou número isolado.

## Pendências e fronteiras

Q024–Q046, Q061–Q071 e Q075–Q093 ainda não estão aprovadas. A matriz granular de gestão do escritório, consentimento/ciência e conflitos entre convites simultâneos, destino de vínculo após revogação, conteúdo detalhado de configurações, rotas novas, e propagação a M1/M2/M4/Front/Mock permanecem pendentes. Sem novos serviços pagos.
