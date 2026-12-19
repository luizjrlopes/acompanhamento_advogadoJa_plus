# Mock
Leia [../../AGENTS.md](../../AGENTS.md) e README.md local. O Mock simula integrações externas do Backend, inclusive Google/Apple, sem emitir sessão comercial. Preserve painel, API, dados, atores e eventos existentes. Adaptadores privados mantêm chave de integração e cenários alternativos; proibir simulação social em produção. Modo Mock direto no Frontend é explícito e restrito a desenvolvimento/homologação. Sem testes, builds, servidores ou homologação nesta etapa.

Homologação remota usa HTTPS do Render, origem explícita e Supabase apenas no servidor. Preserve o modo local, a proteção atual do painel e a proibição de produção. Sessões em memória exigem uma única instância.

A fonte oficial é a branch main do monorepo. A branch codex/mock-render-homologacao é apenas temporária e não é fonte de deploy definitivo.

Na migração do painel completo, mantenha IDs existentes da API, referencie IDs locais e preserve estados divergentes; não sobrescreva bases nem considere o painel reduzido equivalente. Faça backup e valide referências antes de aplicar.

O painel completo deve consumir a API única; `/admin/state` é somente consulta e usa a chave administrativa existente. Não publicar ou migrar versões parciais sem validação dos sete menus e preservação das regras.

Na versão de painel unificado, `/painel` serve `public/painel/index.html`, `app.js` e `projecao.js`. O painel consulta e opera exclusivamente sobre o domínio da API; localStorage não é base de negócio. O HTML em `docs/painel-legado.html` é referência de recuperação, não uma segunda aplicação ativa. Preservar a chave e a proteção HTTP Basic existentes. Comandos ainda sem equivalente na API devem ser sinalizados explicitamente; não declarar homologação completa enquanto houver lacunas. Não repetir migração remota sem verificar inventário e backups.
