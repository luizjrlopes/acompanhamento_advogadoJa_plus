# AdvogadoJá Plus — Projeto 16
## Especificação de implementação: menus, notificações, navegação e estado compartilhado

**Destinatário:** Codex · **Natureza:** tarefa de implementação posterior à normalização visual · **Versão:** 1.0

## 1. Ordem de execução e proteção da normalização visual

Esta tarefa deve ser executada **somente depois de concluída e validada a normalização do design das telas pós-Home**. Não interromper nem substituir o trabalho visual em andamento. Não aplicar esta especificação simultaneamente sobre arquivos que outro processo ou agente esteja editando.

Antes de modificar o projeto:

1. Consultar `AGENTS.md` e os documentos normativos de `docs/` na versão vigente.
2. Inspecionar `git status` e `git diff` (quando houver Git), registrar a revisão-base e verificar se a normalização visual foi finalizada. Se houver alterações em andamento, preservar tudo e aguardar a conclusão ou autorização do responsável antes de editar os arquivos afetados.
3. Estabelecer um ponto de referência das telas já normalizadas, incluindo capturas dos estados representativos em mobile, tablet e desktop. Trabalhar sobre a revisão mais recente do projeto, não sobre o ZIP anterior.
4. Implementar em um conjunto de alterações separado, preferencialmente branch própria após a integração do trabalho visual. Não executar `reset --hard`, sobrescrever arquivos inteiros com versões antigas, desfazer alterações de terceiros ou resolver conflitos escolhendo automaticamente a versão anterior.
5. Se uma correção funcional exigir mudança estrutural em um JSON, alterar somente a referência, condição, binding ou ação necessária. Preservar estilos, dimensões, espaçamentos e composição já normalizados. Qualquer alteração estética não estritamente necessária fica fora desta tarefa.

Se a atividade atual ainda for a normalização visual, apenas registrar esta especificação como próxima tarefa. Não iniciar a implementação funcional em paralelo.

## 2. Resultado esperado

O visualizador deve deixar de ser apenas uma coleção de imagens ou estados isolados e funcionar como um protótipo navegável, coerente durante toda a sessão simulada.

- Todo botão de menu do aplicativo deve abrir seu menu interno, em qualquer tela e estado em que esteja disponível. Fechar o menu deve funcionar sem trocar a tela.
- Todo item de menu habilitado que represente uma tela deve conduzir ao destino correspondente. O destino deve refletir o contexto vigente.
- O botão de notificações deve abrir a central de notificações no contexto correto; itens com destinos definidos devem navegar para suas respectivas telas.
- Alterações de condições compartilhadas (por exemplo, validação da OAB, disponibilidade, plano Estudante, vínculo com escritório, perfil habilitado e notificações) devem repercutir em todas as telas e menus consumidores, não apenas na Home.
- Ao selecionar pelo catálogo uma tela ou estado que exige contexto diferente do vigente, o protótipo deve atualizar o contexto necessário para tornar essa seleção coerente. Não manter telas e menus contraditórios.
- A navegação normal do aplicativo deve respeitar permissões e condições. A seleção livre pelo catálogo do visualizador pode preparar cenários fictícios, mas não equivale a conceder acesso em uma aplicação real.

O catálogo, as jornadas e o seletor de estados são ferramentas externas de exploração; o menu interno faz parte do aplicativo. Não confundir essas duas navegações.

## 3. Diagnóstico inicial a confirmar na revisão vigente

A análise do pacote `AdvogadoJa_Plus_Projeto16_PosHome.zip` identificou os pontos abaixo. São referências para investigação, não ordens para restaurar código anterior. O Codex deve confirmar sua presença na revisão pós-normalização antes de aplicar correções.

