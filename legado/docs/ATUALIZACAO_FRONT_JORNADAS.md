> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# AdvogadoJá Plus — atualização do Front e do Mock

## Escopo

Implementação autorizada das telas e jornadas consultadas em `docs/auxiliar`, preservando Next.js App Router, React, TypeScript, Styled Components, Axios, Context e o mock já existente. A pasta auxiliar foi consolidada com a revisão dos headers, menus e onboarding. O Front não utiliza iframes ou os catálogos HTML como renderizador. Os formulários reaproveitam as especificações de campos das telas; as telas novas são componentes React com ações de domínio.

A aplicação deve parecer um produto: sem selo de ambiente simulado, metadados de protótipo ou botão de aprovação fictícia para o usuário. Os dados de execução são do Mock local, e os efeitos de suas ações são registrados e persistidos. O painel de engenharia permanece separado para administrar cenários, aprovações, falhas e validações. Não enviar dados ou documentos reais ao Mock. Não há pagamentos, mensagens, chamadas externas nem validações oficiais neste ambiente.

## Execução

A partir da raiz `projeto_13`:

```sh
cd aplicacoes/front
npm ci
npm run dev
```

Abrir `http://localhost:3000/app/` (ou `/entrar/`). Usar Node.js 22, conforme o projeto. Para a exportação estática, utilizar `npm run build`, com as variáveis de ambiente de homologação documentadas em `.env.example` e na configuração de publicação existente. A saída é `aplicacoes/front/out`.

Contas iniciais de teste, apenas para desenvolvimento: `cliente@example.test` e `advogado@example.test`; senha `demo1234`. Os demais usuários e casos estão em `dados/aplicacoes/usuarios.json`. O painel administrativo local é acessível em `/projeto_13/aplicacoes/mock/index.html` quando o Front está rodando no modo padrão. Aprovar OAB, confirmar pagamento ou validar dados acadêmicos pelo painel; o Front acompanha a atualização. As assinaturas são ativadas somente após as condições do mock. Não usar credenciais, cartões ou documentos verdadeiros.

## Entregas

- Rotas funcionalmente mapeadas a partir da documentação auxiliar, com endereços legados preservados. Arquivos `page.tsx` de rotas novas usam componentes React; aliases das telas existentes reutilizam sua implementação.
- Layout de conta, header e title bar compartilhados. H2 nos onboardings, H3 nas áreas autenticadas. Menu Cliente/Advogado condicionado à OAB, assinatura Estudante, benefício `jurisprudencia` e vínculo de escritório. Identidade do perfil preservada.
- Home Advogado, análise/aceite/recusa/encerramento de atendimento, estado OAB, agenda, preferências, perfil profissional, planos, pagamentos, convites de escritório, equipe, distribuição, cursos, progresso, suporte, notificações, autenticação existente e onboarding.
- Pesquisa jurisprudencial local com 358 ementas do arquivo STJ fornecido e duas referências ITBI separadas como sínteses; histórico e salvos persistidos por conta. Leitura individual, fonte de consulta e impressão. Não há chamada a um modelo de IA nem consulta automática aos tribunais.
- Estado persistido no mesmo repositório local do Mock, consumido pelo adaptador Axios. As ações não simplesmente avançam para uma tela de sucesso.

## Decisões e limites

1. A identificação do produto e os estados funcionais são apresentados sem avisos de laboratório no Front. O README e o painel de engenharia conservam a identificação do ambiente. A versão preliminar dos documentos legais permanece identificada como tal. As restrições originais de credenciais fictícias foram mantidas.
2. As confirmações externas de pagamento e OAB, e as decisões de validação acadêmica, continuam no painel de Mock. Os valores monetários vêm dos seeds existentes, não de nova definição comercial. O plano acadêmico exige validação conforme a regra existente. Para IA, foi usado o benefício `jurisprudencia` e o limite de 100 consultas mensais do catálogo de telas, aplicado no armazenamento local; não é a aprovação do modelo comercial nem consumo de tokens real.
3. Os cabeçalhos e os menus seguem as referências auxiliares. As telas novas foram organizadas com os componentes, rótulos e campos previstos, mas a paridade visual exata de todas as variações do catálogo e dos estados de Planos não foi homologada. Há fluxos cujo conteúdo depende de serviços ainda ausentes: envio binário de documentos (o mock registra o nome do arquivo), The Members, login social, geolocalização/rotas reais, WhatsApp/telefonia, autenticação e autorização de produção, faturamento, e IA externa. Não foram criadas integrações reais com esses provedores. O mapa mantém os dados e representação local existentes. O usuário pode confirmar e registrar a intenção de contato no Mock, não iniciar uma chamada real.
4. O projeto de produção necessita validação de backend, autorização e contratos. O controle local é para funcionamento coerente em desenvolvimento, não segurança de produção. As rotas novas foram associadas à documentação; sua presença física não garante a homologação de cada ação ou de todas as variações.
5. Preservada a estrutura de módulos da Central, sem reescrever os contratos canônicos e sem aprovar regras de negócio por conta própria. Não incluídos diretórios gerados (`node_modules`, `.next`, `out`, `public/projeto_13` e cache TypeScript): as dependências são restauradas pelo lockfile e o script `prepare:central` prepara o ambiente. Evita-se entregar uma exportação desatualizada como se fosse a nova aplicação.

## Verificação executada

- `npm run typecheck`: aprovado.
- `next lint`: aprovado, com avisos de hooks/imagens/exportação anônima; sem erros.
- `node aplicacoes/mock/teste.mjs`: aprovado.
- `node aplicacoes/mock/teste-dominios.mjs`: aprovado (o teste de aceite passou a aprovar OAB antes da ação, conforme a nova restrição).
- `node aplicacoes/mock/teste-jornadas.mjs`: aprovado. Testa localização e contato, validação OAB/Estudante, assinatura e permissão, aceite/encerramento refletido no Cliente, agenda, convites, suporte, IA, salvos, persistência após nova instância e perda de acesso após cancelamento.
- Inventário: 132 IDs (incluindo a segunda leitura de referência), todos os endereços do mapa cobertos por arquivos de página; 183 `page.tsx` ao total, incluindo legados, aliases e rotas compartilhadas por perfil.
- Tentativa de `next build`: bloqueada pela dependência SWC. O ZIP fornecido continha `@next/swc-win32-x64-msvc`, e a execução Linux tentou obter `@next/swc-linux-x64-gnu`; falhou por DNS (`EAI_AGAIN registry.npmjs.org`). O build de produção e o teste visual/navegação em navegador do Front atualizado NÃO foram concluídos. Nenhum arquivo de exportação antigo foi apresentado como novo. Após `npm ci` em ambiente com rede, executar build e revisar as jornadas visualmente.
