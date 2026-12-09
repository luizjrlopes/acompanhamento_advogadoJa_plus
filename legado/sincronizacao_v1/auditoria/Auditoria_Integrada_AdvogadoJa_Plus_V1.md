# AdvogadoJá Plus — Auditoria integrada da sincronização V1

**Data:** 08/12/2026 · **Natureza:** auditoria estática e execução de testes do Mock existente; não é release de implementação.

## 1. Baseline e escopo

- Projeto completo: `acompanhamento_advogadoJa_plus_M10_central_decisoes.zip` (395 arquivos de aplicações, dados e módulos comparados com a cópia inspecionada; zero divergências de hash). Não foi presumido acesso à instalação local mostrada nas capturas.
- Sobreposição normativa mais recente: `AdvogadoJa_Plus_V1_Documentacao_Sem_Legado_Misturado.zip`, em especial `modulo_10/decisoes/registro.json`, `modulo_10/estudo.json` e `docs/definicoes/`. 45 registros, 40 das 93 questões resolvidas (Q017 dispensada), 53 pendentes.
- `aj_componentes_v2/` é uma revisão intermediária do M2, não uma entrega homologada. Já contém contexto `hasClient`, `hasLawyer`, `firstProfile` e `aiBenefit`, mas não prova funcionamento nem sincronização com Front e Mock. Não substituir o projeto inteiro por essa pasta parcial.
- Backend independente: `advogadojaplus_nextjs_node_mongo-main.zip`. Trata-se de snapshot separado; confirmar revisão/branch antes da integração. Nenhum projeto Flutter (`pubspec.yaml`, `.dart`, `firestore.rules`) localizado nos ZIPs disponíveis. Sua implementação não pode ser auditada; especificação técnica deve manter paridade.
- `projeto_13.zip` é uma referência anterior, não baseline para sobrescrever o Projeto 14. Preservar as referências históricas em `legado/`.

**Prioridades:** P0 = incompatibilidade estrutural, autenticação ou autorização; P1 = jornadas, regras e consistência funcional; P2 = controle, evidências e organização. As prioridades e os nomes técnicos sugeridos abaixo são decisões de planejamento, não novas regras aprovadas.

## 2. Achados com evidência no código

| ID | Prioridade | Evidência inspecionada | Impacto e correção necessária |
|---|---|---|---|
| A01 | P0 | Front `_types/usuarios.ts:1–3`, `withAuth/index.tsx`, `hooks/useScreen.ts:16`, Mock `runtime.mjs:21–23`, `area-cliente.mjs:14` | Tipo exclusivo `accountType` e autorização por igualdade. Separar identidade, perfis habilitados, onboarding por perfil, área corrente, primeiro perfil, papéis administrativos e benefícios. Não confundir perfil com permissão operacional. |
| A02 | P0 | Front `components/Jornadas/AccountLayout.tsx:216–280,327–376`; `lib/jornadas/menu.ts`, `lib/area-cliente/menu.ts`, `components/AreaCliente/MenuDrawer.tsx` | Menu renderiza Cliente OU Advogado; Escritório aparece em Áreas adicionais. Unificar regras e componentes, agrupar Escritório dentro de Área Profissional, estudante independente, configurações independentes, IA por benefício. Header baseado na área atual. |
| A03 | P0 | Front `hooks/useScreen.ts:3–6`, `cadastro/dados-pessoais/identificacao/page.tsx:16–17`, `cadastro/revisao/page.tsx:38`; Mock `runtime.mjs:39` | Username e gênero obrigatórios; formulário e validação antigos. Retirar username, alinhar campos opcionais, idade, CPF, celular, endereço, aceites e revisão. |
| A04 | P0 | Mock `runtime.mjs:36–41`; backend `controller/usuarios/index.js`, `routes/usuarios/index.js` | Login sem checagem de confirmação; recuperação de 30 minutos (1800000 ms); rotas de confirmação/reenvio ausentes no backend analisado. Implementar regras Q001–Q006 e cenários determinísticos. |
| A05 | P0 | Mock `domains.mjs:45–56`; Front `AccountLayout.tsx:339–376` | Um único `onboardingComplete` e preferências genéricas. Retomada por perfil e etapa concluída, sem bloquear perfil anterior, sem autosave extra. Conciliação de cadastro concluído e confirmação de e-mail. |
| A06 | P1 | Front `JourneyScreen.tsx:620–667`; Mock `domains.mjs:28–29,56` | Escolha manual de cidade, opção de seguir sem localização e fallback de geodados; nova regra exige referência de busca válida e endereço completo, residencial confirmado ou GPS. Separar endereço cadastral privado, busca e profissional. |
| A07 | P0 | Mock `domains.mjs:26–27,49,61,76`; Front `JourneyScreen.tsx:530–580,945–950`; DTO `auth/jornadas/index.ts` | Validação única/último registro, sem semântica principal/suplementar nem revogação completa; conclusão exige registros acadêmicos. Admitir OAB posterior, academia opcional; aplicar guardas de OAB principal em todas as operações; preservar notificações e motivo opcional. |
| A08 | P0 | Mock `domains.mjs:64` e `34–35,73,98`; README do Mock | Criação verifica vínculo, mas não OAB validada; convite usa `userId` existente, aceita/recusa manualmente, sem expiração ou exclusividade global no aceite. Migrar para OAB+UF, e-mail, 72h, ingresso automático atômico, cancelamento/reenvio. |
| A09 | P1 | Mock `domains.mjs:33,61,85`; Front `JourneyScreen.tsx`, rotas `advogado/disponibilidade/` | Agenda e toggle existem, porém o toggle só grava `demoOnline` e disponibilidade dos mapas. Implementar cálculo temporal, fuso, override até próxima transição e trava OAB; múltiplos intervalos e cópia. |
| A10 | P1 | Mock `domains.mjs:29` impõe `radius<=100`; `map_professionals.json` e fluxos de busca | Diferenciar raio de busca do Cliente (Q026 pendente) e raio profissional (Q059 livre). Não copiar teto de 100 km para perfil profissional; elegibilidade por modalidade e OAB. |
| A11 | P0 | Backend `model/usuarios/index.js`, `utils/validation.js`, `middlewares/authorize.js`, `src/index.js` | Mongo exige username e gênero, valida apenas nascimento não futuro, limita endereço a Brasil, guarda aceite único, autorização por papel exclusivo. CPF matemático já existe: reaproveitar. API monta apenas usuários e Cliente; domínios profissionais não demonstrados no backend real. |
| A12 | P1 | `dados/modulo_4/banco_master.json` (32 tabelas propostas): `users` ainda tem username, campos candidatos; `user_profiles`, `office_members`, `office_invites` já existem | Revisar obrigatoriedade, relações, restrições e permissões. Reaproveitar entidades existentes; não criar banco paralelo. Separar representação física Mongo/Firestore do modelo lógico; não executar migração ou DDL sem homologar. |
| A13 | P1 | M1: 80 telas em `contrato_aplicacao.json`; M10 revisado: 137 telas; Front `lib/jornadas/telas.json`: 124 especificações; M3: 136 telas históricas | Contagens têm escopos diferentes; não indicam cobertura equivalente. Cruzar IDs, rotas, estados e ações; atualizar catálogo M1 com evidência de Front, e M10 com simulação coerente. |
| A14 | P1 | `aplicacoes/front/scripts/prepare-central.cjs` copia o Mock e dados/módulos para destino gerado | Atualizar fontes únicas antes de gerar. Evitar editar `_mock/` e `public/projeto_14` manualmente. O próximo build sobrescreve esses arquivos. |
| A15 | P2 | `dados/modulo_9/decisoes.json` tem 7 registros, `inventario.json` 156 rotas; Central M10 tem 45 decisões aprovadas; `AGENTS.md` ainda referencia M9 para decisões | Integrar referência aos IDs DEC, alinhar status e evidências. Não duplicar aprovação em dois registros editáveis. M3 permanece histórico conforme AGENTS. |
| A16 | P2 | `LEIA-ME.md` raiz referencia `docs/PROJETO_14.md` e `docs/REVISAO_14_TELAS_JORNADAS.md`; sobreposição atual retirou arquivos do conjunto vigente | Revisar links, AGENTS, índices, docs internas de Front/Mock/backend e referências de publicação. Antigos em legado, não em docs ativos. |

