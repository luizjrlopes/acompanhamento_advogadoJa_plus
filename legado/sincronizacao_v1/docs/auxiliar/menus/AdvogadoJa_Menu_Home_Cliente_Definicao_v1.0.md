# AdvogadoJá Plus — Definição do menu da Home do cliente

| Identificação | Valor |
|---|---|
| Documento | AJ-MENU-CLI-001 |
| Versão | 1.0 |
| Data | 06/12/2026 |
| Status funcional e visual | Definido |
| Perfil | Cliente |
| Tela de origem | `client_home` — Home Cliente |
| Componente compartilhado | `menu_drawer` — Menu lateral |
| Referência visual | `AdvogadoJa_Menu_Cliente_Variacoes_v01.html` |
| Destino no repositório | `docs/AdvogadoJa_Menu_Home_Cliente_Definicao_v1.0.md` |

> Esta especificação consolida a definição funcional e visual do menu Cliente, tomando como referência o HTML fornecido e o contrato do Projeto 13. A palavra “proposta” presente no HTML não é adotada como status desta documentação. A definição do produto e o estado da implementação existente são registrados separadamente. Nenhum código do projeto é alterado nesta entrega.

## 1. Objetivo e escopo

O cliente possui um único menu lateral contextual, acessível a partir da Home e das demais telas que utilizam o componente de navegação compartilhado. A composição depende do perfil Cliente e da existência de um Plano Estudante ativo.

A Home original permanece inalterada. A Área Estudante é uma área adicional da mesma conta, não um novo perfil, uma nova autenticação ou a substituição da Home. O cliente permanece identificado como Cliente mesmo ao acessar uma página acadêmica.

O documento define a ordem dos itens, identidade visual, condições de visibilidade, dois tipos de menu, estados do plano, interação, destinos e critérios de aceite. Não redefine o funcionamento interno das solicitações, dos contatos liberados, da assinatura ou dos cursos.

## 2. Estrutura hierárquica e ordem

```text
Menu lateral do Cliente
├── Identificação da conta
│   ├── Avatar / iniciais
│   ├── Nome do cliente
│   └── MINHA CONTA
├── ÁREA CLIENTE
│   ├── Início
│   ├── Minhas solicitações
│   ├── Contatos liberados
│   ├── Meu perfil
│   ├── Planos
│   └── Configurações
├── ÁREAS ADICIONAIS [somente com Plano Estudante ativo]
│   └── Área Estudante [macroitem expansível]
│       ├── Início Estudante
│       ├── Catálogo de cursos
│       ├── Meus cursos
│       └── Dados acadêmicos
└── Rodapé
    ├── Sair
    ├── Versão da aplicação
    └── Disque 190
```

A ordem é fixa. A ausência de direito ao módulo Estudante elimina todo o bloco adicional, incluindo divisor, título, macroitem e filhos. Não exibir itens desabilitados, cadeados ou lacunas no lugar do módulo. Planos é um acesso permanente do bloco Cliente, independentemente do status da assinatura.

## 3. Especificação visual

### 3.1. Composição e identidade

O painel segue a linguagem visual do Projeto 13 e do HTML de variações: fundo azul, texto branco, ícones claros, hierarquia de grupos e rodapé integrado ao painel. O cabeçalho compartilhado abre o menu lateral sem alterar o conteúdo da Home.

| Região | Definição |
|---|---|
| Identificação | Avatar circular à esquerda; nome em destaque; rótulo MINHA CONTA abaixo |
| Área Cliente | Título em caixa alta seguido de seis itens de navegação |
| Área adicional | Divisor, título ÁREAS ADICIONAIS e macroitem Área Estudante, somente quando habilitado |
| Macroitem | Ícone acadêmico à esquerda, título, seta à direita; expansão dos quatro filhos |
| Subitens | Recuo horizontal, linha vertical de agrupamento e tipografia ligeiramente menor |
| Item ativo | Fundo branco translúcido e texto em negrito, correspondente à página atual |
| Rodapé | Sair e versão na mesma linha; botão Disque 190 abaixo |

No protótipo, o avatar usa as iniciais `CL`, o nome é `Cliente` e a versão exibida é `1.0.55`. No componente real, a identificação utiliza o nome da conta autenticada e suas iniciais; a versão deve corresponder à aplicação. Esses valores de demonstração não são dados fixos de todos os clientes.

### 3.2. Cores e tipografia

