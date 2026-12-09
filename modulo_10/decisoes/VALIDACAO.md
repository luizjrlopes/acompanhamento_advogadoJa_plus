# Validação da integração documental

- Sintaxe JavaScript: `node --check` no motor raiz, questionário, Central de decisões e assets visuais — aprovada.
- Validação estrutural: 93 perguntas, 14 blocos, 12 IDs únicos DEC aprovados com categorias/escopos válidos, referências Q001–Q007, dois READMEs e três frames presentes.
- Comparação byte a byte com o ZIP-base: `estudo.json`, `questionario.json`, `AGENTS.md` do M10 e guia de login social preservados.
- O navegador automatizado bloqueou a navegação integrada (`ERR_BLOCKED_BY_ADMINISTRATOR`); a tentativa isolada não concluiu no tempo disponível. Não declarar homologados cliques, responsividade ou comportamento da integração no Live Server.
- Teste recomendado no servidor habitual: expandir M10, navegar nos 14 blocos do questionário (Q001, Q007 e Q093), verificar estado local e exportação, abrir Central de decisões e navegar por assuntos, filtrar escopos, testar ambos os perfis e simular Login, retornar a Sequências propostas e recarregar os links. Confirmar a ausência de questões pendentes na árvore da Central e a preservação das respostas salvas.
- O HTML multiperfil anterior não estava disponível como arquivo nesta sessão. A visualização foi reconstruída com os assets originais v01 e as decisões registradas na conversa. As prévias do header usam composição ilustrativa; não são uma cópia integral do documento visual anterior nem homologação de design. O registro não incorpora automaticamente todas as decisões históricas do Estúdio.