| Local | Comportamento observado na base analisada |
|---|---|
| `motores/motor_visualizador.js` → `openPage()` | Reinicializa `context = {}` e os seletores de estudante/escritório a cada página. Isso impede continuidade de contexto. |
| `render()` | Monta contexto a partir do roteiro, estado e valores locais; aplica regras especiais nas Homes. As condições de conta ficam dispersas e podem divergir entre páginas. |
| `changeState()` | Troca o ID do estado da tela e reinicializa dados locais, mas não propaga condições compartilhadas. |
| `bindFrame()` | Intercepta cliques em fase de captura com `preventDefault()` e `stopImmediatePropagation()`. Salvo exceções, o modo de inspeção impede que o motor interno execute suas ações. |
| `resolve()` | Já contém resolução por `menu_to_*` e ações de menu; parte das regras de disponibilidade, abertura/fechamento e notificações está restrita às Homes ou depende de texto de rótulo. |
| `navigateTo()` / `follow()` | Selecionam tela, estado ou roteiro; precisam passar por uma resolução consistente de contexto. |
| `motores/motor_tela.js` | Já recebe `data`, `local`, `context`, callbacks e resolve ações declarativas; deve continuar responsável pela região interna do iframe. |
| `componentes/header.json` / `menu_drawer.json` | Componentes compartilhados com propriedades e bindings existentes; revisar todos os pontos de uso e garantir a presença do drawer quando o cabeçalho oferece abertura. |
| `telas/**` | Estados canônicos com IDs próprios; os exemplos analisados têm `conditions: []`. É necessário declarar semanticamente condições dos estados que dependem de contexto, em vez de confiar apenas nos nomes ou IDs numéricos. |

A central `notifications` já existe, com estados de lista com notificações, lista vazia e apresentação geral; a base analisada não contém destinos declarados nas suas listas de saídas. Não presumir que todos os itens já possuam rotas. Mapear os destinos somente após consultar os dados, jornadas e decisões vigentes.

## 4. Arquitetura: preservar dois motores e uma única fonte de estado

O motor de telas continua responsável por resolver o contrato, renderizar componentes, bindings, visibilidade, eventos internos e estado visual local. Não deve conhecer o catálogo, barra inferior, painel técnico ou roteiro selecionado.

O motor do visualizador mantém a sessão simulada, coordena navegação e seleção de cenários, resolve a compatibilidade de contexto, entrega uma projeção desse contexto ao renderizador e apresenta inspeção técnica. A eventual extração de um módulo de estado puro é permitida como utilitário do visualizador, **não como terceiro motor de renderização**.

Fluxo obrigatório:

```text
Clique no aplicativo / seletor externo / avanço de roteiro
    → resolver intenção e condições declaradas
    → validar operação e calcular atualização de sessão
    → selecionar estado compatível da tela de destino
    → aplicar atualização de forma atômica
    → projetar contexto para o motor de telas
    → renderizar e sincronizar controles externos
```

Não usar o DOM como fonte de verdade de condições da conta. Não manter um objeto de sessão separado para cada página. Não fazer comunicação entre telas por manipulação de elementos HTML ocultos. Basta que a tela corrente seja reavaliada imediatamente e que todas as próximas renderizações utilizem a sessão atual; não é necessário renderizar as 130 telas simultaneamente.

## 5. Modelo de estado

Separar quatro responsabilidades:

| Escopo | Exemplos | Ciclo de vida |
|---|---|---|
| Sessão compartilhada | Identidade fictícia, perfis habilitados, perfil inicial, área ativa, OAB, disponibilidade, plano, escritório, notificações | Mantido entre telas durante a sessão simulada. |
| Entidade compartilhada | Solicitação específica, atendimento, convite, curso, notificação | Mantido por identificador da entidade quando houver dados declarados; não confundir estados de entidades distintas. |
| Estado de tela | Aba, resultado de busca, etapa do formulário, variante visual | Resolvido conforme a página, condições e seleção explícita. |
| Estado local | `local.menuOpen`, expansão de seções, modal visual, foco | Pertence à instância do componente ou tela; não se propaga como condição de conta. |

Dados de formulário devem obedecer às regras de retenção já declaradas. Não propagar senha nem dados sensíveis. O formato da prévia, zoom e modo de inspeção são preferências externas; não são estados de negócio.

### 5.1 Contexto compartilhado

O exemplo abaixo é um modelo conceitual de sessão, não um schema aprovado adicional. Adotar os nomes e enumerações vigentes, preservando compatibilidade com os bindings. Não criar simultaneamente uma versão antiga e outra nova da sessão.