Os caminhos de Front acima são relativos a `aplicacoes/front/src/app/`; os de Mock a `aplicacoes/mock/`; os do backend ao diretório `advogadoja-backend/src/` salvo indicação contrária.

## 3. Impacto por módulo e aplicação

| Superfície | Ação de sincronização | Entrega / evidência |
|---|---|---|
| M1 — Telas e Jornadas | Atualizar `dados/modulo_1/contrato_aplicacao.json`, `estudio.json`, `motor_tela.js`/`motor_estudio.js` somente se a renderização exigir. Mapear `front-atual.html` e IDs de rota. | Catálogo com navegação, prévia, estados, ações reais/indicadas; sem marcar tela ilustrativa como implementada. |
| M2 — Componentes | `dados/modulo_2/componentes.json`, `visoes.json`, `modulo_2/motor.js`, `motor_tela.js`; consolidar menu/header/titlebar e cenários combináveis. | Mesma composição e condições que Front/M10; screenshot comparativo e interações, sem redesign. |
| M3 — Mapa histórico | Não reescrever o histórico. Identificar claramente o caráter histórico e retirar links como referência vigente. | Rótulo e índice adequados; nenhuma decisão nova baseada em mapa antigo. |
| M4 — Banco | `dados/modulo_4/banco_master.json`, associações de telas e entidades; validar motor se surgirem novas restrições. | Modelo lógico versionado, mapas Mongo/Firestore, migração e índices propostos; sem execução de banco real. |
| M5 — Cronograma | `dados/modulo_5/cronograma.json` (37 tarefas existentes); incluir/reabrir os itens afetados pelas DEC. | Um único cronograma; separar aprovado, implementado e homologado. |
| M6 — Tarefas e pesquisas | `dados/modulo_6/tarefas_pesquisas.json`; cadastrar dependências, regras de autorização, e-mail, geocodificação, migração e testes. | Cada tarefa com DEC, arquivo alvo, critério e responsável a definir. Não contratar serviços. |
| M7 — Entregas | `dados/modulo_7/entregas.json`; revisar pacotes anteriores, notas de release e evidências. | Manifesto da entrega, versão e pendências; sem declarar homologação não executada. |
| M8 — Laboratórios | `dados/modulo_8/laboratorios.json` e painel Mock: casos de multiperfis, OAB, convite, relógio, localização e falhas. `ia_juridica.json` preservado exceto acesso/benefício afetado. | Fixtures fictícias e cenários negativos; sem expandir IA, planos ou cursos não definidos. |
| M9 — Central de conclusão | `dados/modulo_9/decisoes.json`, `inventario.json`, `modulo_9/modelo.mjs`, `motor.mjs`, `scripts/aplicar-conclusao.mjs` e testes de conclusão. | Referenciar M10 DEC, atualizar inventário de rotas e evitar transação legada sobre M3. Revisar importação/exportação. |
| M10 — Estúdio/Central | `estudo.json`, `index.html` quando executor precisar, `decisoes/` e `docs/`. Questionário original preservado. | 45 decisões aprovadas como referência; simulação com estados consistentes; Q024 e Q075 pendentes. |
| Front — Next.js | `src/app/_types`, `store`, `withAuth`, `hooks/useScreen`, `auth`, `components/Jornadas`, `components/AreaCliente`, `components/Headers`, `lib/jornadas`, `utils/routes`, páginas e layouts. | Navegação e formulários reais consumindo contexto/API coerente; sem reconstrução visual generalizada. |
| Mock | `runtime.mjs`, `domains.mjs`, `area-cliente.mjs`, `motor.mjs`, `index.html`, `runtime.d.mts`, testes, `dados/aplicacoes/` (usuários, OAB, convites, agenda, locais, notificações, preferências, planos). | Simulação end-to-end com relógio e autorização, migração de seeds, reset, falhas, persistência e testes. |
| Backend Node/Mongo | Snapshot separado: modelo/repositórios/controller de usuários, authorize, validação, rotas e domínios profissionais ausentes; contrato da API, testes e migração. | Compatibilidade com Front/Mock, segurança server-side e integração real. Validar branch antes de editar. |
| Flutter/Firebase | Não há fonte inspecionável. Elaborar contrato de paridade: Auth, Firestore, regras, documentos e transações, operação administrativa confiável. | Sem alegar implementação. Unicidade, OAB e ingresso automático não podem confiar no cliente comum. Não introduzir Cloud Functions pagas sem decisão. |
| Raiz, docs e publicação | `AGENTS.md`, `LEIA-ME.md`, `motor.js`, `configuracao.js`, `scripts/`, `deploy/`, `netlify.toml` e `prepare-central.cjs`, quando impactados. | Índices e links válidos, fonte única, sem cópias vigentes divergentes; preservar assets e configuração visual. |

