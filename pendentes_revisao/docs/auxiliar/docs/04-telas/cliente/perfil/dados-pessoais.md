> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Dados pessoais

**ID:** `profile_edit`
**Área:** cliente / perfil
**Rota funcional:** `/cliente/perfil/dados-pessoais`

## 1. Finalidade e contexto
Atualize os dados da sua conta. Os valores são exemplos locais.

## 2. Acesso e sinais de contexto
Sessão Cliente. Registros, solicitações e contatos são limitados à própria conta; contato somente após aceite quando aplicável.

## 3. Composição visual e componentes

**H3-C — Cliente:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Editar dados**.
- Título do card: Dados pessoais
- Texto de apoio: Atualize os dados da sua conta. Os valores são exemplos locais.
- Campo `Nome completo` — exemplo exibido: Cliente Exemplo.
- Campo `E-mail` — exemplo exibido: cliente@example.com.
- Campo `Telefone` — exemplo exibido: (11) 90000-0000.
- Ações em ordem: Salvar alterações, Cancelar.

## 4. Dados, campos e validações
| Campo | Valor ilustrativo | Tratamento |
|---|---|---|
| Nome completo | Cliente Exemplo | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |
| E-mail | cliente@example.com | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |
| Telefone | (11) 90000-0000 | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Meu perfil](meu-perfil.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Salvar alterações | [Alterações salvas](alteracoes-salvas.md) | 0 |
| Cancelar | [Meu perfil](meu-perfil.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Alterações salvas](alteracoes-salvas.md) | 0 → 0 |

## 7. Estados e variações
- Estado 0: Dados pessoais. Atualize os dados da sua conta. Os valores são exemplos locais.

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
- [cliente · Meu perfil](../../../05-jornadas/cliente/meu-perfil.md): Editar dados (etapa 2/4; estado 0)

---
[Índice geral](../../../README.md)
