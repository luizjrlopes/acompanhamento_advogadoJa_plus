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
