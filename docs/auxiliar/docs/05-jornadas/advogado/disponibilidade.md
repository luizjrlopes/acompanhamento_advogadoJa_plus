# Disponibilidade — advogado
**Variações:** 6 · **Etapas:** 19
Cada sequência reproduz as etapas da aba; a seta de sequência não implica que exista um botão específico. Os links apontam para o MD único de cada tela.

## 01. Online / Offline
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 0 · OAB validada · Online |
| 2 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |
| 3 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 1 · OAB validada · Offline |
| 4 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |
| 5 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 0 · OAB validada · Online |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 02. Tipos de busca
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |
| 2 | [Preferências salvas](../../04-telas/advogado/disponibilidade/preferencias-salvas.md) | `availability_ok` | 0 · Preferências salvas |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 03. Agenda semanal
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |
| 2 | [Agenda semanal](../../04-telas/advogado/disponibilidade/agenda-semanal.md) | `lawyer_agenda_semanal` | 0 · Agenda semanal |
| 3 | [Preferências salvas](../../04-telas/advogado/disponibilidade/preferencias-salvas.md) | `availability_ok` | 0 · Preferências salvas |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 04. Raio de atendimento
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |
| 2 | [Atendimento presencial](../../04-telas/advogado/disponibilidade/atendimento-presencial.md) | `radius` | 0 · Atendimento presencial |
| 3 | [Preferências salvas](../../04-telas/advogado/disponibilidade/preferencias-salvas.md) | `availability_ok` | 0 · Preferências salvas |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 05. Preferências de atendimento
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |
| 2 | [Preferências de atendimento](../../04-telas/advogado/disponibilidade/preferencias-de-atendimento.md) | `lawyer_preferencias_de_atendimento` | 0 · Preferências de atendimento |
| 3 | [Preferências salvas](../../04-telas/advogado/disponibilidade/preferencias-salvas.md) | `availability_ok` | 0 · Preferências salvas |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 06. Sem OAB validada
Contexto específico: `{"oab": "pending", "online": false}`
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 2 · OAB pendente · Acesso restrito |
| 2 | [Disponibilidade](../../04-telas/advogado/disponibilidade/disponibilidade.md) | `lawyer_disponibilidade` | 0 · Disponibilidade |
| 3 | [Validação da OAB](../../04-telas/advogado/validacao-oab/validacao-da-oab.md) | `lawyer_validacao_da_oab` | 0 · Validação da OAB |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.
