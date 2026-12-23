# AdvogadoJá Plus — instruções obrigatórias (19 decisões aprovadas)

## Entrada de contexto obrigatório — protocolo V6 (complemento)

Antes de agir, consultar [roteamento/Roteamento_Projeto.md](roteamento/Roteamento_Projeto.md) e o protocolo adicional R01–R06 em [Contrato_Universal_V6.md](Contrato_Universal_V6.md). Selecionar rotas por tarefa, consultar registros completos por ID e dependências e seguir AGENTS/README locais. O índice é derivado; se indisponível, consultar diretamente as fontes indicadas e registrar limites. Não repetir questionário aprovado nem ler em massa arquivos/artefatos sem pertinência. A divergência entre MD e Central exige conciliação antes de escrita; o catálogo operacional e o motor existente não mudam de autoridade automaticamente. O protocolo complementa, não revoga, as regras e deliberações abaixo.

A clarificação de 23/12/2026 está registrada como DEC-0001 na Central de Decisões (consultar junto com DEC-NAV-003 e DEC-EDU-006). O agente não deve questionar novamente Header e fundo/identidade do Menu; corrigir somente implementação conforme decisões vigentes. A regra de equivalência não torna botões e links de Menu iguais. Consulte o roteamento de Menu/Header para os critérios aplicáveis. O padrão tecnológico Next.js continua obrigatório; não trocar bibliotecas por conveniência.

## Escopo e autoridade
- Trabalhar por tela, componente, conjunto de telas, funcionalidade ou jornada J01–J11; H01 é homologação transversal. A jornada organiza o trabalho; a tela é a unidade básica de refinamento.
- Consultar AGENTS.md e README.md gerais e locais, decisões Q001–Q097, padrões, contratos e implementações pertinentes; não repetir análise global nem questionários já respondidos. Preservar decisões provisórias como provisórias.
- Prevalece a última definição comprovadamente aprovada pelo responsável, independentemente do ambiente. Se houver divergência sem aprovação comprovada, pedir decisão. Não transformar implementação existente em aprovação.
- Se surgir regra de negócio indefinida, suspender o desenvolvimento em andamento e consultar o responsável antes de prosseguir; não inventar regra provisória. Registrar a decisão aprovada no Controle.

## Visual e ordem de propagação
Aplicar automaticamente padrões aprovados. Para composição visual nova, apresentar uma única proposta visual refinada e aguardar aprovação; comparação ou alternativas só se solicitadas. Aprovação pode abranger tela, conjunto ou jornada. Não reabrir aprovação sem impacto novo.
Após aprovação, propagar automaticamente sem autorizações individuais, na ordem abaixo para alterações visuais:
1. Central de Padrões Visuais: especificação textual da aparência.
2. Central de Definições Visuais: elementos, propriedades e estados.
3. Controle: definições, jornadas e prévias dependentes.
4. Protótipo: implementação visual e funcional.
5. Frontend Next.js: implementação nativa integrada exclusivamente ao Mock nesta fase.
6. Backend Node/MongoDB: preparação opcional, somente quando pertinente; não é requisito nem destino de integração atual.
7. Mock: atualizar cenários, contratos e eventos necessários, preservando sua estrutura existente.
A documentação técnica das aplicações acompanha as implementações. Para alterações não visuais, respeitar dependências e escopo sem impor mudanças visuais. Não modificar ambientes não afetados. Flutter suspenso: preservar arquivos, não implementar nem sincronizar nesta fase.

## Padrões e arquitetura
- Herdar header, menu, layout, responsividade, tipografia e componentes aprovados quando aplicáveis. Documentar particularidades da main; exceções explícitas e aprovadas. Alterar componentes na origem e validar todos os consumidores, inclusive outras jornadas.
- Motores independentes com equivalência visual, funcional e contratual; não executar o protótipo como UI comercial. Preservar os oito blocos canônicos e IDs. Modularizar por responsabilidade; evitar duplicação e abstrações desnecessárias.
- Preencher antecipadamente a Central de Padrões Visuais a partir das fontes existentes, distinguindo aprovado, identificado na implementação e pendente. JSON único, navegador somente leitura; estrutura comum extensível, seções/subseções, referências a padrões gerais sem duplicação. Documentar identificação, herança, main, textos, particularidades, responsividade, estados e aceite visual.
- Preservar contrato comum API/Mock e configuração de seleção futura; nesta fase usar exclusivamente Frontend → Mock direto, sem proxy, fallback, fixtures operacionais no cliente ou serviços externos reais. Preservar o Mock atual; não redesenhar seu painel ou arquitetura. Simular serviços externos, dados, atores e eventos no Mock. Backend real pode ser preparado sem conexão ativa e sem exigir homologação agora; integração real somente após o produto estar pronto e homologado com Mock, em fase posterior. Não presumir paridade real testada.
- Eficiência desde a implementação: minimizar leituras, gravações e chamadas redundantes, usar cache/paginação quando adequados, preservar segurança, regras e experiência. Sem credenciais reais, dados produtivos, gastos, deploy ou serviços externos sem autorização. Respeitar versões e COMP, fronteiras e contratos existentes.

