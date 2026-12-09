> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Atualização — revisão sequencial do Projeto 14

Base: ZIP `projeto_14.zip` enviado pelo responsável nesta sessão. A árvore de aplicações foi mantida sem alterações. O catálogo conserva seu bundle React, dados, modos de visualização e navegação; acrescentou-se apenas o link de retorno ao roteiro.

## Como usar

Abra a Central de Engenharia → Cronograma → Revisão sequencial (ou `modulo_5/index.html?section=review`, via servidor HTTP). O primeiro cursor é C01.01.01, `/app`. Escolha um caminho da linha, abra a prévia correspondente, anote apenas a diferença necessária, registre a decisão na Central se aplicável, salve o estado e avance. A revisão também pode ser aberta a partir de Telas e Jornadas e da Central de Conclusão. O cronograma geral, calendário e Gantt continuam disponíveis. Exporte `cronograma.json` e reconcilie com o arquivo antes de atualizar a árvore de trabalho; os dados do navegador são locais e usam uma chave derivada do arquivo original. Se houver registros locais anteriores, exporte-os antes da troca e faça a conciliação por IDs e referências (não substituir cegamente).

## Escopo e cobertura

- 13 linhas Cliente, 15 Advogado, 2 homologação; 107 caminhos e 327 ocorrências de revisão. Cobertura das 106 variantes e 282 ocorrências únicas originais do catálogo (156 rotas).
- As junções entre cenários são roteiro de verificação, não uma afirmação de que todas as transições já funcionam. O cadastro existente retorna ao Login; o roteiro principal inclui esse retorno. Ramos alternativos são revisados a partir do ponto de divergência.
- 183 arquivos `page.tsx` no Front, 27 fora do inventário: lista explícita em H02, ainda não classificados. Alguns podem ser aliases; não foram recriados nem removidos.
- Mantidas as sete pendências P14-001–007. As sete atividades genéricas AJ-001–007 não tinham datas, evidências ou progresso; substituídas pelo cronograma operacional. Nenhuma homologação inicial foi atribuída. Os 12 blocos da Central permanecem como categorias de impacto, não como sequência de execução.
- O progresso das linhas representa ocorrências homologadas. O registro de etapas é sincronizável por exportação do cronograma; a transação documental existente conserva esse objeto. A UI não executa automaticamente migração física, atualização de código ou regeneração do catálogo. O protocolo orienta os agentes, não é garantia automática de cumprimento.

## Arquivos alterados

`AGENTS.md`, `aplicacoes/AGENTS.md` (somente instruções), `dados/modulo_5/cronograma.json`, `motor.js` (menu), `modulo_5/index.html`, `modulo_5/motor.js`, `modulo_5/estilo.css`, `modulo_5/revisao.js`, `modulo_1/front-atual.html` (link), `modulo_9/index.html` (link e orientação), `docs/PROJETO_14.md`, `docs/PROTOCOLO_CONCLUSAO.md`, este relatório e `scripts/teste-revisao-sequencial.mjs`.

## Validação

- `node scripts/teste-revisao-sequencial.mjs`: aprovado (referências, cobertura, ordem, pendências e preservação da revisão pela projeção de sincronização).
- `node scripts/teste-conclusao.mjs`: aprovado.
- `node aplicacoes/mock/teste.mjs`, `teste-dominios.mjs`, `teste-jornadas.mjs`: aprovados.
- `node --check` nos scripts JavaScript alterados: aprovado.
- Chromium com HTML, scripts e dados carregados inline e armazenamento em memória: verificado cursor, avanço, retomada, link da prévia e lista H02. A navegação HTTP foi bloqueada pelo ambiente (ERR_BLOCKED_BY_ADMINISTRATOR); não testada a integração HTTP completa, abertura efetiva da prévia pelo novo link ou persistência real entre abas. Não executado build Next.js, nem revisão funcional de todas as etapas.
