# Política vigente de testes, publicação e APK

Autoridade: DEC-ARQ-001/002/003/004 e DEC-INF-001/002. Esta política operacional não representa testes já executados.

## Ciclo por funcionalidade

1. Identificar decisão, telas/estados e tecnologias afetadas; definir cenários positivos, negativos, limites, falhas e permissões.
2. Preparar dados fictícios e ambiente isolado. Executar os comandos de teste da implementação vigente, documentando o comando exato e a preparação necessária. Não inventar comandos de tecnologias ainda não construídas.
3. Registrar resultado esperado, resultado observado, evidência e situação por tecnologia: pendente, passou, falhou, não aplicável (justificar). Teste manual exige responsável e aprovação registrada.
4. Medir custo e desempenho quando houver serviços pagos: quantidade de consultas, leituras/escritas, carregamentos externos, bytes, latência e erros. Comparar cenário inicial e otimizado; emulador não comprova cobrança real. Usar dados de teste e limites autorizados.
5. Corrigir falhas críticas antes de expor funcionalidade real. Registrar pendências e resultado de nova execução na Central de evolução; não confundir aprovação de regra com implementação ou homologação.

## Matriz mínima de execução

| Tecnologia | Preparação | Testes mínimos | Evidências |
|---|---|---|---|
| HTML/JSON/JS | Sessões e dados fictícios; contratos modulares | Schema, estados, menus, navegação, colapsáveis, responsividade e comparação visual | Saída do validador, matriz de telas/estados e capturas representativas |
| React/Node/MongoDB | Mock e API/banco de teste isolados quando disponíveis | Componentes, estado, contratos de API, autenticação, autorização, consultas indexadas e falhas | Relatório dos testes, logs sem dados sensíveis, contagem e tempo de consultas |
| Flutter/Firebase | Dados fictícios; Emulator Suite e regras quando implementados | Dart, widgets, integração, permissões Firebase, cache, atualização, instalação Android | Relatórios, evidência de regras negando acesso indevido, contagem de operações, versão APK |

## Caso de teste reproduzível: busca na Home

- Pré-condição: perfis fictícios elegíveis, coordenadas de referência, dados dentro/fora de 5/10/20 km e status distintos; registrar cobertura e validade do cache.
- Ações: entrar, selecionar áreas e tipo, aplicar, retornar, aguardar 30 s com tela visível, colocar em segundo plano, simular falha, limpar, escolher raio sem resultados.
- Esperado: lógica OU nas áreas e E com demais critérios; mapa/lista coerentes, filtros preservados, disponibilidade atualizada sem recriar mapa, consultas suspensas em segundo plano, indicação de dados desatualizados, sugestão de ampliação sem alteração automática. Respeitar modalidades e regras vigentes.
- Medição: contar chamadas externas, consultas de disponibilidade, leituras/escritas, bytes e tempo; comparar em conjuntos representativos; registrar o volume de dados utilizado. Sem resultado medido, registrar pendente.

## Etapas de distribuição

| Etapa | Condição de entrada | Condição para avançar |
|---|---|---|
| Demonstração | Fluxos anunciados navegáveis, dados fictícios, sem operação crítica real | Aceite do design/jornada; testes proporcionais ao escopo |
| Validação pré-publicação | Funcionalidades reais implementadas e ambiente isolado | Testes críticos aprovados; permissões, dados, recuperação, consumo e integrações verificados |
| Produção restrita | Infraestrutura definitiva, acesso controlado por convite, backups e monitoramento | Aceite dos clientes convidados, correção de falhas críticas e verificação de publicação |
| Produção pública | DNS/HTTPS e integrações verificados; distribuição nativa quando aplicável | Monitoramento contínuo, evidências e registro de evolução |

## APK Flutter

- Demonstração: APK com configuração simulada; testar instalação e navegação em dispositivo. Não confundir com versão real.
- Produção restrita: build com Firebase autorizado, applicationId e chave de assinatura estáveis; verificar versão, regras de segurança, acesso por convite, instalação e atualização. Proteger chave e segredos; nunca incluí-los no repositório.
- Pública: incrementar versão de build e manter assinatura compatível; verificar canal de distribuição, inclusive Google Play se escolhida. A troca de DNS do site não substitui a distribuição do APK; usar endereço HTTPS estável de API própria sempre que possível.
- A mesma infraestrutura pode atender restrito e público; a restrição deve ser aplicada de forma confiável, não apenas por URL desconhecida. Testes destrutivos e pagamentos simulados permanecem isolados.

## Ficha de teste (modelo, sem resultados presumidos)

