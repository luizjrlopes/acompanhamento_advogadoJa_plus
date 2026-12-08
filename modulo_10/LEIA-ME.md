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

## Central de decisões (submódulo documental)

Na Central de Engenharia, use **Estúdio de Jornadas → Central de decisões → Objetivo e progresso / blocos → Q001…Q093**. Q007 expande as 13 seções da definição multiperfil; o simulador e os exemplos visuais ficam nas seções correspondentes. O conteúdo é apresentado no painel principal, sem um segundo menu documental. O Questionário é um submódulo irmão, preservado integralmente. Em modo avulso, `decisoes/index.html` tem navegação própria. Use o Live Server habitual.

`decisoes/registro.json` registra as sete respostas explicitamente aprovadas em conversa, com Q007.1 e Q007.2 no documento multiperfil. O catálogo de perguntas vem de `questionario/questionario.json`, sem duplicar os 93 IDs. Q008–Q093 permanecem pendentes nesta rodada, não necessariamente sem decisão em todo o Estúdio. Esta é uma documentação de revisão, não novo registro canônico: C01-D13 já contempla parte de Q001–Q005; Q006 e as novas regras multiperfil precisam de reconciliação com o Estúdio antes de implementação autorizada. Não grava no questionário, localStorage ou `estudo.json`.
