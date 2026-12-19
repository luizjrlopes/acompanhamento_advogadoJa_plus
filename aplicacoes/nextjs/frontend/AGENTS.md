# Frontend Next.js
Leia [../../../AGENTS.md](../../../AGENTS.md) e README.md local. Preserve App Router, page.tsx servidor, main.tsx, TypeScript, Styled Components, Context e Axios. Frontend → Backend é o padrão, sem fallback; Mock direto é modo explícito de desenvolvimento/homologação. Serviços externos e autenticação social simulados são mediados pelo Backend. Cada área compõe guarda, gate e casca uma vez; cada tela declara seu Main. Preserve variantes visuais, estados, contratos e COMP. Sem testes, builds, servidores ou homologação nesta etapa.


B00-R2: PublicPage delega Title/main a MainContainer; etapas legais usam leitura própria dentro do gate. Operações HTTP de onboarding vivem em auth/onboarding, com reexport temporário em services/onboarding. Atualizações de seleção do mapa não recriam a instância Leaflet. CommercialPage é adaptador legado, sem novos consumidores.
