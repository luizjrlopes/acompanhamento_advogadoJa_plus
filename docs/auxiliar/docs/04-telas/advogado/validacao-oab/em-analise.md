# Em análise

**ID:** `oab_review`
**Área:** advogado / validacao-oab
**Rota funcional:** `/advogado/validacao-oab/em-analise`

## 1. Finalidade e contexto
Dados enviados para verificação. O recebimento e o aceite de solicitações permanecem bloqueados até a validação.

## 2. Acesso e sinais de contexto
Sessão Advogado; acessível enquanto OAB ausente, pendente ou em correção; validação concluída atualiza o contexto.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Validação da OAB**.
- Título do card: Em análise
- Texto de apoio: Dados enviados para verificação. O recebimento e o aceite de solicitações permanecem bloqueados até a validação.
- Ações em ordem: Simular validação, Simular correção necessária, Voltar ao início.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Validação da OAB](validacao-da-oab.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Simular validação | [OAB validada](oab-validada.md) | 0 |
| Simular correção necessária | [Correção necessária](correcao-necessaria.md) | 0 |
| Voltar ao início | [Home Advogado](../inicio/home-advogado.md) | 2 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Correção necessária](correcao-necessaria.md) | 0 → 0 |
| [OAB validada](oab-validada.md) | 0 → 0 |

## 7. Estados e variações
- Estado 0: Em análise. Dados enviados para verificação. O recebimento e o aceite de solicitações permanecem bloqueados até a validação.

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Validação da OAB (etapa 3/3; estado 0)
- [advogado · Início](../../../05-jornadas/advogado/inicio.md): OAB pendente (etapa 3/3; estado 0)
- [advogado · Meu perfil](../../../05-jornadas/advogado/meu-perfil.md): Dados da OAB (etapa 4/4; estado 0)
- [advogado · Validar OAB](../../../05-jornadas/advogado/validar-oab.md): Enviar e validar (etapa 3/5; estado 0); Correção necessária (etapa 3/6; estado 0); Correção necessária (etapa 6/6; estado 0); Consultar pela configuração (etapa 3/3; estado 0)

---
[Índice geral](../../../README.md)
