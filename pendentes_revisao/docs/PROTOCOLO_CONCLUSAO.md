> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Protocolo de conclusão sequencial — Projeto 14

> **Atualização de autoridade (M10):** a revisão é conduzida pelas sequências propostas e blocos do Estúdio (`modulo_10/estudo.json`), conforme `modulo_10/AGENTS.md`. Front/M1 são a referência observável atual; M2 é a fonte dos componentes. M3 está obsoleto: preservar como histórico, sem usá-lo para definir produto nem exigir sincronização. M5 permanece planejamento/evidências; M9 consolida a execução por ID, sem duplicar decisão ou forçar uso da transação antiga. Em caso de conflito, esta regra prevalece. Durante revisão editar somente o JSON; na atualização em lote autorizada, avaliar impacto nas fontes pertinentes, executar testes e registrar evidências.


## Objetivo e ponto de partida

Concluir o produto percorrendo a experiência real do usuário, começando pelo Cliente desde a Splash. Não reconstruir o entendimento, não redesenhar o catálogo e não abrir nova aprovação visual geral. O Front atual é a referência de implementação; as jornadas são prévias dele. Estúdio e Banco registram as novas definições e os dados; divergências são lacunas a resolver, não autorização para inventar regras.

**Fonte de trabalho:** Estúdio M10 → Sequências propostas, telas e blocos. O plano anterior no M5 (`dados/modulo_5/cronograma.json`, objeto `review`) preserva a cobertura C01–C13, A01–A15 e H01–H02 e as evidências; não determina a ordem da revisão atual. Cada linha possui caminhos, cada caminho possui etapas com ID estável, rota, ID da tela, perfil, estado, contexto e referência exata `[a,t,v,s]` do catálogo. `bridge: true` identifica junções de cenários que devem ser verificadas no Front/Mock. As prévias têm estados independentes: clicar entre elas não prova uma transição real. O índice de referência deve ser regenerado e conciliado por identidade semântica quando o catálogo mudar; nunca reutilizar cegamente um índice deslocado.

## Procedimento obrigatório para agentes

1. Leia `AGENTS.md`, `aplicacoes/AGENTS.md` e este protocolo. Leia o JSON do Estúdio e retome a sequência, tela ou bloco em revisão; preserve decisões anteriores e consulte evidências do cronograma quando pertinentes. Se o usuário indicar outra linha, registre a mudança de foco, sem apagar a fila.
2. Abra a prévia correspondente, a rota real e seus componentes, serviços e ações. Leia os componentes M2, Banco e Mock aplicáveis; consulte os documentos auxiliares quando houver lacunas. Extraia as informações já existentes: não peça ao usuário para validar novamente informações inequívocas. Não suponha que uma associação candidata de tabela ou uma condição de prévia está implementada.
3. Em cada etapa, verifique a entrada real (origem, pré-condição, sessão e perfil), saída/retorno, campos e validações, variáveis/estados, ações e transições, persistência e efeitos em outras telas e permissões. Distinguir condição observada, regra definida, implementação e evidência. Testar comportamento positivo, negativo e persistência quando aplicável. Registrar somente diferenças, exceções e pendências; reaproveitar definições compartilhadas pelo ID da tela e pela regra de negócio, mas verificar a transição e o contexto de cada ocorrência. Não marcar todas as ocorrências como aprovadas automaticamente.
4. Apresente somente decisões reais de produto não inferíveis com segurança (ex.: benefícios, elegibilidade, preço, permissões ou integração). Agrupe decisões relacionadas. Nunca invente respostas comerciais, legais ou de segurança. Uma decisão pode atender várias etapas, mas deve ter um único ID no Estúdio, reutilizado na consolidação M9, regra, rotas, campos/tabelas, impactos e critérios de aceite. Vincule esse ID às evidências no Módulo 5.
5. Na atualização em lote autorizada, atualize Banco (M4), tarefas (M6), entregas (M7) e componentes (M2) quando afetados; não crie registros duplicados. M3 permanece histórico. Se usar a transação legada da Central, confira hashes, conflitos e efeitos no M3, sem torná-lo fonte de verdade. Defina explicitamente qualquer alteração física de schema/migração; associação de documentação não implementa banco. Implementação autorizada deve usar arquitetura e componentes existentes e manter a experiência real do produto; o Mock persistente simula a camada de serviço, não exibe metadados de laboratório na interface. A decisão aprovada não implica execução de código sem autorização. Não alterar o Projeto 13.
6. Teste no ambiente disponível e registre arquivo, comando, caso, resultado e bloqueio. Depois de mudança no Front, atualize as prévias do M1 a partir dele e revise as referências das linhas. Não marque como homologada uma tela com integração necessária não testada. Não atribua resultado fictício a SDKs ou provedores. Registre pendências externas com ID, condição de aceite e dependências; avance somente para etapas independentes, retornando às pendências antes da homologação final.
7. Salve etapa, observações, checklist e evidência no cronograma (exporte e reconcilie com o arquivo do projeto; armazenamento de navegador não escreve arquivos). Avance na linha, não em módulos isolados. Reutilize o registro anterior quando a mesma tela reaparecer; reabra apenas o aspecto impactado por nova decisão/defeito. Ao terminar a linha, encerre apenas os casos comprovados. A próxima jornada é definida pelas sequências propostas do Estúdio. Não criar novo plano paralelo.

