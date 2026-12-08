# AdvogadoJá Plus — Definição do Mock Control Center

| Identificação | Valor |
|---|---|
| Documento | AJ-MOCK-001 |
| Versão | 1.0 |
| Data | 06/12/2026 |
| Status | Especificação de referência para revisão; implementação parcial verificada |
| Área | Aplicações — Mock |
| Abrangência | AUTH, Cliente, Advogado, Estudante, Escritório, serviços comuns e integrações |
| Referência de implementação | `Projeto13_completo_Mock_Control_Center.zip` |
| Referências funcionais | Definições dos headers e dos menus Cliente e Advogado v1.0 |
| Destino no repositório | `docs/AdvogadoJa_Mock_Definicao_v1.0.md` |

> Este documento estabelece a estrutura, as responsabilidades, as regras de simulação, os contratos e os critérios de aceite do Mock do Projeto 13. Segue o padrão documental das definições de headers e menus. A definição aprovada do produto prevalece sobre regras experimentais do Mock. O documento não altera o Front, o Mock, o mapa, o banco ou o contrato JSON. Os novos requisitos são explicitados como pendências ou propostas, não como implementação concluída.

## 1. Objetivo e escopo

O Mock é o backend virtual da aplicação AdvogadoJá Plus, executado no navegador. Seu objetivo é permitir a validação funcional das jornadas, incluindo acontecimentos que dependem de terceiros, de outro usuário ou de uma mudança de estado. Não se limita a devolver respostas estáticas: mantém dados, executa operações, valida transições, registra eventos e permite que o operador do laboratório controle seus resultados.

O Front é a aplicação real em Next.js, React, TypeScript, Styled Components, Axios e Context API. Não é um renderizador de JSON nem uma réplica HTML do produto. O Mock oferece serviços à aplicação pela fronteira Axios já existente. O painel é uma ferramenta independente da Central de Engenharia, não a área Administrador do produto e não um segundo Front comercial.

A base de referência possui 80 páginas e 287 estados visuais no contrato, conforme o inventário dos headers. A IA Jurídica constitui área adicional descrita pelo menu Advogado, sem página própria nesse inventário. A cobertura do Mock não equivale à cobertura das páginas nem à existência de rotas React implementadas. A possibilidade de testar uma operação no painel não comprova que exista tela consumidora.

| Situação documental | Significado |
|---|---|
| Definição de produto | Regra expressa nas especificações v1.0 fornecidas; deve prevalecer |
| Existente | Código ou seed identificado no ZIP de referência |
| Testado | Caso executado com sucesso nos scripts indicados na seção 13 |
| Pendente | Lacuna ou divergência constatada; não alegar funcionamento |
| Proposta | Regra de laboratório a validar; não é política comercial ou integração real |

O escopo é simulação local com dados fictícios, inclusive preços. Não inclui segurança real, validação jurídica de identidade, cobrança efetiva, e-mail, push, consulta à OAB, chamada de emergência ou serviços reais de IA. A execução estática pode ser publicada no Netlify ou GitHub Pages sem servidor de aplicação dedicado, desde que o build e os caminhos sejam válidos.

## 2. Estrutura hierárquica e responsabilidades

```text
Projeto 13
├── Central de Engenharia
│   ├── Telas e Jornadas — estruturas, estados e navegação
│   ├── Componentes — elementos reutilizáveis
│   ├── Mapa de Definições — decisões e regras por tela/domínio
│   └── Banco de Dados — entidades e relacionamentos conceituais
├── aplicacoes/
│   ├── AGENTS.md — governança específica
│   ├── front/ — aplicação Next.js real
│   │   ├── src/app/services/api.tsx — adaptador Axios
│   │   ├── src/app/services/_mock/ — cópia gerada do runtime
│   │   └── scripts/prepare-central.cjs — sincronização
│   └── mock/ — fonte canônica do simulador
│       ├── index.html — painel de controle
│       ├── painel.css — estilos próprios do painel
│       ├── motor.mjs — controles, tabelas, prévia e inspeção
│       ├── runtime.mjs — sessão, roteamento, armazenamento e relógio
│       ├── domains.mjs — regras de domínios e eventos
│       ├── area-cliente.mjs — operações Cliente legadas
│       ├── errors.mjs — erros simulados
│       ├── runtime.d.mts — contrato TypeScript mínimo
│       ├── teste.mjs / teste-dominios.mjs
│       └── README.md / VALIDACAO.md
└── dados/aplicacoes/ — 27 coleções JSON de seeds
```

A árvore descreve a estrutura efetivamente encontrada. Uma eventual divisão de `domains.mjs` por domínio (`auth`, `plans`, `payments`, `maps`, `offices`, `education`, `notifications`, `ia` etc.) é evolução possível, não uma estrutura já existente nem autorização para reorganizar a aplicação inteira.

### 2.1. Fluxo de execução

```text
Front Next.js → serviço Axios → adaptador local → handle(method, path, body)
                                                      │
Painel de controle → admin(cmd, body) / decide(...) ────┤
                                                      ▼
                               Regras de domínio e transições
                                    │              │
                                    ▼              ▼
                           Dados no navegador    Eventos / notificações
                                    │
                          Seeds JSON da mesma origem
```

O painel e o Front compartilham o armazenamento quando publicados na mesma origem e utilizados no mesmo perfil de navegador. Um comando do painel pode representar uma ação de outro usuário ou um retorno de integração, sem trocar a identidade da conta autenticada, salvo quando o operador utiliza explicitamente o controle de sessão. A sessão atual é compartilhada; não se pressupõem sessões simultâneas independentes entre abas.

A Central descreve a regra de produto; o Mock implementa sua simulação; o Front consome serviços e apresenta estados. Não duplicar a lógica de pagamento, vínculo ou concessão de benefícios em páginas React nem usar o contrato de telas como banco de dados de runtime.

## 3. Especificação visual do painel

### 3.1. Composição e regiões

| Região | Definição da implementação de referência |
|---|---|
| Cabeçalho | Marca AdvogadoJá Plus, identificação MOCK CONTROL CENTER · LOCAL, link Abrir Front |
| Aviso permanente | Ambiente fictício, compartilhamento por origem e ausência de integração real |
| Barra de controle | Atualizar, Exportar runtime JSON, Restaurar seeds e status de relógio/sessão |
| Indicadores | Solicitações pendentes, pagamentos pendentes, assinaturas ativas, validações pendentes, notificações e chamadas registradas |
| Navegação | Seletores de seção do simulador; seção atual destacada |
| Área de operação | Título, descrição, formulários e ações contextuais |
| Prévia de mapa | Somente na seção de mapas, após consulta bem-sucedida |
| Tabela | Registros, estado atual e operações pertinentes |
| Inspeção | JSON da seção e última resposta de operação em detalhes recolhíveis |

