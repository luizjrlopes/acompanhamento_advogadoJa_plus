# Mock — AdvogadoJá Plus

## Responsabilidade vigente
O responsável considera a estrutura atual correta. Preservar painel, arquitetura, contratos, dados e mecanismos existentes; não reconstruir. Atualizar apenas serviços simulados, dados, respostas, atores e eventos necessários à jornada aprovada. Cobrir sucesso/falha e fluxo entre usuários, sem serviços externos reais. Isolar painel administrativo, cookies, chave e dados. Frontend consome API direta; testar sem gastos ou credenciais reais.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Backend opcional e integração real futura; Flutter suspenso. Acompanhar em `../../central_execucao/JORNADAS.json`.

## Execução local e homologação no Render Free

Node.js 22 ou superior. Execute `npm ci`, copie `.env.example` para `.env`, defina `MOCK_ADMIN_KEY` (mínimo 24 caracteres) e `MOCK_SEED_PASSWORD` (mínimo 8) e execute `npm start`. Local: `http://localhost:3003/painel`. A base e as sessões locais continuam como antes. Execute `npm test` para os testes; não é necessário MongoDB.

A branch `codex/mock-render-homologacao` foi criada apenas para teste temporário; a fonte oficial e os deploys definitivos usam `main`. No monorepo, o Render usa `aplicacoes/mock` como diretório raiz para limitar os gatilhos.

Para preparar o Supabase Free, crie um projeto dedicado com dados fictícios e execute `supabase.sql` no SQL Editor. A tabela tem RLS ativado e acesso revogado para papéis públicos. No Render, crie um Web Service **Free** do mesmo repositório, diretório raiz `aplicacoes/mock`, build `npm ci` e start `npm start`, health check `/health`. Configure privadamente `MOCK_MODE=remote`, `NODE_ENV=development`, `FRONTEND_ORIGIN` com a origem HTTPS exata do frontend, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `MOCK_ADMIN_KEY`, `MOCK_SEED_PASSWORD`, `MOCK_PANEL_USER` e `MOCK_PANEL_PASSWORD` (mínimo 24 caracteres). Render fornece `PORT` e termina o HTTPS. `NODE_ENV=production` continua proibido: é apenas homologação.

A chave secreta do Supabase fica somente no serviço Mock. Usuários, estados e eventos são salvos no Supabase antes da confirmação da alteração. Sessões ficam na memória e são encerradas quando o serviço reinicia ou dorme. Uma falha de gravação bloqueia novas operações até o reinício; não use mais de uma instância. O painel mantém a autenticação HTTP Basic preexistente além da chave de operador, enquanto a revisão automática não autorizar alterá-la. A chave digitada no painel fica em memória durante a conexão e não é persistida no navegador.

O Render Free pode dormir após 15 minutos e pode levar cerca de um minuto para despertar. Cookies entre os domínios Netlify e Render podem ser bloqueados pelo navegador; a integração publicada requer teste real. Para evitar cobranças, mantenha planos Free, não cadastre pagamento nem aceite upgrades, e acompanhe limites; no Render, excedentes podem gerar cobrança se houver pagamento cadastrado. O serviço de homologação está publicado no Render Free a partir da main; o health e a gravação inicial de três usuários fictícios no Supabase foram verificados. O teste de alteração seguida de reinício e o painel autenticado permanecem pendentes.

## Painel unificado — código atualizado

A rota `/painel` (inclusive `/painel/`, `/painel/index.html` e `/painel/central.html`) entrega a interface completa original, com sete menus. O JavaScript foi separado em `public/painel/app.js`, e `projecao.js` adapta a consulta administrativa para os componentes existentes. O HTML legado independente foi preservado somente como referência em `docs/painel-legado.html`; não é servido pelas rotas do Mock. A página reduzida não é mais a interface ativa.