| Elemento | Valor no HTML de referência |
|---|---|
| Fundo do painel lateral | `#394675` |
| Azul primário do cabeçalho | `#10233f` |
| Dourado da marca / destaque do protótipo | `#d9b65b` / `#b88932` |
| Fundo externo | `#eef2f6` |
| Texto principal externo | `#172033` |
| Texto secundário externo | `#667085` |
| Texto dos itens do menu | `#ffffff` |
| Traço dos ícones | `#bcccec` (RGB 188, 204, 236) |
| Títulos dos grupos e chevron | `#b8c8e8` |
| Rótulo MINHA CONTA | `#bfd4f4` |
| Avatar (fundo / texto) | `#dbeafe` / `#1e3a8a` |
| Item selecionado / hover | `#ffffff1c` |
| Divisor do módulo | `#ffffff25` |
| Linha vertical dos filhos | `#ffffff35` |
| Fundo do rodapé | `#00000019` |
| Divisor do rodapé | `#ffffff20` |
| Texto da versão | `#afc2df` |
| Botão de emergência | `#ffffff19` |
| Foco visível | `#85b5f5`, contorno 3 px, afastamento 2 px |
| Família tipográfica | Inter, Plus Jakarta Sans, Segoe UI, Arial, sans-serif |

### 3.3. Dimensões e espaçamentos

Os valores abaixo descrevem o desenho do HTML, não a largura obrigatória do overlay nativo. O componente real deve conservar a estrutura do Layout Base compartilhado.

| Elemento | Referência visual |
|---|---|
| Painel da prévia | Largura 100%, máximo 300 px; altura mínima 540 px; raio 10 px |
| Identificação | Padding 26 px 18 px 17 px; distância 12 px |
| Avatar | 52 × 52 px; circular; texto 18 px, peso 800 |
| Nome | 15 px, peso 800 |
| Rótulo da conta | 10 px, peso 700, margem superior 4 px |
| Região de navegação | Padding 12 px; ocupa o espaço disponível |
| Título de grupo | 10 px, peso 800, padding 12 px 8 px 7 px |
| Item principal | Altura mínima 48 px; padding 10 px; raio 9 px; gap 13 px |
| Texto do item | 13 px, peso 600; ativo com peso 800 |
| Ícone principal | 20 × 20 px |
| Chevron | 17 px, alinhado à direita; rotação de 90° na expansão |
| Separação do bloco adicional | Borda superior, margem superior 9 px, padding superior 9 px |
| Subitens | Margem esquerda 18 px, padding esquerdo 8 px |
| Linha de subitem | Altura mínima 37 px; padding 7 px; texto 12 px; ícone 17 × 17 px |
| Rodapé | Padding 12 px |
| Sair | Texto 13 px, peso 800, padding 8 px |
| Versão | Texto 10 px |
| Emergência | Largura 100%, altura mínima 38 px, raio 30 px; texto 13 px, peso 800 |

### 3.4. Ícones e comportamento responsivo

Utilizar os SVGs associados aos itens em `clientItems` e `studentItems`, preservando os conceitos visuais: casa, prancheta, contatos confirmados, perfil, cartão de plano, configurações, formação acadêmica, livros e dados acadêmicos. O macroitem Área Estudante reutiliza o ícone de formação de Início Estudante.

O HTML possui pontos de quebra em 850 px (controles e prévia passam a uma coluna) e 560 px (galeria e prévia passam a uma coluna, menu centralizado com máximo de 300 px). Esses pontos dizem respeito ao simulador. O menu do aplicativo deve funcionar em telas estreitas, sem rolagem horizontal, com leitura legível e acesso a todos os itens e ao rodapé por rolagem vertical quando necessário. Não reproduzir os painéis de controle, abas e indicadores do laboratório no produto final.

## 4. Área Cliente — itens permanentes

| Ordem | Item | Finalidade | Visibilidade |
|---:|---|---|---|
| 1 | Início | Retornar à Home original | Permanente |
| 2 | Minhas solicitações | Acessar a área de solicitações do cliente | Permanente |
| 3 | Contatos liberados | Acessar contatos disponibilizados conforme o fluxo existente | Permanente |
| 4 | Meu perfil | Acessar dados pessoais da conta | Permanente |
| 5 | Planos | Conhecer e contratar ofertas disponíveis, inclusive Estudante | Permanente |
| 6 | Configurações | Acessar configurações da conta | Permanente |

