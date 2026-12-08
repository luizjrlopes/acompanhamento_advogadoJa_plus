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
