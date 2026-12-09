> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Protocolo SUP-1042

**ID:** `ticket_detail`
**Área:** compartilhadas / suporte
**Rota funcional:** `/{perfil}/suporte/protocolo-sup-1042`

## 1. Finalidade e contexto
Acompanhe o atendimento de suporte.

## 2. Acesso e sinais de contexto
Sessão Cliente ou Advogado, com dados e opções do perfil em uso. Preservar o perfil ao navegar.

## 3. Composição visual e componentes

**H3-C/H3-A — perfil de origem:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Detalhe do chamado**.
- Título do card: Protocolo SUP-1042
- Texto de apoio: Acompanhe o atendimento de suporte.
- Campo `Assunto` — exemplo exibido: Dúvida sobre solicitação.
- Campo `Status` — exemplo exibido: Em atendimento.
- Campo `Mensagem` — exemplo exibido: Aguardando retorno da equipe..
- Ações em ordem: Voltar aos chamados, Falar com suporte.

## 4. Dados, campos e validações
| Campo | Valor ilustrativo | Tratamento |
|---|---|---|
| Assunto | Dúvida sobre solicitação | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |
| Status | Em atendimento | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |
| Mensagem | Aguardando retorno da equipe. | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Meus chamados](meus-chamados.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Voltar aos chamados | [Meus chamados](meus-chamados.md) | 0 |
| Falar com suporte | [Falar com o suporte](falar-com-o-suporte.md) | 0 |

## 7. Estados e variações
- Estado 0: Protocolo SUP-1042. Acompanhe o atendimento de suporte.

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Abrir chamado (etapa 6/6; estado 0)
- [cliente · Configurações](../../../05-jornadas/cliente/configuracoes.md): Abrir chamado (etapa 6/6; estado 0)

---
[Índice geral](../../../README.md)
