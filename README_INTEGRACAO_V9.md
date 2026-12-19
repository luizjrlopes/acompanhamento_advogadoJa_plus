# Integração V9 — protótipo e data

Base: acompanhamento_advogadoJa_plus-main.zip. 115 páginas canônicas atualizadas a partir do V9 UX/UI Leaflet (113 do refinamento e duas adicionais de mapa). As demais páginas e dados foram mantidos. Inclui shared/renderer porque o protótipo depende dessa pasta irmã.

- prototipo/index.html: entrada nativa preservada, com renderizador compartilhado atualizado para consumir locationMap.
- prototipo/dist/Visualizador_Autocontido.html: visualizador V9 já entregue, uma versão visual.
- prototipo/dist/Visualizador_Nativo.html: exportação nativa regenerada; não é alternativa estética do V9, mas exportação do motor nativo.
- O exportador nativo passa a gerar Visualizador_Nativo.html para não sobrescrever o V9.
- Mapas dependem de internet, coordenadas demonstrativas.
- Projeções de Controle e Central de Definições não regeneradas; podem divergir dos JSON canônicos. Não substituir aplicações.
- Validação estrutural e sintaxe do renderizador aprovadas; teste em navegador pendente. Ajustes específicos do visualizador V9 não foram todos migrados ao motor nativo.
- Aviso preexistente de hash asset_00.svg.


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