```json
{
  "account": { "initialProfile": "client", "enabledProfiles": ["client", "lawyer"] },
  "activeArea": "lawyer",
  "lawyer": { "oab": "valid", "online": true, "officeLink": "none" },
  "studentPlan": "active",
  "notifications": { "items": [] },
  "entities": {}
}
```

Projetar para os consumidores existentes as chaves `context.profile`, `profileLabel`, `oab`, `online`, `availabilityLabel`, `availabilityDescription`, `officeLink`, `studentPlan`, `accountName`, `accountRole`, `initials` e as demais efetivamente declaradas. `pageRef` é a tela corrente, não uma condição persistente da conta. Propriedades `notificationCount` e `notificationIcon` do header devem refletir o mesmo estado de notificações, quando aplicáveis.

Perfil inicial, perfis habilitados e área ativa são distintos. A escolha da Home no login segue as decisões aprovadas, não a última página explorada. A troca de área não deve apagar a identidade, plano ou vínculo. Separar o direito de acessar uma área da área atualmente apresentada. Não reestruturar o menu aprovado nem adicionar regras de autorização não definidas.

Conservar condições ortogonais independentemente: alterar plano não deve validar OAB; marcar uma notificação como lida não deve tornar o advogado online; mudar disponibilidade não deve remover o escritório. Restrições conjuntas devem seguir somente as regras vigentes, como não permitir disponibilidade online quando a OAB estiver pendente.

## 6. Contrato declarativo: compatibilidade e transição de estados

Cada estado que depende de uma condição compartilhada deve declarar seus requisitos semânticos. Reutilizar `states[].conditions` e os mecanismos de condições/ações existentes quando forem suficientes. Se a expressão atual não representar a necessidade, propor extensão mínima, documentar seu formato, ajustar schema, validador e ambos os modos de execução. Não criar um mapa paralelo com a mesma regra duplicada no JS e no JSON.

Distinguir explicitamente:

- **Requisito:** contexto necessário para exibir um estado ou acessar um destino.
- **Efeito:** alteração de sessão provocada por uma ação simulada ou seleção explícita de cenário.
- **Preferência visual:** variante local que não altera a conta.

Uma condição não deve automaticamente se tornar um efeito de negócio. Na seleção livre de cenário, resolver requisitos com uma atualização mínima e determinística; quando houver mais de uma solução válida e não existir padrão declarado, oferecer escolha. Ao executar uma ação interna, aplicar apenas seus efeitos declarados; não mudar permissões para fazer um destino funcionar.

### 6.1 Exemplos reais para mapeamento inicial

| Tela | Estados existentes | Dimensão compartilhada a resolver |
|---|---|---|
| `client_home` | 0 Inicial; 2 Sem plano; 3 Pagamento pendente; 4 Plano ativo; 5 Plano vencido | Estado do plano relacionado à variante. Confirmar qual plano pela definição vigente; não converter todo plano do Cliente em plano Estudante. |
| `lawyer_home` | 0 OAB validada/Online; 1 OAB validada/Offline; 2 OAB pendente; 3 Sem notificações não lidas | OAB e disponibilidade; notificações são condição independente. Não obrigar online ao marcar notificações como lidas. |
| `student_home`, `student_subscription` | 0 Sem plano; 1 Pendente; 2 Ativo; 3 Vencido | Mesma situação do plano Estudante, apesar de IDs diferentes da Home Cliente. |
| `student_catalog`, `student_course`, `student_courses` | Variantes por situação do plano e acesso | Requisitos de plano e autorização do conteúdo; não confundir ausência de curso com ausência de plano. |
| `office_home` | 0 Sem escritório; 1 Convite pendente; 2 Vínculo ativo; 3 Vínculo suspenso; 8 Apresentação alternativa | Vínculo com escritório; apresentação alternativa não implica por si só mudança de vínculo. |
| `notifications` | 0 Com notificações; 1 Nenhuma notificação; 2 Notificações | Coleção e contagem de notificações; lista vazia não é necessariamente igual a todas lidas. |
| `plans` | Vários estados de Cliente e Advogado | Área ativa, tipo de plano e situação de contratação, separadamente. Selecionar oferta ou revisão não implica contratação concluída. |