```json
{"id":"TC-<identificador>","decisao":"DEC-...","ambiente":"html|react|flutter","versao":"...","precondicoes":[],"passos":[],"esperado":"...","obtido":null,"status":"pendente","evidencias":[],"metricas":{},"responsavel":null,"data":null}
```

Consolidar a situação e referências às evidências no registro de evolução. Não duplicar o histórico nos documentos normativos.

## Casos reproduzíveis: disponibilidade, localização, busca e atendimento (Q027–Q037)

Todos os casos abaixo são especificações de teste, não resultados executados. Repetir em cada tecnologia com dados isolados, relógio controlável e registros de operações. No HTML simular eventos e permissões; no React testar UI/API/banco; no Flutter testar Dart/widgets/regras no emulador e entrega de push em dispositivo real autorizado. Para cada caso preencher a ficha acima, incluindo versões, comandos executados, entradas, resultado observado e evidências.

| Caso | Preparação e passos | Resultado esperado |
|---|---|---|
| TC-027 | Advogado com OAB validada; agenda 08–12 e 14–18; testar limites, override manual, próxima transição; fechar app, retirar rede, desativar push; simular novo pedido; repetir sem OAB validada | Agenda/controle manual determinam status, sem heartbeat; Offline impede novos pedidos mas não interrompe existentes; OAB inválida não aparece; notificações por evento, falhas de entrega não confundidas com disponibilidade. |
| TC-028 | Fixar referência; injetar medições 499/500/501 m com precisão 100 m e 101 m; idade 4:59/5:00/5:01; timeout 10 s; negar GPS, recusar e confirmar; manter app aberto 6 min; retornar; testar endereço e mudança manual | GPS só em abertura/retorno elegível ou ação manual; mudança sugerida a partir de 500 m, confirmada; rejeitar baixa precisão/timeout; referência manual preservada; zero chamadas externas para mera comparação. |
| TC-029 | Fixtures sem profissionais em 5/10/20 km; clicar ou ignorar sugestão; busca online com 45 registros | Sugestões 5→10→20, depois áreas/online, sem consulta até ação; online sem raio, páginas 20/20/5. |
| TC-030 | Perfil mínimo e perfil completo; abrir como cliente sem aceite, após aceite autorizado, terceiro; tentar ler campos privados diretamente pela API/regra; retirar permissão | Somente campos permitidos no payload e interface; opcionais podem faltar; CPF, endereço e coordenadas exatas nunca públicos; contatos conforme reciprocidade. |
| TC-031 | Criar cada tipo com descrição vazia, 500 e 501 caracteres; omitir campo obrigatório; verificar notificações e lista | Campos mínimos exigidos, limite 500, prioridade correta, nenhuma cobrança de honorários, notificação por evento. |
| TC-032 | Dois dispositivos enviam mesmo par ao mesmo tempo, incluindo tipos diferentes; simular timeout após commit e retry; tentar API direta; repetir após estado final e após expiração não materializada | Uma ativa e uma notificação de criação; retry reutiliza resultado; nova solicitação após estado final tem ID novo; validação atômica. |
| TC-033 | Para cada estado, tentar ações de ambos os papéis e terceiro; simular aceite/cancelamento concorrentes; abrir canal e encerrar | Somente transições aprovadas; um registro e histórico com responsável/data; estados finais não reabrem; cancelar só pendente, encerrar após aceite; contato externo não muda estado. |
| TC-034 | Relógio confiável na criação; injetar 29:59/30:00/30:01 e 23:59:59/24:00:00/24:00:01; fechar app, alterar relógio do aparelho, tentar aceite e nova criação | Pendente expira exatamente no limite, aceite tardio negado, novo pedido permitido; sem polling por segundo, histórico preservado; relógio local não autoriza aceite. |
| TC-035 | Mais de 40 pendências com datas/tipos variados e algumas expiradas; navegar páginas, deixar contagem correr e retornar | Prioritárias antes de consultorias, mais antigas primeiro em cada grupo; páginas de 20 com ordem global; expiradas só no histórico; zero leituras por tick. |
| TC-036 | Enumerar máscaras 0..7 dos três canais para cliente e advogado (64 pares); editar permissões antes do aceite; tentar leitura por terceiro e antes de aceite | Interseção não vazia exigida no envio e aceite; somente canais comuns liberados; nenhuma pré-seleção, nenhum dado privado antes do aceite. |
| TC-037 | Para cada canal autorizado e não autorizado, simular app externo presente/ausente, contato inválido, falha detectável, cópia, discador e retorno | Abrir apenas canal permitido, confirmar ligação no discador, aviso e cópia disponíveis; estado/tela preservados; sem gravação de clique nem consulta exclusiva para abertura. |

