# Mock — AdvogadoJá Plus

## Responsabilidade vigente
O responsável considera a estrutura atual correta. Preservar painel, arquitetura, contratos, dados e mecanismos existentes; não reconstruir. Atualizar apenas serviços simulados, dados, respostas, atores e eventos necessários à jornada aprovada. Cobrir sucesso/falha e fluxo entre usuários, sem serviços externos reais. Isolar painel administrativo, cookies, chave e dados. Frontend consome API direta; testar sem gastos ou credenciais reais.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Backend opcional e integração real futura; Flutter suspenso. Acompanhar em `../../central_execucao/JORNADAS.json`.

## Execução local e homologação no Render Free

Node.js 22 ou superior. Execute `npm ci`, copie `.env.example` para `.env`, defina `MOCK_ADMIN_KEY` (mínimo 24 caracteres) e `MOCK_SEED_PASSWORD` (mínimo 8) e execute `npm start`. Local: `http://localhost:3003/painel`. A base e as sessões locais continuam como antes. Execute `npm test` para os testes; não é necessário MongoDB.

A branch `codex/mock-render-homologacao` foi criada apenas para teste temporário; a fonte oficial e os deploys definitivos usam `main`. No monorepo, o Render usa `aplicacoes/mock` como diretório raiz para limitar os gatilhos.

Para preparar o Supabase Free, crie um projeto dedicado com dados fictícios e execute `supabase.sql` no SQL Editor. A tabela tem RLS ativado e acesso revogado para papéis públicos. No Render, crie um Web Service **Free** do mesmo repositório, diretório raiz `aplicacoes/mock`, build `npm ci` e start `npm start`, health check `/health`. Configure privadamente `MOCK_MODE=remote`, `NODE_ENV=development`, `FRONTEND_ORIGIN` com a origem HTTPS exata do frontend, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `MOCK_ADMIN_KEY`, `MOCK_SEED_PASSWORD`, `MOCK_PANEL_USER` e `MOCK_PANEL_PASSWORD` (mínimo 24 caracteres). Render fornece `PORT` e termina o HTTPS. `NODE_ENV=production` continua proibido: é apenas homologação.

A chave secreta do Supabase fica somente no serviço Mock. Usuários, estados e eventos são salvos no Supabase antes da confirmação da alteração. Sessões ficam na memória e são encerradas quando o serviço reinicia ou dorme. Uma falha de gravação bloqueia novas operações até o reinício; não use mais de uma instância. O painel mantém a autenticação HTTP Basic preexistente além da chave de operador, enquanto a revisão automática não autorizar alterá-la. A chave digitada no painel permanece no campo durante a página aberta.

O Render Free pode dormir após 15 minutos e pode levar cerca de um minuto para despertar. Cookies entre os domínios Netlify e Render podem ser bloqueados pelo navegador; a integração publicada requer teste real. Para evitar cobranças, mantenha planos Free, não cadastre pagamento nem aceite upgrades, e acompanhe limites; no Render, excedentes podem gerar cobrança se houver pagamento cadastrado. O serviço de homologação está publicado no Render Free a partir da main; o health e a gravação inicial de três usuários fictícios no Supabase foram verificados. O teste de alteração seguida de reinício e o painel autenticado permanecem pendentes.

## Conciliação do painel completo

O painel completo `public/painel/index.html` usa uma base no armazenamento do navegador; a API usa `dados/runtime/base.json` localmente e `mock_estado` no Supabase remotamente. São esquemas e motores diferentes: substituir uma base pela outra não preserva as funções. Antes da migração foram exportados backups locais e uma cópia da base remota foi salva no Supabase e exportada. A conciliação foi aplicada ao Supabase em 14/12/2026 após novo backup, com o serviço suspenso e reativado em seguida.

`python scripts/conferir_migracao.py <backup-painel.json> <backup-remoto.csv>` compara IDs e referências sem escrever dados. A comparação identificou três contas coincidentes com IDs diferentes, três contas exclusivas do painel, um escritório e duas operações locais. A orientação do responsável é manter IDs da API e vincular os IDs locais, preservando divergências. Os vínculos foram gravados, preservando os IDs da API e os snapshots locais. A integração completa do painel com a API e a validação remota dos menus permanecem pendentes.

## Unificação do painel com a API — em andamento

A API possui comandos administrativos ainda em desenvolvimento, protegidos pela chave existente. O comando `/admin/action` usa as mesmas validações das rotas do Frontend, sem expor a sessão interna. A API possui uma consulta administrativa protegida em `/admin/state`, com usuários sem hash ou salt e operações sem tokens. A conciliação em memória vincula IDs por e-mail fictício, preserva o registro local como referência e detecta duplicações; testes cobrem a repetição. Os backups reais foram conferidos sem gravação. Estas alterações ainda não foram publicadas. O responsável autorizou preencher os dados ausentes da OAB com valores fictícios, identificados em syntheticFields, mantendo o registro original. A migração foi testada em cópias isoladas e aplicada ao Supabase após autorização do responsável: seis usuários, um escritório, duas operações e dois cursos; a repetição não duplicou registros. Após reativar o Render, o health respondeu HTTP 200 e a API retornou as duas pendências. O painel completo ainda não consome a API e não foi publicado.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Mock central independente
Execute `npm install` e `npm start` na raiz `mock/` conforme README das aplicações. API cliente `/v1`, painel `/painel`, administração `/admin` com chave exclusiva. Não há chave interna no navegador. Somente dados fictícios e loopback. O arquivo `public/painel/index.html` é referência histórica; o servidor usa `central.html`. Base `dados/runtime/base.json`, sessões em memória. Cobertura parcial em `../docs/API_DUPLA.md`.