## Situação e evidências

- Pendente: ainda não concluída, inclusive lacunas não decididas.
- Definida: regra, entradas/saídas e efeitos consolidados com referência.
- Sincronizada: módulos afetados reconciliados; registrar referência de decisão e arquivos.
- Implementada: comportamento implementado; evidência de código/teste disponível.
- Homologada: cinco critérios do checklist atendidos com evidência real. Não confundir conferência de prévia com homologação do Front.
- Bloqueada: indicar motivo, dependência e próximo teste. Pode avançar em etapas independentes; o bloqueio permanece aberto.

Os percentuais das linhas C/A/H01 representam exclusivamente a fração de ocorrências homologadas, não esforço ou aprovação comercial. O cronograma geral não deve ser editado manualmente para declarar concluída uma linha sem evidência. H02 exige classificação de todas as páginas fora do catálogo, teste integrado, build, segurança e resolução das pendências impeditivas. A classificação não autoriza exclusão. As sete pendências P14-001–007 são mantidas. A visão histórica de revisão sequencial do Módulo 5 conserva os registros de planejamento; o Estúdio concentra as novas definições sem duplicar regras no Módulo 9.

## Primeira linha — C01

Comece pela Splash `/app`, boas-vindas e Login. Siga cadastro Cliente, retorno ao Login, onboarding e Home, nos caminhos registrados. Confirme as junções com execução real. Teste os ramos de cidade manual, localização indisponível e leitura legal. Google/Apple e documentos oficiais já têm pendências P14-001–003: não bloquear todas as etapas independentes nem declarar essas integrações prontas. C02 revisa conta existente e sessão; C03 recuperação e redefinição. As próximas linhas constam no cronograma. A01 reaproveita autenticação e cadastro compartilhados; não duplica regras.

## Cobertura e segurança de atualização

H01 cruza contas reais de teste com a mesma solicitação, atendimento e assinatura, verificando efeitos e revogação; referências de prévia são pontos de inspeção. H02 classifica as páginas do Next ausentes no inventário (alias, entrada, tela adicional ou rota indevida) e verifica também situações sem roteiro, incluindo exclusão profissional e acesso inválido. Não inventar rotas. O inventário não prova cobertura de todos os estados. Refaça a verificação de rotas quando houver mudanças. Nunca substituir código que o Codex ou outro desenvolvedor esteja alterando sem reconciliação.

## Registro de cada sessão de trabalho

Informe linha, caminho e etapa; fatos extraídos e origem; decisão/pendência se necessária; alterações efetivamente aplicadas; testes e resultado; próxima etapa. A atualização de um arquivo ou a passagem de um teste unitário não equivale à homologação completa.
