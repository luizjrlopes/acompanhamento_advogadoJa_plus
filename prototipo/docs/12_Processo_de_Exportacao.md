# AdvogadoJá Plus — Processo de exportação

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Fontes e saídas

`exportar.py` é o exportador vigente do HTML. `assemble()` lê cabeçalho do contrato, catálogo, JSONs de layout/componentes/páginas, dados documentais e manifesto de assets. Os assets são reunidos uma vez no modelo. O visualizador resolve referências `@AJ_ASSET:n` dos layouts e componentes ao iniciar, e as de cada tela na primeira abertura. `export()` insere o modelo em gzip codificado em Base64, junto com o CSS e os motores, no `index.html`. O navegador descompacta o modelo em memória com `DecompressionStream` e não precisa de servidor nem conexão de rede.

`docs/gerar_contrato.py` usa a mesma função `assemble()` para produzir `dist/contrato_aplicacao.json`, resolvendo assets em data URI para que o contrato agregado seja utilizável diretamente como JSON. Não inclui jornadas e metadados externos no contrato canônico. A saída é gerada, não fonte de edição. O HTML mantém a deduplicação de assets já adotada pelo exportador.

## 2. Procedimento

Na raiz do projeto, com Python 3:

```sh
python testes/validar.py
python docs/gerar_contrato.py
python docs/gerar_contrato.py --check --schema
python exportar.py
```

Os geradores usam a biblioteca padrão. O parâmetro `--schema` utiliza a dependência de desenvolvimento `jsonschema` (`python -m pip install jsonschema`). `--check` compara o contrato agregado atual com o montado a partir das fontes, sem sobrescrever o arquivo; falha se houver divergência. O schema é Draft 2020-12. O exportador HTML aceita caminho alternativo como primeiro argumento.

## 3. Equivalência

A versão modular e a autocontida devem apresentar os mesmos IDs, componentes, estados, interações e assets. Compare imagens nas mesmas dimensões e dados; teste transições, seções, seleção de estados, formatos e modais. Não introduza bibliotecas remotas, versões anteriores de telas, assets sem referência ou caminhos absolutos do ambiente de geração. Preserve a estrutura JSON original dentro do modelo, sem transformar páginas em HTMLs estáticos duplicados.

## 4. Entrega

Atualize o contrato gerado quando a fonte mudar, e o HTML quando o modelo, motor, estilo ou interface mudar. Entregas documentais podem incluir somente `AGENTS.md`, README, docs e contrato agregado; entregas de implementação incluem os arquivos de fonte efetivamente alterados e saídas regeneradas. Não substituir a raiz do projeto por uma cópia desatualizada. Registre comandos e verificações executados; preserve o histórico no controle de versão, não dentro do HTML.
