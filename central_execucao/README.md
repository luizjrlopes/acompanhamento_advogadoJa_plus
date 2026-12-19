# Central de Execução — AdvogadoJá Plus

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

## Responsabilidade vigente
Acompanhar J01–J11 e H01, telas únicas, evidências e pendências em JORNADAS.json. Preservar FILA.json e tarefas AJ como detalhamento, sem impor ordem antiga. Conclusão da fase Mock não exige backend real nem Flutter; não declarar teste ou aprovação fictícios. Suspender desenvolvimento em caso de regra de negócio indefinida.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso. Acompanhar em `JORNADAS.json`.

## Acompanhamento dirigido por JSON
`JORNADAS.json` fornece `jornadas` (com `id`, `titulo`, `grupo`, `estado` e referências em `telas`) e o objeto `telas` (registros por ID, com situações por ambiente). A interface carrega essas estruturas em tempo de execução e mostra propriedades adicionais de forma recursiva. Novas jornadas e situações aparecem após atualizar o JSON, sem editar o motor. Não inferir aprovação ou validação de uma implementação existente. `FILA.json` mantém o detalhamento anterior. Para uso da interface, abra por servidor HTTP local.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Central de Execução — AdvogadoJá Plus

Extraia `central_execucao/` na raiz do repositório, ao lado de `aplicacoes/`. Nenhum código é substituído. Comece por [EXECUTAR.md](EXECUTAR.md).

Base: ZIP AJ01–AJ04 (215 arquivos) e questionário do projeto_16 (hash `242ee959d0df52858fa845119dad0b6ba63d651d0a21262727bb41cad4e75005`), commit 26fc3e68 informado na sincronização anterior. Os 29 itens permanecem abertos; os 4 primeiros têm implementação parcial. A central não executa nem homologa código.

| ID | Pacote | Estados mapeados | Critérios agrupados |
|---|---|---:|---:|
| AJ-01 | [Inventário, contratos e navegação](tasks/AJ01_Inventario.md) | 2 | 3 |
| AJ-02 | [Cadastro comum completo](tasks/AJ02_Cadastro.md) | 5 | 2 |
| AJ-03 | [Confirmação, login e recuperação](tasks/AJ03_Autenticacao.md) | 7 | 1 |
| AJ-04 | [Perfis, sessão e proteção de rotas](tasks/AJ04_Perfis.md) | 2 | 5 |
| AJ-05 | [Onboarding Cliente](tasks/AJ05_Onboarding_Cliente.md) | 6 | 3 |
| AJ-06 | [Home, mapa e busca sincronizados](tasks/AJ06_Mapa_Busca.md) | 6 | 1 |
| AJ-07 | [Perfil público do advogado e contato inicial](tasks/AJ07_Perfil_Publico.md) | 8 | 4 |
| AJ-08 | [Onboarding Advogado](tasks/AJ08_Onboarding_Advogado.md) | 5 | 4 |
| AJ-09 | [Validação OAB](tasks/AJ09_Validacao_OAB.md) | 4 | 5 |
| AJ-10 | [Disponibilidade e agenda](tasks/AJ10_Disponibilidade.md) | 11 | 1 |
| AJ-11 | [Solicitação e fila compartilhada](tasks/AJ11_Solicitacoes.md) | 9 | 4 |
| AJ-12 | [Aceitar, recusar, cancelar e encerrar](tasks/AJ12_Transicoes.md) | 17 | 5 |
| AJ-13 | [Contatos liberados e avaliação](tasks/AJ13_Contatos_Avaliacao.md) | 10 | 5 |
| AJ-14 | [Perfil privado e edição](tasks/AJ14_Perfil_Privado.md) | 8 | 5 |
| AJ-15 | [Catálogo de planos](tasks/AJ15_Catalogo_Planos.md) | 131 | 4 |
| AJ-16 | [Checkout, pagamentos e benefícios](tasks/AJ16_Checkout.md) | 3 | 5 |
| AJ-17 | [Ciclo de assinatura e histórico financeiro](tasks/AJ17_Assinaturas.md) | 6 | 5 |
| AJ-18 | [Escritório, dados e permissões](tasks/AJ18_Escritorio.md) | 12 | 4 |
| AJ-19 | [Convites e equipe](tasks/AJ19_Equipe_Convites.md) | 11 | 2 |
| AJ-20 | [Distribuição interna](tasks/AJ20_Distribuicao.md) | 4 | 4 |
| AJ-21 | [Onboarding e verificação estudante](tasks/AJ21_Estudante.md) | 5 | 3 |
| AJ-22 | [Cursos e The Members](tasks/AJ22_Cursos.md) | 16 | 5 |
| AJ-23 | [Preferências, consentimentos e notificações](tasks/AJ23_Preferencias.md) | 9 | 5 |
| AJ-24 | [Ajuda, documentos e suporte](tasks/AJ24_Suporte.md) | 24 | 5 |
| AJ-25 | [Exclusão de conta](tasks/AJ25_Exclusao_Conta.md) | 2 | 6 |
| AJ-26 | [Painel Mock central completo](tasks/AJ26_Painel_Mock.md) | 0 | 6 |
| AJ-27 | [Paridade de APIs e segurança transversal](tasks/AJ27_Paridade_Seguranca.md) | 0 | 1 |
| AJ-28 | [Fidelidade visual, cobertura e documentação](tasks/AJ28_Fidelidade_Visual.md) | 9 | 3 |
| AJ-29 | [Homologação local e entrega](tasks/AJ29_Homologacao.md) | 0 | 4 |

