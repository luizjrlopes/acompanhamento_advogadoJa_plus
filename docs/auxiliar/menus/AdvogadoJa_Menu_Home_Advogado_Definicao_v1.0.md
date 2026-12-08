# AdvogadoJá Plus — Definição do menu da Home do advogado

| Identificação | Valor |
|---|---|
| Documento | AJ-MENU-ADV-001 |
| Versão | 1.0 |
| Data | 06/12/2026 |
| Status funcional e visual | Definido |
| Área | Advogado |
| Tela de origem | `lawyer_home` — Home Advogado |
| Componente compartilhado | `menu_drawer` — Menu lateral |
| Referência visual | `AdvogadoJa_Menu_Advogado_Variacoes_v01.html` |
| Destino no repositório | `docs/AdvogadoJa_Menu_Home_Advogado_Definicao_v1.0.md` |

> Este documento estabelece a definição do menu contextual do advogado. As regras de exibição, ordem e agrupamento descritas abaixo constituem a especificação a seguir. A implementação no Front, no Mock e no backend não é executada por este documento.

## 1. Objetivo e escopo

O advogado possui um único menu lateral compartilhado, cuja composição é determinada pelo estado de validação da OAB, pelo vínculo com escritório e pelos benefícios ativos dos planos contratados. A Home do advogado permanece a tela `lawyer_home`; o menu apenas dá acesso às demais áreas. O módulo IA Jurídica é independente da Home, assim como as áreas Escritório e Estudante.

O componente deve ser reutilizado nas telas do contexto profissional que oferecem o menu compartilhado. Não criar uma Home diferente para cada combinação, nem duplicar o menu em 16 componentes. Estudante é um acesso adicional do mesmo usuário, não uma troca automática de identidade ou de tipo de conta.

Este documento cobre composição visual, regras de visibilidade, destinos, comportamento, estados de acesso, dados lógicos e critérios de aceite. Não redefine as regras internas de atendimento, matrícula, escritório, cobrança ou consumo da IA.

## 2. Estrutura hierárquica e ordem

```text
Menu lateral do advogado
├── Identificação do usuário
│   ├── Avatar / iniciais
│   ├── Nome
│   └── ADVOGADO
├── Disponibilidade Online/Offline [somente OAB validada]
├── ÁREA PROFISSIONAL
│   ├── Início
│   ├── Atendimentos [OAB validada] OU Validar OAB [sem validação]
│   ├── Meu perfil
│   ├── Disponibilidade
│   ├── Planos
│   └── Configurações
├── ÁREAS ADICIONAIS [somente se ao menos uma área estiver habilitada]
│   ├── Escritório [vínculo ativo; macroitem recolhível]
│   │   ├── Início Escritório
│   │   ├── Equipe jurídica
│   │   ├── Convites
│   │   ├── Distribuição interna
│   │   └── Dados do escritório
│   ├── Área Estudante [plano Estudante ativo; macroitem recolhível]
│   │   ├── Início Estudante
│   │   ├── Catálogo de cursos
│   │   ├── Meus cursos
│   │   └── Dados acadêmicos
│   └── IA Jurídica [benefício IA ativo; acesso direto]
└── Rodapé
    ├── Sair
    ├── Versão da aplicação
    └── Disque 190
```

A ordem é fixa. Quando uma área não está habilitada, retirar o item e seus descendentes, sem deixar espaço reservado ou indicação de bloqueio. Se nenhuma área adicional estiver habilitada, retirar também o título e o divisor dessa seção. IA Jurídica é um item de primeiro nível no bloco adicional, com navegação direta; suas telas internas não são subitens do menu principal.

## 3. Especificação visual

### 3.1. Identidade e composição

O padrão visual é o do Projeto 13 e do HTML de variações: painel lateral azul, conteúdo em branco, ícones claros e hierarquia por títulos de grupo. O botão de menu do cabeçalho compartilhado abre o painel; o conteúdo da Home não é substituído. O componente compartilhado `menu_drawer` mantém a responsabilidade pela abertura e pelo fechamento.