### 3.2. Tokens visuais de referência

Os valores abaixo vêm de `aplicacoes/estilo.css` e `aplicacoes/mock/painel.css`; não são uma proposta de alteração do tema do Front comercial.

| Elemento | Valor |
|---|---|
| Cabeçalho / texto principal | `#10233f` |
| Fundo externo | `#eef2f6` |
| Destaques | `#d9b65b` e `#b88932` |
| Cartões | Branco, borda `#dbe3ee`, raio 12 px, padding 14 px |
| Conteúdo principal | Máximo 1180 px, padding 16 px |
| Formulários | Fundo `#f7f9fc`, borda `#dbe3ee`, raio 10 px |
| Controles | Raio 7 px, padding 9 px, foco dourado de 2 px |
| Indicadores | Número 23 px no painel |
| Tabela | Texto 13 px, altura máxima 600 px, cabeçalho fixo e rolagem |
| Mapa | SVG responsivo, altura 350 px, fundo `#e8f0e7` |
| Tipografia | Inter, Segoe UI, Arial, sans-serif |
| Responsividade | Grid adaptável; até 600 px, margens menores |

### 3.3. Estados e comportamento visual

O painel inicia em Usuários e sessão. Os estados de interação são inicialização, pronto, operação em andamento, sucesso, erro e lista vazia. O código atual impede comandos simultâneos pela flag `busy` e exibe retorno no status e na área de resposta. A lista vazia apresenta “Nenhum registro.”; não é uma falha de API.

Como critérios de evolução, a operação em andamento deve possuir indicação visível, controles incompatíveis devem permanecer indisponíveis e a mensagem de erro deve preservar a seção selecionada. Atualizar não restaura seeds. Restaurar seeds exige confirmação. O painel deve continuar legível em viewports estreitos, com foco visível, rótulos e rolagem interna. A homologação visual desses estados não foi realizada nesta entrega.

## 4. AUTH, identidade, sessão e dados pessoais

| Operação | Regra do laboratório existente |
|---|---|
| Login | E-mail fictício terminado em `.test`, conta existente e código `demo1234` |
| Sessão | Identificação da conta e expiração após 1 hora no relógio simulado |
| Cadastro | Perfis `cliente` ou `advogado`, confirmação de código, aceite e campos obrigatórios; e-mail duplicado rejeitado |
| Consentimento inicial | `legalAccepted: true`, versão `development-preview`; grava registro de aceite |
| Recuperação | Resposta genérica; para conta cadastrada, gera mensagem local com token |
| Redefinição | Token não usado e não vencido (30 minutos), código fictício; encerra sessão |
| Logout | Remove a sessão simulada |
| Perfil e preferências | Operações Cliente existentes; alteração de perfil não altera credenciais |
| Exclusão | Registra solicitação fictícia, não exclui a conta |

Não solicitar senhas, CPF, telefone, documentos ou e-mail reais. O código de demonstração não é senha individual nem autenticação segura. A redefinição não cria uma senha exclusiva: conserva o código de teste. O cadastro valida alguns campos que não são integralmente persistidos (por exemplo, CPF e aniversário); não considerar a persistência cadastral completa aprovada. Os documentos legais dos seeds são referências de teste, não textos jurídicos homologados.

**Regra de produto:** Estudante é área adicional de Cliente ou Advogado, não tipo de conta independente. Escritório também não muda o perfil de origem. O header do Front deve respeitar H1 (AUTH), H2 (onboarding) e H3 (área autenticada) conforme o contrato de páginas; o Mock não controla diretamente qual componente visual renderizar. A finalização de onboarding e seu progresso persistido ainda precisam de contrato operacional próprio.

## 5. Cliente, Advogado, solicitações, contatos e disponibilidade

### 5.1. Ciclo de solicitações

```text
pending ── aceite ──► accepted ── encerramento ──► closed
   │                       │                         └─ avaliação → reviewed (projeção)
   ├── recusa ─────► declined
   └── cancelamento ► cancelled
```

| Origem | Ação | Resultado |
|---|---|---|
| Cliente | `request_send` | Cria solicitação `client-v1` pendente e identifica o advogado associado ao profissional |
| Advogado correto | `solicitacoes/decidir` | Aceita ou recusa pendente; outro advogado recebe erro 403 |
| Painel | Aceitar / Recusar | Simula decisão para solicitação pendente sem exigir troca de sessão |
| Cliente | `request_cancel` | Cancela somente solicitação própria pendente |
| Cliente | `confirm_close` | Encerra somente aceita; exige motivo permitido |
| Cliente | `submit_review` | Avalia uma única vez após encerramento; três notas de 1 a 5 |

`reviewed` é estado projetado na resposta de área quando há avaliação; o registro continua `closed`. A criação rejeita duplicidade de solicitação ativa para o mesmo profissional. As decisões incrementam revisão e registram histórico. O legado usa também `pendente`, `aceita` e `recusada`; não renomear esses valores sem migração e testes de regressão. Somente registros `client-v1` pertencentes à conta aparecem na lista de solicitações da Área Cliente implementada.

A liberação de contato decorre do aceite; a chamada ou mensagem externa não é executada pelo Mock. A notificação de aceite/recusa é criada no domínio ou derivada do histórico legado, evitando contar a mesma decisão como dois eventos de negócio. O Front deve apresentar solicitações e contatos conforme a autorização, não apenas a visibilidade dos itens de menu.

### 5.2. OAB e disponibilidade

| Registro de validação | Estado lógico do menu Advogado | Resultado de produto |
|---|---|---|
| Ausente | Não validada | Validar OAB; sem Atendimentos e sem switch |
| `pending` / `needs_review` | Não validada | Mesmo comportamento |
| `declined` | Não validada | Mesmo comportamento |
| `approved` confirmado e vigente | `valid` | Atendimentos e switch disponíveis |

O item de navegação Disponibilidade permanece visível em ambos os contextos. Online/Offline não altera a composição-base. A agenda atual permite registrar intervalos semanais, dias 0–6 e horários `HH:MM`, rejeitando intervalos sobrepostos.

**Lacuna:** a API atual de decisões verifica perfil e associação da solicitação, mas não exige OAB aprovada; a agenda também não exige OAB. O código não possui um contrato consolidado de status online, revogação de OAB ou validação vigente. O Mock deve simular a autorização profissional efetiva antes de considerar essa jornada homologada. As regras de revogação, disponibilidade por exceção, limites e aceites concorrentes precisam ser definidas; não derivá-las de um seletor visual.

