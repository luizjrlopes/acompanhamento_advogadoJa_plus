# Mock — instruções locais

Leia [../../AGENTS.md](../../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

O responsável considera a estrutura atual correta. Preservar painel, arquitetura, contratos, dados e mecanismos existentes; não reconstruir. Atualizar apenas serviços simulados, dados, respostas, atores e eventos necessários à jornada aprovada. Cobrir sucesso/falha e fluxo entre usuários, sem serviços externos reais. Isolar painel administrativo, cookies, chave e dados. Frontend consome API direta; testar sem gastos ou credenciais reais.

Registrar evidências e pendências em `../../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.
