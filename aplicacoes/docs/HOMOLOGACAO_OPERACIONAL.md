# Homologação integrada — Backend, MongoDB e Mock

## Estado desta entrega

O código do Backend e do Mock foi preparado. O Frontend não foi alterado nesta etapa. Em 19/12/2026, o seed local foi aplicado ao banco Atlas `advogadoja`: 29 registros inseridos e o registro próprio `users/cliente-pendente` preservado; o Atlas mostrou 11 documentos em `users`. Isso confirma a população inicial, não a homologação dos fluxos da aplicação. Os artefatos derivados são [roteiros](ROTEIROS_HOMOLOGACAO.md), [central](CENTRAL_HOMOLOGACAO.html) e [manifesto](MANIFESTO_SEED_HOMOLOGACAO.json). A matriz [AJ01](AJ01_TELAS_ESTADOS.csv) contém 130 telas e 332 estados candidatos; os contratos canônicos atuais apresentam 130 caminhos e 393 passos em J01–J11 e H01. Esses números descrevem referências, não cobertura funcional comprovada.

## Preparação segura

1. Usar o banco Atlas **`advogadoja` já conectado ao Backend**. Não criar outro banco. O seed exige `SEED_TARGET_DB_NAME=advogadoja`, confere o nome na URI quando ela o contém e recusa banco vazio ou inexistente. O valor da URI fica somente nas variáveis protegidas do executor; não gravar `.env` nem colar credenciais em mensagens.
2. No executor do seed, configurar `APP_ENV=homologation`, `NODE_ENV=development`, a `MONGODB_URI` já usada pelo Backend, `SEED_TARGET_DB_NAME=advogadoja` e `HOMOLOGATION_TEST_PASSWORD` em armazenamento protegido. A senha de teste é escolhida pelo operador, não consta no catálogo. Todos os logins do seed a usam via hash bcrypt de fator 12.
3. Para análise administrativa temporária, configurar o mesmo `BACKEND_ADMIN_KEY` aleatório (32 caracteres ou mais) nos servidores Backend e Mock, e `BACKEND_ADMIN_URL` no Mock apontando ao Backend. Essa chave é separada de `MOCK_INTEGRATION_KEY` e jamais chega ao navegador. Se for criada ou alterada por interface web, o operador deve assumir o navegador na etapa de credencial.
4. O painel Mock remoto continua exigindo HTTP Basic e `MOCK_ADMIN_KEY`. O Backend só monta a API administrativa em `APP_ENV=homologation` fora de `NODE_ENV=production`; o Mock aplica a mesma condição. Não habilitar estas variáveis em produção.

## Comandos

### Caminho local sem copiar segredos para arquivos

No diretório `aplicacoes/nextjs/backend`, `npm run seed:local` abre um servidor temporário apenas em `127.0.0.1:3039`. A página local recebe a URI Atlas já usada pelo Backend e uma senha de teste escolhida pelo operador; o JavaScript da página envia esses valores somente à rota local `/internal/local-seed`. A rota inicia `homologacao.cjs` com variáveis apenas em memória, aplica o seed no banco `advogadoja`, devolve o relatório de inseridos/ignorados e encerra o servidor. Não requer deploy, shell do Render, `.env` ou alteração do Frontend. A URI precisa apontar ao cluster Atlas atual e o acesso de rede do computador local precisa estar autorizado no Atlas. Não cole a URI ou a senha no chat.

```text
npm run seed:local
```

O caminho CLI abaixo continua disponível quando as variáveis já estiverem em um executor protegido.

Executar em `aplicacoes/nextjs/backend`, após configurar as variáveis protegidas para o banco Atlas atual:

```text
npm run seed:homologacao -- --dry-run
npm run seed:homologacao
npm run seed:status
npm run seed:verificar
npm run seed:reset:jornada -- --jornada=H01 --dry-run
npm run seed:reset:jornada -- --jornada=H01 --confirm=advogadoja
npm run seed:reset:all -- --dry-run
npm run seed:reset:all -- --confirm=advogadoja
```

`seed` insere o que falta e ignora IDs próprios já presentes; nunca substitui registro existente. Reset reaplica apenas registros com ID e marcador do manifesto e requer confirmação explícita. Ambos relatam inseridos, atualizados e ignorados. Não apagam coleções ou registros alheios. **Limite:** operações criadas pelas jornadas fora do manifesto não são apagadas automaticamente; devem ser examinadas e reconciliadas antes de repetir um cenário. Contas compartilhadas entre jornadas podem ser restauradas por outra jornada, portanto executar cenários dependentes em sequência ou usar pares dedicados.

## Catálogo de contas

O login de cada conta é `aj-hom-<slug>@example.test`. A senha é obtida no armazenamento protegido onde o operador definiu `HOMOLOGATION_TEST_PASSWORD`, nunca no Frontend público. IDs completos estão no manifesto.

| Slug | Perfil | Estado inicial | Jornadas |
| --- | --- | --- | --- |
| cliente-pendente | Cliente | onboarding pendente | J03 |
| cliente-inicial | Cliente | onboarding concluído, sem solicitação; par inicial com advogado-online | J02–J04, H01 |
| cliente-historico | Cliente | atendimento encerrado e solicitação pendente | J04, H01 |
| advogado-pendente | Advogado | onboarding concluído, OAB pendente | J05, J06 |
| advogado-rejeitado | Advogado | OAB reprovada; apto a reenviar | J06 |
| advogado-online | Advogado | OAB aprovada, online, plano essencial | J07, H01 |
| advogado-offline | Advogado | OAB aprovada, offline | J07 |
| escritorio-proprietario | Advogado | proprietário, Sociedade Plus e IA elegível | J08–J10 |
| escritorio-membro | Advogado | membro do escritório, benefício compartilhado do proprietário | J08, J09 |
| estudante-pendente | Estudante | análise acadêmica pendente | J11 |
| estudante-ativo | Estudante | análise aprovada e assinatura estudante ativa | J11 |