## 6. Planos, assinaturas, benefícios e Stripe simulado

O catálogo de teste permite iniciar checkout para uma conta e plano elegível. O painel decide o resultado. A aprovação gera ou renova assinatura, os benefícios são derivados da vigência e as notificações refletem a operação. Não armazenar uma flag visual de menu como substituto da assinatura.

### 6.1. Catálogo de seeds (valores fictícios)

| `planId` | Perfil permitido | Preço BRL de teste | Benefícios registrados |
|---|---|---:|---|
| `cliente_essencial` | Cliente | 9,90 | `cliente.essencial` |
| `cliente_plus` | Cliente | 29,90 | `cliente.essencial`, `cliente.plus` |
| `advogado_essencial` | Advogado | 49,90 | `advogado.essencial` |
| `ouro_executivo` | Advogado | 79,90 | `advogado.essencial`, `advogado.ouro` |
| `advogado_plus` | Advogado | 99,90 | `advogado.essencial`, `advogado.plus` |
| `ouro_sociedade` | Advogado | 149,90 | `escritorio.ouro` |
| `sociedade_plus` | Advogado | 199,90 | `escritorio.plus` |
| `estudante` | Ambos | 19,90 | `estudante.cursos` |
| `documentos_basicos` | Cliente | 9,90 | `documentos_basicos` |
| `ia_informativa` | Cliente | 14,90 | `ia_informativa` |
| `cursos_especializados` | Ambos | 19,90 | `cursos_especializados` |
| `creditos_ia` | Advogado | 19,90 | `creditos_ia` |
| `jurisprudencia` | Advogado | 24,90 | `jurisprudencia` |
| `documentos_contratos` | Advogado | 19,90 | `documentos_contratos` |
| `biblioteca` | Advogado | 29,90 | `biblioteca` |
| `advogados_adicionais` | Advogado | 39,90 | `advogados_adicionais` |
| `beneficios_seguros` | Advogado | 29,90 | `beneficios_seguros` |

Todos os períodos do seed devem ser lidos de `periodDays`; o motor usa o valor armazenado, não um período fixado pelo documento. Valores são armazenados em centavos inteiros. Essas ofertas não definem preço, exclusividade, recorrência ou condições comerciais reais. A oferta IA informativa para Cliente no seed não autoriza exibir IA Jurídica no menu Cliente.

### 6.2. Estados e transições de cobrança

| Estado inicial / evento | Estado final | Efeito observado |
|---|---|---|
| Checkout | Pagamento `pending` | Registra `payment_intent.created`; sem novo direito |
| Aprovar pendente | `approved` | Evento `payment_intent.succeeded`; assinatura ativa ou pendente de validação acadêmica |
| Recusar pendente | `declined` | Evento `payment_intent.payment_failed`; sem ativação |
| Repetir decisão já aplicada | Mesmo estado | Não gera segunda assinatura ou evento de aprovação |
| Estornar aprovado | `refunded` | Evento `charge.refunded`; revoga assinatura se for seu último pagamento |
| Cancelar assinatura ativa ou pendente de validação | `cancelled` | Revogação imediata no laboratório |
| Atingir fim da vigência ativa | `expired` | Encerra benefícios; evento de assinatura e notificação |
| Renovar ativa/vencida | Novo pagamento pendente | Aprovação estende a vigência; recusa não cria novo direito |

Estados de pagamento e de assinatura são distintos. O motor admite `pending_validation`, `active`, `expired`, `cancelled`, `refunded` para assinaturas. Não há uma assinatura pendente criada pelo mero checkout. A renovação preserva a vigência anterior até o resultado do pagamento ou vencimento. Cancelamento futuro, carência, prorrata, trocas de plano, múltiplas cobranças, faturas e webhooks autenticados permanecem fora da implementação de referência. As operações locais não chamam o Stripe nem recebem seus webhooks reais; os nomes dos eventos são convenções de simulação.

A concessão atual é a união de `features` de assinaturas `active` e não vencidas. O retorno legado da Área Cliente contém `plano: 0`, `1` ou `2`, conforme ausência de benefícios-base, Essencial ou Plus. A fonte para novos recursos deve ser o direito vigente, não apenas o número legado.

## 7. Estudante, Escritório e IA Jurídica — áreas adicionais

### 7.1. Estudante

O Plano Estudante é uma oferta para ambos os perfis. A compra pendente não habilita o menu. O Mock existente exige aprovação acadêmica para ativar uma assinatura `kind: student` após pagamento. O documento de menu exige plano ativo, mas não estabelece a regra comercial de exigência acadêmica: essa condição adicional é hipótese de laboratório, sujeita à confirmação. O estado `pending_validation` deve ser projetado como direito ainda não confirmado (`studentPlan: pending`), sem liberar o menu.

O catálogo de cursos é consultável na sessão; conteúdo e progresso exigem `estudante.cursos` ou `cursos_especializados` ativos no runtime atual. Acesso a um curso especializado não equivale necessariamente ao direito ao macroitem Área Estudante. A projeção desse macroitem deve depender especificamente do plano Estudante vigente. A perda do direito deve bloquear novas operações protegidas, limpar seleção inválida e preservar a identidade Cliente ou Advogado. Progresso registrado não deve desaparecer por vencimento de assinatura.

### 7.2. Escritório

| Estado lógico do menu | Condição | Visibilidade |
|---|---|---|
| `none` | Sem vínculo | Oculto |
| `invited` | Convite recebido pendente | Oculto |
| `requested` | Solicitação de ingresso pendente | Oculto |
| `joined` | Ingresso aprovado e ativo | Visível |
| `accepted` | Convite aceito e vínculo efetivado | Visível |
| `suspended` | Vínculo suspenso | Oculto |

O Mock atual registra convite `pending`, decisão `accepted` ou `declined`, acrescenta o advogado ao conjunto `members` após aceite e permite distribuição de solicitação pendente entre membros do mesmo escritório. O endpoint de convite verifica o responsável, e o aceite pelo usuário verifica destinatário. O painel possui comandos privilegiados de laboratório. Compra de plano Escritório, convite pendente ou presença de um registro de escritório não substituem vínculo ativo.

Pendentes: ingresso por solicitação, suspensão, saída, revogação, papéis, permissões por membro, criação de escritório, limite de assentos e projeção de `officeLink`. A definição dos cinco subitens do menu não implica que essas operações já existam. O responsável e o membro devem ter permissões distintas, a definir no domínio.

### 7.3. IA Jurídica