| Região | Conteúdo e comportamento visual |
|---|---|
| Identificação | Avatar circular à esquerda, nome em destaque e papel ADVOGADO em texto menor |
| Disponibilidade | Cartão claro, indicador de estado, texto Online/Offline, descrição e switch à direita |
| Área profissional | Título de grupo em caixa alta e seis linhas de navegação |
| Áreas adicionais | Divisor, título de grupo, itens opcionais na ordem Escritório, Área Estudante, IA Jurídica |
| Macroitem | Ícone à esquerda, texto e chevron à direita; subitens recuados com linha vertical |
| IA Jurídica | Ícone de brilho dourado, texto branco e chevron de navegação |
| Rodapé | Sair e versão na mesma linha; botão Disque 190 abaixo |

### 3.2. Tokens visuais de referência

Os valores abaixo são extraídos do HTML de referência. As dimensões do simulador são referências de desenho, não uma autorização para substituir o layout compartilhado do aplicativo. A implementação utiliza os tokens e componentes do tema existente.

| Elemento | Valor no HTML |
|---|---|
| Fundo do painel | `#394675` |
| Azul primário do cabeçalho e textos escuros | `#10233f` |
| Dourado de destaque | `#b88932`; ícone IA `#e3c27a` |
| Texto do painel | `#ffffff` |
| Ícones e chevrons | `#bcccec` / `#b8c8e8` |
| Rótulo do perfil | `#bfd4f4` |
| Fundo / texto do avatar | `#dbeafe` / `#1e3a8a` |
| Cartão de disponibilidade | `#f1f5f9` |
| Online | `#22c55e` |
| Offline (indicador / switch) | `#64748b` / `#94a3b8` |
| Realce de item ativo ou hover | `#ffffff1c` |
| Divisor de áreas | `#ffffff25` |
| Linha dos subitens | `#ffffff35` |
| Fundo do rodapé | `#00000019` |
| Texto da versão | `#afc2df` |
| Fundo do botão de emergência | `#ffffff19` |
| Tipografia | Inter, Plus Jakarta Sans, Segoe UI, Arial, sans-serif |

| Métrica | Referência visual |
|---|---|
| Largura de prévia do drawer | Até 300 px; na prévia móvel ocupa a largura disponível |
| Raio do painel de prévia | 12 px |
| Avatar | 52 × 52 px; iniciais 18 px, peso 800 |
| Identificação | Nome 15 px, peso 800; papel 10 px, peso 700 |
| Títulos de grupo | 10 px, peso 800, caixa alta |
| Item principal | Altura mínima 48 px, texto 13 px/peso 600, ícone 20 px, gap 13 px |
| Subitem | Altura mínima 37 px, texto 12 px, ícone 17 px, recuo de 18 px e padding lateral de 8 px |
| Cartão de disponibilidade | Padding 12 px, raio 10 px, switch 34 × 20 px |
| Rodapé | Padding 12 px; emergência com altura mínima 38 px e formato arredondado |

### 3.3. Estados visuais e responsividade

- Item normal: fundo transparente; texto e ícone legíveis.
- Item atual: fundo com realce e indicação semântica `aria-current="page"`; Início é ativo na Home.
- Item em foco: contorno visível; navegação por teclado e acionamento por Enter/Espaço conforme o controle.
- Macroitem recolhido: chevron lateral e subitens ocultos; expandido: chevron girado e subitens visíveis. O estado deve ser comunicado por `aria-expanded` e associado ao painel por `aria-controls`.
- Em telas menores, o conteúdo do painel permanece legível, com rolagem vertical quando necessário, sem corte dos subitens ou rolagem horizontal. O rodapé continua acessível.
- A presença de uma área adicional não altera as cores, a posição da área profissional nem a identidade da conta.
- Os controles, a galeria e as abas do HTML são instrumentos de documentação; não são elementos do menu em produção.

## 4. Área profissional e estados da OAB

