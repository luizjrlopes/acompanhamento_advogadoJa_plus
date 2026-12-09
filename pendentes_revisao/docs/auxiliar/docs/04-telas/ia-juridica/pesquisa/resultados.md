> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Resultados da pesquisa

**ID:** `ia_results`
**Área:** ia-juridica / pesquisa
**Rota funcional:** `/advogado/ia-juridica/pesquisa/resultados`

## 1. Finalidade e contexto
STJ · ITBI e restituição. A amostra local de 358 acórdãos da Corte Especial não contém ITBI; as duas referências abaixo são exemplos separados, não pesquisa em tempo real.

## 2. Acesso e sinais de contexto
Sessão Advogado com plano ativo que inclui IA. Saldo esgotado impede novas pesquisas, sem bloquear histórico e salvos. Não foi definida exigência adicional de OAB validada.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **IA Jurídica**.
- Título do card: Resultados da pesquisa
- Texto de apoio: STJ · ITBI e restituição. A amostra local de 358 acórdãos da Corte Especial não contém ITBI; as duas referências abaixo são exemplos separados, não pesquisa em tempo real.
- Ações em ordem: EREsp 1.493.162/DF · Ler julgado, REsp 1.937.821/SP · Tema 1113, Refinar pesquisa, Histórico.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Histórico de pesquisas](../biblioteca/historico.md) | 0 → 0, conforme origem → 0 |
| [O que você quer descobrir?](nova-pesquisa.md) | 0 → 0, conforme origem → 0 |
| [Leitura do julgado](leitura-julgado.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| EREsp 1.493.162/DF · Ler julgado | [Leitura do julgado](leitura-julgado.md) | 0 |
| REsp 1.937.821/SP · Tema 1113 | [Leitura do julgado](leitura-julgado.md) | 0 |
| Refinar pesquisa | [O que você quer descobrir?](nova-pesquisa.md) | 0 |
| Histórico | [Histórico de pesquisas](../biblioteca/historico.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [O que você quer descobrir?](nova-pesquisa.md) | 0 → 0 |
| [Leitura do julgado](leitura-julgado.md) | 0 → 0 |

## 7. Estados e variações
- Estado 0: Resultados da pesquisa. STJ · ITBI e restituição. A amostra local de 358 acórdãos da Corte Especial não contém ITBI; as duas referências abaixo são exemplos separados, não pesquisa em tempo real.

## 8. Feedback e comportamento responsivo
Aplicar o padrão de estados transitórios do documento de componentes. Não apresentar sucesso antes da confirmação da ação. Em erro, preservar os dados editados quando seguro; em restrição, manter explicação e retorno. A área principal deve rolar sem encobrir ações; em mobile, manter os controles em largura adequada.

## 9. Critérios de aceite
- [ ] Título, header e menu respeitam o contexto e a composição descrita.
- [ ] Ordem dos elementos, labels, campos e estados correspondem às variações documentadas.
- [ ] Ações de saída abrem a tela correta com o estado e entidade selecionados.
- [ ] Cancelar/voltar preserva o contexto sem registrar sucesso indevido.
- [ ] Restrições de perfil e assinatura respeitam as regras de acesso.
- [ ] Campos e elementos interativos têm rótulo acessível e feedback claro.
- [ ] Nenhuma referência de teste é apresentada como ementa ou resultado recuperado da base; o caso ITBI distingue base e referências.

## 10. Jornadas relacionadas
- [advogado · IA Jurídica](../../../05-jornadas/advogado/ia-juridica.md): Pesquisa e leitura (etapa 2/4; estado 0); Refinar pesquisa (etapa 2/4; estado 0); Histórico (etapa 3/3; estado 0)

---
[Índice geral](../../../README.md)