A especificação do menu Advogado exige benefício IA ativo, independente de OAB, Escritório e Estudante para fins de visibilidade. A entrada é direta em `lawyer_ia_juridica` (destino lógico novo); a Home original não é substituída. Não exibir IA Jurídica no menu Cliente.

| Direito | Saldo de créditos | Menu / operação |
|---|---|---|
| Ausente, pendente ou sem vigência | Qualquer | Ocultar; negar conteúdo protegido |
| Ativo | Suficiente | Exibir; permitir operação conforme custo e permissões |
| Ativo | Esgotado | Exibir; impedir nova operação que exige saldo |

O seed contém `creditos_ia` e `jurisprudencia`, mas ainda não há definição inequívoca de quais ofertas habilitam a entrada IA Jurídica. Não converter qualquer compra em `aiPlan: active`. Não há carteira de créditos, consumo, histórico de pesquisas, salvos ou API de pesquisa implementada neste ZIP. A evolução deve simular pesquisa com dados claramente fictícios, saldo, consumo idempotente, falhas e resultados vazios. Não apresentar precedentes jurídicos inventados como reais. Custos por operação, recargas e critérios de direito permanecem pendentes.

## 8. Integrações externas simuladas, notificações e cenários

### 8.1. Mapa e localização

A implementação possui duas localidades fictícias, doze marcadores associados aos profissionais e busca por raio. `distanceKm` calcula distância em linha reta pela fórmula de Haversine. O painel usa SVG local com zoom, arraste, marcadores e inspeção; não utiliza mapa cartográfico real. O raio aceito é maior que zero e até 100 km. Se o usuário não tiver cenário salvo, o runtime utiliza a primeira localidade do seed com permissão concedida, como convenção de laboratório.

| Cenário | Resultado |
|---|---|
| `granted` com profissionais no raio | Lista por distância, coordenadas e raio |
| `granted` sem profissionais no raio | Lista vazia válida |
| `denied` | Erro de localização 403 na API de mapas |
| `unavailable` | Erro de localização 403 na API de mapas |
| Raio inválido | Erro de validação |

A resposta agregada Cliente converte falha de mapa em lista vazia, sem distinguir todos os motivos — lacuna para telas de permissão negada. A busca não usa roteamento viário, não filtra efetivamente todos os estados de disponibilidade e não impede, por si, envio para profissional fora do resultado. A política de elegibilidade deve ser definida separadamente.

**Proposta técnica:** avaliar Leaflet/React Leaflet no Front real mediante autorização; usar tiles ou vetores locais licenciados, com atribuição adequada quando exigida. A experiência deve permitir zoom, movimentação, marcadores, raio e seleção, com aparência coerente com o produto, sem copiar ativos proprietários do Google. Leaflet sozinho não fornece mapa-base. Não instalar biblioteca, buscar tiles externos ou alterar o componente React nesta etapa. Geocodificação, busca de endereços e distância por percurso não estão implementadas.

### 8.2. Catálogo de simuladores

| Simulador | Existente | Pendente / proposta |
|---|---|---|
| Stripe | Checkout, decisão, assinatura, histórico, eventos | Webhooks reais não usados; regras comerciais completas pendentes |
| Google Maps | Localidades, raio, marcadores e SVG de painel | Componente React cartográfico, geocodificação e seleção de elegibilidade |
| OAB | Solicitação e decisão manual | Projeção de validação vigente, revogação e bloqueio operacional |
| E-mail | Caixa fictícia de recuperação com token | Convites por e-mail e outras mensagens transacionais, se definidos |
| Notificações | Registros por usuário, leitura, eventos de domínio | Contagem unificada, atualização do contexto, política de envio e navegação |
| Acadêmico | Solicitação, aprovação, recusa e pendência | Revisão de elegibilidade, revogação e dados acadêmicos completos |
| Suporte | Chamados Cliente e respostas do operador | Histórico completo e outras categorias de conta |
| IA Jurídica | Apenas benefícios no catálogo | Motor fictício, créditos, pesquisa, histórico e salvos |
| Relógio | Avanço de 1 a 365 dias por comando | Cenários de tempo adicionais, se necessários |
| Monitor | Histórico de método, rota, status, código e horário | Latência, timeout, falha de rede e inspeção sanitizada mais rica |

### 8.3. Notificações, headers e sincronização

O evento de uma solicitação criada, decisão, pagamento, validação, vencimento, convite ou resposta de suporte pode produzir notificação para a conta pertinente. O usuário pode marcar suas notificações como lidas. O runtime possui notificações do domínio novo e notificações legadas de Área Cliente; a resposta agregada combina as fontes. O endpoint genérico `/api/notificacoes` não unifica todas essas fontes legadas. Não somar contagens independentes sem reconciliar IDs e estado de leitura.

Pela definição de headers, H3 mantém o sino mesmo sem registros não lidos. A contagem de exemplo `2` ou `3` do contrato visual não é valor fixo. Como proposta de integração, a projeção de notificações não lidas deve alimentar `notificationCount` como string não vazia quando positiva, e `''` quando zero. Essa regra de conversão e a atualização automática precisam ser confirmadas/implementadas; o documento de headers não fixa política `99+`, push ou sincronização. H1 e H2 não exibem sino por conta de registros no Mock.

O painel ouve eventos de armazenamento de outras abas e possui botão Atualizar. O runtime emite `aj-next-mock-change` no documento que realiza mutação. Isso não prova que todos os contextos React existentes escutem esses eventos. Atualização imediata de menus, badges e revogação em tela aberta são critérios futuros de integração, não comportamento homologado.

## 9. Catálogo de operações e identificadores

Os caminhos abaixo são contratos do Mock de referência, não novas rotas de páginas Next.js nem endpoints aprovados para produção. O adaptador Axios chama `handle` e devolve `{status, data}`; erros são convertidos em resposta com `message` e `code`. O método e a rota fazem parte da identidade da operação.

### 9.1. AUTH e Cliente — API legada preservada

| Método | Rota | Entrada / resultado |
|---|---|---|
| POST | `/api/usuarios/login` | `email`, `password` → `{user}` |
| GET | `/api/usuarios/me` | Sessão → `{user}` |
| POST | `/api/usuarios/logout` | `{ok: true}` |
| POST | `/api/usuarios/cadastro` | Dados cadastrais, `accountType`, confirmação, aceite → 201 `{user}` |
| POST | `/api/usuarios/esqueceu-senha` | `email` → mensagem genérica |
| POST | `/api/usuarios/redefinir-senha` | `token`, `password` → `{ok: true}` |
| GET | `/api/cliente/area` | Sessão Cliente → perfil, preferências, solicitações, notificações, profissionais, plano e benefícios |
| POST | `/api/cliente/acoes/{cmd}` | Sessão Cliente → `{area, requestId, message}` |