## 4. Componentes e telas a acrescentar ou ajustar

### Componentes compartilhados (primeiro lote)

1. Contexto de identidade/perfis/área atual (não visual), composição única de menu, header contextual, avatar único e fallback de iniciais, guardas por área e benefício. Reutilizar componentes, ícones e estilos originais. Drawer com as duas áreas se habilitadas; Escritório aninhado em Profissional; Estudante independente; Configurações como seção independente. A seção de IA depende do benefício aplicável; não alterar suas telas internas neste lote.
2. Configurações da conta e Perfis e áreas (M10 já recebeu duas páginas; replicar rotas e implementação real no Front, M1/M2/Mock). Opções Cliente/Advogado conforme habilitação; botão para iniciar/retomar segundo onboarding sem repetir cadastro. Preservar primeira Home; header sem perfil no cadastro comum, Cliente/Advogado no onboarding correspondente, Estudante na área acadêmica. Subtítulo específico de Escritório ainda precisa ser confirmado se houver dúvida; não criar regra nova automaticamente.
3. Formulários reutilizáveis: identidade (nome composto, nome do meio, sobrenome, opcionais), foto, telefone com DDI, endereço internacional e ViaCEP com fallback, seleção/reuso de endereço, senha, aceite modal, revisão com retorno ao bloco, loading/erro/retry e bloqueio de duplo envio. Validar também no serviço. Não transformar cada controle em tela nova sem necessidade.
4. Estados de confirmação de e-mail (enviado, aguardando, cooldown, limite, falha, expirado, inválido, confirmado), recuperação, perfil em onboarding, OAB não informada/pendente/correção/validada/revogada, notificações, localização sem permissão, agenda com intervalo e estado manual. Reutilizar as telas de estado existentes onde possível.
5. Onboarding Advogado: pular dados acadêmicos e OAB; manter catálogo/especialidades existentes; localização e modalidade; revisar dados e concluir restrito. Escritório: criar ou agora não, sem solicitação espontânea; notificação/ingresso automático condicionado à inscrição e prazo. Remover ações de aceite/recusa manual e telas obsoletas do fluxo ativo, mantendo somente referências históricas.

### Cenários do menu a mostrar no M2 e testar no Front

| Cenário | Resultado esperado |
|---|---|
| Somente Cliente | Área Cliente e configurações independentes; sem switch profissional. |
| Somente Advogado, OAB ausente/pendente/reprovada/revogada | Área Profissional com Validar OAB no lugar de Atendimentos; sem switch, sem escritório. |
| Somente Advogado, OAB válida | Área Profissional, Atendimentos, switch Online/Offline; escritório apenas com vínculo válido. |
| Cliente + Advogado restrito | Ambas as áreas, Cliente continua operacional; restrição profissional mantida. |
| Cliente + Advogado validado | Ambas as áreas, navegação e destaque corretos; uma sessão; Home inicial conforme primeiro perfil. |
| Segundo onboarding incompleto (ambas as direções) | Perfil original disponível; retomar segundo pelas configurações; não liberar operações da área incompleta. |
| Escritório vinculado | Subgrupo dentro de Profissional; não novo perfil. Ingresso só via convite, vínculo único. |
| Estudante com plano / sem plano | Área acadêmica independente do perfil principal quando benefício ativo; acesso revogado quando deixar de estar ativo. Não redefinir regras comerciais pendentes. |
| IA com benefício / sem benefício | Visibilidade condicionada; não conceder por perfil ou menu apenas. |
| Troca de área, refresh, logout e novo login | Header só da área atual; uma sessão; primeiro perfil continua Home padrão no login. |

