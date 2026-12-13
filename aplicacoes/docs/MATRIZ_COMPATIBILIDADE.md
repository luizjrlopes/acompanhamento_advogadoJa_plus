> Atualização: a topologia vigente e a cobertura deste incremento estão em `aplicacoes/docs/API_DUPLA.md`. Instruções anteriores de proxy e NEXT_PUBLIC_API_URL são históricas e não devem ser usadas.

> Registro histórico da fundação. Para o incremento atual, consulte [INCREMENTO_NEXT_MOCK.md](INCREMENTO_NEXT_MOCK.md).

# COMP — matriz preliminar, 12/12/2026
Nenhuma baseline aprovada. Ambiente observado: Node 22.16.0, npm 10.9.2; Flutter/Dart ausentes. `npm view express version --fetch-retries=0 --fetch-timeout=5000` falhou EAI_AGAIN. Não fixar versões com base nisso.

| Conjunto | Fonte oficial consultada | Restrição/evidência | Status |
|---|---|---|---|
| Node/npm | https://nodejs.org/en/about/previous-releases | selecionar LTS suportado; runtime local apenas observado | BLOQUEADO |
| Next/React/React DOM/TS | https://nextjs.org/docs/app/getting-started/installation | documentação informa Node >=20.9; peers e patch seguro a avaliar | BLOQUEADO |
| Styled Components/SSR | https://nextjs.org/docs/app/guides/css-in-js | registro SSR e hidratação a provar | BLOQUEADO |
| Axios, React Error Boundary, ESLint, Prettier e tipos | https://www.npmjs.com/ | versões, peers e auditoria indisponíveis via registry local | BLOQUEADO |
| Express | https://expressjs.com/guide/migrating-5.html | Express 5 requer Node >=18; versão concreta não resolvida | BLOQUEADO |
| dotenv, cors, nodemon, JWT | https://www.npmjs.com/ | resolução e teste pendentes | BLOQUEADO |
| Mongoose/MongoDB | https://www.mongodb.com/docs/ | modo real não autorizado nesta etapa | PENDENTE |
| Flutter/Dart | https://docs.flutter.dev/install/archive | SDK conjunto ausente | BLOQUEADO |
| http, provider, go_router | https://pub.dev/ | http previsto na prova; demais condicionais não instaladas | BLOQUEADO |
| Android/JDK/Gradle/AGP/Kotlin | https://docs.flutter.dev/reference/supported-platforms | scaffold e toolchain não validados | BLOQUEADO |
| iOS/macOS/Xcode/Swift | https://docs.flutter.dev/reference/supported-platforms | sem validação | BLOQUEADO |
| Flutter Web/navegadores | https://docs.flutter.dev/reference/supported-platforms | build e CORS não validados | BLOQUEADO |
| Firebase/Functions | https://firebase.google.com/docs/flutter/setup | integração real futura | PENDENTE |

URLs de npm, MongoDB, pub.dev e Firebase são referências dos manuais para avaliação futura, não auditoria de versões executada. Sem lockfiles inventados; sem aprovação COMP. Desdobrar linhas por pacote após resolução e registrar evidência, segurança e plataforma.
