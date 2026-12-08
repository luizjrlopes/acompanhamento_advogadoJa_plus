# Autenticação e cadastro — auth
**Variações:** 7 · **Etapas:** 23
Cada sequência reproduz as etapas da aba; a seta de sequência não implica que exista um botão específico. Os links apontam para o MD único de cada tela.

## 01. Entrar como cliente
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Login](../../04-telas/auth/acesso/login.md) | `login` | 0 · Inicial |
| 2 | [Home Cliente](../../04-telas/cliente/inicio/home-cliente.md) | `client_home` | 0 · Inicial |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 02. Entrar como advogado · OAB validada
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Login](../../04-telas/auth/acesso/login.md) | `login` | 0 · Inicial |
| 2 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 0 · OAB validada · Online |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 03. Entrar como advogado · OAB pendente
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Login](../../04-telas/auth/acesso/login.md) | `login` | 0 · Inicial |
| 2 | [Home Advogado](../../04-telas/advogado/inicio/home-advogado.md) | `lawyer_home` | 2 · OAB pendente · Acesso restrito |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 04. Recuperar senha
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Login](../../04-telas/auth/acesso/login.md) | `login` | 0 · Inicial |
| 2 | [Recuperação de senha](../../04-telas/auth/acesso/recuperar-senha.md) | `password_recovery` | 0 · Inicial |
| 3 | [Redefinição de senha](../../04-telas/auth/acesso/redefinir-senha.md) | `password_reset` | 0 · Inicial |
| 4 | [Login](../../04-telas/auth/acesso/login.md) | `login` | 0 · Inicial |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 05. Criar conta
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Login](../../04-telas/auth/acesso/login.md) | `login` | 0 · Inicial |
| 2 | [Criar conta](../../04-telas/auth/cadastro/tipo-de-conta.md) | `account_type` | 0 · Inicial |
| 3 | [Dados pessoais](../../04-telas/auth/cadastro/dados-pessoais.md) | `identification` | 0 · Inicial |
| 4 | [Termos e privacidade](../../04-telas/auth/cadastro/termos-e-privacidade.md) | `consents` | 0 · Inicial |
| 5 | [Revisão do cadastro](../../04-telas/auth/cadastro/revisao-cadastro.md) | `registration_review` | 0 · Inicial |
| 6 | [Cadastro concluído](../../04-telas/auth/cadastro/cadastro-concluido.md) | `registration_complete` | 0 · Inicial |
| 7 | [Login](../../04-telas/auth/acesso/login.md) | `login` | 0 · Inicial |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 06. Ler termos durante cadastro
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Termos e privacidade](../../04-telas/auth/cadastro/termos-e-privacidade.md) | `consents` | 0 · Inicial |
| 2 | [Leitura de documentos legais](../../04-telas/auth/cadastro/leitura-documento-legal.md) | `registration_legal_document` | 0 · Termos de Uso |
| 3 | [Termos e privacidade](../../04-telas/auth/cadastro/termos-e-privacidade.md) | `consents` | 0 · Inicial |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.

## 07. Ler privacidade durante cadastro
Contexto: perfil e situação da variação escolhida.
| Etapa | Tela | ID | Estado / variação |
|---:|---|---|---|
| 1 | [Termos e privacidade](../../04-telas/auth/cadastro/termos-e-privacidade.md) | `consents` | 0 · Inicial |
| 2 | [Leitura de documentos legais](../../04-telas/auth/cadastro/leitura-documento-legal.md) | `registration_legal_document` | 1 · Política de Privacidade |
| 3 | [Termos e privacidade](../../04-telas/auth/cadastro/termos-e-privacidade.md) | `consents` | 0 · Inicial |

**Aceite da jornada:** percorrer a sequência na ordem, verificar o contexto de cada etapa e conferir as ações/retornos nos respectivos documentos. Não executar ações externas apenas ao abrir a tela.
