# AdvogadoJá Plus — Checklist mestre de conclusão

Versão 1.0 • 13/12/2026 • Documento de execução incremental

## 1. Baseline e escopo

Base de código: `Projeto16_Aplicacoes_Endpoints_Atualizados.zip` (192 arquivos, 37 rotas Next.js). Referência funcional e visual: `projeto_16.zip`, `prototipo/dados/catalogo_telas.json` e `controle/04_Questionario/data.json` (130 telas, 332 estados, 29 jornadas, 110 caminhos, 364 passos; 97 perguntas). Consultar também a Central de Decisões, o manual STACK-001 e o contrato Mock, observando a alteração posterior de topologia em `aplicacoes/docs/API_DUPLA.md`.

A referência não exige 130 rotas: estados, modais e confirmações devem ser implementados na página nativa correspondente. IA jurídica (Q079–084) fica futura; chamados internos substituídos pelo suporte por e-mail (Q089–090). Flutter não será expandido neste ciclo, que trata do Next.js e das duas APIs. Mock é o destino inicial, backend real é independente, seleção explícita e sem fallback.

A inspeção foi estática, sobre o ZIP exportado e o catálogo. Não houve novo build, teste HTTP ou MongoDB nesta elaboração. Os resultados anteriores de 8 testes Mock e typecheck sem erros são registros históricos de `INCREMENTO_ENDPOINTS.md`, não reexecuções. Todos os itens abaixo estão abertos; código parcial não equivale a conclusão. A ordem e a granularidade são propostas de execução, não novas decisões de produto.

## 2. Regra de execução

Executar um ID por vez, ler os requisitos correspondentes, implementar a fatia vertical (React, contrato, Mock, backend, conforme aplicável), atualizar os testes e registrar evidência. Entregar ZIP incremental da pasta `aplicacoes/` sem dependências instaladas, build, dados runtime ou segredos. Preservar alterações anteriores, assets originais e versão congelada. Não criar páginas vazias, StateN, runtime genérico, mock no React, resultados fabricados ou endpoints genéricos sem regra de domínio.

Marcar `[x]` apenas após implementar todo o código exigido pelo item e registrar evidência apropriada. Se faltar integração/ambiente, registrar separadamente **código implementado / homologação pendente**; se faltar código, manter aberto. Build local e provedores externos não impedem implementar a lógica independente. Operações dependentes de provedor devem falhar com segurança até homologação, sem falso sucesso. Não exigir credenciais produtivas.

## 3. Checklist sequencial

### Fundação e autenticação

- [ ] **AJ-01 — Inventário, contratos e navegação.** Q094–097. Mapear cada tela/estado/jornada de referência para rota, componente ou estado React; justificar exclusões. Conferir 37 rotas atuais, links, perfis, parâmetros, menus, estados de carregamento/erro/vazio e contratos HTTP (método, entrada, saída, erros e autorização). Conciliar READMEs e governança com API dupla. Aceite: matriz rastreável, sem destinos inexistentes nem duplicação artificial de páginas.
- [ ] **AJ-02 — Cadastro comum completo.** Q007–019. Campos, máscaras, foto, identidade única, CPF/e-mail únicos, validações, aceites separados e revisão; formulário em memória, sem senha persistida no navegador. Implementar registro real no MongoDB (hoje indisponível), registro Mock e falhas equivalentes. Aceite: cadastro válido, duplicidade rejeitada, dados inválidos bloqueados, foto tratada por contrato e conta ainda não confirmada sem acesso privado.
- [ ] **AJ-03 — Confirmação, login e recuperação.** Q001–006, Q007. Login, reenvio 60 s e limite 5/h, link confirmação 24h e recuperação 60min conforme decisões Node, tokens de uso único, senha segura, erros e reenvio, sessão revogável, destino inicial conforme perfil. Mock permite operador concluir e-mail; backend usa adapter real sem enviar até configuração autorizada. Aceite: sucesso/falha, expiração, repetição, sessão e acesso indevido testados.
- [ ] **AJ-04 — Perfis, sessão e proteção de rotas.** Q007, Q091. Identidade única com áreas Cliente/Advogado/Estudante, alternância de áreas, menus e cabeçalho coerentes, proteção de rotas cliente e servidor, logout atual/todos quando aplicável. Aceite: perfil não autorizado não acessa dados, mudança de área não cria outra conta, logout limpa dados privados; sessão não atravessa ambientes.

