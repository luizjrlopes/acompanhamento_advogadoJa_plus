# Padrões das Aplicações — AdvogadoJá Plus

## Responsabilidade vigente
Manter documentação técnica de frontend, backend, dados, contratos e Mock no mesmo ciclo das respectivas implementações. Distinguir preparação de backend de integração real homologada; Flutter suspenso. Não duplicar padrões compartilhados.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso. Acompanhar em `../central_execucao/JORNADAS.json`.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Central de Padrões — v1.0

Visualizador estático, sem backend ou banco remoto. O conteúdo canônico dos módulos é **JSON estruturado**, não Markdown ou HTML. O motor HTML/CSS/JS é independente dos documentos. Os dois módulos iniciais foram convertidos integralmente dos manuais Next.js/Node/MongoDB v1.1 e Flutter/Dart v1.0 enviados. Os textos, títulos, tabelas, listas, código e fontes foram mantidos; a apresentação foi reconstruída. Seis fluxogramas Mermaid têm código original e prévia PNG incorporada, gerada por Graphviz. Markdown exportado é reconstruído, não byte a byte idêntico ao MD de origem.

## Abrir no VS Code com Live Server

1. Extraia o ZIP inteiro.
2. Abra a pasta `central_de_padroes` no VS Code.
3. Clique com o botão direito em `index.html` → **Open with Live Server**.
4. Abra pelo endereço HTTP local do Live Server (não `file://`). Nenhuma instalação npm, Python, CDN ou Internet é necessária para o visualizador. A extensão Live Server deve estar instalada.

## Estrutura

```
central_de_padroes/
├── index.html
├── estilo.css
├── motor.js
├── data/configuracoes.json
├── modulos/
│   ├── 01/documento.json
│   └── 02/documento.json
├── schemas/
│   ├── documento.schema.json
│   └── pacote.schema.json
├── vendor/jszip.min.js
└── README.md
```

## Como adicionar módulo 03, 04, 05...

Crie `modulos/03/documento.json` (uma pasta numérica, sem nomes fixos de tecnologias). Copie o exemplo em `schemas/exemplo.documento.json` como base; use um ID permanente e único. O título e a versão vêm do JSON. Não altere o motor. O esquema permite seções recursivas e blocos de conteúdo. O navegador não tem acesso irrestrito aos diretórios: o motor tenta ler a listagem HTTP de `modulos/`, quando o Live Server a expõe, e atualiza automaticamente a cada 15 s enquanto a página está visível. Caso indisponível, procura `01` a `100` (incluindo lacunas) quando aberto ou ao clicar em **Atualizar pastas**. O limite é configurável em `data/configuracoes.json` (máximo operacional 2000). Use nomes com pelo menos dois dígitos. Também pode selecionar uma pasta manualmente para importar. Não há catálogo de documentos fixo. Para menu, cada JSON é lido na descoberta; apenas o documento selecionado é renderizado. Grandes bibliotecas exigirão otimização de metadados e armazenamento.

## Importar, salvar, exportar

- **Importar:** JSON individual, JSON consolidado ou ZIP com `modulos/NN/documento.json`. Seleção múltipla. Validação de todos os documentos antes de confirmar. Mesmo ID atualiza o documento local; IDs novos ganham pasta disponível. Importação é merge, não exclusão. Conflitos de ID na mesma importação são rejeitados. A interface mostra o plano de adição/substituição e versões; não calcula diff de texto nem impede downgrade. 
- **Selecionar pasta:** lê documentos e imagens locais selecionados, importando-os para IndexedDB. Importações são persistidas por origem HTTP (porta e host), sobrepondo o disco pelo ID. Não escreve automaticamente no repositório. Se o Live Server mudar a porta, a base local pode parecer vazia. Limpar dados do navegador elimina importações locais: faça backup.
- **Salvar na pasta:** se suportado pelo navegador (ex.: Chromium/Edge em localhost), selecione e autorize a pasta `modulos` real. O motor apresenta o plano e grava cada `documento.json`, preservando outros módulos e sem exclusão. Não há transação global de múltiplos arquivos; uma falha é reportada com quantidade gravada. Faça backup antes de substituir. Remova importações locais após verificar o disco, para futuras mudanças físicas aparecerem sem sobreposição. Se a API não estiver disponível, exporte o ZIP e extraia manualmente. Não sobrescreva módulos diferentes sem conferir IDs.
- **Exportar:** documento JSON, documento MD reconstruído, biblioteca JSON consolidada, biblioteca MD consolidada ou ZIP com os módulos. O ZIP de biblioteca contém os dados, não uma segunda cópia do motor. Imagens são incorporadas como data URI para portabilidade. Exportação MD de diagramas mantém fonte Mermaid; imagens comuns são data URIs, que nem todo leitor de MD suporta.
- **Remover importações locais:** somente dados do navegador, nunca os arquivos físicos.

## Contrato

Veja os dois schemas e o exemplo. `schemaVersion` é versão do formato, `versao` é versão do documento. `id` estável distingue documentos. `blocos` na raiz são introdução, `secoes` e `subsecoes` definem hierarquia. `nivel` opcional preserva o nível de heading original. Tipos: `paragrafo`, `lista`, `tabela`, `codigo`, `arvore` (texto de árvore de diretórios), `diagrama` (fonte e imagem opcional), `imagem`, `divisor`, `citacao`, `aviso`, `checklist`, `referencia`. Inline: texto, código, negrito, ênfase, link, quebra, âncora. A ordem dos arrays é a ordem de apresentação. IDs de seções únicos por documento. O motor monta elementos DOM com textContent, nunca executa conteúdo importado. Links apenas HTTP(S), mailto e âncoras. Para imagens, PNG/JPEG/GIF/WebP incorporados ou caminho `imagens/arquivo.png` dentro do módulo; arquivos relativos são lidos da pasta/ZIP/HTTP e incorporados; um JSON avulso com referências externas sem assets é rejeitado. SVG e HTML arbitrário não são executados. Para novo diagrama, inclua uma imagem raster ou veja somente código-fonte; não há interpretador Mermaid em tempo real. Árvores são preservadas como texto monoespaçado, não explorador de arquivos interativo. Checklists são documentação, não tarefas persistentes.

O validador JS verifica tipos, campos essenciais, hierarquia, IDs e imagens; os schemas documentam o formato e podem ser utilizados por validadores externos. Conteúdo desconhecido é rejeitado para evitar perda silenciosa. Limites: 30 MB por JSON/ZIP de importação, imagens relativas até 8 MB, 1000 documentos em ZIP. Importar apenas arquivos confiáveis; não é um ambiente de processamento de arquivos arbitrários em escala. 

## Dependências e validação

Runtime: APIs nativas do navegador e JSZip 3.10.1 (arquivo local com licença em `vendor/JSZip-LICENSE.md`), escolhido por estar disponível localmente. Não há dependência CDN. Versão registrada corresponde ao artefato distribuído, não a afirmação de versão mais recente ou de auditoria de segurança. Conversão offline usou markdown-it-py e Graphviz, não necessários ao uso. Validados: schemas dos dois JSONs, sintaxe JavaScript, lógica de validação, reconstrução MD, round-trip ZIP/JSON com JSZip e igualdade dos títulos e blocos de código com as fontes. A tentativa de execução em Chromium via HTTP local foi bloqueada pela política do ambiente de testes (ERR_BLOCKED_BY_ADMINISTRATOR); a interface completa, IndexedDB e a extensão Live Server não foram homologados neste ambiente. Não houve auditoria completa de segurança, teste em todos os navegadores ou homologação para produção. Ferramenta local, não hospedar documentos privados publicamente.