Há duas composições-base, mutuamente exclusivas. O estado Online/Offline é uma variação operacional da composição com OAB validada, não uma terceira composição de itens. O estado sem notificações não altera a composição do menu.

| Item | OAB validada | Sem OAB validada |
|---|---|---|
| Identificação | Exibir | Exibir |
| Cartão Online/Offline | Exibir | Ocultar |
| Início | Exibir | Exibir |
| Atendimentos | Exibir | Ocultar |
| Validar OAB | Ocultar | Exibir |
| Meu perfil | Exibir | Exibir |
| Disponibilidade (item de navegação) | Exibir | Exibir |
| Planos | Exibir | Exibir |
| Configurações | Exibir | Exibir |
| Rodapé | Exibir | Exibir |

**Atenção:** o item de navegação Disponibilidade permanece visível em ambas as composições. O que desaparece sem OAB validada é o cartão/switch operacional Online/Offline, juntamente com Atendimentos. A tela Disponibilidade não deve permitir burlar as restrições de atendimento.

| Estado do contrato `lawyer_home` | Significado no menu |
|---|---|
| 0 — OAB validada · Online | Composição validada, switch ligado |
| 1 — OAB validada · Offline | Composição validada, switch desligado |
| 2 — OAB pendente · Acesso restrito | Composição sem validação, sem switch |
| 3 — Sem notificações não lidas | Sem impacto na composição; respeitar a validação OAB efetiva |

A ausência de OAB, validação pendente ou validação não confirmada deve ser tratada como ausência de OAB validada. Não confundir autenticação com validação profissional.

## 5. Escritório — macroitem condicionado a vínculo

Escritório somente aparece quando o advogado possui vínculo ativo: ingresso aprovado após inscrição/solicitação ou convite aceito com vínculo efetivado. O simples recebimento de convite ou envio de solicitação ainda pendente não habilita o menu.

| Estado lógico (HTML) | Situação | Escritório |
|---|---|---|
| `none` | Sem vínculo | Oculto |
| `invited` | Convite recebido, pendente | Oculto |
| `requested` | Solicitação de ingresso, pendente | Oculto |
| `joined` | Ingresso aprovado, vínculo ativo | Visível |
| `accepted` | Convite aceito, vínculo ativo | Visível |
| `suspended` | Vínculo suspenso | Oculto |

Ao abrir o macroitem, exibir os cinco subitens na ordem definida na seção 2. Ao recolhê-lo, manter somente a linha Escritório. O macroitem não substitui a Home do advogado; Início Escritório é o destino próprio do módulo. Convites externos pendentes não tornam o macroitem visível. O caminho de recebimento/aceite de convite pertence ao fluxo de ingresso existente, fora desta definição. A visibilidade do módulo não concede permissões administrativas além das regras de acesso do escritório.

## 6. Área Estudante — macroitem condicionado ao plano

A Área Estudante somente aparece quando o usuário possui o plano Estudante ativo. A contratação sem ativação efetiva não habilita o módulo. Não alterar o papel ADVOGADO na identificação do menu ao contratar esse plano.

| Estado lógico | Situação | Área Estudante |
|---|---|---|
| `none` | Não contratado | Oculta |
| `pending` | Pagamento/ativação pendente | Oculta |
| `active` | Plano Estudante ativo | Visível |
| `expired` | Vencido ou cancelado, sem acesso vigente | Oculta |

O macroitem contém Início Estudante, Catálogo de cursos, Meus cursos e Dados acadêmicos. A área é recolhível e independente de Escritório e IA Jurídica.

## 7. IA Jurídica — acesso condicionado ao benefício

IA Jurídica aparece somente quando há plano ativo que inclui o benefício IA Jurídica. Não basta possuir qualquer plano ativo. O item abre uma área própria de pesquisa jurisprudencial; não abre, substitui ou modifica a Home do advogado. As abas Nova pesquisa, Histórico, Salvos e Créditos ficam dentro do módulo, não no menu lateral principal.