### Cliente e busca

- [ ] **AJ-05 — Onboarding Cliente.** Q020–023. GPS ou endereço completo, confirmação da referência, falhas de permissão, localização manual, preferências opcionais e retomada por etapas. Aceite: jornada até Home só após requisitos cumpridos; falhas não apagam referência válida.
- [ ] **AJ-06 — Home, mapa e busca sincronizados.** Q024–030. Mapa com adapter de cartografia aprovado, marcadores, lista, áreas múltiplas, raios 5/10/20 km, disponibilidade, modalidade, distância Haversine, estados vazios, paginação e atualização leve enquanto visível. Índice geográfico backend; Mock usa coordenadas fictícias da mesma base. GPS com critérios Q028; nenhuma localização privada exposta. Aceite: mapa/lista concordam, filtros persistem na sessão, sem busca automática ampliada, dados públicos limitados. Provedor/tiles dependem de homologação de custo/licença.
- [ ] **AJ-07 — Perfil público do advogado e contato inicial.** Q030–031, Q036. Dados autorizados, disponibilidade, área, modalidade, avaliação pública conforme decisão, seleção de tipo/área/descrição e canais. Aceite: sem telefone/e-mail privado antes da aceitação; envio usa ID real retornado pela API.

### Profissional e atendimentos

- [ ] **AJ-08 — Onboarding Advogado.** Q047–056. Seções profissionais, OAB, formação opcional, revisão, intenção de escritório e conclusão independente da validação OAB. Aceite: retomada por etapa, campos e vínculos corretos, acesso condicionado ao estado retornado pela API.
- [ ] **AJ-09 — Validação OAB.** Q044, Q047–056. Complementar endpoints já existentes com comprovantes conforme requisitos, análise, correção, reprovação, aprovação e revisão excepcional. Painel Mock emite resultado para a conta; backend registra análise autorizada. Aceite: somente operador autorizado altera verificação, nenhuma autoaprovação pelo cliente, regras de visibilidade respeitadas.
- [ ] **AJ-10 — Disponibilidade e agenda.** Q027, Q057–060. Agenda semanal, modalidades, raio presencial, horários, transições manuais/automáticas e preferências de atendimento. Aceite: disponibilidade não depende de presença do dispositivo; plano/OAB e mudanças de horário respeitados.
- [ ] **AJ-11 — Solicitação e fila compartilhada.** Q031–035, Q043. Criar uma solicitação por par ativo, descrição e canais, prioridade, ordenação, paginação, prazo 30min/24h, expiração por servidor e contador local. Complementar transições existentes com concorrência atômica e idempotência. Aceite: dois clientes concorrentes não criam duplicidade; expiração e fila consistentes entre atores.
- [ ] **AJ-12 — Aceitar, recusar, cancelar e encerrar.** Q033, Q036, Q039–041, Q043. Estados e botões de ambos os atores, motivo privado obrigatório de recusa, interseção de canais, cancelamento antes do aceite, encerramento após aceite, histórico e notificações. Painel Mock deve simular resposta do advogado na solicitação específica. Aceite: primeira transição válida vence; estado final igual para ambas as partes; operador não edita estado diretamente.
- [ ] **AJ-13 — Contatos liberados e avaliação.** Q037, Q042. Abrir WhatsApp/telefone/e-mail apenas se mutuamente autorizados, confirmação de chamada e retorno externo; avaliação opcional após encerramento, nota geral, critérios opcionais, comentário privado, edição/exclusão e agregados. Aceite: autorização por solicitação, uma avaliação por ID, privacidade e agregados consistentes. Revisão jurídica antes de produção.

### Conta e assinaturas