A visibilidade do item Contatos liberados não significa que a conta já possui contatos liberados; a lista pode estar vazia. Da mesma forma, Minhas solicitações permanece visível sem solicitações existentes. A quantidade de registros não determina a composição do menu.

## 5. Área Estudante — macroitem condicionado ao plano

### 5.1. Condição de entrada

Exibir o macroitem somente quando `studentPlan === 'active'`. O acesso depende da situação vigente do Plano Estudante, não da mera existência de um cadastro, matrícula, tentativa de compra ou pagamento iniciado.

| Estado lógico | Rótulo no simulador | Macroitem |
|---|---|---|
| `none` | Não contratado | Oculto |
| `pending` | Pagamento pendente | Oculto |
| `active` | Ativo | Visível |
| `expired` | Vencido | Oculto |
| `cancelled` | Cancelado | Oculto |

Os estados são os valores usados no HTML. O mapeamento de estados de cobrança reais deve respeitar a vigência do direito; não tratar automaticamente uma solicitação de cancelamento futuro como perda imediata de acesso quando o benefício ainda estiver vigente. O HTML não modela regras de faturamento, carência ou cancelamento agendado.

### 5.2. Subitens

| Ordem | Item | Destino funcional |
|---:|---|---|
| 1 | Início Estudante | Entrada da área acadêmica |
| 2 | Catálogo de cursos | Catálogo da área acadêmica |
| 3 | Meus cursos | Cursos da conta |
| 4 | Dados acadêmicos | Dados acadêmicos da conta |

O macroitem abre e fecha a lista de filhos; clicar em seu título não navega automaticamente para Início Estudante. Para entrar na área, selecionar um subitem. Por padrão, na abertura inicial da simulação, o macroitem está recolhido. A galeria comparativa mostra a variante ativa expandida para documentar sua hierarquia.

A contratação permanece acessível por Planos mesmo com o macroitem oculto. O acesso comercial à oferta não equivale a acesso a cursos protegidos. O contrato e a revisão das Homes admitem acessos de oferta antes da ativação; esta especificação não elimina tais acessos nem modifica suas permissões próprias.

## 6. Funcionalidades que não integram o menu Cliente

| Item / condição | Comportamento |
|---|---|
| Validar OAB | Não exibir |
| Atendimentos profissionais | Não exibir |
| Disponibilidade e cartão Online/Offline | Não exibir |
| Escritório e seus subitens | Não exibir |
| IA Jurídica | Não exibir neste menu |

A OAB, o vínculo com escritório e o estado online são variáveis do contexto profissional, não fatores de composição do menu Cliente. A IA Jurídica não integra a definição atual do menu Cliente; o HTML não estabelece uma oferta de IA para esse perfil. Não inferir novas permissões de contratação ou consumo de IA a partir do Plano Estudante.

## 7. Identidade, independência das áreas e rodapé

A conta continua com perfil Cliente durante a navegação acadêmica. Início continua levando à Home Cliente; Início Estudante leva à entrada acadêmica. Não misturar os destinos nem alternar automaticamente a identidade para “Estudante”.

O rodapé está presente nas duas variantes. Sair reutiliza o fluxo de encerramento de sessão do aplicativo, sem criar uma segunda autenticação para Estudante. A versão informa a versão vigente. Disque 190 segue o fluxo compartilhado existente; o HTML apenas apresenta uma mensagem de demonstração e o Front atual não realiza ligação. Esta especificação não define discagem automática nem modifica esse fluxo.

## 8. Matriz de variações e possibilidades de visualização

Há cinco estados comerciais no seletor, mas somente duas composições visuais de menu. Não criar cinco ou dois componentes independentes: um componente contextual atende a todos os estados.

| Variante | Plano Estudante | Área Cliente (6 itens) | Áreas adicionais | Área Estudante | Rodapé |
|---|---|---|---|---|---|
| CLI-V01 | Não contratado, pendente, vencido ou cancelado | Sim | Não | Não | Sim |
| CLI-V02 | Ativo | Sim | Sim | Sim | Sim |

| Estado de visualização | Itens navegáveis principais | Filhos acadêmicos visíveis |
|---|---:|---:|
| CLI-V01 | 6 | 0 |
| CLI-V02 recolhido | 6 + 1 macroitem expansível | 0 |
| CLI-V02 expandido | 6 + 1 macroitem expansível | 4 |

O macroitem é um controle de expansão, não um destino de página. Sair e Disque 190 pertencem ao rodapé e não entram na contagem acima.

