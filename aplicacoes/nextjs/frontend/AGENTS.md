# Frontend Next.js — instruções locais

Leia [../../../AGENTS.md](../../../AGENTS.md) e README.md local. As 19 decisões da raiz prevalecem sobre referências históricas conflitantes.

Preservar App Router, page.tsx servidor, main.tsx, TypeScript, Styled Components, Context e Axios. Não copiar runtime HTML nem gerar StateN.tsx. Integrar exclusivamente ao Mock direto; não simular identidade ou confirmação externa no cliente. Preservar versões congeladas/COMP. Validar fluxos e responsividade; serviços externos são simulados no Mock.

Registrar evidências e pendências em `../../../central_execucao/JORNADAS.json` quando aplicável. Não declarar conclusão sem critérios da fase atual.

O deploy é independente; configure a URL HTTPS do Mock via NEXT_PUBLIC_MOCK_API_URL no build. Não habilitar backend real nesta fase.