- [ ] **AJ-14 — Perfil privado e edição.** Q044–046. Nome, nascimento, telefone, e-mail, CPF protegido, reautenticação e confirmação de alterações sensíveis; dados profissionais/acadêmicos; atualização seletiva de campos públicos. Aceite: alteração de e-mail só após confirmação, sessão e identidade preservadas, divergência OAB tratada.
- [ ] **AJ-15 — Catálogo de planos.** Q061. Seis planos aprovados, benefícios e diferenças entre individual/coletivo/estudante; IA explicitamente futura, sem reintroduzir produtos antigos. Aceite: valores e elegibilidade alinhados à decisão; preços de referência/provisórios identificados, sem inventar benefício.
- [ ] **AJ-16 — Checkout, pagamentos e benefícios.** Q062–063. Cartão/Pix, checkout, pendente/falha/expiração/sucesso, webhook autenticado/idempotente, reconciliação. Mock operador responde evento correlacionado; backend adapter Stripe sandbox, sem dados de cartão armazenados. Aceite: só evento confiável libera benefícios; repetição não duplica assinatura; elegibilidade verificada no servidor.
- [ ] **AJ-17 — Ciclo de assinatura e histórico financeiro.** Q064–066, Q071. Renovação, cancelamento efetivo da cobrança (não mera intenção local), vigência, expiração sem carência, restauração, recibos e histórico. Aceite: cancelamento mantém período pago, expiração bloqueia novos benefícios mas preserva atendimentos aceitos e dados; plano estudante independente.

### Escritórios e estudante

- [ ] **AJ-18 — Escritório, dados e permissões.** Q072–073, Q075, Q077–078. Criação/edição, modalidade, CNPJ opcional, proprietário/admin/membro, vínculo único, reautenticação e auditoria. Aceite: acesso restrito por função, alteração sensível confirmada, nenhuma leitura de dados privados indevidos.
- [ ] **AJ-19 — Convites e equipe.** Q074–075, Q077. Convite por OAB/UF/e-mail, 72h, correspondência de identidade, aceitar/recusar/expirar, limites de equipe aprovados, saída, remoção, transferência de propriedade e encerramento. Aceite: vínculo atômico, sem duplicidade, revogação de acesso e histórico preservado.
- [ ] **AJ-20 — Distribuição interna.** Q076–077. Manual padrão, especialidade, disponibilidade e rodízio, fila do responsável quando não há elegíveis, atribuição/reatribuição e auditoria. Aceite: atribuição efetiva não apenas configuração; membro só vê atendimento permitido, concorrência sem dupla distribuição.
- [ ] **AJ-21 — Onboarding e verificação estudante.** Q067–068. Dados acadêmicos e comprovante, aprovação inicial antes do primeiro pagamento, correção/reprovação e área independente. Aceite: Mock resolve pendência; backend processa verificação autorizada; não exige reverificação periódica indevida.
- [ ] **AJ-22 — Cursos e The Members.** Q069–071. Catálogo, detalhes/módulos, Meus Cursos, Meus Acessos, histórico/progresso, acesso externo, ativação/suspensão/restauração automática de direitos; adapter de The Members condicionado à homologação API/SSO. Aceite: sem matrícula individual obrigatória, progresso preservado após expiração e sem duplicar conteúdo; Mock simula eventos do provedor.

### Preferências, suporte e operações