```text
CLI-V01                        CLI-V02 (expandido)
Cliente / MINHA CONTA          Cliente / MINHA CONTA
ÁREA CLIENTE                   ÁREA CLIENTE
  Início                         Início
  Minhas solicitações            Minhas solicitações
  Contatos liberados             Contatos liberados
  Meu perfil                     Meu perfil
  Planos                         Planos
  Configurações                  Configurações
                               ─────────────────────
                               ÁREAS ADICIONAIS
                                 Área Estudante ▾
                                   Início Estudante
                                   Catálogo de cursos
                                   Meus cursos
                                   Dados acadêmicos
Sair · Versão                  Sair · Versão
Disque 190                     Disque 190
```

## 9. Catálogo de destinos e identificadores

Os `nodeRef` e `pageRef` abaixo vêm das listas do HTML e correspondem aos IDs do contrato visual. O caminho HTTP só é informado quando existe em `aplicacoes/front/src/app/utils/routes.ts` do ZIP analisado. Um `pageRef` válido no contrato visual não comprova a existência de uma rota implementada no Front.

| Item | `nodeRef` | `pageRef` | Rota no Front atual |
|---|---|---|---|
| Início | `menu_to_client_home` | `client_home` | `/cliente/home` |
| Minhas solicitações | `menu_to_client_requests` | `client_requests` | `/cliente/solicitacoes` |
| Contatos liberados | `menu_to_client_contacts` | `client_contacts` | `/cliente/contatos` |
| Meu perfil | `menu_to_client_profile` | `client_profile` | `/cliente/perfil` |
| Planos | `menu_to_student_subscription` | `plans` | Não consta em `routes.ts` |
| Configurações | `menu_to_client_settings` | `client_settings` | `/cliente/configuracoes` |
| Início Estudante | `menu_to_student_home` | `student_home` | Não consta em `routes.ts` |
| Catálogo de cursos | `menu_to_student_catalog` | `student_catalog` | Não consta em `routes.ts` |
| Meus cursos | `menu_to_student_courses` | `student_courses` | Não consta em `routes.ts` |
| Dados acadêmicos | `menu_to_student_academic` | `student_academic` | Não consta em `routes.ts` |

Preservar o `nodeRef` histórico de Planos (`menu_to_student_subscription`) e seu `pageRef` atual (`plans`); não trocar automaticamente o destino para `student_subscription` devido ao nome do identificador. O macroitem possui controle de expansão próprio (`data-macro="student"` no HTML), sem `pageRef`. O rodapé usa os destinos ilustrativos `logout` e `emergency`, que não são rotas de páginas. O fluxo atual de logout encaminha para `routes.login` (`/entrar`).

## 10. Dados de controle e regra de composição

### 10.1. Contexto lógico

O modelo abaixo descreve as entradas necessárias para o menu. Não define um novo schema de MongoDB, nomes obrigatórios de campos da API ou um endpoint adicional.

```ts
type StudentPlan = 'none' | 'pending' | 'active' | 'expired' | 'cancelled';

type ClientMenuContext = {
  profile: 'client';
  studentPlan: StudentPlan;
  pageRef: string;
  accountName: string;
  initials: string;
  accountRole: 'MINHA CONTA';
};
```

O contrato possui `page.data.values.menuContext` e listas em `menu_drawer.data.values`; `profile`, `studentPlan`, `accountName`, `initials` e `accountRole` são campos já identificados no contexto visual, e a página corrente é disponibilizada ao motor pelo `pageRef`. Campos profissionais presentes no contexto compartilhado não devem interferir nas regras do Cliente.

### 10.2. Regra de composição

```ts
function resolveClientMenu(context: ClientMenuContext) {
  const studentEnabled = context.studentPlan === 'active';
  return {
    primary: clientItems.filter(item => item.isButton),
    additional: studentEnabled
      ? [{ label: 'Área Estudante', children: studentItems.filter(item => item.isButton) }]
      : [],
    showAdditionalGroup: studentEnabled,
  };
}
```

O código ilustra a regra lógica, não substitui o motor declarativo nem é um patch para o Front. A composição é derivada do contexto vigente; não armazenar uma variante fixa de menu por usuário. Estado indefinido ou não confirmado não habilita a Área Estudante. A lista de seis itens permanentes continua disponível para o perfil Cliente autenticado.

## 11. Interações e transições de estado

