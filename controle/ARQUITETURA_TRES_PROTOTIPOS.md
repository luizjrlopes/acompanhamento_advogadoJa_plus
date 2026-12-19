# AdvogadoJá Plus — três implementações, uma definição de produto

## Base comum
As decisões sobre identidade, perfis, permissões, jornadas, macro layout, aparência, componentes visuais e semântica de estados pertencem ao produto e não a uma tecnologia. Cada decisão conserva seu ID, origem, escopo e critérios de aceite. Não duplicar registros nem modificar uma decisão de negócio para ajustar uma implementação.

| Dimensão | Regra de paridade |
|---|---|
| Telas e estados | Identificar a tela e o cenário equivalentes, não exigir arquivos com o mesmo formato. |
| Visual | Mesmo macro layout, hierarquia, tipografia, cores, imagens e espaçamentos, comparados na mesma largura e contexto. |
| Sessão | Mesma semântica de identidade, perfis, OAB, disponibilidade, planos, escritório e notificações; cada ambiente tem sua própria sessão. |
| Interação | Mesmas intenções, transições e permissões quando definidas; ferramentas de inspeção e simulação podem diferir. |
| Serviços | Mesma regra de produto; implementação e recursos próprios de cada plataforma. |

## 01 — HTML/JSON
Estrutura vigente do protótipo declarativo: contrato modular JSON, componentes, layout, motor de telas e motor do visualizador. Condições de sessão em memória são projetadas nas telas. Importação/exportação manual de cenários fictícios versionados e reinício de sessão (DEC-ARQ-005); formato pendente. A exportação autocontida não constitui segunda fonte de edição. O Controle é independente e possui suas próprias prévias, dados e código; a equivalência é validada por comparação.

## 02 — React / Node / MongoDB
Implementação prioritária vigente, preparada para produção; homologação funcional ainda pendente. O `aplicacoes/front/package.json` do ZIP de acompanhamento examinado declara Next.js 14, React 18, TypeScript, styled-components, Axios e scripts de Mock. Esses dados descrevem a referência existente, não uma aprovação automática de versões, bibliotecas ou serviços para o novo protótipo.

Frontend Next.js, Backend Node.js e MongoDB real. Mock auxiliar consome APIs normais, simula integrações externas e representa atores autorizados; não replica domínio nem regras de negócio. Reset exclusivo da população inicial coordenado pelo Mock. Escopos existentes `next`, `node` e `mongo` são associados a esta macroseção. Uma decisão que também alcance Firebase será visível na seção Flutter pelo mesmo ID.

## 03 — Flutter / Firebase
Implementação futura em Flutter, com composição por widgets e mecanismos próprios de navegação e estado. A semântica de tela, design e permissões é a mesma. Firebase é a tecnologia-base aprovada. Os escopos `flutter` e `firebase` pertencem a esta macroseção; a biblioteca de estado permanece sujeita a decisão; Mock e integração progressiva foram aprovados em DEC-ARQ-007. Repositórios simulados/reais, painel multiator e integração progressiva por módulo (DEC-ARQ-007). Não ativar serviços faturáveis sem autorização.

## Regras de manutenção e homologação
1. Separar decisões comuns de decisões específicas e não duplicar o registro aprovado.
2. Manter o Controle independente dos três protótipos em execução.
3. A cada evolução, reconciliar componentes, catálogo, definições, decisões e questionário antes de homologar a paridade.
4. Comparar cenários por identidade da tela, estado, resolução e contexto. A matriz deve indicar o que foi efetivamente implementado e testado em cada tecnologia.
5. Quando uma tecnologia precisar de adaptação visual ou funcional que altere a definição comum, registrar a proposta para aprovação.

A organização das três implementações foi solicitada pelo responsável nesta revisão. Não implica homologação concluída; Flutter permanece suspenso.

## Diretrizes vigentes de implementação
Consultar DEC-ARQ-001 a 004: otimização de custos sem perda de qualidade, definição por tecnologia e processamento local prioritário. Consultar DEC-BUS-001 a 007 para busca e perfil, DEC-SOL-001 a 007 para solicitações e contatos, e DEC-INF-001/002 para testes, publicação e APK. Para procedimentos de validação e evidências, consultar `POLITICA_TESTES_PUBLICACAO_APK.md`.

A regra DEC-ARQ-004 exige valores iniciais, fronteiras e comportamentos definidos antes de encerrar cada questão. Não confundir aprovação documental com testes de implementação.



## Equivalência e homologação (DEC-ARQ-008)
IDs, contratos, cenários fictícios, resultados funcionais e capturas nas mesmas resoluções; motores independentes e evidências centralizadas. Ferramentas e tolerâncias pendentes. Implementação futura, não homologada.

## Organização oficial das jornadas
J01–J11 constituem a estrutura comum aos três ambientes. H01 permanece transversal. Roteiros, condições e estados são independentes da plataforma; eventos externos devem ser simuláveis pelo Mock multiator. Implementação e homologação pendentes.


## Diretrizes vigentes V9
DEC-V9-12/13: conciliação progressiva de componentes e telas HTML/JSON e Next.js; nenhuma fonte visual tem precedência automática.