## 5. Modelo de dados: ampliação necessária, sem criar entidades redundantes

- `users` / identidade única: nome, sobrenome, nome do meio e opcionais, CPF normalizado único, e-mail único, celular E.164, foto compartilhada, nascimento, status, primeiro perfil; retirar username de requisitos ativos. Credenciais fora de dados públicos.
- `user_profiles`: chave única identidade+tipo, estados de habilitação/conclusão e etapas concluídas separadamente. Não gravar autosave adicional. `professional_profiles`, `professional_education`, `professional_areas` já existentes; manter catálogo atual.
- `user_addresses`, `client_preferences`, `user_locations`: usos independentes (residencial, busca, profissional, escritório, fiscal quando aplicável), país e formato internacional, coordenadas e origem. Reuso confirmado copia os dados, não cria referência mutável compartilhada. Não expor coordenadas residenciais exatas.
- `legal_documents`, `user_consents`: versão de cada documento, registro de aceite individual, identidade e data/hora. Autenticação com confirmação de e-mail, cooldown/limite no Node e tokens protegidos, recuperação distinta; campos/coleções físicos a projetar.
- `oab_registrations`: número+UF normalizados, tipo, titular, status e histórico por inscrição, data e responsável administrativo, motivo opcional. Principal governa operações; suplementares validadas individualmente. Unicidade e revalidação protegidas contra concorrência.
- `professional_availability`, `weekly_availability`, `availability_exceptions`: fuso, intervalos, override manual e fronteira seguinte; estado efetivo calculável e testável sem depender de aba aberta; elegibilidade antes de expor/receber solicitações. Raio profissional e modalidade distintos de filtros do Cliente.
- `offices`, `office_members`, `office_invites`: individual/coletivo, presencial/digital, contatos opcionais, endereço presencial condicional, vínculo ativo único; convite OAB+UF, e-mail, enviado/expira em 72h, status, efetivação/cancelamento/reenvio e associação final ao ID do advogado. Garantir operação atômica/idempotente; sem CPF no convite. Não criar permissões granulares ainda não aprovadas da Q075.
- `notifications`: eventos de validação, revogação, convites e resultados com destino correto e isolamento por identidade. As entidades listadas são lógicas e em grande parte já existem; confirmar campos e implementação física por arquitetura. Para Firebase, definir operações confiáveis de administrador e transações/regras com chaves determinísticas, sem permitir autoaprovação ou autoconcessão de papel; validar viabilidade sem serviços pagos antes de liberar.

## 6. Ordem de execução proposta (dependências)

**Lote 0 — Baseline e proteção:** guardar screenshots de referência e hashes de fontes/assets, consolidar pacote completo e sobreposição vigente sem misturar legado. Fixar identidade visual e mapear IDs/rotas. Não alterar catálogo de áreas.

**Lote 1 — Contrato transversal + protótipo fiel:** identidade/perfis/permissões, menu/header/configurações, estados de onboarding; contrato lógico e DTOs. M2 e M10 primeiro para conferir visual e condições; não declarar Front pronto. M1 cruzado com IDs atuais. Critério: todos os cenários da seção 4 funcionam e aparência original preservada.

**Lote 2 — Runtime e fluxo funcional:** Mock e seeds/migração, Front e guardas, cadastro/confirmar e-mail/recuperação, dois onboardings independentes, configurações/perfis. Testes antigos adaptados com novos casos, não removidos para obter aprovação. Critério: criar conta, confirmar, concluir um perfil, ativar outro em qualquer direção, preservar dados e acesso.

**Lote 3 — OAB, agenda e escritório:** validação manual principal/suplementar, notificações, revogação, restrições em busca e atendimento, localização/agenda, convite por OAB+UF com expiração e vínculo automático. Reutilizar telas e catálogo existente; cenários negativos e concorrência. Critério: nenhuma rota operacional indevida, nenhum vínculo duplicado, expiração correta.

**Lote 4 — Integração das arquiteturas e engenharia:** aplicar contrato no backend Mongo, documentação e migração; planejar/validar Firebase quando fontes disponíveis. Sincronizar M1–M10, scripts, documentação interna e publicação; testes de regressão, evidências e pacote único. M5/M6/M7/M9 acompanham todos os lotes, não somente no final.

**Gate:** não iniciar redefinição funcional das Homes antes da homologação dos lotes de cadastro/onboarding; manter Q024/Q075 e demais pendentes sem aprovação automática.

## 7. Proteção visual obrigatória

