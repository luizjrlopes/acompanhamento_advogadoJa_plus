# Inventário — organização documental V1

- 74 arquivos em `docs/` (inclui índices e leitura inicial).
- 31 arquivos anteriores transferidos integralmente para `legado/`, além de 16 versões mistas arquivadas e do ZIP de originais.
- 122 arquivos transferidos para `pendentes_revisao/`.
- 0 links locais a materiais indisponíveis retirados dos documentos ativos.

A classificação se baseou no inventário da revisão anterior: documentos atualizados permaneceram, exceto versões declaradamente superadas e a tela histórica de convite recusado; documentos sem revisão explícita ficaram pendentes. Relatórios históricos foram arquivados. Os trechos antigos anexados às versões vigentes foram removidos e as versões integrais preservadas. Não há nova aprovação funcional.

## Validação

Comparação byte a byte: `estudo.json`, `registro.json`, `questionario.json` e motor `index.html` do M10 não foram alterados. Todos os arquivos da entrega anterior continuam presentes no mesmo caminho ou em arquivo de destino registrado. Não houve teste visual nem alteração do Front/Mock/outros módulos. O inventário anterior foi arquivado.

## Instalação

Faça backup e substitua integralmente `docs/` e `modulo_10/`, não apenas sobreponha arquivos. Copie `legado/` e `pendentes_revisao/` para a raiz do projeto e retire o antigo `referencias_anteriores.zip` da raiz, pois agora está dentro de `legado/`. Outros módulos não são substituídos.
