# Frontend Next.js — AdvogadoJá Plus

## Responsabilidade vigente
Preservar App Router, page.tsx servidor, main.tsx, TypeScript, Styled Components, Context e Axios. Não copiar runtime HTML nem gerar StateN.tsx. Integrar exclusivamente ao Mock direto; não simular identidade ou confirmação externa no cliente. Preservar versões congeladas/COMP. Validar fluxos e responsividade; serviços externos são simulados no Mock.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../../../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Backend opcional e integração real futura; Flutter suspenso. Acompanhar em `../../../central_execucao/JORNADAS.json`.

## Operação independente nesta fase

Instale com `npm ci`, copie `.env.example` para `.env.local`, configure `NEXT_PUBLIC_MOCK_API_URL` e inicie com `npm run dev`. Testes disponíveis: `npm run typecheck` e `npm run lint`; build nativo: `npm run build`, execução do build: `npm start`. O frontend usa somente o Mock; backend e MongoDB não são necessários. Para deploy independente no Netlify, selecione a pasta `aplicacoes/nextjs/frontend` como base, execute `npm run build` e use a integração nativa Next.js. Configure `NEXT_PUBLIC_API_MODE=mock` e `NEXT_PUBLIC_MOCK_API_URL` com a URL HTTPS do Mock de homologação antes do build: variáveis `NEXT_PUBLIC_` são incorporadas durante a compilação. Não coloque segredos nelas. O tempo de espera da API contempla o despertar do Render Free. O frontend está publicado no Netlify, na main, com base aplicacoes/nextjs/frontend. Uma resposta de credenciais fictícias inválidas do Mock foi verificada no navegador; login autenticado permanece pendente.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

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


## Instruções locais antigas — histórico não normativo

Trecho histórico abaixo; em conflito com o ciclo atual, prevalecem as regras acima e da raiz. Restrições técnicas e de segurança continuam aplicáveis.

# Regras do frontend
Leia docs/Padrao_Generico_NextJS_Node_MongoDB_v1.1.md e os contratos originais do Projeto 16. Cada página tem page.tsx servidor e main.tsx para conteúdo. Estados React, componentes semânticos, Styled Components, Context e Axios. Não copiar o runtime do protótipo nem gerar StateN.tsx. Não simular identidade ou confirmações externas. Preservar a versão congelada. Build e homologação local foram adiados pelo usuário. Não declarar funcionalidades completas sem evidência.

## Layouts da J01

Boas-vindas usa o Layout A com duas colunas iguais a partir de 768 px. A classificação específica de `j01_macro_layout` na Central de Padrões Visuais define quais telas usam `PublicPage layoutB`. Login, tipo de conta, identificação, termos, documento do cadastro, revisão e conclusão usam margens laterais de 18 px e container fluido de até 640 px. O card ocupa a largura disponível e inclui o padding de 18 px, ou 24 px a partir de 700 px. A configuração do cabeçalho é independente.