| `cmd` existente | Dados principais |
|---|---|
| `request_send` | `professionalId` |
| `request_cancel` | `requestId` |
| `confirm_close` | `requestId`, `reasons`, `note?` |
| `submit_review` | `requestId`, `review` (`overall`, `clarity`, `response`, `comment?`) |
| `mark_read`, `open_notification` | `notificationId` |
| `save_profile` | `profile` (`name`, `email`, `phone`, `city`, `uf`) |
| `save_contacts` | `preferences` (`whatsapp`, `phone`, `email`, `bestTime`) |
| `save_consents` | `preferences` (`notifications`, `location`) |
| `confirm_delete` | Sem campos adicionais obrigatórios |
| `create_ticket` | `subject`, `message` |

### 9.2. Novos contratos de laboratório existentes

| Método | Rota | Corpo / resultado |
|---|---|---|
| GET | `/api/planos/catalogo` | Ofertas do perfil autenticado |
| POST | `/api/pagamentos/checkout` | `planId`, `renewalId?` → pagamento pendente |
| GET | `/api/pagamentos` | Pagamentos próprios |
| GET | `/api/assinaturas` | `subscriptions`, `entitlements` |
| POST | `/api/assinaturas/cancelar` | `id` da assinatura própria |
| POST | `/api/mapas/localizacao` | `locationId`, `permission` |
| POST | `/api/mapas/busca` | `radiusKm` → localização, profissionais e distância |
| GET | `/api/notificacoes` | Notificações do domínio novo |
| POST | `/api/notificacoes/ler` | `id` da notificação própria |
| POST | `/api/oab/validar` | Sessão Advogado → registro pendente |
| POST | `/api/estudante/validar` | Sessão → registro acadêmico pendente |
| GET | `/api/estudante/cursos` | Catálogo fictício |
| POST | `/api/estudante/acessar` | `courseId` → acesso condicionado |
| POST | `/api/estudante/progresso` | `courseId`, `moduleId` |
| GET | `/api/advogado/solicitacoes` | Solicitações associadas ao advogado |
| POST | `/api/advogado/solicitacoes/decidir` | `id`, `decision` (`accepted`, `declined`) |
| GET | `/api/advogado/agenda` | Intervalos próprios |
| POST | `/api/advogado/agenda` | `day`, `start`, `end` |
| GET | `/api/escritorio` | Escritórios e convites do advogado |
| POST | `/api/escritorio/convidar` | `officeId`, `userId` |
| POST | `/api/escritorio/convite` | `id`, `decision` |

Essas operações requerem sessão fictícia. O conjunto ainda não representa toda a API definitiva; uma rota não implementada retorna `NOT_IMPLEMENTED`, em vez de sucesso genérico. Não criar nomes de endpoints definitivos para IA, revogação, contexto global ou outras lacunas sem definir suas entradas, retornos e regras.

### 9.3. Comandos do painel (não são endpoints HTTP de administração)

| Comando | Entrada / papel |
|---|---|
| `checkout` | `userId`, `planId`, `renewalId?` |
| `payment` | `id`, `decision` |
| `cancel_subscription` | `userId`, `id` |
| `submit_validation` | `kind` (`oab`, `academic`), `userId` |
| `validate` | `kind`, `id`, `decision` (`approved`, `declined`, `needs_review`) |
| `location` | `userId`, `locationId`, `permission` |
| `notify` | `userId`, `title`, `message` |
| `availability` | `userId`, `day`, `start`, `end` |
| `invite` | `officeId`, `userId` |
| `invitation` | `id`, `decision` |
| `assign` | `officeId`, `requestId`, `userId` |
| `course_access` | `userId`, `courseId` |
| `ticket` | `userId`, `id`, `decision`, `reply` |
| `advance_time` | `days` (1–365) |
| `scenario` | `route`, `method`, `status`, `count` |
| `clear_scenarios` | Limpar falhas configuradas |
| `decide(id, decision)` | Método separado para decisões de solicitações |
| `previewMap(userId, radius)` | Método separado de prévia cartográfica |
| `reset()` | Restaurar seeds e remover sessão |

## 10. Dados, persistência e contexto derivado

### 10.1. Inventário de coleções iniciais

As 27 coleções de `dados/aplicacoes/` são arrays JSON. A tabela informa a quantidade no ZIP de referência, não um limite do runtime. As coleções vazias são estruturas de armazenamento previstas, não evidência de domínio completo.

| Arquivo (sem `.json`) | Registros | Responsabilidade |
|---|---:|---|
| `usuarios` | 7 | Contas fictícias |
| `solicitacoes` | 7 | Solicitações e histórico |
| `profissionais_cliente` | 12 | Profissionais de demonstração |
| `area_cliente` | 1 | Preferências, perfil, chamados e notificações legadas |
| `plan_catalog` | 17 | Ofertas e benefícios fictícios |
| `payments` | 0 | Pagamentos simulados |
| `subscriptions` | 0 | Assinaturas e vigência |
| `subscription_events` | 0 | Histórico de assinaturas |
| `notifications` | 0 | Notificações novas |
| `oab_registrations` | 0 | Validação OAB |
| `student_academic_records` | 0 | Validação acadêmica |
| `weekly_availability` | 0 | Intervalos semanais |
| `offices` | 1 | Escritório e membros |
| `office_invites` | 0 | Convites |
| `office_request_assignments` | 0 | Distribuição |
| `courses` | 1 | Curso fictício e módulos |
| `course_access` | 0 | Acesso e progresso |
| `professional_profiles` | 0 | Reserva de dados profissionais; CRUD pendente |
| `support_events` | 0 | Histórico de suporte |
| `integration_events` | 0 | Eventos dos simuladores |
| `api_logs` | 0 | Monitor de APIs |
| `scenarios` | 0 | Falhas configuradas |
| `user_consents` | 0 | Aceites registrados |
| `user_locations` | 0 | Cenários de localização por conta |
| `legal_documents` | 2 | Identificadores e versões fictícias |
| `map_locations` | 2 | Localidades de teste |
| `map_professionals` | 12 | Coordenadas e associação profissional/advogado |

O runtime também mantém `mail`, `events`, `version` e `clockOffset`. Esses campos não são quatro arquivos JSON adicionais. Os seeds são carregados da mesma origem e não são regravados pelo navegador. O armazenamento principal usa `aj.projeto13.next.demo.v1`; a sessão usa a mesma chave com sufixo `.session`. A migração é aditiva: completa coleções ausentes sem apagar dados existentes. Uma versão incompatível ou JSON inválido retorna erro; reset não deve ser automático.