Esses IDs são observados no pacote-base; confirmar após normalização. Não usar o mesmo ID de estado em páginas distintas como se fosse um enum global. Revisar todas as telas pós-Home, não apenas os exemplos. Estados de menu aberto encontrados em páginas de escritório devem ser tratados como variante local, sem alterar vínculo ou disponibilidade.

### 6.2 Algoritmo de navegação

Centralizar a resolução em uma operação única usada por catálogo, seletor de estado, jornadas, menu, notificações e callbacks do renderer. Nomes sugeridos: `resolveDestination`, `resolveCompatibleState`, `applySessionTransition`, `projectContext`. Não é necessário adotar literalmente esses nomes.

- **Navegação interna:** verificar permissão, preservar contexto, escolher estado compatível e destino declarado. Quando a ação representa mudança real simulada, aplicar efeito antes de resolver destino. Se não houver acesso, mostrar a restrição ou destino alternativo já definido, sem promover a conta automaticamente.
- **Catálogo / seletor de estado:** se a opção exige outro cenário, calcular a menor alteração necessária na sessão fictícia, atualizar os controles e abrir a opção escolhida. Preservar todas as condições não relacionadas. Se incompatível com regras invariantes ou sem definição suficiente, indicar a necessidade de escolha, não inventar transição.
- **Jornada:** seguir os requisitos e efeitos da etapa escolhida; saltos explícitos podem preparar cenário, mas cliques normais não devem ignorar as condições. Não reimportar `step.context` inteiro sobre a sessão a cada renderização. Não selecionar arbitrariamente outra jornada por um destino encontrado em várias.
- **Voltar / Anterior:** preservar sessão atual e resolver estado compatível; não restaurar uma condição de conta anterior apenas por voltar à página. Se a ferramenta permitir replay de cenário, torná-lo explícito.
- **Formato / renderização / reabertura de menu:** nenhuma mudança de condições da conta.
- **Restaurar tela:** restaurar dados locais daquela tela. Criar uma ação distinta e explícita para reiniciar a sessão simulada, se necessário. Logout segue as regras declaradas e não reutiliza dados da conta anterior inadvertidamente.

Não cair silenciosamente no primeiro estado da página quando a resolução falhar. Identificar a causa, manter estado anterior consistente e informar a seleção incompatível.

## 7. Menus internos de todas as telas

1. Inventariar todas as ocorrências de `header` com `showMenu` habilitado e os respectivos `menuNodeRef`, em todas as estruturas e estados. Incluir cabeçalhos com controles equivalentes declarados diretamente.
2. Verificar a existência de `menu_drawer` no slot/região apropriado e sua condição de visibilidade. Corrigir referências faltantes, reutilizando o componente; não copiar a árvore do menu para cada página nem reintroduzir desenhos antigos. Preservar exceções legítimas sem menu.
3. Padronizar abertura, fechamento, overlay e seleção por referências/ações declaradas. Reutilizar `local.menuOpen` onde aplicável. Garantir que o `closeNodeRef` corresponda à ação de fechamento e que nenhum drawer fique aberto por engano após navegação.
4. Resolver itens por `nodeRef` e destino declarado (`pageRef`, saídas/ações ou mapeamento vigente). Não identificar itens por texto traduzido nem por ID numérico de estado. Manter item corrente, grupos, permissões, disponibilidade e itens desabilitados sincronizados com o contexto.
5. Menu deve abrir e fechar tanto em modo Navegar quanto Inspecionar. O modo de inspeção não pode bloquear interações locais de apresentação. Inspeção técnica permanece acessível pela lista/painel externo e pelos controles de inspeção próprios; em modo Navegar, itens de destino determinístico devem navegar diretamente, sem modal técnico obrigatório.
6. Ações com confirmação ou múltiplos resultados continuam usando a escolha simulada prevista. Itens de emergência, versão e demais ações sem tela não devem gerar destinos fictícios nem executar operações externas.
7. Tratar o seletor de disponibilidade no próprio menu em qualquer tela que o exiba. Atualizar a sessão e reavaliar todos os consumidores, não apenas alternar o ID da Home. Se OAB pendente, respeitar a restrição vigente.

## 8. Notificações