| Estado lógico | Situação | IA Jurídica |
|---|---|---|
| `none` | Não contratado | Oculta |
| `pending` | Pagamento/ativação pendente | Oculta |
| `active` | Plano ativo com benefício IA | Visível |
| `expired` | Vencido/cancelado, sem acesso vigente | Oculta |
| `excluded` | Plano ativo sem benefício IA | Oculta |

A presença da IA no menu decorre do direito de acesso contratado. O esgotamento dos créditos de pesquisa não equivale ao cancelamento do benefício: o acesso à área e ao acompanhamento de créditos permanece, enquanto a execução de novas operações pagas é bloqueada pelo controle de consumo do módulo.

## 8. Independência das condições e matriz completa

Os três módulos adicionais são independentes entre si e da validação OAB para efeito de composição visual do menu. Cada módulo segue sua própria condição, inclusive na composição sem OAB validada. Isso não elimina verificações específicas de autorização de operações dentro de cada módulo.

Quatro indicadores binários de visibilidade produzem `2 × 2 × 2 × 2 = 16` composições distintas. Os estados detalhados de pagamento, convite e suspensão se agrupam pela mesma visibilidade. Online/Offline e expansão dos macroitens são estados de interação, não novas combinações de presença de itens.

| Nº | OAB | Escritório | Estudante | IA | Item profissional variável | Switch | Áreas adicionais |
|---:|---|---|---|---|---|---|---|
| 01 | Validada | Não | Não | Não | Atendimentos | Sim | Oculta |
| 02 | Validada | Sim | Não | Não | Atendimentos | Sim | Escritório |
| 03 | Validada | Não | Sim | Não | Atendimentos | Sim | Estudante |
| 04 | Validada | Sim | Sim | Não | Atendimentos | Sim | Escritório + Estudante |
| 05 | Validada | Não | Não | Sim | Atendimentos | Sim | IA |
| 06 | Validada | Sim | Não | Sim | Atendimentos | Sim | Escritório + IA |
| 07 | Validada | Não | Sim | Sim | Atendimentos | Sim | Estudante + IA |
| 08 | Validada | Sim | Sim | Sim | Atendimentos | Sim | Escritório + Estudante + IA |
| 09 | Não validada | Não | Não | Não | Validar OAB | Não | Oculta |
| 10 | Não validada | Sim | Não | Não | Validar OAB | Não | Escritório |
| 11 | Não validada | Não | Sim | Não | Validar OAB | Não | Estudante |
| 12 | Não validada | Sim | Sim | Não | Validar OAB | Não | Escritório + Estudante |
| 13 | Não validada | Não | Não | Sim | Validar OAB | Não | IA |
| 14 | Não validada | Sim | Não | Sim | Validar OAB | Não | Escritório + IA |
| 15 | Não validada | Não | Sim | Sim | Validar OAB | Não | Estudante + IA |
| 16 | Não validada | Sim | Sim | Sim | Validar OAB | Não | Escritório + Estudante + IA |

## 9. Catálogo de destinos e identificadores

Os IDs existentes são preservados para manter a ligação entre estrutura, interações e páginas do contrato canônico. O destino `lawyer_ia_juridica` identifica o novo módulo conforme o HTML de referência; sua inclusão no contrato e no Front é uma atividade de implementação, não uma alteração realizada aqui.