### 10.2. Contexto lógico de menus e headers

| Campo lógico | Fonte autorizativa pretendida no Mock | Estado atual |
|---|---|---|
| `accountName`, `initials`, `profileLabel`, `accountRole` | Perfil autenticado e apresentação derivada | Sessão e perfil existem; projeção global a alinhar |
| `oab` | Validação profissional vigente | Registros existem; projeção e restrições pendentes |
| `online` | Estado operacional | Agenda existe; switch operacional pendente |
| `officeLink` | Vínculo vigente | Membros/convites existem; suspensão e projeção pendentes |
| `studentPlan` | Assinatura Estudante vigente | Assinaturas e benefícios existem; projeção de menu pendente |
| `aiPlan` | Direito específico à IA Jurídica | Mapeamento do benefício pendente |
| `notificationCount` | Notificações não lidas da conta | Fontes existentes, agregação global pendente |
| `pageRef`, `menuOpen`, `expandedOffice`, `expandedStudent` | Navegação/estado local do Front | Não persistir como autorização do Mock |

```ts
// Projeção lógica da especificação de menus; não é código implementado.
const oabValidada = context.oab === 'valid';
const escritorio = ['joined', 'accepted'].includes(context.officeLink);
const estudante = context.studentPlan === 'active';
const ia = context.aiPlan === 'active';
const menuCliente = { estudante, areasAdicionais: estudante };
const menuAdvogado = {
  atendimentos: oabValidada,
  validarOab: !oabValidada,
  switchDisponibilidade: oabValidada,
  itemDisponibilidade: true,
  escritorio, estudante, ia,
  areasAdicionais: escritorio || estudante || ia,
};
```

Calcular a projeção para a identidade autenticada correta, após confirmação dos dados. A composição Cliente tem duas variantes; a Advogado tem 16 combinações, dadas pelas quatro condições binárias da definição. Não criar 18 usuários artificiais obrigatórios, 18 Homes ou 18 componentes diferentes para cobrir os testes; cenários podem configurar entidades independentes e recomputar a mesma projeção. Nenhum estado indefinido concede acesso. Os nomes lógicos não impõem schema de banco ou novo endpoint.

## 11. Interações, transições, falhas e fluxo de trabalho

### 11.1. Cenários integrados

| Evento de origem | Efeito em dados / serviço | Resultado esperado no Front integrado |
|---|---|---|
| Cliente envia solicitação | Solicitação pendente e aviso ao advogado | Cliente acompanha; advogado visualiza pendência |
| Advogado aceita | Aceite, revisão, evento e notificação | Contato liberado; estado atualizado |
| Checkout Estudante pendente | Pagamento sem nova vigência | Oferta permanece; menu acadêmico oculto |
| Pagamento aprovado com elegibilidade | Assinatura ativa e benefícios | Área Estudante visível, perfil preservado |
| Cancelar, vencer ou estornar | Recalcular direito vigente | Remover acesso se não houver outra concessão válida |
| Aprovar OAB | Registro aprovado | Exibir Atendimentos e switch após projeção autorizada |
| Receber convite | Convite pendente | Não exibir Escritório por esse motivo isolado |
| Aceitar convite | Membro efetivado | Escritório visível após projeção autorizada |
| IA com direito e sem créditos | Saldo insuficiente | Menu visível, consumo bloqueado (pendente) |
| Marcar notificação como lida | Atualizar leitura | Badge atualizado; sino H3 permanece |

A última coluna representa o resultado esperado após integração, não uma afirmação sobre o Front atual. O operador deve poder preparar estados antes da existência de todas as telas. A API deve conservar consistência entre dados e eventos, inclusive quando uma chamada é repetida.

### 11.2. Falhas e controle temporal

O painel permite configurar falha por rota exata e método GET, POST ou `*`, com status 400, 403, 404, 409, 429, 500 ou 503, para 1 a 20 chamadas. A chamada correspondente consome uma ocorrência e registra `SCENARIO`. Uma falha injetada não deve efetivar a operação alvo. O próximo acesso após o esgotamento do contador segue a regra normal. Simulação de latência, desconexão real, timeout e cancelamento ainda não existe.

| Código de status | Uso lógico |
|---|---|
| 200 / 201 | Operação bem-sucedida / cadastro criado |
| 400 | Campo inválido ou regra de laboratório não satisfeita |
| 401 | Sessão ou credenciais fictícias inválidas |
| 403 | Perfil, titularidade, benefício ou localização não autorizados |
| 404 | Registro ausente ou operação não implementada |
| 409 | Conflito, duplicidade ou transição inválida |
| 429 | Limite simulado pelo painel |
| 500 / 503 | Falha interna, armazenamento/seed ou indisponibilidade simulada |

O relógio avança o tempo do ambiente, sem modificar o relógio do dispositivo. O avanço pode vencer sessões, tokens e assinaturas. Para testar benefício após avanço, autenticar novamente. O motor verifica expiração ao executar operações relevantes; não há agendador que execute continuamente em segundo plano. A expiração de assinatura pendente de validação e a validade acadêmica futura precisam de regra adicional.

## 12. Segurança, arquitetura e governança

- O ambiente é exclusivamente demonstrativo. O armazenamento e os comandos podem ser modificados pelo usuário do navegador; não fornecem garantia de autenticação, sigilo ou autorização de produção. Não utilizar informações reais nem chaves secretas.
- Rotas e operações simuladas devem verificar conta, perfil, titularidade, vínculo e direito conforme a definição, mesmo se a interface ocultar um item. A simulação de permissões não substitui a futura verificação no backend real.
- Preservar o padrão do Front. Alterações em páginas, estilos, hooks, contexto, rotas ou dependências exigem autorização específica, seguindo os documentos de arquitetura. Não introduzir SSR, Server Actions ou serviços externos no modo estático.
- O Mock canônico está em `aplicacoes/mock/`; a cópia `_mock/` usada por Axios é gerada pelo `prepare-central.cjs`. Não editar ambas manualmente. Node é utilizado para build/teste, não como servidor de runtime.
- Não duplicar regras do produto na Central, painel e Front. Relacionar operações às páginas e aos IDs existentes no contrato e ao Mapa de Definições. O banco conceitual orienta a modelagem, mas as coleções de laboratório podem conter extensões explicitadas. Não alterar IDs ou schema físico por conveniência do simulador.
- O runtime serializa mutações pela fila local e usa Web Locks quando disponível. Sem Web Locks, não há garantia de exclusão mútua entre abas. O armazenamento de sessão é separado; a atomicidade global entre todos os efeitos deve ser testada. Não afirmar consistência distribuída.
- O monitor limita registros a 250 chamadas, eventos de integração a 300 e histórico local a 100. Não registra corpo de requisição nem código de login. A exportação de runtime inclui dados fictícios e tokens locais; não deve ser confundida com exportação sanitizada para produção. Não há importação de runtime nesta versão.
- Os dados são locais à origem e ao perfil do navegador; não são compartilhados automaticamente entre dispositivos. Mudança de domínio (Netlify/GitHub Pages) implica outro armazenamento. Reset restaura seeds e remove sessão após confirmação; exportar antes quando necessário.

