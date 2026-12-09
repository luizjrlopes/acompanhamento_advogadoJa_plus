> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Início — cliente
**Variações:** 5 · **Etapas:** 17
Cada sequência reproduz as etapas da aba; a seta de sequência não implica que exista um botão específico. Os links apontam para o MD único de cada tela.

## 01. Solicitar contato
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Cliente](../../04-telas/cliente/inicio/home-cliente.md) | `client_home` | 0 · Inicial |
| 2 | [Perfil público do profissional](../../04-telas/cliente/inicio/perfil-publico-do-profissional.md) | `professional_profile` | 0 · Perfil público do profissional · Não solicitado |
| 3 | [Confirme sua solicitação](../../04-telas/cliente/inicio/confirme-sua-solicitacao.md) | `contact_confirm` | 0 · Confirme sua solicitação |
| 4 | [Perfil público do profissional](../../04-telas/cliente/inicio/perfil-publico-do-profissional.md) | `professional_profile` | 1 · Perfil público do profissional · Pendente |
| 5 | [Detalhe da solicitação](../../04-telas/cliente/solicitacoes/detalhe-da-solicitacao.md) | `client_request_detail` | 0 · Detalhe da solicitação · Pendente |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 02. Contato aceito
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Cliente](../../04-telas/cliente/inicio/home-cliente.md) | `client_home` | 0 · Inicial |
| 2 | [Perfil público do profissional](../../04-telas/cliente/inicio/perfil-publico-do-profissional.md) | `professional_profile` | 2 · Perfil público do profissional · Aceita |
| 3 | [Aviso antes do WhatsApp](../../04-telas/cliente/contatos-liberados/aviso-antes-do-whatsapp.md) | `external_contact_notice` | 0 · Aviso antes do WhatsApp · Solicitação aceita · exemplo |
| 4 | [Retorno ao AdvogadoJá](../../04-telas/cliente/contatos-liberados/retorno-ao-advogadoja.md) | `external_return` | 0 · Retorno ao AdvogadoJá |
| 5 | [Detalhe da solicitação](../../04-telas/cliente/solicitacoes/detalhe-da-solicitacao.md) | `client_request_detail` | 1 · Detalhe da solicitação · Aceita |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 03. Contato recusado
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Cliente](../../04-telas/cliente/inicio/home-cliente.md) | `client_home` | 0 · Inicial |
| 2 | [Perfil público do profissional](../../04-telas/cliente/inicio/perfil-publico-do-profissional.md) | `professional_profile` | 3 · Perfil público do profissional · Recusada |
| 3 | [Detalhe da solicitação](../../04-telas/cliente/solicitacoes/detalhe-da-solicitacao.md) | `client_request_detail` | 2 · Detalhe da solicitação · Recusada |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 04. Com Plano Estudante
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Cliente](../../04-telas/cliente/inicio/home-cliente.md) | `client_home` | 4 · Plano ativo |
| 2 | [Home Estudante](../../04-telas/estudante/inicio/home-estudante.md) | `student_home` | 2 · Plano ativo |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 05. Sem profissionais no filtro
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Cliente](../../04-telas/cliente/inicio/home-cliente.md) | `client_home` | 0 · Inicial |
| 2 | [Nenhum profissional encontrado](../../04-telas/cliente/inicio/nenhum-profissional-encontrado.md) | `map_empty` | 0 · Nenhum profissional encontrado |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.
