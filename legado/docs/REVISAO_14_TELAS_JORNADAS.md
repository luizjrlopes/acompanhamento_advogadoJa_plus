> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Projeto 14 — revisão 2 · Telas e Jornadas

Restaurada a organização de trabalho do estúdio sem reintroduzir desenhos anteriores. O catálogo e as jornadas usam o mesmo bundle React, dados de cenários e rotas da revisão anterior do Projeto 14. Nenhuma alteração ao Front, Mock, banco, dados de conclusão ou regras de negócio.

- Menu de engenharia: Todas as telas, AUTH, Cliente, Advogado, Estudante, Escritório, IA Jurídica, Administrador, Jornadas completas.
- Catálogo pesquisável com grupos Inicialização, Acesso e recuperação, Cadastro comum, Onboarding, Home e Pós-Home; áreas adicionais separadas. Cada rota aparece uma vez por grupo; ocorrências e contextos são acessíveis na ficha.
- Simulador, galeria por rota, por grupo e por seção, JSON de cenários e ocorrências, estrutura DOM observada na renderização (não árvore de componentes React), fluxo das sequências atuais e Conclusão com acesso ao registro central.
- A área Administrador não cria telas: exibe ausência de rotas no catálogo atual.
- Os registros de avaliação existentes mantêm as mesmas chaves. Links de etapa vindos da Central continuam abrindo a sequência correspondente.
- Cenários do catálogo são preparados pelo adaptador de prévia; não representam enumeração exaustiva de todos os estados possíveis. O Front não foi recompilado nesta revisão. Testes de navegador executados com HTML local: Login, modos de inspeção, Home Cliente, jornada Advogado, busca e tela administrativa vazia; sem erros JavaScript. A execução por HTTP foi bloqueada pelo ambiente e não foi homologada.