### 12.1. Processo de evolução

```text
Definição de tela/jornada → regra de produto → Mapa de Definições
→ contrato lógico de dados/operação → simulação no Mock e cenário de teste
→ aprovação → implementação autorizada no Front → validação integrada
```

O Mock pode antecipar contratos experimentais para testar jornadas ainda não implementadas, desde que identifique hipóteses. Se uma definição posterior divergir do comportamento simulado, registrar a divergência e alinhar o Mock; não modificar a definição silenciosamente para acomodar o código. O painel não cria nova macroárea Administrador do produto.

## 13. Critérios de aceite e testes

### 13.1. Cobertura funcional mínima

A tabela separa cenários já exercitados pelos scripts da cobertura adicional exigida pela definição. “Motor testado” refere-se à execução de operações JavaScript, não à homologação visual, nem à cobertura integral de todas as variações. Os códigos abaixo são documentais.

| ID | Cenário | Resultado esperado | Evidência / situação |
|---|---|---|---|
| MOCK-01 | Login com conta fictícia e código correto | Sessão e perfil retornados | Motor testado |
| MOCK-02 | Cadastro e recuperação | Conta, aceite e token de teste | Motor testado; persistência de todos os campos pendente |
| MOCK-03 | Logout e sessão expirada | Operação protegida sem sessão rejeitada | Motor testado em regressão |
| MOCK-04 | Recarregar dados e migrar V1 | Preservar registros; adicionar coleções | Motor testado |
| MOCK-05 | Checkout pendente | Sem benefício novo | Motor testado |
| MOCK-06 | Aprovar Cliente Plus | Benefício e `plano: 2` | Motor testado |
| MOCK-07 | Duplicar checkout/decisão | Conflito ou idempotência; sem duplicar assinatura | Motor testado |
| MOCK-08 | Recusar pagamento | Sem novo direito | Motor testado |
| MOCK-09 | Estornar último pagamento | Revogar benefício correspondente | Motor testado |
| MOCK-10 | Renovação/cancelamento, múltiplos planos | Vigência coerente e direito derivado | Operações existentes; ampliar testes |
| MOCK-11 | Avançar tempo até vencimento | Benefícios vencidos; novo login quando necessário | Motor testado |
| MOCK-12 | Estudante pago, validação pendente | Acesso a conteúdo negado | Motor testado; regra comercial a confirmar |
| MOCK-13 | Aprovação acadêmica | Acesso e progresso de curso | Motor testado |
| MOCK-14 | Cliente sem plano ativo / plano ativo | Duas composições conforme definição | Integração pendente |
| MOCK-15 | Quatro indicadores Advogado | 16 composições sem duplicar componentes | Integração pendente |
| MOCK-16 | OAB pendente / aprovada | Projeção e restrição de atendimento corretas | Validação testada; autorização pendente |
| MOCK-17 | Localização concedida e raio | Profissionais dentro do raio | Motor testado |
| MOCK-18 | Localização negada | 403; cenário de interface apropriado | Motor testado; Front pendente |
| MOCK-19 | Localização sem resultados, indisponível | Vazio válido ou erro apropriado | Ampliar testes |
| MOCK-20 | Criar solicitação e aceitar com advogado associado | Histórico e notificação ao Cliente | Motor testado |
| MOCK-21 | Outro advogado tenta aceitar | 403 | Motor testado |
| MOCK-22 | Cancelar, encerrar e avaliar | Respeitar sequência e titularidade | Motor testado em regressão |
| MOCK-23 | Intervalos de agenda sobrepostos | Rejeitar | Motor testado |
| MOCK-24 | Convite aceito | Vínculo efetivado | Motor testado |
| MOCK-25 | Convite pendente, ingresso e suspensão | Visibilidade segundo vínculo vigente | Parcial; projeção e suspensão pendentes |
| MOCK-26 | Distribuição por escritório | Somente membros elegíveis, pendência e histórico | Operação existente; ampliar testes |
| MOCK-27 | Responder chamado | Atualizar situação e notificar | Motor testado |
| MOCK-28 | Marcar notificação e recarregar | Leitura persistida; sino preservado | Operações existentes; integração pendente |
| MOCK-29 | Falha 503 por uma chamada | Erro no monitor; próxima chamada normal | Motor testado |
| MOCK-30 | Exportar/restaurar seeds | Dados iniciais, sessão encerrada | Reset testado; exportação visual pendente |
| MOCK-31 | IA ativa sem créditos | Entrada visível; consumo negado | Pendente |
| MOCK-32 | Revogar direito com tela aberta | Retirar acesso, sem trocar identidade | Pendente |
| MOCK-33 | Front e painel em abas da mesma origem | Alteração refletida no contexto, sem requisição externa | Homologação integrada pendente |
| MOCK-34 | Mapa React com assets locais | Zoom, seleção, raio e marcadores acessíveis | Pendente |
| MOCK-35 | Operação inexistente | Erro explícito, não sucesso falso | Implementado; ampliar testes |
| MOCK-36 | Dados sensíveis/segredos e rede externa | Ausência no uso demonstrativo | Revisão integrada pendente |
| MOCK-37 | Painel estreito e navegação por teclado | Controles legíveis e foco visível | Homologação visual pendente |
| MOCK-38 | Acesso direto sem direito | Operação protegida negada independentemente do menu | Cobertura parcial; ampliar |

### 13.2. Verificações de referência documental

As duas variantes Cliente, cinco estados comerciais do seletor Estudante e as 16 combinações Advogado devem ser reproduzíveis mediante registros e operações de domínio. Reutilizar todos os critérios CLI-MEN, MEN e H pertinentes, sem reescrever as definições dos componentes. Testar também contextos de inicialização, erros e perda de direito. O estado visual não concede acesso.

### 13.3. Validação executada nesta entrega documental

Foi extraída uma cópia do ZIP de referência em ambiente temporário. Em Node.js v22.16.0, a execução dos comandos abaixo terminou com sucesso:

