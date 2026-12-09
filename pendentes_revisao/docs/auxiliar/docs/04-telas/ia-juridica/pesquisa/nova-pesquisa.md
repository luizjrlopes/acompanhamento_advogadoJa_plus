> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# O que você quer descobrir?

**ID:** `ia_home`
**Área:** ia-juridica / pesquisa
**Rota funcional:** `/advogado/ia-juridica`

## 1. Finalidade e contexto
Descreva uma dúvida jurídica. Não inclua informações sigilosas. A busca de demonstração utiliza referências pré-carregadas.

## 2. Acesso e sinais de contexto
Sessão Advogado com plano ativo que inclui IA. Saldo esgotado impede novas pesquisas, sem bloquear histórico e salvos. Não foi definida exigência adicional de OAB validada.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **IA Jurídica**.
- Título do card: O que você quer descobrir?
- Texto de apoio: Descreva uma dúvida jurídica. Não inclua informações sigilosas. A busca de demonstração utiliza referências pré-carregadas.
- Campo `Sua dúvida jurídica` — exemplo exibido: STJ jurisprudência ITBI restituição.
- Ações em ordem: Pesquisar jurisprudências, Histórico, Julgados salvos, Créditos.

## 4. Dados, campos e validações
| Campo | Valor ilustrativo | Tratamento |
|---|---|---|
| Sua dúvida jurídica | STJ jurisprudência ITBI restituição | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Meus créditos](../consumo/meus-creditos.md) | conforme origem → 0 |
| [Nenhum resultado na base](sem-resultados.md) | conforme origem → 0 |
| [Histórico de pesquisas](../biblioteca/historico.md) | conforme origem → 0 |
| [Resultados da pesquisa](resultados.md) | 0 → 0, conforme origem → 0 |
| [Julgados salvos](../biblioteca/julgados-salvos.md) | conforme origem → 0 |
| [Planos e benefícios](../../compartilhadas/planos/planos-e-beneficios.md) | 98 → 0 |
| [Home Estudante](../../estudante/inicio/home-estudante.md) | 2 → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Pesquisar jurisprudências | [Resultados da pesquisa](resultados.md) | 0 |
| Histórico | [Histórico de pesquisas](../biblioteca/historico.md) | 0 |
| Julgados salvos | [Julgados salvos](../biblioteca/julgados-salvos.md) | 0 |
| Créditos | [Meus créditos](../consumo/meus-creditos.md) | 0 |
| Pesquisa sem correspondência | [Nenhum resultado na base](sem-resultados.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Meus créditos](../consumo/meus-creditos.md) | 0 → 0 |
| [Nenhum resultado na base](sem-resultados.md) | 0 → 0 |
| [Histórico de pesquisas](../biblioteca/historico.md) | 0 → 0 |
| [Resultados da pesquisa](resultados.md) | 0 → 0 |
| [Julgados salvos](../biblioteca/julgados-salvos.md) | 0 → 0 |

## 7. Estados e variações
- Estado 0: O que você quer descobrir?. Descreva uma dúvida jurídica. Não inclua informações sigilosas. A busca de demonstração utiliza referências pré-carregadas.

## 8. Feedback e comportamento responsivo
Aplicar o padrão de estados transitórios do documento de componentes. Não apresentar sucesso antes da confirmação da ação. Em erro, preservar os dados editados quando seguro; em restrição, manter explicação e retorno. A área principal deve rolar sem encobrir ações; em mobile, manter os controles em largura adequada.

## 9. Critérios de aceite
- [ ] Título, header e menu respeitam o contexto e a composição descrita.
- [ ] Ordem dos elementos, labels, campos e estados correspondem às variações documentadas.
- [ ] Ações de saída abrem a tela correta com o estado e entidade selecionados.
- [ ] Cancelar/voltar preserva o contexto sem registrar sucesso indevido.
- [ ] Restrições de perfil e assinatura respeitam as regras de acesso.
- [ ] Campos e elementos interativos têm rótulo acessível e feedback claro.

## 10. Jornadas relacionadas
- [advogado · IA Jurídica](../../../05-jornadas/advogado/ia-juridica.md): Pesquisa e leitura (etapa 1/4; estado 0); Refinar pesquisa (etapa 1/4; estado 0); Refinar pesquisa (etapa 3/4; estado 0); Histórico (etapa 1/3; estado 0); Julgados salvos (etapa 1/3; estado 0); Créditos e limite (etapa 1/4; estado 0); Contratar acesso (etapa 5/5; estado 0)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): Menu com áreas ativas (etapa 4/4; estado 0)
- [advogado · Planos](../../../05-jornadas/advogado/planos.md): IA · ativação (etapa 5/5; estado 0)

---
[Índice geral](../../../README.md)
