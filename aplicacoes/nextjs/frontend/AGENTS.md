# Frontend Next.js
Leia [../../../AGENTS.md](../../../AGENTS.md) e README.md local. Preserve App Router, page.tsx servidor, main.tsx, TypeScript, Styled Components, Context e Axios. Frontend → Backend é o padrão, sem fallback; Mock direto é modo explícito de desenvolvimento/homologação. Serviços externos e autenticação social simulados são mediados pelo Backend. Cada área compõe guarda, gate e casca uma vez; cada tela declara seu Main. Preserve variantes visuais, estados, contratos e COMP. Sem testes, builds, servidores ou homologação nesta etapa.


B00-R2: PublicPage delega Title/main a MainContainer; etapas legais usam leitura própria dentro do gate. Operações HTTP de onboarding vivem em auth/onboarding, com reexport temporário em services/onboarding. Atualizações de seleção do mapa não recriam a instância Leaflet. CommercialPage é adaptador legado, sem novos consumidores.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
