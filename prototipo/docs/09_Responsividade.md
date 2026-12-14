# AdvogadoJá Plus — Responsividade

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Formatos de referência

| Largura lógica | Cenário de revisão |
|---:|---|
| 320 px | Mobile compacto |
| 360 px | Mobile |
| 390 px | Mobile de referência |
| 540 px | Mobile amplo / janela intermediária |
| 720 px | Tablet / janela média |
| 1024 px | Desktop compacto |
| 1280 px | Desktop |
| Disponível | Largura útil atual do visualizador |

As dimensões são opções de teste; não implicam quebra obrigatória em cada valor. Testar também alturas úteis e conteúdo longo. O motor aplica `responsive[].minWidth`/`maxWidth` sobre a largura real do iframe. O ajuste de escala da prévia é somente apresentação; teste visual em 100% para avaliar proporções e overflow.

## 2. Regras de composição

- Macro layout ocupa a viewport, com Main flexível e rolagem no conteúdo. Topo/rodapé não encolhem; regiões não utilizadas não reservam altura. Overlay permanece sobre a área correta.
- Conteúdo de formulário deve respeitar largura disponível e maxWidth justificado, com margens automáticas para centralização quando apropriado. Não impor largura fixa de uma captura à aplicação inteira.
- Use unidades proporcionais, limites mínimos/máximos e grid/flex adaptáveis. MinWidth 0 nos contêineres que precisam encolher; evitar overflow horizontal involuntário.
- Imagens devem preservar proporções e enquadramento em todas as dimensões; `objectFit` e regras responsivas são declarativos.
- Campos, textos e ações devem se reorganizar sem corte, sobreposição ou perda de acesso. Não reduzir fonte artificialmente apenas para caber.
- Manter seções colapsáveis, foco e rolagem interna em telas com conteúdo longo. A interface externa deve permitir alcançar os controles sem alterar o aplicativo.

## 3. Exemplo de regra

Fragmento de `styles.rules`, baseado no padrão existente de largura e padding de formulário:

```json
{"formulario":{"width":"100%","maxWidth":520,"marginLeft":"auto","marginRight":"auto","paddingTop":28,"responsive":[{"minWidth":700,"style":{"paddingTop":54}}]}}
```

É exemplo de sintaxe, não uma regra que deva ser aplicada a todas as telas. Breakpoints e composição variam conforme o conteúdo e a referência visual.

## 4. Aceite

Para cada tela/estado, registre largura e altura, escala, visibilidade das regiões, overflow, rolagem, espaçamento, ações, estados e componentes. Comparações devem usar os mesmos dados e viewport. Mudanças compartilhadas requerem cobertura de todas as páginas dependentes. Não considerar a tela responsiva apenas porque o iframe consegue reduzir sua escala.

## Qualidade visual em diferentes formatos
Em larguras e alturas representativas, examine a tela em escala real e verifique equilíbrio entre regiões, agrupamento de textos e ações, largura de leitura, alinhamento, espaços vazios, enquadramento da imagem e acesso ao conteúdo. Uma ação não deve ficar afastada de seu contexto por um espaçador expansível sem justificativa visual. Reorganize apenas quando necessário, mantendo a hierarquia, os componentes e a identidade aprovados; não imponha uma única composição ou breakpoint a todas as telas. Teste conteúdo longo, alturas reduzidas, rolagem, acessibilidade e ausência de cortes.
## Composição de Boas-vindas

Na tela `welcome`, abaixo de 768 px a imagem precede o conteúdo na composição vertical. A partir de 768 px, a imagem fica à esquerda e o conteúdo à direita, com marca, título, descrição e ação agrupados e centralizados verticalmente. Preservar a identidade, o conteúdo e o destino de Continuar; permitir rolagem quando a altura disponível exigir.