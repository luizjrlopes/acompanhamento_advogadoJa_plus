> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Início — advogado
**Variações:** 7 · **Etapas:** 25
Cada sequência reproduz as etapas da aba; a seta de sequência não implica que exista um botão específico. Os links apontam para o MD único de cada tela.

## 01. OAB validada · Online
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 0 · OAB validada · Online |
| 2 | [Análise da solicitação](../../04-telas/advogado/atendimentos/analise-da-solicitacao.md) | `lawyer_analise_da_solicitacao` | 0 · Análise da solicitação |
| 3 | [Aceitar contato](../../04-telas/advogado/atendimentos/aceitar-contato.md) | `lawyer_aceitar_contato` | 0 · Aceitar contato |
| 4 | [Contato aceito](../../04-telas/advogado/atendimentos/contato-aceito.md) | `accepted` | 0 · Contato aceito |
| 5 | [Contato liberado](../../04-telas/advogado/atendimentos/contato-liberado.md) | `lawyer_contato_liberado` | 0 · Contato liberado |
| 6 | [Atendimentos](../../04-telas/advogado/atendimentos/atendimentos.md) | `lawyer_atendimentos` | 0 · Atendimentos |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 02. Recusar solicitação
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 0 · OAB validada · Online |
| 2 | [Análise da solicitação](../../04-telas/advogado/atendimentos/analise-da-solicitacao.md) | `lawyer_analise_da_solicitacao` | 0 · Análise da solicitação |
| 3 | [Recusar solicitação](../../04-telas/advogado/atendimentos/recusar-solicitacao.md) | `lawyer_recusar_solicitacao` | 0 · Recusar solicitação |
| 4 | [Recusa registrada](../../04-telas/advogado/atendimentos/recusa-registrada.md) | `refused` | 0 · Recusa registrada |
| 5 | [Recusadas](../../04-telas/advogado/atendimentos/recusadas.md) | `requests_refused` | 0 · Recusadas |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 03. OAB validada · Offline
Contexto específico: `{"online": false}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 1 · OAB validada · Offline |
| 2 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |
| 3 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 0 · OAB validada · Online |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 04. OAB pendente
Contexto específico: `{"oab": "pending", "online": false}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 2 · OAB pendente · Acesso restrito |
| 2 | [Validação da OAB](../../04-telas/advogado/validacao-oab/validacao-da-oab.md) | `lawyer_validacao_da_oab` | 0 · Validação da OAB |
| 3 | [Em análise](../../04-telas/advogado/validacao-oab/em-analise.md) | `oab_review` | 0 · Em análise |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 05. Sem notificações
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 3 · Sem notificações não lidas |
| 2 | [Notificações](../../04-telas/compartilhadas/conta/notificacoes.md) | `notifications` | 1 · Notificações · Nenhuma notificação |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 06. Sem solicitações
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Nenhuma nova solicitação](../../04-telas/advogado/inicio/sem-solicitacoes.md) | `home_empty` | 0 · Nenhuma nova solicitação |
| 2 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 07. Menu com áreas ativas
Contexto específico: `{"officeLink": "active", "studentPlan": "active", "aiPlan": "active"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 0 · OAB validada · Online |
| 2 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |
| 3 | [Home Estudante](../../04-telas/estudante/inicio/home-estudante.md) | `student_home` | 2 · Plano ativo |
| 4 | [O que você quer descobrir?](../../04-telas/ia-juridica/pesquisa/nova-pesquisa.md) | `ia_home` | 0 · O que você quer descobrir? |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.
