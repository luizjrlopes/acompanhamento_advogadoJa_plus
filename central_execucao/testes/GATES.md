# Gates de execução
Rodar a partir dos diretórios indicados, somente se dependências/ambiente válidos. Instalar uma vez por ambiente (`npm ci` se lock válido), respeitar COMP; não usar force/legacy-peer-deps.

| Escopo | Comando / procedimento |
|---|---|
| Mock | em `aplicacoes/mock`: `npm test` |
| Navegação | em `aplicacoes/nextjs/frontend`: `node --experimental-strip-types --test test/navigation.test.mjs` (Node 22 compatível) |
| Frontend por bloco | `npm run typecheck`, `npm run lint` |
| Build por bloco integrado/final | `npm run build` |
| Backend | `node --check` nos JS alterados; criar testes de domínio/HTTP conforme tarefa (não há script test no package atual) |
| HTTP paridade | iniciar Mock e backend com Mongo isolado, executar mesma suíte contratual com dados fictícios; não usar produção |
| Visual | comparar estado e viewport com referência original; registrar capturas/diferenças, não alterar baseline |
| Governança | na raiz: `python governanca/validar_consistencia.py` e `python governanca/sincronizar.py` (diagnóstico); aplicar apenas conforme AGENTS e escopo |
| Git | `git diff --check`, revisar `git status --short` e diff; commit por item |

Cada cenário do arquivo de tarefa é critério de aceite, não teste automatizado existente. Codex deve escrever testes executáveis para lógica/HTTP; casos visual/navegador registram evidências. Não declarar aprovação com base em testes históricos. Gate falho deve ser corrigido ou registrado como bloqueio; não desabilitar.