Os estados são destinos candidatos da matriz AJ01, não aprovação de agrupamentos nem cobertura comprovada. Divergência 27/108 vs 29/110 deve ser reconciliada. `referencias/` inclui decisões exatas filtradas por item, com provisoriedade intacta; IA Q079–084 fora do ciclo. Arquivos alvo conferidos no ZIP; novos contratos/algoritmos são propostas técnicas a reconciliar. Não contém patches de código nem testes executáveis de domínio novos.


## Instruções locais antigas — histórico não normativo

Trecho histórico abaixo; em conflito com o ciclo atual, prevalecem as regras acima e da raiz. Restrições técnicas e de segurança continuam aplicáveis.

# Central de Execução — regras locais
Esta pasta orienta a execução; não substitui AGENTS.md da raiz nem os AGENTS de aplicações. Ler EXECUTAR.md e a tarefa corrente. Priorizar código e testes, não relatos. A fonte normativa é o projeto vigente e as decisões aprovadas; os algoritmos e caminhos desta central são especificações técnicas propostas. Em conflito, não alterar regras protegidas. Não ler todas as referências de uma vez. Não inventar resultados, não desativar gates, não marcar tarefas completas por documentação. Não versionar segredos, runtime, dependências ou builds. Sem deploy, gastos ou novas integrações reais sem autorização. Preservar Flutter e IA futura neste ciclo. Registrar mudanças na governança conforme scripts da raiz. Não modificar a baseline visual para fazer testes passar. A entrega via Git substitui ZIPs por incremento nesta rotina conforme preferência do responsável; ZIP de entrega final se solicitado.

A propriedade `execucao_publicacao` de `JORNADAS.json` registra as condições técnicas por ambiente, separadamente da homologação de telas e jornadas.

## Mock: dados de homologação

Em 14/12/2026, após backup e autorização para pausa, os dados fictícios foram conciliados no Supabase: seis usuários, um escritório, duas operações e dois cursos. A repetição foi idempotente; o Render foi reativado, respondeu ao health e retornou as duas pendências pela API. O painel integrado foi recebido posteriormente; sua publicação e a sincronização com o Frontend continuam pendentes de validação.

### Incremento de unificação do painel
O código de `/painel` passa a servir a interface original de sete menus e consumir a API única, sem base paralela no navegador. Testados 31 casos Node, incluindo HTTP com persistência simulada, e os sete menus com Chrome e domínio Node isolado, incluindo cadastro, link e disponibilidade. A migração ao Supabase foi previamente confirmada; não foi repetida nesta entrega. As simulações que ainda não têm equivalente na API foram sinalizadas. O deploy remoto completo, teste HTTP Express e integração autenticada com o Frontend ainda exigem validação. Não marcar jornadas concluídas por este incremento.
