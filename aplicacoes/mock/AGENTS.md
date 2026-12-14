# Mock — instruções locais

Leia [../../AGENTS.md](../../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

O responsável considera a estrutura atual correta. Preservar painel, arquitetura, contratos, dados e mecanismos existentes; não reconstruir. Atualizar apenas serviços simulados, dados, respostas, atores e eventos necessários à jornada aprovada. Cobrir sucesso/falha e fluxo entre usuários, sem serviços externos reais. Isolar painel administrativo, cookies, chave e dados. Frontend consome API direta; testar sem gastos ou credenciais reais.

Registrar evidências e pendências em `../../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

Homologação remota usa HTTPS do Render, origem explícita e Supabase apenas no servidor. Preserve o modo local, a proteção atual do painel e a proibição de produção. Sessões em memória exigem uma única instância.

A fonte oficial é a branch main do monorepo. A branch codex/mock-render-homologacao é apenas temporária e não é fonte de deploy definitivo.

Na migração do painel completo, mantenha IDs existentes da API, referencie IDs locais e preserve estados divergentes; não sobrescreva bases nem considere o painel reduzido equivalente. Faça backup e valide referências antes de aplicar.

O painel completo deve consumir a API única; `/admin/state` é somente consulta e usa a chave administrativa existente. Não publicar ou migrar versões parciais sem validação dos sete menus e preservação das regras.

Na versão de painel unificado, `/painel` serve `public/painel/index.html`, `app.js` e `projecao.js`. O painel consulta e opera exclusivamente sobre o domínio da API; localStorage não é base de negócio. O HTML em `docs/painel-legado.html` é referência de recuperação, não uma segunda aplicação ativa. Preservar a chave e a proteção HTTP Basic existentes. Comandos ainda sem equivalente na API devem ser sinalizados explicitamente; não declarar homologação completa enquanto houver lacunas. Não repetir migração remota sem verificar inventário e backups.