- [ ] **AJ-23 — Preferências, consentimentos e notificações.** Q085–088 e Q027. Salvar só alterações, aviso de saída, falha preserva rascunho, canais opcionais e essenciais, consentimentos, leitura individual/em lote, contador e destino das notificações; FCM por evento conforme escopo. Aceite: sem gravação se nada mudou, sem duplicar notificações, sincronização após confirmação.
- [ ] **AJ-24 — Ajuda, documentos e suporte.** Q089–090. Central de Ajuda, termos/privacidade, formulário e-mail com assunto/mensagem, protocolo e recibo, resposta pela mesma conversa, sem sistema interno de chamados. Aceite: envio correlacionado e erros tratados; Mock exibe correspondência fictícia, backend usa adapter de e-mail.
- [ ] **AJ-25 — Exclusão de conta.** Q092–093. Reautenticação, confirmação, prazo de 7 dias e desistência, suspensão de renovação, resolução de vínculos e solicitações, exclusão/anonimização ou retenção justificada. Aceite: processamento automático e auditável, sem perda indevida de dados de terceiros, notificações; revisão jurídica antes de lançamento.
- [ ] **AJ-26 — Painel Mock central completo.** CONTRATO_MOCK, Q094–096 revisadas. Evoluir painel conectado (hoje pendências/resolução limitadas) para Usuários, Escritórios, Serviços externos, Banco de dados leitura, Histórico, Configurações; filtros, modos manual/automático/falha, relógio controlado, import/export validado, backup/reset, ações por entidade e resultados correlacionados. Aceite: todas as jornadas externas operáveis sem editar dados diretamente; persistência após reinício e segurança administrativa; somente fictício, sem fallback real.
- [ ] **AJ-27 — Paridade de APIs e segurança transversal.** Q043, Q077, Q094–097. Comparar todos os endpoints e schemas, autorização por titularidade, limites, cookies/sessões, CORS/CSRF, validações, erros, concorrência e persistência. Eliminar handlers indisponíveis cujo código esteja no escopo; distinguir provedor não configurado de endpoint não implementado. Aceite: testes de contrato equivalentes para Mock e MongoDB, API real nunca importa/encaminha ao Mock; troca apenas por configuração.
- [ ] **AJ-28 — Fidelidade visual, cobertura e documentação.** Q097. Revisar todos os estados aplicáveis, 29 jornadas e 110 caminhos de referência (excluir/ajustar somente com justificativa aprovada), responsividade, acessibilidade, identidade/Plus/assets originais, componentes e menus compartilhados. Aceite: matriz de cobertura final, comparação visual com referência e registro de evolução na governança, sem aprovar baseline automaticamente.
- [ ] **AJ-29 — Homologação local e entrega.** Instalação reproduzível, lockfiles válidos, typecheck, lint, build, testes HTTP, MongoDB local, navegador e jornadas cruzadas Mock, sandbox de provedores quando autorizada. Executar localmente o que não puder ser executado aqui; guardar evidências e distinguir aprovação de pendência. Aceite: instruções reproduzíveis, nenhuma falha crítica sem tratamento, nenhuma credencial ou dado runtime no ZIP. Não implica autorização de publicação.

## 4. Registro por item

Preencher após cada execução:

| Campo | Registro |
|---|---|
| ID | AJ-__ |
| Requisitos / telas / jornadas | |
| Arquivos modificados | |
| Endpoints e contratos | |
| Testes executados e resultado | |
| Código ainda pendente | |
| Homologação / provedor pendente | |
| Decisões ou desvios a aprovar | |
| ZIP entregue | |
| Estado | Aberto / Código implementado / Homologado |

**Próximo item: AJ-01.** Não iniciar outro sem registrar o resultado do anterior. Se uma dependência externa impedir homologação, registrar explicitamente e prosseguir com código independente sem marcar a homologação como concluída.

## Registro AJ-01 — execução inicial
Inventário e matrizes produzidos: [AJ01_INVENTARIO.md](AJ01_INVENTARIO.md). Item permanece aberto; divergência de jornadas e navegação dinâmica, contratos detalhados e governança pendentes. Sem alterações funcionais. ZIP: Projeto16_Aplicacoes_AJ01.zip.

## Registro de continuidade AJ-01
Em andamento: validação de navegação dinâmica implementada e testada (4 testes); regressão Mock 8 testes. Ver `AJ01_INVENTARIO.md`. Nenhum item marcado concluído.

## Registro AJ-01 a AJ-04 — incremento de identidade
Ver [AJ01_AJ04_EVIDENCIAS.md](AJ01_AJ04_EVIDENCIAS.md). Os quatro itens permanecem abertos porque ainda há código e critérios de aceitação pendentes; não confundir testes locais com homologação. Nova rota `/confirmar-email` (38 rotas); evidências 11 testes Mock, 4 navegação, typecheck sem erros. Base preservada; sem alterações no Flutter ou assets.