| Evento | Resultado esperado |
|---|---|
| Abrir menu | Exibir identidade, itens, módulo elegível e rodapé |
| Clicar item principal | Navegar ao destino correspondente; manter identidade e composição |
| Clicar Área Estudante | Alternar expansão; não navegar |
| Selecionar subitem acadêmico | Navegar ao destino acadêmico autorizado |
| Selecionar página atual | Preservar indicação visual de página ativa |
| Plano passa a ativo | Inserir o bloco adicional após Configurações |
| Plano deixa de estar ativo | Retirar bloco e descendentes, limpar expansão |
| Perda do direito durante seleção acadêmica | Remover seleção inválida; o simulador retorna a `client_home` como seleção |
| Voltar à área Cliente | Manter conta, contexto de plano e itens permanentes |
| Sair | Executar fluxo compartilhado de logout |

O simulador mantém a expansão ao clicar nos itens de navegação; ao perder o plano ativo, recolhe o macroitem e redefine a seleção acadêmica para a Home. Na aplicação, a perda de acesso exige revalidação da rota protegida; a seleção visual da Home não substitui esse controle.

O destaque de página deve usar `aria-current="page"` quando correspondente. O macroitem deve usar `aria-expanded` e `aria-controls`, com o grupo de filhos oculto quando recolhido. O Front atual já inclui fechamento por Escape, clique no backdrop e contenção/restauração de foco; esses comportamentos devem ser preservados no componente compartilhado. Os cliques do HTML são demonstrações, sem navegação real ou alteração de conta.

## 12. Segurança, permissões e arquitetura

- O estado de assinatura exibido deve derivar da conta autenticada e de uma fonte autorizada do sistema, não de valores escolhidos pelo navegador ou pelo simulador.
- A ocultação visual não constitui autorização. Validar o direito vigente nas rotas e operações acadêmicas protegidas, inclusive em acesso por URL direta, recarga, navegação anterior ou sessão desatualizada.
- Não confundir acesso comercial à oferta, ao catálogo de apresentação ou a dados eventualmente públicos com autorização para conteúdo protegido. Respeitar as regras próprias de cada tela.
- Reutilizar o componente compartilhado e suas listas canônicas. Não duplicar menu, Home, lógica de assinatura ou autenticação por variante.
- A mudança de plano deve refletir o contexto confirmado e remover imediatamente os itens que perderam autorização quando a alteração for recebida.
- Solicitações, contatos e dados acadêmicos devem respeitar as permissões da conta; a presença do item não autoriza leitura de dados de terceiros.
- O controle de acesso a IA, Escritório e recursos profissionais permanece fora do menu Cliente.

### Estado da implementação conferido no Projeto 13

| Elemento | Estado no ZIP analisado | Definição a observar |
|---|---|---|
| Home Cliente e cinco rotas principais | Presentes em `routes.ts` | Preservar |
| `clientMenu` do Front | Cinco itens, sem Planos | Seis itens permanentes, com Planos antes de Configurações |
| `MenuDrawer.tsx` | Renderiza `clientMenu` de forma plana | Bloco Cliente e macroitem acadêmico contextual |
| Contexto Estudante | Presente no contrato e revisão das Homes | Exibir macroitem somente no estado ativo |
| Páginas `plans` e quatro páginas Estudante | Presentes no contrato visual, não listadas em `routes.ts` | Conectar destinos na implementação sem inventar rotas nesta documentação |
| Logout e emergência | Fluxo de logout e aviso demonstrativo de emergência | Preservar comportamento compartilhado |

As diferenças acima não reabrem a definição funcional. Registram apenas o trabalho de alinhamento do código e do contrato com esta especificação. Não foi realizada homologação do backend ou execução do Front nesta entrega.

## 13. Critérios de aceite e testes

Cada estado comercial deve ser testado separadamente, embora quatro deles tenham a mesma composição visual. Em todos os cenários, conferir identidade, ordem dos seis itens permanentes, presença de Planos, ausência de recursos profissionais e rodapé.

