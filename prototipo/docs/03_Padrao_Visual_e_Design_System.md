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