- Preservar marca AdvogadoJá Plus, logotipo e arquivos em `public/identidade/`; paleta vigente do Front (`styles/theme.ts`: #10233f, #173c6b, #b88932, #eef2f6) e cor de destaque existente no drawer (#d9b65b). Preservar também a aparência real do drawer nas capturas, sem uniformizar tons de maneira arbitrária.
- Reusar `AppHeader.tsx`, `ScreenStyle`, CSS da área Cliente e estilos atuais; ajustes estritamente necessários aos novos estados e agrupamentos. Não substituir telas com layouts genéricos, cartões desnecessários, novas fontes ou ícones incompatíveis.
- Manter footer, Sair, versão, Disque 190, fechamento do menu, rolagem e área de toque, exceto decisão expressa futura. Um único drawer com áreas agregadas, não quatro menus independentes; cenário ativo não é sinônimo de perfil único.
- Comparar capturas antes/depois em mobile (360 e 390 px), tablet e desktop; utilizar também os seis viewports cadastrados no M1. Conferir foco de teclado, contraste, scroll com todas as áreas, destaque de rota, textos longos, erros e loading. Registrar capturas por cenário e diferenças intencionais. Não homologar visual por sintaxe ou JSON.
- Preservar componentes, telas e catálogo não afetados. Não redesenhar Home, planos, IA, Estudante ou gestão interna do Escritório antes das decisões correspondentes.

## 8. Testes e limites da auditoria

Executados no baseline do Mock com Node v22.16.0, sem modificação de fontes:

- `node aplicacoes/mock/teste.mjs` — OK.
- `node aplicacoes/mock/teste-dominios.mjs` — OK.
- `node aplicacoes/mock/teste-jornadas.mjs` — OK.

São testes do comportamento anterior, não da nova especificação. Próximos testes: CPF duplicado/inválido, idade no limite, e-mail duplicado, falhas e limites de confirmação, senha mínima, aceite separado, endereços independentes, retomada de cada perfil, OAB principal/suplementar/revogação, acesso direto indevido, agenda e override com relógio/fuso, convite antes/no instante/depois de 72h, reenvio/cancelamento, OAB validada ou não, concorrência de convites e vínculo único, perda de benefício, notificações e privacidade. Testar persistência e migração com dados sintéticos.

Não houve build Next, teste visual automatizado, execução do backend Mongo nem execução Flutter nesta auditoria. O snapshot do Front não contém dependências instaladas. Nenhuma alteração em código, schema, assets ou regras de negócio foi realizada. Os achados são por inspeção dos contratos e arquivos centrais, e não uma validação de cada ramificação das 137 telas. O M2 intermediário não é homologado. A parte visual requer comparação no navegador e não pode ser declarada concluída. A versão local do usuário não foi acessada.

## 9. Organização documental e fonte única

Manter `docs/` exclusivamente vigente, `pendentes_revisao/` exclusivamente não aprovados/revisão em aberto, `legado/` exclusivamente obsoletos, inclusive dentro das aplicações se houver documentação antiga a mover. Atualizar referências sem manter duas versões vigentes. Decisões M10 são fonte normativa; M9 e demais módulos referenciam IDs e status de implementação; contratos de interface e API versionados com geração/sincronização verificável. Escolher a implementação técnica de geração após avaliar motores existentes; não substituir os motores desnecessariamente. Atualizar os índices e AGENTS da raiz, M10 e aplicações. Não usar `legado/` como requisito ativo. Não distribuir `.git`, credenciais, dependências e builds gerados em pacotes de fontes.

## 10. Matriz de rastreabilidade das 45 decisões

Os enunciados abaixo são extraídos da Central vigente; a indicação de achado e a prioridade são o plano de auditoria, não uma certificação individual de implementação. Critérios existentes na Central são reutilizados sem introduzir novas aprovações.

### DEC-AUTH-001 — Intervalo de reenvio da confirmação

**Referência:** Q001, C01-D13. **Prioridade:** P0. **Achados:** A04, A11.

Regra: Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail.

Superfícies: Front auth / Mock runtime / backend / M1, M4, M10.

Critério: Verificar intervalo de 60 segundos e que a nova tentativa respeita os demais limites.

### DEC-AUTH-002 — Limite de reenvios por conta

**Referência:** Q002, C01-D13. **Prioridade:** P0. **Achados:** A04, A11.

Regra: Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase.

Superfícies: Front auth / Mock runtime / backend / M1, M4, M10.

Critério: Verificar o bloqueio da sexta tentativa no período e respeito às cotas do provedor.

### DEC-AUTH-003 — Validade do link de confirmação

**Referência:** Q003, C01-D10, C01-D13. **Prioridade:** P0. **Achados:** A04, A11.

Regra: Link de confirmação de e-mail válido por 24 horas no Node.

Superfícies: Front auth / Mock runtime / backend / M1, M4, M10.

Critério: Conferir o tratamento de links válidos e expirados.

### DEC-AUTH-004 — Feedback do reenvio

**Referência:** Q004, C01-D13. **Prioridade:** P0. **Achados:** A04, A11.

Regra: Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa.

Superfícies: Front auth / Mock runtime / backend / M1, M4, M10.

Critério: Simular sucesso, falha e nova tentativa.

### DEC-AUTH-005 — Links expirados, inválidos ou já confirmados

**Referência:** Q005, C01-D13. **Prioridade:** P0. **Achados:** A04, A11.

Regra: Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login.

Superfícies: Front auth / Mock runtime / backend / M1, M4, M10.

Critério: Conferir os três cenários de link.

### DEC-AUTH-006 — Validade da recuperação de senha

**Referência:** Q006, C01-D09. **Prioridade:** P0. **Achados:** A04, A11.

Regra: Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions.

Superfícies: Front auth / Mock runtime / backend / M1, M4, M10.

Critério: Verificar expiração de 60 minutos no Node e comportamento nativo no Firebase.

### DEC-ID-001 — Identidade única e perfis simultâneos

**Referência:** Q007. **Prioridade:** P0. **Achados:** A01, A11, A12.

Regra: Uma identidade, com perfis Cliente e Advogado simultâneos, menu dinâmico, Escritório dentro da Área Profissional e Área Estudante independente condicionada ao plano ativo.

Superfícies: Front store/guards / Mock / backend / M2, M4, M10.

Critério: Conta com Cliente, Advogado ou ambos; acesso a Escritório e Estudante conforme elegibilidade.

### DEC-JOR-001 — Onboarding independente por perfil

**Referência:** Q007.1, Q007. **Prioridade:** P0. **Achados:** A01, A05.

Regra: Cadastro comum único. Ao habilitar outro perfil, realizar somente seu onboarding, reaproveitando dados comuns; as áreas já habilitadas continuam disponíveis.

Superfícies: Front layouts/jornadas / Mock / M1, M2, M4, M10.

Critério: Novo Cliente; novo Advogado; ativação nos dois sentidos; interrupção; tentativa de cadastro duplicado.

### DEC-NAV-001 — Configurações independentes e segregadas

**Referência:** Q007.2. **Prioridade:** P0. **Achados:** A01, A02.

Regra: Configurações como seção independente no menu. Perfis e áreas permite habilitar outro perfil; opções específicas aparecem conforme os perfis habilitados.

Superfícies: Front header/menu/rotas / M1, M2, M10 / Mock contexto.

Critério: Simular só Cliente, só Advogado e ambos.

### DEC-NAV-002 — Home inicial pelo primeiro perfil

**Referência:** Discussão posterior à Q007.2. **Prioridade:** P0. **Achados:** A01, A02.

Regra: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão.

Superfícies: Front header/menu/rotas / M1, M2, M10 / Mock contexto.

Critério: Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.

### DEC-NAV-003 — Header contextual, sem soma de perfis

**Referência:** Discussão posterior à Q007.2. **Prioridade:** P0. **Achados:** A01, A02.

Regra: O header identifica a área atual: Cliente em telas Cliente, Advogado em telas profissionais e Estudante em telas acadêmicas. Não usar Cliente + Advogado como subtítulo.

Superfícies: Front header/menu/rotas / M1, M2, M10 / Mock contexto.

Critério: Navegar pelas três áreas, mantendo a mesma conta e Home inicial; conferir a mudança do subtítulo.

### DEC-SEG-001 — Permissões independentes por área

**Referência:** Discussão posterior à Q007.2. **Prioridade:** P0. **Achados:** A01, A07, A08, A11.

Regra: O acesso e as operações dependem das permissões da respectiva área; possuir um perfil não concede todos os direitos de outra área ou de administração de escritório.

Superfícies: Front guards / Mock / backend / M4, M10.

Critério: Verificar acesso direto não autorizado e restrição de operações internas de escritório.

### DEC-CAD-001 — Identificação pessoal no cadastro comum

**Referência:** Q008, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Nome, sobrenome, CPF e nascimento obrigatórios; nome do meio, nome social, gênero, foto, nacionalidade e estado civil opcionais.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Cadastrar com campos mínimos; aceitar nome composto e ausência dos opcionais.

### DEC-CAD-002 — Identificador de acesso sem username

**Referência:** Q009, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Remover nome de usuário do cadastro; utilizar e-mail para login e ID interno para referência da conta.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Não exigir nem exibir campo username no cadastro.

### DEC-CAD-003 — CPF obrigatório, único e validado matematicamente

**Referência:** Q010, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: CPF único por identidade, normalizado e validado por dígitos verificadores, sem consulta oficial paga nem prova de titularidade na V1.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Rejeitar CPF inválido e duplicado inclusive em criação concorrente.

### DEC-CAD-004 — Idade mínima de 18 anos

**Referência:** Q011, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Na V1, todos os perfis exigem idade mínima de 18 anos.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Bloquear cadastro de menor de 18 anos e aceitar a partir do aniversário de 18 anos.

### DEC-CAD-005 — Telefone com DDI sem verificação SMS

**Referência:** Q012, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Celular obrigatório, Brasil como padrão, formato internacional E.164; sem autenticação ou verificação por SMS na V1.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Validar números nacionais e internacionais; fluxo sem SMS.

### DEC-CAD-006 — Endereço residencial e reaproveitamento independente

**Referência:** Q013, C01-P05, Q013.1, Q013.2, Q013.3. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Endereço residencial obrigatório e privado, com estrutura internacional; reutilização de endereço em outros contextos depende de confirmação e gera cópia independente.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Alterar uma cópia sem alterar as demais; confirmar reutilização e testar fallback manual.

### DEC-CAD-007 — Foto única da conta

**Referência:** Q014, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Foto pessoal opcional e compartilhada entre áreas; iniciais quando ausente. Imagem institucional do escritório independente.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Trocar foto da conta e verificar reflexo em Cliente e Advogado sem alterar logo do escritório.

### DEC-CAD-008 — Política de senha V1

**Referência:** Q015, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Mínimo de oito caracteres, sem exigências de composição e sem troca periódica obrigatória; 2FA fora da V1.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Validar limite mínimo e confirmação; não bloquear senha válida por ausência de símbolos.

### DEC-CAD-009 — Aceites obrigatórios e versionados

**Referência:** Q016, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Termos e Política de Privacidade obrigatórios; exibir cada documento em modal e registrar aceites separadamente.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Impedir conclusão sem ambos os aceites; verificar versões e registros separados.

### DEC-CAD-010 — Documentos legais sob responsabilidade do responsável pelo produto

**Referência:** Q017, C01-P05. **Prioridade:** P2. **Achados:** A16 — autoria não é requisito novo.

Regra: Dispensar uma definição funcional adicional para autoria/publicação de documentos legais: o responsável pelo produto escreverá e alterará os textos.

Superfícies: Docs / exibição de documentos / M10.

Critério: Confirmar disponibilidade dos textos oficiais antes da publicação.

### DEC-CAD-011 — Editar bloco e retornar à revisão

**Referência:** Q018, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Abrir a tela original do bloco escolhido na revisão; ao continuar com dados válidos, retornar diretamente à revisão.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Editar bloco sem percorrer novamente todas as etapas.

### DEC-CAD-012 — Falha e duplicidade no cadastro

**Referência:** Q019, C01-P05. **Prioridade:** P0. **Achados:** A03, A04, A11, A12.

Regra: Preservar dados preenchidos em falha e permitir nova tentativa segura, sem duplicar conta.

Superfícies: Front cadastro / Mock / backend / M1, M4, M10.

Critério: Simular falha transitória, erro de campo e envio duplo.

### DEC-JOR-002 — Retomada por etapas concluídas

**Referência:** Q020, C01-P04. **Prioridade:** P0. **Achados:** A01, A05.

Regra: Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional.

Superfícies: Front layouts/jornadas / Mock / M1, M2, M4, M10.

Critério: Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

### DEC-LOC-001 — Localização de busca obrigatória com GPS opcional

**Referência:** Q021, C01-P01. **Prioridade:** P1. **Achados:** A06, A10.

Regra: Para concluir o onboarding Cliente, escolher referência de busca por GPS, endereço residencial confirmado ou outro endereço manual.

Superfícies: Front localização / Mock mapas / M1, M4, M10.

Critério: Concluir com GPS negado, endereço residencial ou endereço distinto.

### DEC-LOC-002 — Geocodificação de endereço completo na V1

**Referência:** Q022, C01-P02, Q022.1. **Prioridade:** P1. **Achados:** A06, A10.

Regra: Utilizar coordenadas do GPS ou geocodificação de endereço completo; não adotar o centro do município como referência padrão.

Superfícies: Front localização / Mock mapas / M1, M4, M10.

Critério: Testar endereço completo, cache, ajuste do ponto e indisponibilidade do provedor.

### DEC-CLI-001 — Preferências de contato opcionais sem seleção inicial

**Referência:** Q023, C01-P03. **Prioridade:** P1. **Achados:** A05, A06.

Regra: WhatsApp, ligação e e-mail opcionais, múltipla escolha, sem canal selecionado por padrão.

Superfícies: Front onboarding Cliente / Mock / M1, M4, M10.

Critério: Concluir sem canais e com múltiplos canais.

### DEC-PRO-001 — Formação acadêmica opcional no onboarding

**Referência:** Q047, A01. **Prioridade:** P0. **Achados:** A05, A07.

Regra: Todos os dados acadêmicos do advogado são opcionais na V1; podem ser preenchidos posteriormente.

Superfícies: Front onboarding Advogado / Mock / M1, M4, M10.

Critério: Concluir onboarding sem formação preenchida.

### DEC-PRO-002 — Dados e apresentação profissional

**Referência:** Q048, A01. **Prioridade:** P0. **Achados:** A05, A07.

Regra: Reutilizar nome cadastrado com personalização profissional e foto da conta; exigir localização profissional, pelo menos uma área e modalidade de atendimento.

Superfícies: Front onboarding Advogado / Mock / M1, M4, M10.

Critério: Concluir com os mínimos e sem foto ou biografia.

### DEC-PRO-003 — Inscrições OAB principal e suplementares

**Referência:** Q049, A01/A02. **Prioridade:** P0. **Achados:** A05, A07.

Regra: A inscrição principal é necessária para validar e habilitar operações profissionais, mas pode ser informada após onboarding. Inscrições suplementares são opcionais, múltiplas e validadas individualmente.

Superfícies: Front onboarding Advogado / Mock / M1, M4, M10.

Critério: Onboarding sem OAB; validação independente de suplementares; impedir inscrição duplicada.

### DEC-PRO-004 — Preservar áreas e especialidades implementadas

**Referência:** Q050, A01. **Prioridade:** P1. **Achados:** A13 — preservar, não redefinir.

Regra: Preservar o catálogo, a seleção de áreas de atuação e as especialidades já implementadas; não substituir por catálogo do HTML cadastral auxiliar.

Superfícies: Front catálogo existente / Mock / M1, M10.

Critério: Comparar catálogo e regras existentes antes e depois da futura implementação.

### DEC-PRO-005 — Conclusão profissional independente da OAB

**Referência:** Q051, A01. **Prioridade:** P0. **Achados:** A05, A07.

Regra: Permitir concluir onboarding e acessar Home Advogado sem OAB validada, com acesso profissional restrito.

Superfícies: Front onboarding Advogado / Mock / M1, M4, M10.

Critério: Concluir sem OAB e verificar bloqueios, mantendo perfil Cliente utilizável.

### DEC-ESC-001 — Escritório opcional e ingresso somente por convite

**Referência:** Q052, A01/A10/A11. **Prioridade:** P0. **Achados:** A08, A12.

Regra: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite.

Superfícies: Front Escritório / Mock / backend / M1, M2, M4, M10.

Critério: Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.

### DEC-OAB-001 — Validação manual da OAB na V1

**Referência:** Q053, A02. **Prioridade:** P0. **Achados:** A07, A11.

Regra: Administração realiza validação manual por fonte oficial gratuita, sem contratação de serviços pagos na V1.

Superfícies: Front validação/notificações / Mock / backend / M1, M4, M10.

Critério: Registrar análise e resultado manual; verificar comprovação quando exigida.

### DEC-OAB-002 — Matriz de acesso sem OAB validada

**Referência:** Q054, A02/A03. **Prioridade:** P0. **Achados:** A07, A11.

Regra: Permitir Home Advogado, edição do perfil, validação/correção, configurações, contratação de planos e Área Estudante com plano ativo; bloquear visibilidade na busca, Online, criação/recebimento de atendimentos e criação/ingresso em escritório.

Superfícies: Front validação/notificações / Mock / backend / M1, M4, M10.

Critério: Testar acessos diretos e interface para OAB não informada, em análise ou não aprovada.

### DEC-OAB-003 — Resultado, correção e reenvio da OAB

**Referência:** Q055, A02. **Prioridade:** P0. **Achados:** A07, A11.

Regra: Notificar aprovação ou reprovação; motivo da reprovação é opcional para a administração e exibido quando informado.

Superfícies: Front validação/notificações / Mock / backend / M1, M4, M10.

Critério: Testar aprovação, reprovação com e sem motivo e reenvio.

### DEC-OAB-004 — Revalidação e revogação da OAB

**Referência:** Q056, A02/A08. **Prioridade:** P0. **Achados:** A07, A11.

Regra: Alteração de número/UF principal exige revalidação; alteração suplementar revalida somente essa inscrição. Administração pode revogar validação manualmente, com notificação.

Superfícies: Front validação/notificações / Mock / backend / M1, M4, M10.

Critério: Testar alterações, suspensão, notificação e restabelecimento.

### DEC-DISP-001 — Disponibilidade automática e manual

**Referência:** Q057, A04. **Prioridade:** P1. **Achados:** A09, A10.

Regra: Agenda semanal alterna Online no início e Offline no fim; advogado pode mudar manualmente para qualquer estado a qualquer momento, inclusive fora da agenda, até a próxima transição programada.

Superfícies: Front agenda/localização / Mock / M1, M4, M10.

Critério: Testar mudança manual nos dois sentidos, próxima transição, ausência de validação e atendimento existente.

### DEC-DISP-002 — Agenda semanal por intervalos e fuso

**Referência:** Q058, A04. **Prioridade:** P1. **Achados:** A09, A10.

Regra: Configurar dias, múltiplos intervalos por dia, horários diferentes, cópia para outros dias e fuso horário.

Superfícies: Front agenda/localização / Mock / M1, M4, M10.

Critério: Testar dois turnos, cópia, conflito e transição no fuso configurado.

### DEC-DISP-003 — Modalidades e raio presencial livre

**Referência:** Q059, A04. **Prioridade:** P1. **Achados:** A09, A10.

Regra: Na V1, raio presencial definido livremente pelo advogado, sem teto de produto; online sem restrição de distância; híbrido aplica raio apenas ao presencial.

Superfícies: Front agenda/localização / Mock / M1, M4, M10.

Critério: Testar raio configurável e busca online sem limitação geográfica.

### DEC-DISP-004 — Referência de localização profissional

**Referência:** Q060, A04. **Prioridade:** P1. **Achados:** A09, A10.

Regra: Utilizar endereço profissional cadastrado, GPS ou outro endereço manual como referência do raio presencial.

Superfícies: Front agenda/localização / Mock / M1, M4, M10.

Critério: Testar três origens de localização e cálculo do raio.

### DEC-ESC-002 — Escritório individual, coletivo, físico ou digital

**Referência:** Q072, A10/A11. **Prioridade:** P0. **Achados:** A08, A12.

Regra: Advogado com OAB validada pode criar escritório individual ou coletivo, físico ou exclusivamente digital; criação na plataforma não constitui sociedade formal.

Superfícies: Front Escritório / Mock / backend / M1, M2, M4, M10.

Critério: Criar escritório digital individual sem telefone institucional; exigir endereço para presencial e registro quando sociedade formal.

### DEC-ESC-003 — Vínculo exclusivo e papéis do escritório

**Referência:** Q073, A10/A11. **Prioridade:** P0. **Achados:** A08, A12.

Regra: Cada advogado pode ter somente um vínculo ativo de escritório por vez, como proprietário, administrador ou integrante; todos com OAB validada.

Superfícies: Front Escritório / Mock / backend / M1, M2, M4, M10.

Critério: Impedir segundo vínculo ativo inclusive em concorrência.

### DEC-ESC-004 — Convite por OAB e ingresso automático em 72 horas

**Referência:** Q074, A10/A11. **Prioridade:** P0. **Achados:** A08, A12.

Regra: Convite por número da OAB + UF (principal ou suplementar validada) e e-mail, válido por 72 horas a partir do envio; ingresso automático quando requisitos são atendidos dentro do prazo.

Superfícies: Front Escritório / Mock / backend / M1, M2, M4, M10.

Critério: Testar não cadastrado, já validado, inscrição suplementar, expiração, cancelamento, reenvio, inscrição divergente e vínculo concorrente.

