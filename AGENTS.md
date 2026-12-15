# AdvogadoJá Plus — instruções obrigatórias (19 decisões aprovadas)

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