- Usar o mesmo conjunto de notificações fictícias para ícone/contador, central e destinos. Derivar contagem de não lidas dos dados compartilhados (ou de uma fonte declarada equivalente); não manter contador independente por página.
- Abrir a central `notifications` quando o ícone do header estiver disponível, preservando a área de origem quando a tela for compartilhada. Não exigir modal técnico para abrir a central em modo Navegar, mesmo quando houver referência documental a serviço.
- Para cada item, identificar a entidade relacionada, destino e parâmetros declarados. Usar identificadores existentes e respeitar permissões. Se o destino ainda não estiver definido, registrar necessidade de definição na entrega técnica e não inventar uma rota.
- Leitura, remoção, marcação como lida ou outras operações só devem ocorrer conforme comportamento declarado. Quando simuladas, atualizar coleção, estado da central e contador de todos os headers consumidores. Não confundir lista vazia com lista de itens já lidos.
- Não executar `fetch`/Axios de produção, push real, autenticação real ou gravação remota. Referências a serviços permanecem documentais.

## 9. Arbitragem de eventos entre os motores

Investigar `bindFrame()` e a API `ScreenRenderer.renderScreen()` antes de alterar o renderizador. O problema funcional não deve ser solucionado com patches visuais.

Estabelecer um único proprietário por evento: ações locais do componente são executadas pelo renderer; a transição de sessão/navegação é coordenada pelo visualizador via callbacks. Ajustar a fronteira quando necessário, preservando `data-node-ref`, `onChange`, `onNavigate`, `onInspect`, `onSectionChange` e `onRendered`, ou documentando uma evolução compatível.

Não interceptar genericamente todos os cliques em fase de captura. Quando for indispensável interceptar um evento de inspeção, fazê-lo somente depois de classificar a intenção e assegurar que a ação local não será bloqueada nem executada duas vezes. Não corrigir o problema com `element.click()` recursivo, listeners duplicados ou `stopImmediatePropagation()` indiscriminado. Proteger callbacks de renderizações antigas contra atualização de uma sessão mais recente.

Garantir também funcionamento por teclado, respeito a controles desabilitados e retorno de foco ao fechar menus/modais. Seções colapsáveis devem continuar interativas e independentes do menu.

## 10. Arquivos e limites das alterações

| Fonte | Alteração permitida |
|---|---|
| `motores/motor_visualizador.js` | Sessão, resolução de contexto/destino, callbacks, controles e coordenação de eventos. |
| `motores/motor_tela.js` | Correção genérica de execução de ações, bindings ou callbacks necessária à interação; sem redesign. |
| `componentes/header.json`, `componentes/menu_drawer.json` | Bindings, referências, visibilidade, propriedades e ações necessárias. Preservar aparência normalizada. |
| `telas/**/*.json` | Completar requisitos/efeitos, destinos e referências de componentes existentes. Preservar oito blocos e IDs. |
| `dados/` | Catálogo, jornadas e dados de interação: completar referências necessárias sem duplicar a semântica. |
| `docs/` e `docs/schemas/` | Documentar evolução efetiva e atualizar schema quando necessário. |
| `testes/` | Validadores, testes automatizados e evidências de regressão. |
| `dist/` | Regenerar exclusivamente a partir das fontes. Não editar manualmente. |

Não incluir versões legadas, telas duplicadas, dependências de backend ou nova identidade visual. Não alterar CSS de aplicação nem macro layout salvo correção funcional indispensável, justificada e verificada contra a base normalizada. Não modificar outros projetos. Preservar index modular e HTML autocontido equivalentes.

## 11. Testes e critérios de aceite

Executar testes automatizados reais de interação em navegador, além da validação estrutural. A aprovação visual anterior não substitui testes funcionais, e a ausência de exceções JavaScript não comprova funcionamento.

