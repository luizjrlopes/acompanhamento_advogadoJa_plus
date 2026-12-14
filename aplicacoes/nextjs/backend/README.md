# Backend Node/MongoDB — AdvogadoJá Plus

## Responsabilidade vigente
Preparação opcional, não requisito de conclusão atual. Preservar Express/CommonJS, Mongoose, JWT, controllers por domínio, validações e permissões. Não ativar integração real ou serviços externos agora; testar isoladamente se pertinente, sem banco produtivo. Manter contratos compatíveis com Mock e não fabricar sucesso em endpoints pendentes.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../../../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Backend opcional e integração real futura; Flutter suspenso. Acompanhar em `../../../central_execucao/JORNADAS.json`.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Backend AdvogadoJá Plus
API real independente do Mock. Estrutura Node/Express/CommonJS, Mongoose, JWT e controllers por domínio. Configure `.env` a partir de `.env.example`, com MongoDB local e segredo JWT aleatório, depois `npm install` e `npm start`. Porta 3002. Sem seed real, sem cadastro real funcional, sem integração externa nem homologação de produção. A rota `/health` verifica conexão MongoDB. Endpoints ainda não implementados retornam 503; veja `../../docs/API_DUPLA.md`. Não utilize credenciais ou bancos produtivos.
