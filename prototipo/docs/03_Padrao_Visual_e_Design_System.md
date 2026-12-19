# AdvogadoJá Plus — Padrão visual e design system

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Fonte de verdade visual

Os JSONs vigentes de layout, componentes e telas, junto com `estilos/tela.css`, definem a apresentação. Este documento descreve suas referências e orienta manutenção; não substitui os valores editáveis. Preserve SVGs, imagens, proporções e fontes; não introduza nova paleta, família tipográfica ou tema para corrigir um espaçamento.

| Referência do layout/componentes | Valor |
|---|---|
| Fundo do layout base | `#eef2f6` |
| Fundo do header / texto escuro | `#10233f` |
| Fundo do drawer (identidade visual do projeto) | `#394675` |
| Texto do header | `#ffffff` |
| Plus / badge | `#d9b65b` |
| Subtítulo e divisor do título | `#dbe3ee` |
| Barra de título | Branco; borda inferior 1 px |
| Header | Altura mínima 64 px; padding vertical 10 px e horizontal 18 px; gap 10 px |
| Marca | Logo 28 × 28 px; texto 16 px/800, Plus 10 px/800, subtítulo 10 px/600 |
| Ícones do header | Botões 40 × 40 px; sino 22 × 22 px |
| Título | Altura mínima 40 px; padding 9 px / 18 px; texto 13 px/700, lineHeight 19 |
| Main padrão | Padding topo 20, laterais 18, base 24 px; sem margem externa |

As métricas são da definição canônica em JSON; composição específica da página respeita seu contexto. A fonte de fallback da prévia é Arial, sans-serif, com `fontFamily` definido pelo JSON quando aplicável.

## 2. Consistência e hierarquia

- Header, marca e title_header são reutilizados; título/subtítulo são parâmetros, não novos componentes. Menus e estados de seleção usam o mesmo componente.
- Conteúdo semelhante deve adotar alinhamento, espaçamento e hierarquia compatíveis. Calcule o espaço real resultante da soma de padding, margem, gap e dimensões de pais e filhos.
- Campos, rótulos, botões, links, cards, listas e seções devem ter aparência consistente entre contextos equivalentes. Preserve estados desabilitado, carregamento, sucesso, erro e foco conforme definição funcional.
- Para imagens, use proporção e `objectFit` adequados; não deforme assets. Dimensões de capturas não são por si só regras universais de layout.
- Espaçamentos de elementos inline devem ser verificados no layout efetivo: margem vertical pode não produzir a distribuição pretendida. Ajuste a regra declarativa ou o agrupamento responsável.
- Não use duplicação de regra ou `!important` global para corrigir um caso local. Quando uma regra se repete por necessidade comum, centralize-a no componente ou no mecanismo compartilhado adequado.

## 3. Interação e acessibilidade

Use elementos semânticos, rótulos associados, `accessibleName`, foco visível, navegação por teclado, indicação de expansão e seleção. Aplique espaçamento e área de interação adequados sem desfigurar o desenho. Elementos desabilitados não devem executar operações. A visualização de estados é independente da autorização real.

## 4. Aprovação visual

Compare capturas nas mesmas larguras, estados e dados fictícios. Revise especialmente regiões compartilhadas, seções colapsáveis, formulário, imagens e composição responsiva. A decisão de mudar design deve ser explícita; a decisão de corrigir uma inconsistência conserva a identidade vigente.

## Qualidade da composição visual
Em cada tela e estado afetado, avalie a hierarquia entre título, conteúdo e ação, o alinhamento, a distribuição de peso visual, a legibilidade, a proporção da imagem e o agrupamento de elementos relacionados. Espaço vazio pode ser intencional; identifique e corrija vazios desproporcionais que afastem conteúdo e ação ou prejudiquem o equilíbrio. Ajuste largura de leitura e espaçamentos ao conteúdo e à viewport, sem transformar uma medida em regra universal.

Preserve as cores, tipografia, marca, componentes e suas variantes aprovadas, bem como conteúdo e regras de produto. Ajustes locais de composição não autorizam alterar header, menu ou outros componentes compartilhados. Caso a solução exija alterar um padrão aprovado, registre a proposta e obtenha a decisão pertinente antes de implementá-la. Estes critérios orientam Controle, HTML/JSON, React/Node e Flutter, respeitando a implementação própria de cada ambiente.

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
