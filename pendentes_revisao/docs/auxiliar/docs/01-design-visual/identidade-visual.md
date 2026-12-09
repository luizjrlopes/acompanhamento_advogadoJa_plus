> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Identidade visual e layout

## Paleta e hierarquia

| Papel | Valor |
|---|---|
| Azul institucional / ações principais | `#10233f` |
| Menu lateral | `#394675` |
| Dourado de destaque | `#b88932` |
| Dourado claro da marca | `#d9b65b` |
| Fundo geral | `#eef2f6` |
| Superfície | `#ffffff` |
| Borda | `#dbe3ee` |
| Texto principal | `#172033` |
| Texto secundário | `#667085` |

Fontes das telas: Plus Jakarta Sans / Inter / Segoe UI / Arial, conforme contexto. O catálogo também utiliza Arial em telas complementares. Não incorporar arquivos de fontes neste pacote. Ícones de menu e marca são os do catálogo. A cor não substitui texto de estado.

## Layout Base (`base`)

Estrutura vertical: região header → região title → conteúdo main rolável → footer quando necessário → overlay sobre as demais regiões. Fundo #eef2f6, largura/altura 100%, minWidth/minHeight 0. Conteúdo padrão: padding superior 20, laterais 18, inferior 24; `fullBleed` elimina padding quando a composição, como o mapa, exige borda a borda. Evitar scroll horizontal e sobreposições invisíveis. Header e title não devem ser reimplementados por cada tela.

## Responsividade e acessibilidade

O catálogo visual usa viewport de 390 × 820; testar também larguras estreitas e desktop. Colunas de formulário e cards adaptam-se à largura, textos longos quebram, listas rolam verticalmente. Áreas clicáveis com nome acessível, foco visível, contraste, labels vinculados aos campos, estado de erro legível e retorno de foco ao fechar modal. Imagens decorativas não devem disputar foco. Não usar dados demonstrativos como identidade real.

## Componentes

- [Header](../02-componentes/header.md)
- [Title Header](../02-componentes/title-header.md)
- [Menu](../02-componentes/menu-drawer.md)
- [Formulários, cards e estados](../02-componentes/padroes-de-interacao.md)
