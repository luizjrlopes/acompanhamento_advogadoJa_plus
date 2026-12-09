> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Retorno ao AdvogadoJá

**ID:** `external_return`
**Área:** cliente / contatos-liberados
**Rota funcional:** `/cliente/contatos-liberados/retorno-ao-advogadoja`

## 1. Finalidade e contexto
A abertura do canal externo é simulada. Você pode acompanhar ou encerrar a solicitação quando terminar. 

## 2. Acesso e sinais de contexto
Sessão Cliente. Registros, solicitações e contatos são limitados à própria conta; contato somente após aceite quando aplicável.

## 3. Composição visual e componentes

**H3-C — Cliente:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Contato externo**.
- Título do card: Retorno ao AdvogadoJá
- Texto de apoio: A abertura do canal externo é simulada. Você pode acompanhar ou encerrar a solicitação quando terminar. 
- Ações em ordem: Voltar à solicitação, Encerrar solicitação.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Confirmar contato](confirmar-contato.md) | 0 → 0, conforme origem → 0 |
| [Aviso antes do WhatsApp](aviso-antes-do-whatsapp.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Voltar à solicitação | [Detalhe da solicitação](../solicitacoes/detalhe-da-solicitacao.md) | 1 |
| Encerrar solicitação | [Encerrar solicitação](../solicitacoes/encerrar-solicitacao.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Detalhe da solicitação](../solicitacoes/detalhe-da-solicitacao.md) | 0 → 1 |
| [Encerrar solicitação](../solicitacoes/encerrar-solicitacao.md) | 0 → 0 |

## 7. Estados e variações
- Estado 0: Retorno ao AdvogadoJá. A abertura do canal externo é simulada. Você pode acompanhar ou encerrar a solicitação quando terminar. 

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
- [cliente · Contatos liberados](../../../05-jornadas/cliente/contatos-liberados.md): WhatsApp (etapa 4/4; estado 0); Ligação (etapa 4/4; estado 0)
- [cliente · Início](../../../05-jornadas/cliente/inicio.md): Contato aceito (etapa 4/5; estado 0)
- [cliente · Minhas solicitações](../../../05-jornadas/cliente/minhas-solicitacoes.md): Aceita · contato e encerramento (etapa 4/8; estado 0)

---
[Índice geral](../../../README.md)
