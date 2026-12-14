# Mock — AdvogadoJá Plus

## Responsabilidade vigente
O responsável considera a estrutura atual correta. Preservar painel, arquitetura, contratos, dados e mecanismos existentes; não reconstruir. Atualizar apenas serviços simulados, dados, respostas, atores e eventos necessários à jornada aprovada. Cobrir sucesso/falha e fluxo entre usuários, sem serviços externos reais. Isolar painel administrativo, cookies, chave e dados. Frontend consome API direta; testar sem gastos ou credenciais reais.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Backend opcional e integração real futura; Flutter suspenso. Acompanhar em `../../central_execucao/JORNADAS.json`.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Mock central independente
Execute `npm install` e `npm start` na raiz `mock/` conforme README das aplicações. API cliente `/v1`, painel `/painel`, administração `/admin` com chave exclusiva. Não há chave interna no navegador. Somente dados fictícios e loopback. O arquivo `public/painel/index.html` é referência histórica; o servidor usa `central.html`. Base `dados/runtime/base.json`, sessões em memória. Cobertura parcial em `../docs/API_DUPLA.md`.
