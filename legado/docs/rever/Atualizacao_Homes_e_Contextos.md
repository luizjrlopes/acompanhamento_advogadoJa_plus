> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Atualização das Homes e dos menus por contexto

Revisão incremental do Projeto 13 recebido em 03/12/2026. Complementa e, no que se refere ao menu e ao contexto da prévia, substitui as descrições anteriores do documento canônico. Mantém o schema `2.0.0-visual-draft` e as coleções originais. Não é uma homologação das permissões de produção.

## Organização

- Cliente e Advogado são perfis; Estudante e Escritório são áreas opcionais. `student_home` e `office_home` continuam como páginas de entrada das áreas, não como perfis ou destinos padrão independentes.
- Menu Cliente permanente: Início, Minhas solicitações, Contatos liberados, Meu perfil, Planos e Configurações.
- Menu profissional permanente: Início, Atendimentos (quando OAB validada) ou Validar OAB (quando pendente), Meu perfil, Disponibilidade, Planos e Configurações.
- Bloco Estudante: Início Estudante, Catálogo de cursos, Meus cursos, Dados acadêmicos. Aparece exclusivamente quando `studentPlan=active`, tanto para Cliente quanto para Advogado.
- Bloco Escritório: Início Escritório, Equipe jurídica, Convites, Distribuição interna e Dados do escritório. Aparece no perfil Advogado quando `officeLink=active`. Convite pendente e suspensão não habilitam esse bloco. A relação entre a habilitação profissional, as funções internas de escritório, os planos profissionais e a autorização de cada integrante ainda precisa ser definida.
- A conta mantém seu perfil original ao entrar em uma área opcional. Online/Offline e a exibição de Atendimentos/Validar OAB seguem o contexto profissional. OAB pendente oculta o controle de disponibilidade.
- Planos é um acesso permanente. A assinatura Estudante permite chegar à oferta, catálogo e dados acadêmicos mesmo antes da ativação. Na assinatura profissional há acesso à oferta Estudante. Configurações do Advogado contém o acesso permanente a Vínculo com escritório. Nenhum desses acessos implica automaticamente ativação ou vínculo real.

## Contrato e motores

`menu_drawer.data.values` concentra as cinco listas (`clientItems`, `lawyerItems`, `restrictedItems`, `studentItems`, `officeItems`). A estrutura única do componente usa repetição e condições por bloco. As instâncias nas páginas não repetem os itens, o nome da conta ou o status profissional. Preservam a referência de componente, região overlay, abertura, fechamento e rodapé. O destaque de item corresponde à página atualmente exibida. O Header compartilhado recebe a identificação do perfil pelo contexto da prévia; as definições de Header, Brand, barra de título e Layout Base são idênticas às originais.

O motor visual passou a receber `options.context`, com valores padrão provenientes de `page.data.values.menuContext`. A resolução genérica incorpora `context` (incluindo `pageRef` da entidade exibida) e `componentData` (valores da própria definição do componente), além da expressão declarativa `{"eq":[valor1,valor2]}`. `all`, `ref`, `in` e o padrão anterior de repetição continuam válidos. `visibleNodeRefs` recebe o mesmo contexto. Não há construção de menu ou regras específicas do Advogado no motor visual.

O estúdio mantém o contexto local durante a navegação proposta pelo menu. Os seletores alteram perfil (em páginas comuns), plano Estudante, OAB, disponibilidade e vínculo. Os metadados `previewStates.context`, `contextProfile` e, opcionalmente, `contextMatch` associam estados visuais existentes aos cenários da prévia; não substituem `states` nem constituem autorização de backend. Para catálogo de cursos, módulos e cursos protegidos, estados sem plano também representam pagamento pendente e plano vencido. O catálogo de desenvolvimento continua a mostrar todas as páginas. Algumas Main legadas não possuem variantes para todas as combinações; o menu é contextual, mas não se afirma equivalência funcional total. A troca entre perfis no estúdio é uma troca de cenário, não login de outra conta.

Os novos destinos de menu e acessos permanentes são sugestões em `estudio.json` (`previewAction: contextMenu`), navegáveis localmente sem confirmar saída canônica. A disponibilidade usa `previewAction: availability`. Nenhuma rota da aplicação foi aprovada automaticamente. As interações, estados, IDs, classificações e navegações canônicas anteriores foram preservados. Não houve criação de páginas novas nem exclusão de telas do catálogo.

## Verificação

81 páginas, 143 estados visuais, quatro componentes e um Layout Base preservados. Menus contextualizados nas 57 páginas que os utilizam. Main preservada em todas as páginas exceto a adição explícita de acessos em `lawyer_configuracoes`, `student_subscription` e `lawyer_assinatura`. Sintaxe JSON e JavaScript verificadas; referências de novos destinos verificadas; controles de revisão sem duplicação de (página, estado, nó).

Testes Chromium com os arquivos do projeto carregados em memória: Cliente sem plano e ativo; persistência do bloco Estudante ao navegar para Configurações; Advogado com vínculo ativo e pendente; OAB pendente; alternância de disponibilidade; acesso a Vínculo em Configurações; assinatura vencida com catálogo acessível; abertura da galeria. Nenhum erro JavaScript nesses testes. O navegador do ambiente bloqueou acesso HTTP direto; a carga foi simulada com o conteúdo dos próprios arquivos. Não foi feita homologação de todas as 143 visões nem verificação de backend, papéis internos de escritório ou regras definitivas de autorização.