O cenário J01 de cadastro inexistente é entrada de teste, não conta pré-criada. Use nome, e-mail `example.test`, CPF de teste válido para o formulário e telefone fictício; não reutilize CPF real. O seed usa identificadores `FICT-HOM-*` porque essas contas são inseridas pelo modelo, não pelo formulário público.

## Entidades e vínculos

O seed usa somente `User`, `UserConsent`, `Subscription`, `Office`, `Request`, `Operation` e `Course`, já existentes no Backend. Não cria coleções novas. Perfis e localização ficam em `User`; OAB e acadêmico pendentes/reprovados em `Operation`; decisão aprovada altera `User` na mesma transação; planos em `Subscription`; escritório em `Office`; solicitação e histórico em `Request`. Consentimentos legais usam versões `v0.1` e datas nos campos separados `terms` e `privacy` de `UserConsent`. As coordenadas simuladas estão na região de Aracaju e incluem profissional próximo do cliente inicial. As assinaturas do seed não representam cobrança; `method=simulado` e `amountCents=0`.

Não há modelo autônomo de documentos OAB ou de comprovantes acadêmicos; a operação guarda os campos contratados. O seed não inventa coleção de documentos, notificação ou registro financeiro para estados que não têm contrato definido. Pagamentos e comunicação continuam nos adaptadores privados existentes do Mock.

## Endpoints administrativos temporários

O Backend expõe somente para serviço autorizado: `GET /internal/homologacao/operations`, `GET /internal/homologacao/operations/:id` e `POST /internal/homologacao/operations/:id/decision`. Aceita apenas operações `oab` e `academic` pendentes. A decisão exige ator; rejeição exige motivo; estado anterior/posterior e data ficam em `Operation.data.adminDecision`. A atualização de `User` e `Operation` usa transação MongoDB. Repetição da decisão retorna conflito.

O Mock, após suas próprias proteções, encaminha caminhos fixos em `/admin/backend/operations` ao Backend. O painel `/painel` contém **Análises Backend** e **Caixa de testes**. A caixa mostra até 100 mensagens simuladas emitidas pelo adaptador de e-mail/SMS para confirmação e recuperação. A caixa é volátil e se perde se o serviço Mock reiniciar; não é caixa de produção.

## Roteiro cruzado essencial

1. Abrir o Frontend em sessão normal e autenticar `cliente-inicial`. Abrir outra sessão independente para `advogado-online`; abrir o painel Mock em terceira sessão.
2. Na conta Cliente, pesquisar profissionais no Leaflet e selecionar `advogado-online`. Enviar solicitação `Consultoria`/`Cível` por `E-mail`. O Backend deve criar `Request` pendente vinculando os IDs de Cliente e Advogado.
3. Na conta Advogado, abrir Atendimentos e aceitar com `E-mail`; conferir que `Request.status=aceita` e que somente o canal aceito é liberado. Atualizar a tela Cliente e recarregar ambas as sessões. Verificar persistência no banco de homologação.
4. Em cenário separado, tentar duplicar a solicitação pendente, acessar o detalhe com terceiro usuário e recusar pelo Advogado. Esperar 409, 404/403 e estado `recusada`, respectivamente, conforme as rotas atuais. Restaurar apenas registros do seed e reconciliar solicitações novas manualmente antes de repetir.
5. Para OAB, autenticar `advogado-pendente`, consultar Dados profissionais, abrir **Análises Backend** no Mock, decidir uma pendência com ator e motivo se rejeitada, atualizar a análise na sessão do Advogado e verificar `Operation` e `User.oabValidated` no MongoDB. Para envio novo pela interface, usar `advogado-rejeitado` após preencher dados; testar rejeição e reenvio em sequência.

Os 130 roteiros por caminho, inclusive variantes oficiais, passos, tela/estado, URLs candidatas, pré-condições, conta sugerida, resultado esperado, efeito no banco, atuação Mock, observação e restauração constam no arquivo gerado. A Central permite busca, checklist e exportação das divergências. Nenhum campo é marcado como testado por este trabalho.

## Divergências e limites conhecidos

- O Frontend permanece intacto por instrução de Luiz; a rota antiga de termos no cadastro (`/cadastro/termos-privacidade`) exige revisão futura frente à decisão atual de aceites somente em J03/J05. O Backend já grava aceites nos onboardings, não no cadastro comum.
- O painel Mock anterior ainda contém operações da base própria; somente **Análises Backend** decide pendências reais MongoDB. Não confundir as duas bases.
- `name-review`, exclusão e demais operações administrativas sem contrato de decisão aprovado não foram adicionadas à API administrativa. A transição de OAB/acadêmico foi limitada aos estados previstos.
- Rotas AJ01 e a referência visual V8/V9 não provam renderização real nem paridade. Sem teste de Frontend, Backend, Mock ou MongoDB nesta entrega, a cobertura funcional e visual permanece **não verificada**.
- A população inicial do Atlas foi concluída em 19/12/2026. A configuração da chave administrativa nos dois serviços e a publicação deste código ainda não foram verificadas. Nenhuma integração externa real deve ser configurada para a homologação.

## Substituição dos adaptadores

O Backend chama os adaptadores de identidade, e-mail, mapas, validação, pagamentos, cursos e IA pelas interfaces em `src/integrations` e `utils/mockIntegration.js`. Para produção, implementar provedores reais por adaptador, preservando contratos internos, validações e regras no Backend. O painel administrativo definitivo deve usar as mesmas transições de domínio com autenticação própria; o endpoint temporário de serviço permanece desligado fora de homologação.