| ID | Cenário de aceite |
|---|---|
| M01 | Em cada tela/estado com menu disponível: abrir, confirmar drawer visível, fechar, reabrir. A página não muda ao abrir/fechar. |
| M02 | Em cada grupo de menu/contexto: clicar nos itens habilitados com destino definido; confirmar ID da página e estado compatível. Verificar ausência de navegação por itens desabilitados. |
| M03 | Abrir menu em tela pós-Home e alternar disponibilidade quando permitido; voltar à Home e visitar outra tela profissional. Todos os consumidores refletem a mesma condição. |
| E01 | Selecionar OAB pendente e percorrer telas profissionais; menus restritos e disponibilidade coerentes. Navegação normal não valida OAB automaticamente. |
| E02 | Selecionar online/offline com OAB válida; alterar notificação ou plano e verificar que disponibilidade foi preservada. |
| E03 | Selecionar plano Estudante ativo; visitar Home Cliente, Home Advogado (se habilitada), catálogo/curso e telas compartilhadas. Menus e acessos seguem o mesmo plano, sem confundir outros produtos. Repetir para pendente, vencido e sem plano conforme condições vigentes. |
| E04 | Selecionar vínculo ativo/suspenso/ausente pelos estados aplicáveis. Verificar menus das telas profissionais e de escritório. A troca de tela não reinicializa vínculo. |
| E05 | Pelo catálogo, selecionar estado incompatível com o contexto atual (ex.: curso autorizado que requer plano ativo). Confirmar preparação do cenário e propagação, sem alterar condições não relacionadas. Pelo menu interno, testar restrição equivalente sem elevação implícita de acesso. |
| E06 | Trocar área entre perfis habilitados. Preservar identidade e condições da outra área. Confirmar Home de login conforme decisão vigente. |
| E07 | Alternar aba, expandir seção, abrir/fechar menu e alterar resolução. Nenhuma dessas ações altera as condições da conta. |
| E08 | Testar seleção de estado, Anterior/Próxima, mudança de roteiro, voltar e restaurar tela. Contexto não é apagado por navegação comum; reinício de sessão é explícito. |
| E09 | Selecionar um estado que só muda uma dimensão (por exemplo, ausência de notificações não lidas) e confirmar que as outras dimensões continuam válidas. |
| N01 | Em cada tela/estado com ícone de notificações: abrir central e verificar contexto/contador. |
| N02 | Clicar em cada tipo de notificação com destino documentado; conferir destino, entidade e restrições. |
| N03 | Alterar situação de leitura conforme regras; visitar ambas as Homes e outras telas com header, confirmando contador compartilhado. Testar lista vazia e lista de notificações lidas. |
| I01 | Nos modos Navegar e Inspecionar, conferir abertura/fechamento de drawer e seções, navegação em modo Navegar e acesso independente à inspeção. Cada clique produz exatamente um efeito. |
| R01 | Conferir telas representativas e componentes afetados em 320, 360, 390, 540, 720, 1024, 1280 px e largura disponível, com zoom real. Comparar capturas antes/depois para estados equivalentes. |
| R02 | Percorrer todas as telas e estados existentes após normalização, verificar renderização e referências, sem regressão de composição. |
| X01 | Executar os mesmos cenários críticos em servidor local (versão modular) e HTML autocontido. Não depender de rede externa. |

Gerar inventário de cobertura por `pageRef`, `stateRef`, controle, contexto, resolução e resultado. Testar cada ocorrência de menu/notificação disponível, não só as Homes. Usar casos representativos e combinações relevantes para dimensões independentes, sem confundir a enumeração de estados com a necessidade de testar todos os produtos cartesianos impossíveis.

## 12. Entrega

Executar a partir da raiz do Projeto 16, adequando os comandos à versão vigente se houver alteração justificada:

```bash
python testes/validar.py
python docs/gerar_contrato.py --schema
python exportar.py
python docs/gerar_contrato.py --check --schema
```

Executar adicionalmente os testes de navegador criados nesta tarefa. Se `jsonschema` estiver ausente, instalar apenas como dependência de desenvolvimento conforme documentação existente. Não substituir o contrato modular pelo arquivo agregado.

A entrega deve conter alterações funcionais separadas da normalização visual, relação de arquivos modificados, explicação do mecanismo de sessão e compatibilidade, inventário de testes realizados e resultados. Registrar conflitos reais, decisões que exigem aprovação e verificações não realizadas no relatório de execução, não como novas normas de design. Não declarar homologação integral sem evidência.

**Aceite final:** em qualquer tela com menu ou notificação habilitados, a interação funciona; navegar e mudar um cenário mantém o conjunto de telas coerente com a sessão; os estados locais não contaminam condições compartilhadas; as telas normalizadas mantêm seu design; o protótipo continua autocontido, modular e sem chamadas reais.
