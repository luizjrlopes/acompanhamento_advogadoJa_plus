# Escritório — advogado
**Variações:** 11 · **Etapas:** 41
Cada sequência reproduz as etapas da aba; a seta de sequência não implica que exista um botão específico. Os links apontam para o MD único de cada tela.

## 01. Criar escritório
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Configurações](../../04-telas/advogado/configuracoes/configuracoes.md) | `lawyer_configuracoes` | 0 · Configurações |
| 2 | [Vínculo com escritório](../../04-telas/escritorio/vinculo/vinculo-com-escritorio.md) | `office_link` | 0 · Vínculo com escritório |
| 3 | [Dados do escritório (opcional)](../../04-telas/escritorio/vinculo/criar-escritorio.md) | `office_create` | 1 · Área profissional · Criar escritório |
| 4 | [Escritório criado](../../04-telas/escritorio/vinculo/escritorio-criado.md) | `office_created` | 0 · Escritório criado |
| 5 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 02. Aceitar convite
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Configurações](../../04-telas/advogado/configuracoes/configuracoes.md) | `lawyer_configuracoes` | 0 · Configurações |
| 2 | [Vínculo com escritório](../../04-telas/escritorio/vinculo/vinculo-com-escritorio.md) | `office_link` | 0 · Vínculo com escritório |
| 3 | [Convite de escritório](../../04-telas/escritorio/vinculo/convite-de-escritorio.md) | `office_invitation` | 0 · Convite de escritório |
| 4 | [Escritório criado](../../04-telas/escritorio/vinculo/escritorio-criado.md) | `office_created` | 0 · Escritório criado |
| 5 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 03. Recusar convite
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Configurações](../../04-telas/advogado/configuracoes/configuracoes.md) | `lawyer_configuracoes` | 0 · Configurações |
| 2 | [Vínculo com escritório](../../04-telas/escritorio/vinculo/vinculo-com-escritorio.md) | `office_link` | 0 · Vínculo com escritório |
| 3 | [Convite de escritório](../../04-telas/escritorio/vinculo/convite-de-escritorio.md) | `office_invitation` | 0 · Convite de escritório |
| 4 | [Convite recusado](../../04-telas/escritorio/vinculo/convite-recusado.md) | `office_rejected` | 0 · Convite recusado |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 04. Convite pendente
Contexto específico: `{"officeLink": "pending"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Configurações](../../04-telas/advogado/configuracoes/configuracoes.md) | `lawyer_configuracoes` | 0 · Configurações |
| 2 | [Vínculo com escritório](../../04-telas/escritorio/vinculo/vinculo-com-escritorio.md) | `office_link` | 0 · Vínculo com escritório |
| 3 | [Convite de escritório](../../04-telas/escritorio/vinculo/convite-de-escritorio.md) | `office_invitation` | 0 · Convite de escritório |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 05. Vínculo suspenso
Contexto específico: `{"officeLink": "suspended"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Configurações](../../04-telas/advogado/configuracoes/configuracoes.md) | `lawyer_configuracoes` | 0 · Configurações |
| 2 | [Vínculo com escritório](../../04-telas/escritorio/vinculo/vinculo-com-escritorio.md) | `office_link` | 0 · Vínculo com escritório |
| 3 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 3 · Vínculo suspenso |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 06. Início Escritório
Contexto específico: `{"officeLink": "active"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |
| 2 | [Visão da equipe](../../04-telas/escritorio/equipe/visao-da-equipe.md) | `office_overview_team` | 0 · Equipe jurídica |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 07. Equipe jurídica · vazia
Contexto específico: `{"officeLink": "active"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |
| 2 | [Equipe jurídica](../../04-telas/escritorio/equipe/equipe-juridica.md) | `office_equipe_juridica` | 0 · Equipe jurídica |
| 3 | [Adicionar advogado](../../04-telas/escritorio/equipe/adicionar-advogado.md) | `office_adicionar_advogado` | 0 · Adicionar advogado |
| 4 | [Convite enviado](../../04-telas/escritorio/convites/convite-enviado.md) | `office_invited` | 0 · Convite enviado |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 08. Equipe jurídica · integrantes
Contexto específico: `{"officeLink": "active"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |
| 2 | [Integrantes](../../04-telas/escritorio/equipe/integrantes.md) | `office_team_full` | 0 · Integrantes |
| 3 | [Dados do integrante](../../04-telas/escritorio/equipe/dados-do-integrante.md) | `office_member` | 0 · Dados do integrante |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 09. Convites
Contexto específico: `{"officeLink": "active"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |
| 2 | [Convites](../../04-telas/escritorio/convites/convites.md) | `office_invites` | 0 · Convites |
| 3 | [Adicionar advogado](../../04-telas/escritorio/equipe/adicionar-advogado.md) | `office_adicionar_advogado` | 0 · Adicionar advogado |
| 4 | [Convite enviado](../../04-telas/escritorio/convites/convite-enviado.md) | `office_invited` | 0 · Convite enviado |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 10. Distribuição interna
Contexto específico: `{"officeLink": "active"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |
| 2 | [Visão da distribuição](../../04-telas/escritorio/distribuicao/visao-da-distribuicao.md) | `office_overview_distribution` | 0 · Distribuição interna |
| 3 | [Distribuição interna](../../04-telas/escritorio/distribuicao/distribuicao-interna.md) | `office_distribuicao_interna` | 0 · Distribuição interna |
| 4 | [Regra salva](../../04-telas/escritorio/distribuicao/regra-salva.md) | `distribution_saved` | 0 · Regra salva |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 11. Dados do escritório
Contexto específico: `{"officeLink": "active"}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Escritório](../../04-telas/escritorio/inicio/home-escritorio.md) | `office_home` | 2 · Vínculo ativo |
| 2 | [Dados do escritório](../../04-telas/escritorio/dados/dados-do-escritorio.md) | `office_data` | 0 · Dados do escritório |
| 3 | [Editar dados](../../04-telas/escritorio/dados/editar-dados.md) | `office_edit` | 0 · Editar dados |
| 4 | [Dados salvos](../../04-telas/escritorio/dados/dados-salvos.md) | `office_saved` | 0 · Dados salvos |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.
