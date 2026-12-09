# Mock Control Center — expansão local

A Central → Aplicações → Mock abre o painel. Use o Front original Next.js na mesma origem. A aplicação só deve receber dados fictícios. Não há pagamento, e-mail, consulta de OAB, mapa externo ou push real.

## Exercitar

1. Em Usuários, entrar como `cliente@example.test` (código `demo1234`).
2. Em Stripe simulado, selecionar a conta e Cliente Plus → Criar checkout → Aprovar. Em Assinaturas, verificar a assinatura; em Monitor de APIs, executar `GET /api/assinaturas` para conferir `entitlements`. O endpoint legado `GET /api/cliente/area` passa a retornar `plano: 2` e os benefícios, mas o Front ainda não tem telas de contratação/consumo de todos os benefícios.
3. Estornar, cancelar ou avançar 31 dias para testar perda de acesso. Avançar tempo também expira a sessão, entre de novo.
4. Enviar solicitação pelo Front; o painel permite aceitar/recusar. A API do advogado verifica o vínculo fictício do profissional. Os 12 profissionais antigos foram associados a quatro contas de advogado de teste somente para exercitar a jornada.
5. Em Google Maps simulado, configure localização/negação e visualize busca, zoom, arraste e marcadores. Cenário Aracaju tem profissionais; João Pessoa pode retornar vazio. A visualização no Front existente continua sendo a original, não substituída pelo SVG do painel.
6. Plano Estudante pago → pendente de validação acadêmica → aprovação → curso disponível. O acesso é verificado a cada operação. Em OAB, simule aprovação, pendência ou recusa de registro; não consulta órgão real.
7. Experimente agenda, convites, distribuição de solicitações, resposta a chamados, notificação e caixa de e-mails. Configure falhas por método e rota em Cenários de API. Use Monitor para executar uma chamada da sessão atual com JSON e ver a resposta.

## Contratos de laboratório (não aprovados para produção)

| Método e rota | Corpo / resultado |
|---|---|
| GET `/api/planos/catalogo` | Catálogo filtrado pelo perfil |
| POST `/api/pagamentos/checkout` | `planId`, `renewalId?` → pagamento pendente |
| GET `/api/pagamentos` | Pagamentos do usuário |
| GET `/api/assinaturas` | `subscriptions`, `entitlements` |
| POST `/api/assinaturas/cancelar` | `id` da assinatura |
| POST `/api/mapas/localizacao` | `locationId`, `permission` (`granted`, `denied`, `unavailable`) |
| POST `/api/mapas/busca` | `radiusKm` → localização, profissionais, distância em linha reta |
| GET `/api/notificacoes` | Notificações novas do domínio (o endpoint legado inclui também suas próprias notificações) |
| POST `/api/notificacoes/ler` | `id` da notificação |
| POST `/api/oab/validar` | Solicita validação fictícia do advogado |
| POST `/api/estudante/validar` | Solicita validação acadêmica |
| GET `/api/estudante/cursos` | Catálogo fictício |
| POST `/api/estudante/acessar` | `courseId`, exige benefício ativo |
| POST `/api/estudante/progresso` | `courseId`, `moduleId` |
| GET `/api/advogado/solicitacoes` | Solicitações vinculadas |
| POST `/api/advogado/solicitacoes/decidir` | `id`, `decision` (`accepted`, `declined`) |
| GET / POST `/api/advogado/agenda` | Lista / adiciona `day` (0–6), `start`, `end` |
| GET `/api/escritorio` | Escritórios e convites do advogado |
| POST `/api/escritorio/convidar` | `officeId`, `number`, `uf`, `email` fictício → ingresso automático quando elegível, prazo de 72h |
| POST `/api/escritorio/convite` | `id`, `decision`: cancel ou resend (sem aceite manual) |

Rotas legadas de autenticação, recuperação e Cliente mantidas. Todas as novas rotas acima exigem sessão fictícia; ações do painel são comandos locais de teste, não endpoints de administração de produção. A distribuição exige que os profissionais pertençam ao escritório. Assinaturas de planos diferentes podem coexistir neste laboratório; regras de exclusividade, upgrades, prorrata, renovação automática, limites quantitativos, documentos/IA e políticas reais ainda não estão definidos. Cancelamento e estorno aplicam revogação imediata de teste, e somente o estorno do último pagamento modifica a vigência. A aprovação acadêmica libera a vigência de teste; não há validação documental real. Estados não cobertos respondem `NOT_IMPLEMENTED`, não sucesso falso.

## Dados e compatibilidade

17 ofertas fictícias derivadas dos nomes existentes no estado `plans` (ofertas comuns deduplicadas), 23 novas coleções, além das quatro seeds legadas. Coleções novas correspondem a entidades do banco conceitual quando aplicável; pagamentos, eventos de integração, cenários e geodados são extensões locais. Migração aditiva da chave V1 preserva o runtime existente. O reset restaura seeds e remove sessão. Use exportação antes de reset. Não há importação de runtime nesta versão. O relógio é um deslocamento simulado persistido. Web Locks serializa mutações entre abas compatíveis; o fallback é fila por instância. Não há garantia de concorrência distribuída.

## Verificação

`node aplicacoes/mock/teste.mjs`

`node aplicacoes/mock/teste-dominios.mjs`

O build Next copia os arquivos necessários para `_mock/` por `front/scripts/prepare-central.cjs`. Para teste do painel sem build, sirva o diretório pai de `projeto_14` via servidor estático local e abra `/projeto_14/aplicacoes/mock/`. O Front real exige a compilação normal do catálogo. Não inclua dependências ou builds gerados no ZIP de fontes.

## Revisão V1

`GET /api/contexto/conta` traz perfis, primeiro perfil, OAB, vínculo e benefícios. `POST /api/contexto/perfis` habilita perfil; `/api/contexto/onboarding` conclui o perfil indicado. `POST /api/usuarios/reenviar-confirmacao` (email/password) e `/api/usuarios/confirmar-email` (token), caixa de saída fictícia, cooldown de 60s, cinco envios/hora, validade 24h; recuperação 60min. OAB principal e suplementar individualizadas, revogação, notificação e motivo opcional. Agenda com fuso, intervalos e override manual. `node aplicacoes/mock/teste-v1.mjs` verifica cenários adicionais.

Não confundir este laboratório com autenticação de produção; dados e código de acesso simulados, sem envio real de e-mail nem serviços externos.
