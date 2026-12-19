# Plano de criação J01–J03
## Ordem
1. B00: conciliar AGENTS históricos com autorização atual; configurar backend e mock; manter Flutter intacto.
2. Contratos: /v1/login, register, resend, recover, reset, confirm, session; adicionar /v1/social/start e /v1/social/finish; /v1/onboarding/legal GET/POST; /v1/onboarding/client GET, geocode POST, complete POST; PATCH location/preferences. Preservar envelopes atuais.
3. Mongo: legal_documents, user_consents conforme modelo V2; identidade social e challenge como extensão proposta. Índice único provider+subject; TTL challenge; documentos imutáveis por perfil/tipo/versão; aceite vinculado a usuário e documento. Não criar CPF fictício para social.
4. Mock: Google/Apple sucesso, cancelamento, falha, conta existente e nova; challenge opaco, uso único; não aceitar e-mail arbitrário como prova. Apenas ambiente simulado explicitamente configurado. Geocode e reverse com municípios fictícios controlados; falha quando desconhecido. Outbox protegido, painel de aprovação existente.
5. Backend: implementar contratos, validar entradas e perfil, autenticar sessão, registrar aceites idempotentes, bloquear acesso cliente até conclusão. Recuperação neutra, token hash/TTL/uso único, revogar sessões. Reenvio retorna retryAfter inclusive falha controlada. Não registrar segredo em log.
6. Frontend J01: splash, boas-vindas, login cinco estados, cadastro tipo/identificação/revisão/conclusão, confirmação de e-mail; social novo segue identificação e perfil, existente segue destino autorizado. Sem termos no cadastro.
7. J02: recuperação e redefinição, validação, feedback neutro, token inválido/expirado/usado, retorno login.
8. J03: localização inicial/manual/negada/confirmada, alteração, preferências, termos e privacidade em leitura dedicada, dois aceites, conclusão, entrada Home. Retomar progresso do servidor; não permitir avançar sem dados válidos. Leaflet com atribuição, erro/retry e sem marcador fictício apresentado como real.
9. CSS: usar V9 por família, comparar structure/styleRefs e shared CSS; centralizar tokens; manter header/menu. Home: preservar filtros e implementar mapa/lista sem ampliar funcionalidades J04.
10. Exportar árvore JSON, imagens originais, índices sincronizados; código fonte dentro de content. Atualizar checklist como escrito/não testado.
## Contratos novos propostos
social/start {provider, scenario} -> {challenge, status}; social/finish {challenge} -> authenticated/destination ou registrationRequired/draftToken ou cancelled/error. Cenário só em modo mock. Documento GET por perfil e tipo -> {id,type,profile,version,text,publishedAt}; POST aceite {terms:{id,version,accepted:true},privacy:{id,version,acknowledged:true}} -> accepted. Geocode {city,uf} -> {lat,lon,city,uf,simulated}; reverse {lat,lon} -> município ou indisponível. Manter compatibilidade temporária de clientes antigos apenas se não enfraquecer validação.
## Decisões técnicas propostas
Nomes de novas rotas e modelos são propostas, não decisões históricas. Usar user_consents em vez de legal_acceptances por aderência ao modelo. Documentos provisórios apenas em ambiente simulado; publicação oficial requer texto aprovado. Não vincular contas sociais automaticamente por e-mail. Não declarar equivalência visual sem navegador.
## Critério de saída
Todos os arquivos do manifesto escritos; cada estado da matriz associado a implementação e ações; contratos frontend/backend/mock coerentes; nenhuma lacuna conhecida omitida. Testes e homologação ficam para o usuário. O manifesto é plano inicial, não prova de inventário exaustivo de dependências.


## Execução no ambiente local do Codex
Projeto 19 é destino exclusivo; acompanhamento é referência somente leitura. Localizar ambas as pastas pelo nome informado pelo usuário, sem assumir caminho absoluto. Comparar a versão local do protótipo, centrais e contratos com as referências exportadas; registrar divergências por ID e decisão. A versão aprovada mais recente prevalece, não simplesmente o arquivo mais novo. Não copiar código histórico por cima de alterações atuais.

## Fechamento do inventário antes da escrita
Para cada uma das 25 ocorrências da matriz, usar contratoVisual (árvore completa e regras de estilo), estadoOficial, dados, interacoesContrato e roteiros. Mapear cada elemento interativo para handler, validação, transição, endpoint e persistência quando aplicável. Para elementos puramente visuais, mapear componente e tokens. Cruzar interações externas do acompanhamento quando o contrato não as listar. Resolver imports relativos e aliases a partir de tsconfig/package.json locais; incluir dependências transitivas necessárias no manifesto. Registrar caminho, operação, responsabilidade, entradas, saídas, dependências e critérios. Não iniciar código até que todas as linhas estejam resolvidas ou haja impedimento explicitamente identificado.

## Sequência de construção e critérios
B00: configuração explícita de modo, envelopes de erro, sessão, adapters externos, tokens Main e guard; preservar compatibilidade.
J01: implementar os 11 estados oficiais, incluindo falha e cooldown de reenvio; social start/finish com identidade verificada pelo simulador, cancelamento e erro; novo usuário completa identificação sem CPF fictício. Cadastro sem consentimentos. Revisão preserva dados sem armazenar senha persistentemente.
J02: recuperação neutra para conta existente/inexistente, indisponibilidade, token expirado/inválido/usado, redefinição e revogação de sessões. Preservar textos oficiais e rotas.
J03: retomar etapa persistida; GPS, permissão negada, município manual, indisponibilidade, confirmação Leaflet, preferências, leitura separada dos dois documentos, aceite versionado e conclusão idempotente. Servidor bloqueia recursos protegidos antes da conclusão. Home apenas ponto de chegada, preservar J04.
Mongo: legal_documents e user_consents, índices e versões imutáveis; sem texto oficial inventado. Mock oferece cenários determinísticos e paridade de envelopes. Frontend não contém fixtures de domínio.
Encerramento: conferir estaticamente cada arquivo e estado; atualizar checklist e matriz com caminho e evidência de código; exportar árvore, sem executar testes/build/servidores. Não declarar homologação.

## Exportação
ZIP final do Projeto 19: AGENTS.md físico na raiz, visualizador e inicializadores; data/files espelha caminhos lógicos com sufixo .json; data/assets mantém bytes originais. UTF-8 sem BOM, ensure_ascii=False; atualizar hashes, tamanhos, índices e referências. Não inserir código avulso em data. Não modificar acompanhamento.