| Grupo | Rótulo | `pageRef` / destino lógico | `nodeRef` existente |
|---|---|---|---|
| Profissional | Início | `lawyer_home` | `menu_to_lawyer_home` |
| Profissional | Atendimentos | `lawyer_atendimentos` | `menu_to_lawyer_atendimentos` |
| Profissional | Meu perfil | `lawyer_meu_perfil` | `menu_to_lawyer_meu_perfil` |
| Profissional | Disponibilidade | `lawyer_disponibilidade` | `menu_to_lawyer_disponibilidade` |
| Profissional | Planos | `plans` | `menu_to_lawyer_assinatura` |
| Profissional | Configurações | `lawyer_configuracoes` | `menu_to_lawyer_configuracoes` |
| Profissional | Validar OAB | `lawyer_validacao_da_oab` | `menu_to_lawyer_validacao_da_oab` |
| Escritório | Início Escritório | `office_home` | `menu_to_office_home` |
| Escritório | Equipe jurídica | `office_equipe_juridica` | `menu_to_office_equipe_juridica` |
| Escritório | Convites | `office_invites` | `menu_to_office_invites` |
| Escritório | Distribuição interna | `office_distribuicao_interna` | `menu_to_office_distribuicao_interna` |
| Escritório | Dados do escritório | `office_data` | `menu_to_office_data` |
| Estudante | Início Estudante | `student_home` | `menu_to_student_home` |
| Estudante | Catálogo de cursos | `student_catalog` | `menu_to_student_catalog` |
| Estudante | Meus cursos | `student_courses` | `menu_to_student_courses` |
| Estudante | Dados acadêmicos | `student_academic` | `menu_to_student_academic` |
| IA | IA Jurídica | `lawyer_ia_juridica` | Novo acesso do módulo |
| Rodapé | Sair | `logout` (ação lógica do HTML) | Reutilizar ação compartilhada |
| Rodapé | Disque 190 | `emergency` (ação lógica do HTML) | Reutilizar ação compartilhada |

A Home existente permanece em `/advogado/home`. Os identificadores de página são referências canônicas, não afirmações de que todas as rotas já foram implementadas. A navegação deve utilizar os destinos registrados no contrato e não confundir o identificador de uma tela com sua URL. A área IA possui entrada independente da Home.

## 10. Dados de controle e regra de composição

O menu depende de um contexto de conta autenticada, alimentado por informações confirmadas pelo sistema. Os nomes dos campos abaixo representam um contrato lógico de interface, não uma imposição de schema físico de banco ou de endpoint novo.

| Dado lógico | Finalidade | Origem |
|---|---|---|
| `accountName`, `initials`, `accountRole`, `profileLabel` | Cabeçalho e identificação | Perfil autenticado |
| `oab` | Seleção da composição-base | Validação cadastral confirmada |
| `online`, `availabilityLabel`, `availabilityDescription` | Cartão de disponibilidade | Estado operacional do advogado |
| `officeLink` | Visibilidade de Escritório | Vínculo efetivo registrado |
| `studentPlan` | Visibilidade de Estudante | Direito vigente de acesso ao plano |
| `aiPlan` | Visibilidade de IA | Direito vigente ao benefício de IA |
| `version` | Versão no rodapé | Configuração da aplicação |
| `menuOpen`, `expandedOffice`, `expandedStudent` | Estado transitório de interface | Estado local do componente |

O contrato atual possui `menuContext` e `local.menuOpen`. No HTML de variações, os seletores são `oab`, `office`, `student` e `ai`. A tabela associa os conceitos sem pressupor que os campos novos já existam no backend.

### 10.1. Regra determinística

```ts
// Representação lógica da regra de visibilidade do HTML.
const oabValidada = contexto.oab === 'valid';
const escritorio = ['joined', 'accepted'].includes(contexto.officeLink);
const estudante = contexto.studentPlan === 'active';
const ia = contexto.aiPlan === 'active';

const visibilidade = {
  atendimentos: oabValidada,
  validarOab: !oabValidada,
  switchDisponibilidade: oabValidada,
  itemDisponibilidade: true,
  escritorio,
  estudante,
  ia,
  areasAdicionais: escritorio || estudante || ia,
};
```

A flag `aiPlan === 'active'` significa especificamente acesso ativo ao benefício IA, não apenas plano pago. `joined` e `accepted` significam vínculo efetivado e vigente. Estados desconhecidos ou não confirmados não devem habilitar módulos protegidos. A condição do perfil autenticado é pré-requisito da composição do menu do advogado.

## 11. Interações e transições

