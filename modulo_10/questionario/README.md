> **Histórico:** as 93 perguntas originais estão preservadas, não são regras vigentes. Consulte `../decisoes/PROGRESSO.md` para o estado oficial e `../decisoes/registro.json` para decisões aprovadas.

# Questionário — Módulo 10

## Finalidade

Instrumento de levantamento e revisão. Organiza as 93 perguntas originais em 14 blocos, com alternativas, complemento, contexto, telas e jornadas de referência. Pode conter perguntas ainda não respondidas, adiadas, rascunhos e respostas explícitas. **Não é o registro canônico de decisões aprovadas.**

## Navegação

- Integrado à Central de Engenharia: Estúdio de Jornadas → Questionário → Objetivo e instruções / Índice e progresso / bloco → pergunta Qxxx. A árvore é carregada do `questionario.json` pelo menu principal; o conteúdo aparece na região principal, sem duplicar o menu lateral.
- Avulso: `modulo_10/questionario/index.html`, pelo Live Server habitual. O menu próprio mantém a organização por blocos e perguntas.
- Navegação anterior/próxima, salvar, adiar, limpar, busca, cobertura e exportação continuam funcionando pelo motor existente. As perguntas e alternativas originais não foram alteradas nesta revisão.

## Arquivos e persistência

| Arquivo | Responsabilidade |
|---|---|
| `questionario.json` | Base de perguntas, grupos, fontes, telas, jornadas e referências. IDs Qxxx são rastreadores de perguntas, não IDs de decisões. |
| `index.html` | Casca documental. |
| `app.js` | Respostas, rascunhos, navegação, exportações e integração com o menu principal. |
| `style.css` | Estilo do questionário e adaptação do modo integrado. |

O `localStorage` continua utilizando a chave original derivada do hash da base. Não foram importadas as respostas Q001–Q007 do chat; não se sobrescrevem respostas salvas ou rascunhos do usuário. Exporte um backup JSON antes de trocar arquivos, endereço do servidor ou navegador. A contagem do questionário reflete apenas seu estado local. A Central de decisões pode ter mais registros que respostas do questionário.

## Como evoluir

1. Adicionar ou revisar perguntas conforme autorização, preservando os IDs existentes e a rastreabilidade. Novas subperguntas podem ser adicionadas sem renumerar as originais.
2. Responder/salvar explicitamente; exportar Markdown e backup JSON pelos controles existentes.
3. Revisar o conteúdo da resposta e identificar se gera uma decisão nova, amplia outra ou já está coberta por decisão anterior. Registrar apenas o trecho aprovado em `../decisoes/registro.json`, com ID próprio, referências e escopos pertinentes. Não converter automaticamente opções, rascunhos ou adiamentos em decisões.
4. Conciliar com `../estudo.json` e os AGENTS.md no ciclo autorizado. Não editar o Front/Mock nem contratos a partir de uma pergunta sem autorização e homologação.
