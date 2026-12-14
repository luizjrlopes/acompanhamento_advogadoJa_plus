# Aplicações — AdvogadoJá Plus

## Responsabilidade vigente
Preservar CONTRATO_MOCK.md, docs/API_DUPLA.md, matriz COMP e fronteiras. Frontend usa API Mock direta exclusivamente nesta fase; backend por configuração explícita somente em fase futura. Sem proxy/fallback, fixtures operacionais no cliente ou dados administrativos expostos.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Backend opcional e integração real futura; Flutter suspenso. Acompanhar em `../central_execucao/JORNADAS.json`.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# AdvogadoJá Plus — aplicações

Extraia a pasta `aplicacoes/` dentro de `projeto_16/` após fazer backup. Esta versão mantém as 37 rotas nativas da base de endpoints e separa duas APIs independentes. Não inclui builds, dependências instaladas, credenciais ou dados runtime.

## Modo inicial: Mock (dois terminais PowerShell)

Requer Node 22 (versões de servidor candidatas, não homologadas). Use exclusivamente dados fictícios.

Terminal 1, a partir de `aplicacoes/`:

```powershell
cd mock
npm install
$env:MOCK_ADMIN_KEY = 'substitua-por-chave-aleatoria-com-24-caracteres-ou-mais'
$env:MOCK_SEED_PASSWORD = 'DefinaSenhaFicticia123!'
npm start
```

Terminal 2:

```powershell
cd nextjs/frontend
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Abra http://localhost:3000 e o painel http://localhost:3003/painel. Contas iniciais: maria@example.test, carlos@example.test, pedro@example.test; senha definida na primeira inicialização. Use a chave administrativa apenas no painel. A API cliente não exige chave interna. As sessões são cookies HttpOnly distintos do backend. O painel original `mock/public/painel/index.html` é referência histórica, não conectado. Base central `mock/dados/runtime/base.json`; preserve a base existente migrando-a de `mock/prova/dados/runtime/base.json` se houver, com o servidor parado e backup. Sessões em memória expiram ao reiniciar. Não expor o Mock à internet.

## Modo backend (opcional)

Instale MongoDB local e configure `nextjs/backend/.env` a partir de `.env.example`, com segredo JWT aleatório de pelo menos 32 caracteres. Execute `npm install` e `npm start` em `nextjs/backend`. No `.env.local` do frontend, altere `NEXT_PUBLIC_API_MODE=backend` e reinicie o dev server (ou gere novo build). A API real não usa o Mock. Não existe fallback automático. O banco começa vazio; cadastro real e provedores externos ainda não estão integrados, portanto não é possível concluir uma jornada real de cadastro nesta entrega. Não conectar a banco de produção.

## Escopo e limites

Leia `docs/API_DUPLA.md` para cobertura e decisões. Contrato HTTP candidato `/v1`, compartilhado pelos adaptadores. O Mock mantém funcionalidades parciais do incremento anterior; não há cobertura integral do catálogo. As funções reais que não foram implementadas respondem 503, sem fabricar sucesso. Flutter permanece inalterado. IA futura. Build, instalação e testes HTTP/MongoDB não executados. Testes puros do Mock: `cd mock; npm test` (ou `node --test test/*.test.cjs`).

## Incremento de endpoints
Consulte [INCREMENTO_ENDPOINTS.md](docs/INCREMENTO_ENDPOINTS.md) para cobertura e pendências atuais.

## Checklist vigente
Consulte [CHECKLIST_CONCLUSAO.md](docs/CHECKLIST_CONCLUSAO.md) e [inventário AJ-01](docs/AJ01_INVENTARIO.md). A topologia vigente é API dupla; matrizes registram código parcial, não homologação.

### Incremento AJ-01–04
Consulte `docs/AJ01_AJ04_EVIDENCIAS.md`. O Mock entrega links fictícios de confirmação/recuperação pelo painel após aprovação; a conta somente é confirmada ao utilizar o link. Para o backend, configure textos/versões oficiais e relay HTTPS conforme `.env.example`. Sem homologação de serviços reais.


## Instruções locais antigas — histórico não normativo

Trecho histórico abaixo; em conflito com o ciclo atual, prevalecem as regras acima e da raiz. Restrições técnicas e de segurança continuam aplicáveis.

# Entrada obrigatória — aplicações
Leia CONTRATO_MOCK.md, os dois manuais em docs/, a matriz COMP e os AGENTS da raiz do Projeto 16. Preserve Q001–Q097, IDs e referência visual. O escopo vigente é conclusão incremental comercial por docs/CHECKLIST_CONCLUSAO.md; não declarar código parcial como concluído. Não criar fixtures operacionais em Next.js/Flutter, nem executar HTML como UI comercial. Não instalar versões sem COMP-001/002/003. Não promover o painel local a API ou expor dados administrativos. Não alterar contrato, seeds, testes ou referências para ocultar regressões. Divergência de autoridade: ver docs/FRONTEIRAS.md. Validar e registrar cada incremento na governança principal; nenhuma aprovação automática.

## Atualização de topologia
A orientação vigente do responsável é API Mock direta por padrão ou API backend real por configuração explícita. Não recriar o proxy anterior; ver docs/API_DUPLA.md. Preservar contrato comum, isolar cookies e dados, não expor chave administrativa ao frontend, não fabricar sucesso. COMP e conciliação formal permanecem pendentes.

## Execução e publicação da fase atual

Frontend e Mock possuem dependências e comandos próprios. Inicie o Mock e depois o frontend conforme os respectivos READMEs. Endereços do índice: `enderecos.json`, com URLs publicadas HTTPS somente quando disponíveis. Backend e Flutter permanecem suspensos e não integram instalação, build ou execução dos ambientes ativos. Para homologação remota do Mock são necessários Node, HTTPS, uma instância e volume privado; a configuração por si só não representa deploy validado.

### Painel do Mock (incremento de unificação)
A rota do servidor `/painel` entrega a interface de sete menus conectada à API única. Não abrir o HTML de `public/painel` diretamente pelo Live Server. As configurações local/Render e os limites do incremento estão em `mock/README.md`. O Frontend permanece integrado exclusivamente ao Mock; não foi alterado neste incremento.
