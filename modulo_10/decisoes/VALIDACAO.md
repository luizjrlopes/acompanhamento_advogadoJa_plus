# Validação da integração documental

- Sintaxe JavaScript: `node --check` no motor raiz, questionário, Central de decisões e assets visuais — aprovada.
- Validação estrutural: 93 perguntas, 14 blocos, 12 IDs únicos DEC aprovados com categorias/escopos válidos, referências Q001–Q007, dois READMEs e três frames presentes.
- Comparação byte a byte com o ZIP-base: `estudo.json`, `questionario.json`, `AGENTS.md` do M10 e guia de login social preservados.
- O navegador automatizado bloqueou a navegação integrada (`ERR_BLOCKED_BY_ADMINISTRATOR`); a tentativa isolada não concluiu no tempo disponível. Não declarar homologados cliques, responsividade ou comportamento da integração no Live Server.
- Teste recomendado no servidor habitual: expandir M10, navegar nos 14 blocos do questionário (Q001, Q007 e Q093), verificar estado local e exportação, abrir Central de decisões e navegar por assuntos, filtrar escopos, testar ambos os perfis e simular Login, retornar a Sequências propostas e recarregar os links. Confirmar a ausência de questões pendentes na árvore da Central e a preservação das respostas salvas.
- O HTML multiperfil anterior não estava disponível como arquivo nesta sessão. A visualização foi reconstruída com os assets originais v01 e as decisões registradas na conversa. As prévias do header usam composição ilustrativa; não são uma cópia integral do documento visual anterior nem homologação de design. O registro não incorpora automaticamente todas as decisões históricas do Estúdio.

## Atualização 08/12/2026

- JSON válido; 45 IDs DEC únicos aprovados (33 novos), categorias e escopos válidos; 40 questões cobertas e 53 pendentes (93 total). Q017 dispensada; Q075 não promovida a aprovação.
- Sintaxe JavaScript aprovada (`node --check` nos scripts do questionário e Central, inclusive assets). Motor, `estudo.json`, questionário, AGENTS.md, CSS e HTML preservados byte a byte. Arquivos originais modificados apenas: `decisoes/registro.json`, `decisoes/README.md`, `LEIA-ME.md` (e este histórico de validação).
- Tentativa de teste avulso via Chromium/Playwright e HTTP local bloqueada pelo ambiente (`ERR_BLOCKED_BY_ADMINISTRATOR`); não foi possível verificar cliques, filtro, recarga ou integração visual. Executar no Live Server habitual: conferir 45 registros, buscar Q074, abrir decisão de convite 72 h, recarregar, navegar no menu integrado e confirmar questionário intacto.
- Não executados testes de aplicações, banco, Firebase, APIs ou envio de notificações. Este lote é documental; ver `CONCILIACAO.md` antes da implementação.
