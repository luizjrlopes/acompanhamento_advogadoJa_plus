# AdvogadoJá Plus V2

Use `python -m http.server 8000 --bind 127.0.0.1` na raiz. Abra http://127.0.0.1:8000/ para acessar os ambientes. Sem servidor, abra `controle/index.html` ou `prototipo/dist/Visualizador_Autocontido.html` em um navegador recente.

As telas ficam em `data/telas`, os componentes em `data/componentes`, os roteiros em `data/dados/jornadas.json` e os registros das centrais em `data/<ambiente>`. O motor compartilhado fica em `shared/renderer`. Execute `python -B data/gerar_compatibilidade.py` para atualizar as distribuições e `python -B data/validar.py` para conferir. Consulte MIGRACAO_V2.md.

# AdvogadoJá Plus — evolução por telas e jornadas

Leia [AGENTS.md](AGENTS.md). J01–J11 e H01 organizam a evolução. Fase atual: Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso.

## Ambientes
- [controle](controle/README.md): Atualizar decisões aprovadas, jornadas, estados e todas as ocorrências dos IDs; regenerar offline com gerar_offline.py e verificar sincronizar_documentacao.py --check quando compatível. Preservar motor independente. Registrar lacunas reais e suspender desenvolvimento se regra de negócio indefinida.
- [central_padroes_visuais](central_padroes_visuais/README.md): Primeira etapa visual. Manter data.json único, navegador somente leitura, todas as telas como seções com subseções colapsáveis e numeração automática sem símbolos Markdown. Consolidar padrões compartilhados e referenciar por tela. Preencher antecipadamente com fontes existentes; distinguir aprovado, identificado e pendente. Documentar identificação, herança, main, textos, particularidades, responsividade, estados e aceite. Não inventar especificações.
- [central_definicoes_visuais](central_definicoes_visuais/README.md): Segunda etapa visual. Manter contratos, elementos, propriedades e estados por ID coerentes com padrão textual aprovado. Regenerar fichas com gerar.py quando aplicável; rascunho não é aprovação. Preservar motor independente.
- [central_de_padroes_aplicacoes](central_de_padroes_aplicacoes/README.md): Manter documentação técnica de frontend, backend, dados, contratos e Mock no mesmo ciclo das respectivas implementações. Distinguir preparação de backend de integração real homologada; Flutter suspenso. Não duplicar padrões compartilhados.
- [prototipo](prototipo/README.md): Editar fontes modulares HTML/JSON/JS, preservar oito blocos, IDs, componentes e motores independentes. Executar python testes/validar.py e python exportar.py quando aplicável; não editar só dist/Visualizador_Autocontido.html. Atualizar index.html se HTML publicado mudar. Validar navegação, estados e responsividade; propagar alterações a todas as jornadas consumidoras.
- [central_execucao](central_execucao/README.md): Acompanhar J01–J11 e H01, telas únicas, evidências e pendências em JORNADAS.json. Preservar FILA.json e tarefas AJ como detalhamento, sem impor ordem antiga. Homologação exige Backend real e MongoDB; não exige Flutter; não declarar teste ou aprovação fictícios. Suspender desenvolvimento em caso de regra de negócio indefinida.
- [aplicacoes](aplicacoes/README.md): Preservar CONTRATO_MOCK.md, docs/API_DUPLA.md, matriz COMP e fronteiras. Frontend usa API do Backend; Mock auxilia integrações e testes. Sem proxy/fallback, fixtures operacionais no cliente ou dados administrativos expostos.
- [aplicacoes/nextjs](aplicacoes/nextjs/README.md): Priorizar Frontend integrado ao Backend real e MongoDB. Manter contratos comuns e motores independentes.
- [aplicacoes/nextjs/frontend](aplicacoes/nextjs/frontend/README.md): Preservar App Router, page.tsx servidor, main.tsx, TypeScript, Styled Components, Context e Axios. Não copiar runtime HTML nem gerar StateN.tsx. Integrar ao Backend; não simular identidade ou confirmação externa no cliente. Preservar versões congeladas/COMP. Validar fluxos e responsividade; serviços externos são simulados no Mock.
- [aplicacoes/nextjs/backend](aplicacoes/nextjs/backend/README.md): Backend obrigatório para homologação. Preservar Express/CommonJS, Mongoose, JWT, controllers por domínio, validações e permissões. Integrar Frontend e MongoDB de homologação; serviços externos simulados, sem banco produtivo. Manter contratos compatíveis com Mock e não fabricar sucesso em endpoints pendentes.
- [aplicacoes/flutter](aplicacoes/flutter/README.md): Suspenso nesta fase. Preservar código Dart e arquivos existentes; não desenvolver, sincronizar, gerar plataformas ou exigir testes Flutter para concluir jornadas. Reativação somente por decisão posterior do responsável.
- [aplicacoes/mock](aplicacoes/mock/README.md): O responsável considera a estrutura atual correta. Preservar painel, arquitetura, contratos, dados e mecanismos existentes; não reconstruir. Atualizar apenas serviços simulados, dados, respostas, atores e eventos necessários à jornada aprovada. Cobrir sucesso/falha e fluxo entre usuários, sem serviços externos reais. Isolar painel administrativo, cookies, chave e dados. Frontend e Mock consomem API do Backend; testar sem gastos ou credenciais reais.
- [governanca](governanca/README.md): Preservar scripts, manifesto e histórico como diagnóstico legado. Sem fluxo administrativo obrigatório, instalação de hooks, gravação automática ou declaração de hashes conciliados. Não excluir ferramentas sem autorização.

## Uso
Abra index.html por servidor local e consulte READMEs locais. A Central de Execução acompanha evidências e pendências. Nenhuma governança administrativa obrigatória.

## Execução e publicação independentes

Sirva a raiz por HTTP: `python -m http.server 8000` e acesse `http://localhost:8000/`. Configure os links do frontend e painel em `aplicacoes/enderecos.json`. Inicie Backend, Mock e Frontend separadamente; Flutter permanece suspenso. O Next.js usa seu build nativo `.next`; o Mock executa diretamente em Node, com modo remoto HTTPS de homologação. Não existe build global.

No Netlify, o site estático existente falha ao executar `npm run build` na raiz, que não tem package.json. Não publique a raiz integral: o repositório contém material interno. A publicação estática deve usar a seleção de arquivos descrita abaixo. Para o frontend, configure site independente com base `aplicacoes/nextjs/frontend`, build `npm run build` e URL HTTPS do Backend conforme configuração vigente. O Mock é auxiliar independente; o domínio persiste no MongoDB pelo Backend. Frontend e Mock possuem publicações independentes; sua homologação funcional completa é acompanhada na Central de Execução.

O índice estático no Netlify usa `node publicacao/gerar.cjs` como comando de build e `.publicacao-estatica` como diretório de publicação. O gerador seleciona arquivos estáticos versionados dos ambientes listados e mantém fora do artefato as aplicações executáveis e arquivos privados. O Frontend e o Mock continuam com deploy independente. A publicação externa deve ser verificada depois do deploy.

No GitHub Pages, selecione GitHub Actions como origem. O fluxo `.github/workflows/pages.yml` gera a mesma seleção estática em um diretório temporário e publica o artefato em cada atualização de `main`. A raiz do repositório não deve ser usada como origem do Pages.

