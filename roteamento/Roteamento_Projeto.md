# Roteamento documental — AdvogadoJá Plus

Complemento operacional do Contrato Universal V6. Não é uma fonte paralela de regras de negócio. Ler este arquivo e as instruções locais aplicáveis antes de trabalhar. A decisão aprovada deve ser consultada integralmente pelo ID; o índice nunca substitui seu conteúdo.

## 1. Autoridade e fase atual

| Assunto | Fonte para leitura e edição |
|---|---|
| Protocolo do agente | AGENTS.md da raiz, AGENTS/README locais e Contrato_Universal_V6.md (R01–R06, texto V5 integral preservado) |
| Aprovação | data/controle/03_Central_de_Decisoes/data.json, embedded-data.records; deliberações V9, aprovações expressas posteriores e histórico; o MD contém registros importados equivalentes |
| Especificação comum | AdvogadoJa_Projeto_Universal.md (registros canônicos/snapshot da referência; estrutura de representação 5.0.0 ainda não homologada) |
| Referência visual | Central de Padrões Visuais e Central de Definições Visuais, data/componentes, data/telas, documentação prototipo/docs/; consultar pelo ID usando data/index.json. Fichas, capturas e exportações não são fontes de aprovação |
| Tecnologias | aplicacoes/docs/Padrao_Generico_NextJS_Node_MongoDB_v1.1.md e padrão Flutter quando aplicável. Cópia no frontend deve corresponder à norma; Flutter suspenso |
| Implementação | Código nativo em aplicacoes/; não presumir conformidade a partir de implementação existente |
| Jornadas e execução | data/dados/jornadas.json, data/central_execucao/JORNADAS.json (caminho atual resolvido por data/index.json); central_execucao/testes/GATES.md |
| Diagnóstico | Auditoria_Descritiva_Frontend_AdvogadoJa.md, relatórios e evidências: não normativos |

**Transição:** a Central permanece autoridade de aprovação no ZIP atual. A proposta de MD como única fonte editável vale quando a migração e a exportação coordenadas estiverem homologadas conforme V5. Até então, consultar o MD e a Central e bloquear escrita em caso de divergência não conciliada. O patch não muda o motor, não faz a migração de tecnologia, não sincroniza às cegas. Preservar data/index.json e a geração de compatibilidade existentes. Após alteração de fonte, seguir as verificações/regenerações autorizadas do repositório.

**Precedência concreta:** DEC-BUS-003 teve revisão expressa de 22/12/2026 sobre o seletor do raio da Home Cliente. DEC-VIS-J03-001 continua aprovado nos demais aspectos; a parte relativa às três opções fixas é histórica para esse requisito. Não voltar às opções fixas porque um snapshot de tela ainda as apresenta. DEC-0001 consolida a clarificação do responsável sobre Header/Menu; suas referências preservam as regras completas anteriores, não as substituem.

## 2. Seleção de contexto por tarefa

O arquivo rotas.json contém os IDs reais, caminhos e seções normativas, não cópias de regras. Uma tarefa pode exigir mais de uma rota. Os temas são mínimos obrigatórios, não exclusões de outros requisitos.

| Tema | Uso |
|---|---|
| header | Header, marca, subtítulo, barra de título e configurações por contexto |
| menu | Drawer, navegação, áreas colapsáveis, perfil, plano, escritório, configurações |
| componentes | Componentes, variantes, tipografia, tokens, botões, links, containers, Main |
| bibliotecas | Recursos condicionais, adaptadores, dependências, manutenção e COMP |
| nextjs | App Router, page/main, providers, layouts, SSR, Axios |
| mapa | Mapa/Leaflet, localização, raio, Home Cliente, filtros e resultados |
| tela | Tela e estado, jornada, catálogo, componentes e conciliação visual |
| seguranca | Acesso direto, permissões, OAB, benefícios e vínculos |
| backend_mock | Integração atual V9, persistência, Mock auxiliar, homologação |
| decisoes | Alteração de regra, lacunas, conflitos, aprovação |

Para autenticação/cadastro, planos, estudante, escritório, atendimentos, notificações e demais domínios, selecionar tela/segurança/decisões e pesquisar IDs do domínio (DEC-AUTH, DEC-CAD, DEC-PLA, DEC-EDU, DEC-ESC, DEC-SOL etc.). Carregar decisões encontradas, não inferir regra de um resultado lexical. Consultar também regras transversais, exceções, estados e revisões. Caso surja domínio sem rota específica, usar pesquisa e inspeção por ID, ampliar matriz e registrar cobertura; não afirmar que a ausência de rota indica ausência de regra.

## 3. Uso executável (Python 3.10+, biblioteca padrão)

Executar na raiz, sem instalar dependências nem iniciar aplicação:

```sh
python roteamento/consultar.py validar
# se cache estiver ausente/desatualizado, conciliar fonte e regenerar
python roteamento/consultar.py indexar
python roteamento/consultar.py validar
python roteamento/consultar.py rotas
python roteamento/consultar.py plano menu header
python roteamento/consultar.py registro decision/DEC-0001 decision/DEC-EDU-006
python roteamento/consultar.py impacto component/menu_drawer
python roteamento/consultar.py plano mapa tela --alvo screen/client_home
python roteamento/consultar.py buscar "raio"
python roteamento/consultar.py buscar "cliente" --kind screen
python roteamento/consultar.py documento prototipo/docs/04_Macro_Layout_e_Componentes.md '## 3. Composições do header'
python roteamento/consultar.py diagnostico --alvo screen/client_home
```

O comando validar reconstrói em memória e compara o índice, conferindo hashes e igualdade de decisões entre MD/Central. indexar lê o arquivo grande de forma mecânica; não enviar seu texto integral à IA. plano entrega lista de IDs, seções, candidatos, referências reversas e gates; registro recupera objeto completo por intervalo de bytes e hash; documento retorna a seção exata. Consultar os registros listados necessários à tarefa, rever candidatos e menções para identificar regras vigentes/sucessoras. Se houver erro de fonte, não continuar integrado. impacto lista consumidores de composição/recurso transitivos e referências de navegação/menções diretas.

No ChatGPT Project, se não houver execução local, carregar este roteiro, contrato, rotas.json e o MD/Central no mesmo contexto de projeto e realizar consulta por ID/heading com as ferramentas disponíveis. Nas instruções do projeto, estabelecer a leitura do roteiro antes de qualquer ação de alteração. Nunca afirmar que a IA acessou fonte não disponibilizada. AGENTS.md é instrução para agentes de código que o suportam, não uma garantia universal de recuperação.

## 4. Execução dirigida para alterações

1. Identificar tarefa e ID(s) alvo; ler AGENTS/README locais e o roteiro.
2. Validar índice e base; se dois contextos/trabalhos modificarem a mesma base, conciliar antes de escrita.
3. Selecionar temas, carregar registros inteiros e seções indicadas e revisar candidatos/referências; consultar data/index.json, catálogos de dados e implementação quando necessário. Para auditoria de biblioteca, comparar package.json, lockfile, imports e matriz/histórico COMP; não exigir instalação de todas as condicionais.
4. Montar ficha de execução com: operação, escopo, IDs e fontes/hash, decisões vigentes, elementos protegidos, divergências de implementação, pendências reais, consumidores diretos e transitivos, testes e critérios de aceite. Aprovado e conforme = preservar; aprovado e incompleto = completar; divergente = corrigir; conflito definido pela última aprovação = aplicar e registrar; lacuna impeditiva = consultar responsável.
5. Corrigir na responsabilidade de origem, preservando as definições não afetadas. O Menu e o Header têm decisões explícitas; não propor redesign como parte desta auditoria. Um botão de formulário e um link de navegação não se tornam iguais por padronização; reutilizar por equivalência e variantes autorizadas.
6. Checar impacto em outras jornadas e componentes, aplicar gates V5/V6 e instruções locais; executar testes somente quando autorizados. Regenerar derivados afetados a partir das fontes, não editar projeções manualmente.
7. Registrar arquivos, IDs, antes/depois, testes realizados, status de implantação/homologação e pendências. Bloquear declaração de conclusão se testes obrigatórios indisponíveis.

## 5. Limites técnicos do indexador

O índice gerado localiza registros do MD por kind/id e hash, verifica todas as decisões contra a Central e cria grafo de referências concretas de composição (componentRef, layoutRef), recursos (resourceRef), navegação (pageRef) e menções textuais DEC entre decisões. Não interpreta expressões, não executa conteúdo, não infere regras de imagens, não normaliza automaticamente refs internas de nó/estado/estilo/entidade/ação/evento ou autorização, não rastreia importações do React nem prova cobertura funcional. Essas referências exigem inspeção das respectivas fontes e código antes de editar; o diagnóstico lista categorias ainda parciais. Navegação pode conter ciclos válidos. O grafo auxilia o inventário, não substitui matriz de testes, validador original ou controle de regressão.

Sempre consultar os documentos de origem e as revisões atuais; índice ausente, alterado, incoerente ou incompleto para a tarefa impede aprovação automática. Não ignorar decisões novas não roteadas: usar busca complementar pelo assunto, candidatos por título e referências reversas. Alterações futuras devem atualizar rotas se novas decisões/relações afetarem consultas; cache é derivado regenerável. A ferramenta não altera o MD, Central, regras, aplicações ou bancos.