```text
node aplicacoes/mock/teste.mjs
OK: seeds, login, perfil, sessão, cadastro, recuperação, ações Cliente, decisão no painel, persistência e reset.

node aplicacoes/mock/teste-dominios.mjs
OK: migração, checkout, aprovação idempotente, recusa, estorno, benefícios, validação, cursos, mapas, aceite por advogado, agenda, escritório, suporte, falhas, monitor e relógio.
```

Os testes foram executados sem alterar o ZIP. Não foram executados novos casos além dos scripts existentes, nem build Next.js, homologação do deploy ou teste visual em navegador nesta entrega. O `VALIDACAO.md` da versão anterior registra bloqueio de teste visual por política do ambiente. Não confundir esses registros com aceite integral dos requisitos desta especificação.

## 14. Referências, rastreabilidade e próximos alinhamentos

### 14.1. Ligações entre domínios e páginas do contrato

| Domínio | `pageRef` de referência (exemplos, não URLs) | Alinhamento |
|---|---|---|
| AUTH | `login`, `password_recovery`, `password_reset`, `account_type`, `identification`, `consents`, `registration_review`, `registration_complete`, `registration_legal_document` | Dados e sessão, consentimentos e erros |
| Onboarding | `client_onboarding_location`, `client_contact_preferences`, `client_onboarding_complete`, `lawyer_oab`, `lawyer_professional`, `lawyer_academic`, `lawyer_areas`, `lawyer_public`, `lawyer_availability`, `lawyer_review` | Progresso, validações e dados iniciais |
| Cliente e mapas | `client_home`, `professional_profile`, `client_profile`, `client_settings` | Busca, perfil, preferências |
| Solicitações | `client_requests`, `client_request_detail`, `client_contacts`, `request_close`, `experience_review`, `external_contact_notice`, `lawyer_solicitacoes_recebidas`, `lawyer_analise_da_solicitacao`, `lawyer_aceitar_contato`, `lawyer_recusar_solicitacao`, `lawyer_contato_liberado`, `lawyer_atendimentos` | Ciclo, decisões e contatos |
| Advogado | `lawyer_home`, `lawyer_validacao_da_oab`, `lawyer_disponibilidade`, `lawyer_agenda_semanal`, `lawyer_meu_perfil`, `lawyer_preferencias_de_atendimento` | OAB, perfil, online, agenda |
| Planos | `plans`, `lawyer_planos`, `lawyer_pagamento`, `lawyer_assinatura`, `lawyer_historico_de_assinatura`, `student_plan`, `student_checkout`, `student_complete`, `student_subscription`, `student_history` | Ofertas, pagamentos, vigência |
| Estudante | `student_home`, `student_access`, `student_academic`, `student_catalog`, `student_courses`, `student_course` | Elegibilidade e conteúdo |
| Escritório | `office_create`, `office_intent`, `office_home`, `office_link`, `office_invitation`, `office_invites`, `office_equipe_juridica`, `office_adicionar_advogado`, `office_distribuicao_interna`, `office_data`, `office_overview_distribution`, `office_overview_team` | Vínculo, convites, distribuição |
| Comuns | `notifications`, `client_support`, `support_contact`, `support_help`, `support_tickets`, `legal_document`, `lawyer_consentimentos`, `lawyer_termos_e_privacidade` | Eventos, suporte, documentos |
| IA Jurídica | `lawyer_ia_juridica` (novo acesso lógico da definição do menu, fora do inventário de 80 páginas) | Direito, crédito e pesquisa pendentes |

O Mapa de Definições deve registrar referências aos domínios, operações, estados, cenários e lacunas. Os exemplos acima não são autorização para criar rotas ou alterar o `pageRef` existente. Splash e Boas-vindas têm apresentação própria e não necessitam de operação Mock específica apenas por existirem no contrato.

### 14.2. Fontes internas

| Referência | Utilização |
|---|---|
| `AdvogadoJa_Headers_Definicao_v1.0.md` | Padrão de organização; tipos H0–H3, dados e notificações; inventário de páginas |
| `AdvogadoJa_Menu_Home_Cliente_Definicao_v1.0.md` | Duas composições; Plano Estudante; identidade preservada |
| `AdvogadoJa_Menu_Home_Advogado_Definicao_v1.0.md` | 16 composições; OAB, escritório, Estudante e IA |
| `aplicacoes/AGENTS.md` | Proteção do Front e regras de Mock |
| `aplicacoes/mock/runtime.mjs`, `domains.mjs`, `area-cliente.mjs`, `errors.mjs` | Regras executáveis, estados e contratos existentes |
| `aplicacoes/mock/index.html`, `motor.mjs`, `painel.css`, `aplicacoes/estilo.css` | Painel e referência visual |
| `aplicacoes/mock/README.md`, `VALIDACAO.md` | Limites e registro de implementação |
| `aplicacoes/mock/teste.mjs`, `teste-dominios.mjs` | Evidência de testes automatizados |
| `dados/aplicacoes/*.json` | Seeds, catálogo, campos e relações de laboratório |
| `aplicacoes/front/src/app/services/api.tsx` | Fronteira de transporte Axios |
| `aplicacoes/front/docs/AdvogadoJa_Plus_Padrao_de_Arquitetura_e_Desenvolvimento_v1.1.md` | Padrão a preservar |
| `aplicacoes/front/docs/AdvogadoJa_Plus_Padrao_de_Criacao_e_Expansao_v1.0.md` | Padrão de criação e expansão a preservar |
| `dados/modulo_1/contrato_aplicacao.json`, `dados/modulo_3/mapa_master.json`, `dados/modulo_4/banco_master.json` | Autoridades de definição e modelagem; não modificadas |

### 14.3. Prioridades propostas para aprovação

| Prioridade | Alinhamento |
|---|---|
| 1 | Contexto autorizativo comum: OAB, disponibilidade, vínculo, Estudante e IA; projeções para menus/headers |
| 2 | Unificar leitura de notificações e completar transições de solicitação e autorização profissional |
| 3 | Confirmar regras de vigência, pagamento, elegibilidade acadêmica e benefícios, separando oferta de direito |
| 4 | Completar simuladores de Escritório e IA Jurídica com dados, estados e critérios próprios |
| 5 | Definir componente cartográfico React e testar integração estática, atualização de contexto e falhas |

A ordem é sugestão de evolução, não uma aprovação automática de implementação. O presente documento é uma referência de definição em v1.0 para revisão: não modifica `AGENTS.md`, não substitui documentos específicos de produto, não homologa regras comerciais e não altera os arquivos do Projeto 13. O Front permanece integralmente preservado.
