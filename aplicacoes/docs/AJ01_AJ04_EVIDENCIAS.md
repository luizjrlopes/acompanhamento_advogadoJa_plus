# Incremento AJ-01 a AJ-04

Registro de acompanhamento do pacote local `Projeto16_Aplicacoes_AJ01_AJ04_Incremento.zip`. Este registro não comprova que o código desse pacote foi sincronizado com o GitHub.

Base do pacote: Projeto16_Aplicacoes_AJ01_Navegacao.zip. Referência: questionário do projeto_16.zip, Q001–019 e Q091. O incremento não encerra os quatro itens.

| Item | Código acrescentado no pacote | Pendências |
|---|---|---|
| AJ-01 | Rota de confirmação registrada, proteção de segmentos e atualização do inventário de rotas | Contratos comerciais completos, menus e governança principal |
| AJ-02 | Validação CPF, idade mínima 18, identidade única, remoção de username, campos opcionais, aceites versionados separados, foto privada, cadastro MongoDB e Mock, retorno à revisão | ViaCEP, biblioteca de telefone, revisão visual, inicialização de índices existentes, validação integral de fluxo, publicação de documentos oficiais |
| AJ-03 | Confirmação com token, reenvio autenticado, 60 s e 5/h, recuperação e reset, revogação de sessões, relay HTTP configurável | Homologação do relay, MongoDB, entrega real e concorrência integrada; recuperação precisa de proteção adicional contra abuso/enumeração |
| AJ-04 | Guard antes de montagem dos segmentos, alternância entre perfis já existentes, logout atual/todos, proteção de atualização de sessão | Habilitação e onboarding de perfil adicional, acesso estudante condicionado a assinatura e revisão de autorização de todos os endpoints |

## Contratos de identidade adicionados/alterados no pacote
- GET /v1/legal (público): `{terms:{version,text},privacy:{version,text}}`. Mock apresenta documentos fictícios identificados; backend exige conteúdo oficial configurado para aceitar cadastro.
- POST /v1/register (público): `{data,password,photo}`; foto opcional data URI JPEG/PNG; retornos `{confirmationQueued:boolean}`, 400/409/503. Conta criada sem confirmação; falha do relay após criação não equivale a cadastro inexistente.
- POST /v1/resend: `{email,password}`; credenciais válidas, 60s e 5/h, 401/429/503.
- POST /v1/confirm: `{token}`; confirmação única dentro de 24 h, 400 em link inválido.
- POST /v1/recover: `{email}`; token de recuperação distinto, 60 min, 429/503 possíveis.
- POST /v1/reset: `{token,password}`; invalida sessões, token único, 400 inválido.
- POST /v1/logout-all: sessão obrigatória, revoga sessões da identidade; sem alterar outras contas.

## Decisões técnicas provisórias
Foto limitada a 1 MB e armazenada no registro privado; assinatura do arquivo é verificada, não substitui decodificação segura ou homologação de armazenamento. Limite de 72 bytes por bcrypt; revisar política se necessário. Relay HTTPS recebe JSON com email, purpose e link e credencial Bearer; é um contrato proposto, não serviço instalado. Mock usa documentos mock-1. Validação de telefone é sintática, não biblioteca homologada. Tokens de confirmação no Mock são sintéticos e operador recebe link após aprovação. Backend guarda hash do token. Conta real não deve ser usada antes da homologação. Guard de área não é autorização de recurso no servidor. Sessões Mock continuam voláteis após reinício. Sem nova dependência.

## Evidências históricas do pacote
- node --test mock/test/*.cjs: 11 aprovados.
- node --experimental-strip-types --test test/navigation.test.mjs: 4 aprovados.
- TypeScript --noEmit --incremental false com dependências do ZIP projeto_16: zero erros.
- node --check nos fontes JS/CJS das duas APIs: passou.
- Sem build, execução HTTP, MongoDB, teste de navegador, comparação visual ou homologação de provedores.

## Estado
Pacote local: 215 arquivos, 38 rotas. AJ-01 a AJ-04 permanecem abertos. Sincronização integral do código com o repositório e conciliação da governança ainda pendentes. Os testes acima são registros do pacote, não resultados de CI deste commit.
