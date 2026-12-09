# Estúdio de Jornadas — módulo 10

Abra o `index.html` da raiz pelo Live Server habitual do projeto. Entre em **Estúdio de Jornadas → Sequências propostas**. O menu da Central contém os blocos, jornadas, subjornadas e etapas gerados pelo `estudo.json`; não existe segundo menu lateral quando integrado. O index do módulo também funciona isoladamente com menu próprio. Recarregue o JSON pelo botão ou recarregue a página; não há dependência de Python, instalação ou servidor adicional. Seleção manual é reserva para abertura direta do arquivo.

## Escopo e leitura

João (C01), 15 telas declarativas, 4 caminhos propostos. A aba Visual contém prévia e documentação visual hierárquica. Rotas, dados, regras, dependências e revisão apresentam seções contínuas; detalhes técnicos e JSON permanecem disponíveis. Blocos iniciais: Autenticação, Cadastro comum, Onboarding do Cliente, Chegada à Home. Regras transversais e decisões são vinculadas por IDs, e telas reutilizadas por referência.

## Fonte de verdade e evolução

- Front e M1 atual descrevem o que está implementado. O Estúdio concentra as novas definições e aprovações; o M3 é histórico, não autoridade.
- A prévia usa o contrato visual original, não React; contratos herdados ainda podem divergir do Front. Não significa homologação.
- M2 fornece header, título, marca e menu. A origem aparece nas definições e dependências. Sem M2 disponível, usa-se reserva do JSON explicitamente sinalizada. Propostas de mudança compartilhada usam `study.componentOverrides`, sem escrever em M2.
- `study.journeys` controla a árvore de navegação; `study.blocks` referencia páginas e decisões; `study.pageMeta` contém fontes, regras e rotas; `study.decisions` registra decisões e pendências; `study.variables` contém definições de dados.
- A aba Dependências calcula usos de componentes e ocorrências **dentro do recorte carregado**, não todos os consumidores do aplicativo. Na implementação em lote, procurar impactos fora do recorte.

Durante a revisão, alterar só `estudo.json`. Na implementação autorizada, sincronizar Front/Mock, M1, M2, M4 e planejamento/evidências (M5–M7/M9) conforme impacto. Não forçar sincronização com M3 nem remover o histórico. Consulte `AGENTS.md`.

## Laboratórios de jornadas — execução sequencial

No menu principal, abra **Estúdio de Jornadas → Laboratórios de jornadas → Cliente → João — Cadastro e onboarding** e selecione um dos quatro caminhos. A Splash avança automaticamente após dois segundos. Os demais avanços ocorrem pelos próprios botões da tela, com preenchimento fictício inicial. Os dados alterados transitam entre cadastro, revisão, Login e confirmação de localização. O painel mostra etapa atual, histórico e estado simulado; é possível reiniciar ou estudar a tela atual. O laboratório termina na Home, sem executar funcionalidades pós-Home.

A permissão de localização é simulada e determinada pelo caminho selecionado; as cidades são uma amostra de quatro UFs, não um catálogo de produção. O resultado de GPS não utiliza o dispositivo. As credenciais e demais dados são fictícios. Validações são mínimas e não representam homologação. Ações fora do recorte (Google/Apple, recuperação de senha, leitura de documentos legais, funções da Home etc.) não executam navegação real; alternar caminhos reinicia a simulação. Dados ficam em memória e não são persistidos em produção ou após recarga.

Jornadas de estudo e laboratórios são gerados do mesmo `estudo.json`. Para acrescentar Felipe ou outros personagens, registre a sequência, o contexto inicial e as ações de laboratório por referência de nó conforme `AGENTS.md`. O módulo 8 de Laboratórios permanece inalterado. Continue usando Live Server, sem instalação adicional.

## Catálogo expandido
A estrutura inclui 29 jornadas com caminhos de Cliente, Advogado e integração. O João original e suas ações permanecem. As novas prévias são contratos declarativos obtidos dos cenários M1 a 390 px; use Avançar etapa nos laboratórios guiados. Não são execução real do Front, nem homologação. A edição de campos fica em memória por ocorrência; as operações entre páginas não estão implementadas nos caminhos guiados. A cobertura do catálogo está em study.coverage.

## Questionário de decisões

O questionário autocontido está disponível em [questionario/index.html](questionario/index.html). Ele usa dados separados em `questionario/questionario.json`, estilos em `questionario/style.css` e lógica de interface em `questionario/app.js`. Abra pelo mesmo Live Server do M10 para permitir a leitura do JSON. As respostas ficam no armazenamento local do navegador; use Backup JSON para exportar/importar respostas entre sessões ou Exportar decisões para Codex para gerar o resumo Markdown. O questionário é auxiliar de coleta: respostas não alteram `estudo.json` nem aprovam decisões automaticamente. A base importada declara como origem o Estúdio 1.0.4; antes de usar as perguntas para definir pendências atuais, reconcilie-as com o `estudo.json` vigente (incluindo C01-D13), pois perguntas anteriores podem repetir decisões já aprovadas.

## Submódulos documentais — Questionário e Central de decisões

Os dois submódulos compartilham a árvore da Central de Engenharia, sob Estúdio de Jornadas (M10), e preservam navegação avulsa. São independentes: `questionario/` mantém as perguntas e respostas locais; `decisoes/` mantém somente decisões tomadas, de qualquer origem, com IDs próprios e escopos. Ver `questionario/README.md` e `decisoes/README.md`.

### Instalação desta atualização parcial

O pacote contém a pasta `modulo_10/` completa e os dois arquivos de integração na raiz: `index.html` (frames dos submódulos) e `motor.js` (árvore, roteamento e mensagens). Mescle na raiz do projeto, mantendo os caminhos. Faça backup/commit antes; compare o `estudo.json` com sua versão mais recente para não sobrescrever alterações feitas depois do ZIP-base. `estilo.css` e `configuracao.js` da raiz, outros módulos e aplicações não são distribuídos nem alterados. Abra a raiz pelo Live Server habitual; não é necessário novo servidor ou dependência. O modo avulso do Estúdio também possui links para os dois submódulos.

A atualização de menu é uma alteração técnica de integração documental autorizada, não mudança do renderizador de jornadas ou do contrato visual. A base de perguntas e o estudo permanecem byte a byte iguais ao ZIP de referência. Q001–Q007 e seus desdobramentos foram consolidados na Central a partir das aprovações desta conversa; o questionário não teve as respostas importadas automaticamente. Veja `decisoes/README.md` para regras de evolução e `decisoes/VALIDACAO.md` para o alcance dos testes.

## Atualização de decisões — 08/12/2026

Central ampliada para 45 registros aprovados, cobrindo Q001–Q023, Q047–Q060 e Q072–Q074 (40/93 questões resolvidas, incluindo Q017 dispensada). Ver `decisoes/PROGRESSO.md`, `decisoes/CONCILIACAO.md` e `docs/Paralelo_Tecnico_Cadastro_Onboardings_V1.md`. Não houve alteração de respostas locais do Questionário, estudo visual, motor ou aplicações. Próxima revisão: Q024, quando autorizada.
