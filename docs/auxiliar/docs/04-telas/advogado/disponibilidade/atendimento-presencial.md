# Atendimento presencial

**ID:** `radius`
**Área:** advogado / disponibilidade
**Rota funcional:** `/advogado/disponibilidade/atendimento-presencial`

## 1. Finalidade e contexto
Defina o alcance geográfico para atendimento presencial.

## 2. Acesso e sinais de contexto
Sessão Advogado. A validação OAB controla atuação individual e Online/Offline; não bloquear a edição de dados cadastrais por falta de OAB.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Raio de atendimento**.
- Título do card: Atendimento presencial
- Texto de apoio: Defina o alcance geográfico para atendimento presencial.
- Campo `Cidade` — exemplo exibido: São Paulo.
- Campo `Raio (km)` — exemplo exibido: 20.
- Ações em ordem: Salvar raio, Voltar.

## 4. Dados, campos e validações
| Campo | Valor ilustrativo | Tratamento |
|---|---|---|
| Cidade | São Paulo | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |
| Raio (km) | 20 | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Disponibilidade](disponibilidade.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Salvar raio | [Preferências salvas](preferencias-salvas.md) | 0 |
| Voltar | [Disponibilidade](disponibilidade.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Preferências salvas](preferencias-salvas.md) | 0 → 0 |

## 7. Estados e variações
- Estado 0: Atendimento presencial. Defina o alcance geográfico para atendimento presencial.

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
- [advogado · Disponibilidade](../../../05-jornadas/advogado/disponibilidade.md): Raio de atendimento (etapa 2/3; estado 0)

---
[Índice geral](../../../README.md)
