# Contrato de sincronização

A chave de tela, componente, jornada e estado é seu ID estável. As referências físicas podem mudar; não reutilize um ID excluído para significado diferente. A fonte visual vigente é o conjunto modular em `prototipo/`; a fonte de aprovação é a Central de decisões. O contrato consolidado e os HTMLs são derivados, não fontes paralelas de edição.

| Operação | Projeções obrigatórias |
|---|---|
| Adicionar tela/estado | Catálogo, contrato, grupos, módulos 01/02/04/05, transições e jornadas aplicáveis; classificar por domínio. |
| Alterar tela/estado | Mesma identidade, novas definições, variantes, dependências, prévias e critérios de aceite. |
| Excluir tela/estado | Remover fontes e entradas vigentes, referências de navegação, jornadas, prévias e documentos; reavaliar perguntas/decisões vinculadas sem apagar aprovações. |
| Alterar componente/layout | Atualizar definição, consumidores diretos/transitivos, variantes, prévias e testes de regressão. |
| Aprovar decisão | Central, Questionário, definições, planejamento dos ambientes e registro de evolução; não declarar implementação automática. |
| Corrigir motor específico | Somente implementação/documentação técnica afetada; regenerar derivados e validar equivalência se houver impacto visual. |

`sincronizar.py` calcula o impacto estrutural e aplica projeções mecânicas a partir das fontes. A regeneração da revisão é local e independente em execução. Não há sobrescrita bidirecional cega. Se uma questão ou jornada perder sua referência, corrija o vínculo com o significado vigente antes de aplicar. Remoção de fonte exige remoção das referências; ausência de arquivo não autoriza apagar histórico de decisão. Questões de produto pendentes continuam pendentes. Textos e destinos semânticos, variantes específicas e implementações futuras exigem revisão humana/Codex.

## Central de definições visuais

A central de consulta em `central_definicoes_visuais/` mantém fichas e uma cópia local de prévia para as 11 telas iniciais. Quando as telas, os metadados, layouts, componentes, assets, estilos ou o renderizador de origem mudarem, execute `python central_definicoes_visuais/gerar.py` para atualizar essa projeção e verifique sua correspondência. A geração é manual e não registra aprovação nem substitui a sincronização ou validação visual da governança. A execução da central usa somente seus arquivos locais; ela não consulta o motor do Protótipo em tempo de execução.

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

## Complemento V6 — roteamento e transição documental

Consultar `../../roteamento/Roteamento_Projeto.md` e R01–R06 em `../../Contrato_Universal_V6.md`. Preservar `data/index.json` e scripts vigentes como localizadores/projeções operacionais; índice do MD é somente leitura e não substitui esses mecanismos. A Central é fonte de aprovação atual enquanto a transição para MD mestre não tiver exportação/validação coordenada. Conciliação por ID e última aprovação comprovada, com histórico da versão anterior, sem sobrescrita bidirecional. Uma vez homologada a transição para MD, editar na fonte única conforme V5 e regenerar os derivados; não pressupor essa homologação por haver um índice. Antes e depois de toda alteração, verificar a base, o grafo de dependências/consumidores, registros não afetados, validação adequada e limites de cobertura. Não modificar regras nem executar gates não autorizados.