O painel e o Frontend consultam o mesmo domínio de negócio. O painel usa `/admin/state`, `/admin/users`, `/admin/action`, `/admin/resolve`, `/admin/availability`, `/admin/notifications/read` e `/admin/migrate`. Não grava dados em localStorage nem mantém uma base paralela. Atualize a consulta pelo botão Atualizar; ações administrativas recarregam os dados após confirmação da API. A chave do operador fica somente em memória durante a conexão. A autenticação HTTP Basic remota permanece, inclusive para os scripts do painel. A chave de operador continua exigida nos endpoints administrativos. Os links de confirmação/recuperação são retornados pela operação protegida e usam a origem do Frontend configurada no servidor.

### Cobertura e limites deste incremento

A interface apresenta Pendências, Usuários, Escritórios, Serviços externos, Banco de dados, Histórico e Configurações. Os comandos conectados usam as operações reais do domínio já existentes: cadastro fictício, aprovação de e-mail/recuperação (link), OAB, validação acadêmica, checkout, solicitações (criar/aceitar/recusar/cancelar/encerrar), disponibilidade, GPS, convite de escritório, suporte e leitura de notificações. O resultado do GPS é imediato pela API atual. Solicitações pendentes são projetadas a partir da entidade da API, sem duplicar registros no banco.

O servidor atual ainda não implementa equivalentes para todas as simulações do painel legado: operações de IA, cursos, notificação avulsa, exclusão, caixa de mensagens e progresso, avanço do relógio, modos automáticos e falha técnica de solicitações. Os comandos correspondentes estão desabilitados ou informam a limitação, em vez de gravar dados somente no navegador. A restauração destrutiva foi retirada do painel conectado para preservar a base; não confundir exportação de consulta (sem hashes/salts/tokens) com backup administrativo completo. A homologação integral dos serviços permanece pendente.

### Conciliação e preservação de dados

Em 14/12/2026, a conciliação remota foi aplicada e verificada no Supabase após backup, preservando IDs da API, vinculando IDs locais e mantendo seis contas, um escritório, duas operações e dois cursos. O Render foi reativado e sua API retornou as duas pendências. Este incremento não repetiu a migração nem sobrescreveu a base.

Antes de qualquer nova conciliação, guardar backups completos em local privado. `python scripts/conferir_migracao.py <backup-painel.json> <backup-remoto.csv>` compara IDs e referências sem escrita. O painel permite importar somente backup do esquema legado, com confirmação e conciliação através da API. A conciliação existente preserva IDs, detecta divergências e bloqueia tabelas sem suporte; repetição idêntica não duplica registros. O exportador da consulta administrativa não é um backup para restaurar a base. Não importar novamente se a base remota já foi conciliada; primeiro confirmar seu inventário. A cópia histórica do HTML pode ser usada para recuperar a base antiga do navegador na origem original, sem publicar um segundo painel.

### Verificação executada neste incremento

- 31 testes Node passaram, incluindo o teste HTTP com persistência simulada.
- Dois testes Python de conferência passaram.
- `python test/validar_painel_isolado.py` validou os sete menus, seis contas iniciais conciliadas, escritório, cadastro fictício, link de confirmação e alteração de disponibilidade. Usa Chromium/Playwright e o domínio Node real em arquivo temporário, com transporte substituído por uma ponte de teste. Não representa teste HTTP do Express nem publicação externa. É opcional e requer Playwright e Chromium; `CHROMIUM_PATH` permite informar o executável.
- O teste `render.test.cjs` passou localmente, incluindo proteção dos scripts e resposta HTTP.
- Deploy real no Render, autenticação publicada, cookies do Frontend e persistência real no Supabase permanecem pendentes de nova validação. Usar branch `main` e planos Free, sem contratar serviços pagos.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Mock central independente
Execute `npm install` e `npm start` na raiz `mock/` conforme README das aplicações. API cliente `/v1`, painel `/painel`, administração `/admin` com chave exclusiva. Não há chave interna no navegador. Somente dados fictícios e loopback. O arquivo `public/painel/index.html` é referência histórica; o servidor usa `central.html`. Base `dados/runtime/base.json`, sessões em memória. Cobertura parcial em `../docs/API_DUPLA.md`.
