# Expansão do Estúdio — validação

Base: modulo_10.zip mais recente, versão de estudo 1.0.4. Fontes adicionais: catálogo M1 e cronograma M5 do último ZIP completo.

- 135 telas, 180 estados visuais, 29 jornadas, 109 caminhos, 369 etapas; 156 rotas e 282 ocorrências do catálogo de origem (264 referenciadas diretamente e 18 substituídas pela revisão C01).
- H02 é checklist sem sequência de telas, mantido em study.coverage.
- 18 decisões e 5 caminhos anteriores de C01 preservados; dois caminhos de consulta a documentos legais incluídos.
- 13 blocos. Nenhuma aprovação nova atribuída.
- Chromium: carga do JSON, renderização de 180 estados sem exceção ou componente não resolvido, percursos guiados C02/C04/A01/A09/A13/H01, entrada interativa C01 até Login. Sem erros JS no teste. HTTP externo interceptado no teste; Live Server local não testado.
- As novas telas foram capturadas de cenários do M1 a 390 px; são contratos declarativos, não cópia executável do React. Capturas podem conter dados vazios, estados sem registros e diferenças responsivas.
- Os novos caminhos usam avanço guiado; campos editáveis persistem por ocorrência apenas durante a sessão, sem execução de operações reais ou propagação automática de todos os campos. Os caminhos interativos originais de João são preservados, não re-homologados integralmente.
- Outros módulos, Front, Mock e M8 não alterados. Rotas que não estão no catálogo M1 não foram incluídas sem curadoria.