Para TC-027/031: verificar FCM em primeiro plano, segundo plano e app fechado quando suportado; permissões negadas e ausência de rede não garantem entrega. Medir leituras/escritas, processamento, bytes e custos indiretos com limites autorizados. Para TC-032/034/036: testar autorização no ambiente confiável, não somente na interface; corrigir falhas críticas antes da produção restrita.

## Casos adicionais Q039–Q077

Executar os critérios de aceite dos registros DEC-SOL-008 a 011, DEC-PER-001 a 003, DEC-PLA-001 a 006, DEC-EDU-001 a 004 e DEC-ESC-005 a 007, na Central de Decisões. Cada critério constitui caso pendente nos três ambientes. Usar relógio controlado, eventos duplicados e fora de ordem, dados sintéticos, autorização negativa e falhas de conexão quando aplicáveis. Registrar entradas, passos, esperado, obtido e evidência na ficha de teste. Não confundir captura visual com homologação funcional.


## Aceite complementar Q061 e Q078–Q097

Casos a executar nos três ambientes, conforme aplicabilidade; nenhum caso novo é declarado executado. Consultar os critérios canônicos na Central de Decisões:

- DEC-PLA-007 (061): Testar saldo individual/coletivo, concorrência, reposição, falha, limite de equipe e ausência de cobrança automática.
- DEC-ESC-008 (078): Testar autorização por campo, confirmação, falha e auditoria.
- DEC-IA-001 (079): Validar citações contra documentos recuperados, filtros e ausência de fonte.
- DEC-IA-002 (080): Testar zero resultados, fonte indisponível e ausência de referências fabricadas.
- DEC-IA-003 (081): Verificar referência, link, metadados ausentes e exportação.
- DEC-IA-004 (082): Testar isolamento, desativação do histórico, exclusão individual e geral.
- DEC-IA-005 (083): Testar falhas, repetição idempotente, concorrência, saldo e reposição.
- DEC-IA-006 (084): Testar saldo zero, histórico e ausência de cobrança automática.
- DEC-CFG-001 (085): Testar cinco alterações em um envio, zero gravação sem mudança, falha e sincronização.
- DEC-NOT-001 (086): Testar eventos, preferências, duplicidade e canais obrigatórios.
- DEC-NOT-002 (087): Testar leitura, lote, contador, destino inválido e isolamento.
- DEC-CFG-002 (088): Testar revogação, GPS negado, avisos essenciais e auditoria.
- DEC-SUP-001 (089): Testar envio, confirmação, continuidade pelo e-mail e ausência de dependência de chamados internos.
- DEC-SUP-002 (090): Testar campos, envio, falha, protocolo e prazo operacional.
- DEC-AUTH-007 (091): Testar logout, cache, múltiplos dispositivos e acesso com credencial antiga.
- DEC-ACC-001 (092): Testar desistência, prazo, cobranças, perfis e conclusão.
- DEC-ACC-002 (093): Testar cada perfil, atendimento em curso, titularidade, retenção e terceiros.
- DEC-ARQ-005 (094): Testar round-trip, incompatibilidade, arquivo inválido e reinício.
- DEC-ARQ-006 (095): Testar cliente envia e advogado específico aceita/recusa, pagamento, validações, convites, rastreabilidade, troca de adaptador e bloqueio em produção.
- DEC-ARQ-007 (096): Testar cenário multiator, paridade, troca de repositório, cache e bloqueio em produção.
- DEC-ARQ-008 (097): Comparar IDs, resultados funcionais, capturas e evidências; falha de paridade impede homologação.

## Conciliação vigente — EVO-000008
Testes de suporte: envio, protocolo, confirmação e respostas por e-mail; não exigir Meus Chamados, estados de chamado ou detalhe interno. Testar cotas provisórias de 100 e 200, capacidade de cinco e vigência por ciclo conforme DEC-PLA-007; valores comerciais e homologação ainda pendentes. Mock multiator e equivalência: DEC-ARQ-005 a 008. Consultar critérios vigentes na Central; capturas anteriores não comprovam aprovação funcional.

## Cobertura J01–J11
Executar os roteiros independentes e verificar entradas, saídas, retorno ao menu, permissões e eventos externos. H01 testa efeitos cruzados. Comparar resultados dos três ambientes; avanço guiado não é teste funcional. A cobertura do catálogo não comprova todos os estados ou transições.
