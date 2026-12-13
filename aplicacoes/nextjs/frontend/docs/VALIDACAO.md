> Atualização: a topologia vigente e a cobertura deste incremento estão em `aplicacoes/docs/API_DUPLA.md`. Instruções anteriores de proxy e NEXT_PUBLIC_API_URL são históricas e não devem ser usadas.

# Validação do incremento

- Base: `projeto_16.zip` enviado nesta conversa, com build anterior e lockfile.
- 11 rotas públicas preservadas e 22 novas (33). Pares `page.tsx`/`main.tsx` mantidos.
- Código novo nativo, com estados React, componentes de nomes semânticos e Styled Components. 17 assets originais preservados.
- `node node_modules/typescript/bin/tsc --noEmit --incremental false`: passou com as dependências extraídas do ZIP recebido, após a integração.
- Mock: `node --test test/*.test.cjs`: 8 testes passaram, dos quais 5 novos de domínio. São testes puros, não HTTP/navegador.
- Sintaxe Node dos três módulos novos/alterados: `node --check`: passou.
- `npm view express version --fetch-retries=0 --fetch-timeout=4000`: EAI_AGAIN DNS. Não houve instalação Express, build novo, lint ou jornada ponta a ponta. O build da base recebida não valida o código acrescentado.
- Não houve comparação visual; novos estilos, componentes, rotas consolidadas, cabeçalhos e textos ainda sujeitos à referência protegida.
- Permanecem fluxos e estados originais não implementados; não classificar como aplicação completa. Veja `../../../docs/INCREMENTO_NEXT_MOCK.md`.