| ID | Cenário | Resultado esperado |
|---|---|---|
| CLI-MEN-01 | Cliente sem contratação (`none`) | CLI-V01; seis itens e nenhum bloco adicional |
| CLI-MEN-02 | Pagamento pendente (`pending`) | CLI-V01; Área Estudante oculta |
| CLI-MEN-03 | Plano ativo (`active`) | CLI-V02; macroitem disponível |
| CLI-MEN-04 | Plano vencido (`expired`) | CLI-V01; Área Estudante oculta |
| CLI-MEN-05 | Plano cancelado (`cancelled`) | CLI-V01; Área Estudante oculta |
| CLI-MEN-06 | Plano ativo, macroitem recolhido | Filhos ocultos, chevron fechado |
| CLI-MEN-07 | Expandir macroitem | Quatro filhos na ordem definida; chevron rotacionado |
| CLI-MEN-08 | Recolher macroitem | Filhos ocultos, sem navegação |
| CLI-MEN-09 | Ingresso em Início Estudante | Perfil permanece Cliente |
| CLI-MEN-10 | Ingresso em Catálogo de cursos | Destino `student_catalog` |
| CLI-MEN-11 | Ingresso em Meus cursos | Destino `student_courses` |
| CLI-MEN-12 | Ingresso em Dados acadêmicos | Destino `student_academic` |
| CLI-MEN-13 | Clicar Início | Destino `client_home`, sem substituir a Home |
| CLI-MEN-14 | Clicar Planos sem assinatura | Acesso à oferta permanece disponível |
| CLI-MEN-15 | Clicar Planos com assinatura ativa | Item permanece disponível |
| CLI-MEN-16 | Nenhuma solicitação registrada | Minhas solicitações permanece visível |
| CLI-MEN-17 | Nenhum contato liberado | Contatos liberados permanece visível |
| CLI-MEN-18 | Ativação após pagamento confirmado | Exibir Área Estudante sem trocar perfil |
| CLI-MEN-19 | Perda de vigência com macroitem aberto | Retirar título, divisor e macroitem; limpar expansão |
| CLI-MEN-20 | Perda de vigência durante página protegida | Revogar acesso conforme regra da página; sem seleção acadêmica inválida |
| CLI-MEN-21 | Contexto de plano ainda não confirmado | Não habilitar Área Estudante |
| CLI-MEN-22 | Alteração de OAB, vínculo ou online no contexto compartilhado | Nenhuma alteração de composição do menu Cliente |
| CLI-MEN-23 | Acesso direto a conteúdo protegido sem direito | Negado independentemente do menu |
| CLI-MEN-24 | Acesso à oferta sem plano | Fluxo comercial disponível, sem liberar conteúdo protegido |
| CLI-MEN-25 | Página atual selecionada | Destaque e `aria-current` coerentes |
| CLI-MEN-26 | Navegação por teclado | Foco visível, ordem lógica, expansão acessível |
| CLI-MEN-27 | Fechar por Escape ou backdrop | Fechamento e retorno do foco |
| CLI-MEN-28 | Tela móvel estreita | Sem corte horizontal; rodapé e itens alcançáveis |
| CLI-MEN-29 | Sair | Encerrar sessão pelo fluxo existente; não manter contexto da conta anterior |
| CLI-MEN-30 | Disque 190 no protótipo / teste | Aviso demonstrativo, sem ligação real |

A implementação somente deve ser considerada validada após executar esses cenários no componente real e verificar autorização de backend. A tabela contém critérios de aceite, não resultados de testes já realizados.

## 14. Referências e rastreabilidade

| Referência | Utilização |
|---|---|
| `AdvogadoJa_Menu_Cliente_Variacoes_v01.html` | Fonte direta da composição, ordem, CSS, estados, IDs e interações simuladas |
| `dados/modulo_1/contrato_aplicacao.json` | `client_home`, `menu_drawer`, listas `clientItems`/`studentItems`, páginas e contexto |
| `docs/Atualizacao_Homes_e_Contextos.md` | Perfil Cliente, Plano Estudante, acesso permanente Planos e contexto compartilhado |
| `aplicacoes/front/src/app/lib/area-cliente/menu.ts` | Lista efetivamente implementada; divergência do item Planos |
| `aplicacoes/front/src/app/components/AreaCliente/MenuDrawer.tsx` | Identificação, navegação, foco, fechamento, logout e emergência existentes |
| `aplicacoes/front/src/app/utils/routes.ts` | Rotas existentes e destinos ainda não registrados |
| `docs/AdvogadoJa_Menu_Home_Advogado_Definicao_v1.0.md` | Padrão de organização da documentação, não extensão de permissões ao Cliente |

**Status da definição: definido.** O menu Cliente possui seis itens permanentes e uma única área adicional condicionada ao Plano Estudante ativo, resultando em duas composições. O ZIP original, o contrato e o código do Front permanecem inalterados.