| Evento | Resultado esperado |
|---|---|
| Acionar menu no cabeçalho | Abrir o drawer sem substituir a Home |
| Fechar drawer | Retornar à tela corrente |
| Acionar item profissional | Navegar para o destino correspondente |
| Acionar Escritório ou Estudante | Alternar expansão dos respectivos subitens, sem navegar automaticamente |
| Acionar subitem | Navegar para sua página no módulo |
| Acionar IA Jurídica | Navegar diretamente para a área independente da IA |
| Alternar Online/Offline | Atualizar disponibilidade mediante operação autorizada; não alterar a composição-base |
| Validar OAB com sucesso | Substituir Validar OAB por Atendimentos e exibir o cartão de disponibilidade |
| Perder validação OAB | Remover Atendimentos e switch; restaurar Validar OAB e impedir operação profissional não autorizada |
| Solicitar ingresso ou receber convite | Não exibir Escritório enquanto pendente |
| Efetivar ingresso ou aceite de convite | Exibir Escritório |
| Encerrar ou suspender vínculo | Ocultar Escritório e limpar expansão |
| Ativar plano Estudante | Exibir Área Estudante |
| Encerrar direito de acesso ao plano Estudante | Ocultar Área Estudante e limpar expansão |
| Ativar benefício IA | Exibir IA Jurídica |
| Encerrar direito ao benefício IA | Ocultar IA Jurídica |
| Esgotar créditos de IA mantendo benefício ativo | Manter item; bloquear novas operações que não caibam no saldo |
| Acionar Sair | Executar o fluxo de encerramento da sessão existente |
| Acionar Disque 190 | Executar a ação de emergência existente; não simular uma chamada como realizada |

A composição é recalculada quando os dados autorizativos mudam. Um macroitem que deixa de existir não pode manter filhos acessíveis pelo menu. A expansão é estado de interface, não uma permissão. O protótipo inicia os macrogrupos recolhidos e permite expandi-los de forma independente.

## 12. Segurança, acesso e arquitetura

- A ocultação de itens é regra de apresentação e não substitui a autorização. Rotas protegidas e operações devem verificar sessão, direito ao benefício, vínculo e permissões pertinentes no sistema responsável.
- Não conceder acesso por manipulação de DOM, de valores locais ou de seletores do HTML. Validar também acessos por URL direta e requisições ao backend.
- Na inicialização do contexto, utilizar o estado de carregamento compartilhado; não exibir módulos opcionais sem confirmação do direito. Em falhas de atualização, não transformar estado desconhecido em acesso autorizado.
- A perda de acesso a um módulo deve invalidar o acesso protegido correspondente, mesmo que a tela já estivesse aberta. Não alterar automaticamente outros módulos que permanecem ativos.
- Reutilizar `menu_drawer`, cabeçalho e tema do Projeto 13. Preservar Next.js, TypeScript, Styled Components, Context API e os padrões existentes de serviços e autenticação. Não criar 16 componentes, nem colocar lógica de assinatura duplicada em cada página.
- Separar obtenção do contexto de conta, cálculo de visibilidade e apresentação. A mesma decisão de visibilidade deve ser reutilizada nas telas do contexto advogado.
- A especificação do menu não concede acesso a funções internas de escritório que dependam de permissões próprias, nem autoriza atendimento profissional sem OAB validada.

## 13. Critérios de aceite e testes

### 13.1. Cobertura das composições

Cada uma das 16 linhas da seção 8 é um caso de teste obrigatório. Para cada linha, conferir ordem, presença, ausência, agrupamento, cartão de disponibilidade e rodapé. Nos testes de subitens, expandir os macroitens visíveis e verificar todos os destinos. Nos cenários sem módulos, confirmar a ausência do divisor e do título Áreas adicionais.

### 13.2. Casos complementares