## Validação e conclusão da fase atual
Testar proporcionalmente ao impacto: estrutura, estados, navegação, mobile/tablet/desktop, comportamento e regressões nas telas/jornadas dependentes. Validar contratos e fluxos completos no Frontend + Mock; validar o protótipo e equivalência visual. Testar backend/banco isoladamente apenas se preparados e viável. Não fabricar testes nem alterar baseline para esconder regressões; registrar limitações.
Uma tela ou jornada está concluída nesta fase quando visual aprovado, documentação e ambientes ativos afetados sincronizados, protótipo e frontend com Mock funcionando, estados contemplados, fluxo completo sem lacunas ou regras pendentes e testes aplicáveis executados. Não exigir backend real, MongoDB real ou Flutter. A conclusão da fase Mock não significa homologação real. Registrar em central_execucao/JORNADAS.json por ID, evidências e pendências; não duplicar tela reutilizada. Preservar FILA.json e tarefas AJ como detalhamento, não impor fila antiga ao escopo solicitado. Registrar mudanças efetivas na Central de Evolução.

## Governança leve e arquivos
Cada ambiente possui AGENTS.md e README.md complementares, revisar ambos quando estrutura ou procedimento mudar. Fontes antes de derivados; regenerar prévias, exportações e offline quando afetados. Governança legada preservada para diagnóstico, sem fluxo administrativo obrigatório; não apagar ferramentas, instalar hooks ou regenerar manifesto para ocultar divergências. Preservar segurança e restrições técnicas vigentes. Esta instrução substitui orientações históricas conflitantes sobre sequência, integração real, Flutter e conclusão. Não executar trabalho fora do escopo aprovado.

## V2 · fonte central

Consulte [MIGRACAO_V2.md](MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.


## Deliberações V9 — 2026-12-19

Consultar `aplicacoes/docs/DEFINICOES_V9_APROVADAS.md` e os registros DEC-V9-01 a DEC-V9-15 na Central de Decisões. As revisões expressas prevalecem sobre o histórico deste documento; não representam implementação concluída.

- 01: Comparar planejamento, decisões, catálogo HTML/JSON e implementação existente, discutindo a melhor solução entre as disponíveis. Nenhuma fonte tem precedência absoluta por padrão. Preservar decisões expressamente mantidas neste documento.
- 02: Frontend Next.js, Backend Node.js e MongoDB com persistência real constituem a arquitetura preparada para produção. O Mock é uma aplicação auxiliar temporária para integrações externas, operações administrativas e assistência aos testes. Separar homologação e produção, incluindo configuração, credenciais e dados.
- 03: Criar uma população coerente de usuários e entidades persistidos no MongoDB. Não limitar a base às contas usadas pelo responsável pelos testes. Aproveitar preferencialmente os nomes e personagens já apresentados nas telas, inclusive os advogados da Home do Cliente. Preservar registros existentes adequados e substituir ou complementar os demais conforme necessário.
- 04: O Mock simula serviços externos (por exemplo, pagamentos, e-mails e Google), executa operações administrativas temporárias e permite representar participantes de jornadas para facilitar testes. A assistência não substitui a homologação completa entre usuários reais do Frontend.
- 05: A camada de assistência fica no Mock. Ele consulta registros existentes, permite escolher o participante representado e executa requisições necessárias às jornadas usando as APIs normais do Backend. Não acessa diretamente o MongoDB, não mantém uma base operacional paralela e não exige rotas exclusivas para simular ações dos usuários.
- 06: Cada integrante da população inicial terá no Mock um botão “Restaurar estado inicial”. O Mock preserva uma referência dos dados originais e coordena consultas e atualizações pelas APIs normais do Backend. Para o Backend, são operações usuais de atualização, não uma nova regra de negócio.
- 07: Combinar população inicial posicionada em diferentes etapas das jornadas existentes com cadastros novos realizados pelo Frontend. Distinguir cadastro incompleto, onboarding pendente, validação profissional pendente, aprovada ou rejeitada e demais estados efetivamente previstos. Não criar estados exclusivos de homologação.
- 08: Permitir tanto sessões independentes do Frontend (por exemplo, navegador normal e anônimo) quanto testes assistidos pelo Mock. Ambas utilizam o mesmo Backend, MongoDB e regras de negócio.
- 09: A resposta inicial A foi substituída por B. Atualizar DEC-OAB-003 para tornar a justificativa obrigatória, mantendo a regra auditada do Backend (3 a 500 caracteres) e apresentando o motivo ao advogado. O Mock deve respeitar o mesmo contrato.
- 10: Permitir à administração solicitar nova validação ou revogar uma aprovação anterior mediante justificativa. A operação será disponibilizada temporariamente pelo Mock e posteriormente pela aplicação administrativa definitiva. Atualizar ou complementar DEC-OAB-004 conforme a decisão aprovada.
- 11: Disponibilizar no Mock as operações administrativas previstas nas jornadas aprovadas, não apenas aprovação/rejeição de OAB e validação acadêmica. A aplicação administrativa definitiva será desenvolvida posteriormente.
- 12: Não escolher antecipadamente uma versão como superior. O HTML/JSON possui soluções visuais aprovadas; o Next.js possui organização funcional e componentes reutilizáveis. A correspondência estrutural entre eles ainda precisa ser auditada.
- 13: Adotar padrões reutilizáveis de tipografia, cores, espaçamento, títulos, containers, formulários, cards, botões, listas e demais elementos. Permitir variantes conforme finalidade: cadastro, listagem, detalhes, dashboard, confirmação e outras existentes.
- 14: Corrigir o Next.js conforme as regras originais aprovadas de menu, ordenação, visibilidade, perfil, validação profissional e benefícios contratados. Não promover o menu atual a referência oficial por conveniência.
- 15: Preservar DEC-CAD-009. Cadastro comum sem aceite obrigatório; após autenticação, durante o onboarding aplicável, exigir separadamente Termos de Uso e Política de Privacidade. Persistir cada aceite individualmente e de forma versionada no MongoDB.
