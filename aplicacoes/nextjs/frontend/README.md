> Atualização: a topologia vigente e a cobertura deste incremento estão em `aplicacoes/docs/API_DUPLA.md`. Instruções anteriores de proxy e NEXT_PUBLIC_API_URL são históricas e não devem ser usadas.

# AdvogadoJá Plus — Next.js nativo

Incremento funcional **parcial**, derivado da base compilada enviada pelo responsável. 33 rotas: 11 públicas preservadas e 22 novas. Não é a aplicação completa. Não contém StateN, conversão de HTML ou runtime de protótipo. Os 17 assets originais estão em `public/assets/`.

## Executar localmente

1. Inicie o Mock central e o backend conforme `../../README.md`.
2. Copie `.env.example` para `.env.local`.
3. Execute `npm ci` (lockfile original preservado) e `npm run dev`. Use `http://localhost:3000`, não misture `localhost` e `127.0.0.1` no navegador.
4. `npm run typecheck`, `npm run lint`, `npm run build` para homologação local.

Contas fictícias e painel: veja `../../README.md`. A camada `auth/` contém interfaces de domínio; `services/gateways.ts` conecta as operações implementadas à API comercial de desenvolvimento. O servidor é a autoridade; nenhum dado operacional é fabricado pelo React.

Consulte `docs/VALIDACAO.md` e `../../docs/INCREMENTO_NEXT_MOCK.md` para cobertura e limitações. A IA permanece futura. Não usar em produção.