| ID | Cenário | Resultado esperado |
|---|---|---|
| MEN-01 | OAB validada, alternar Online/Offline | Alterar estado do cartão; manter itens |
| MEN-02 | OAB pendente | Sem Atendimentos e switch; Disponibilidade permanece |
| MEN-03 | Convite pendente | Escritório oculto |
| MEN-04 | Solicitação de ingresso pendente | Escritório oculto |
| MEN-05 | Ingresso aprovado | Escritório visível, cinco filhos na ordem definida |
| MEN-06 | Convite aceito com vínculo ativo | Mesmo resultado de MEN-05 |
| MEN-07 | Vínculo suspenso | Escritório oculto, sem subitens acessíveis pelo menu |
| MEN-08 | Estudante com pagamento pendente | Área Estudante oculta |
| MEN-09 | Estudante ativo | Quatro subitens, expansão funcional |
| MEN-10 | Estudante sem direito vigente | Área Estudante oculta |
| MEN-11 | Plano ativo sem IA | IA Jurídica oculta |
| MEN-12 | Plano com IA ativo | IA Jurídica visível e entrada independente |
| MEN-13 | Plano IA pendente ou sem direito vigente | IA Jurídica oculta |
| MEN-14 | IA ativa, saldo esgotado | Item visível; bloqueio da execução sem saldo |
| MEN-15 | OAB não validada e três áreas ativas | Validar OAB e três áreas adicionais; sem switch |
| MEN-16 | Dois macroitens abertos | Ambos expandem/recolhem independentemente |
| MEN-17 | Revogar vínculo/plano enquanto macroitem aberto | Remover item e filhos; limpar expansão |
| MEN-18 | Navegar por teclado | Foco visível, ordem lógica, acionamento e estados acessíveis |
| MEN-19 | Painel móvel estreito e menu completo | Sem corte lateral; rolagem vertical e rodapé acessível |
| MEN-20 | Abrir rota direta sem direito | Acesso protegido negado independentemente do menu |
| MEN-21 | Contexto ainda não carregado | Não conceder acesso por valor indefinido |
| MEN-22 | Clicar em IA Jurídica | Home original preservada, área IA independente |
| MEN-23 | Sair / emergência | Reutilizar fluxos compartilhados; testes não disparam chamada real |
| MEN-24 | Sem notificações não lidas | Composição segue estado OAB e módulos, sem impacto da contagem |

### 13.3. Verificação de implementação

A implementação é aceita quando as 16 composições e os casos complementares forem verificados no componente real, incluindo teste de autorização e transições. O HTML é referência visual e permite simular estados, mas não autentica usuários, ativa planos ou executa ações reais. Não confundir a aprovação desta definição com evidência de que o Front ou o backend já passaram nos testes.

## 14. Referências e rastreabilidade

| Referência | Aplicação |
|---|---|
| `dados/modulo_1/contrato_aplicacao.json` | `lawyer_home`, `menu_drawer`, `header`, `title_header`, IDs de páginas e estados |
| `docs/AdvogadoJa_Modelo_Canonico_Construcao_JSON_Projeto13.md` | Modelo canônico de estrutura e interações |
| `docs/Atualizacao_Homes_e_Contextos.md` | Contextos de Home e menu |
| `docs/Modulo_3_Mapa_de_Definicoes.md` | Definições documentais por tela |
| `aplicacoes/front/docs/AdvogadoJa_Plus_Padrao_de_Arquitetura_e_Desenvolvimento_v1.1.md` | Padrões de Front e autorização |
| `aplicacoes/front/docs/AdvogadoJa_Plus_Padrao_de_Criacao_e_Expansao_v1.0.md` | Padrões de expansão de componentes e telas |
| `AdvogadoJa_Menu_Advogado_Variacoes_v01.html` | Referência visual e matriz de combinações |
| `AdvogadoJa_IA_Prototipo_Telas_v02.html` | Área independente da IA |

O documento consolida a definição do menu. Os IDs canônicos existentes foram conferidos no Projeto 13 e no HTML; não foram alterados. O novo acesso IA e a hierarquia dos módulos opcionais devem ser refletidos nos arquivos canônicos quando a atualização destes for executada. Nenhuma alteração no código, no contrato JSON ou nos arquivos do ZIP original é realizada por esta entrega documental.
