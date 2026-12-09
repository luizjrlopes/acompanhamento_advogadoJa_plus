> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Módulos 5 a 8 — separação do portal de acompanhamento

## Fonte e escopo

O ZIP de referência `acompanhamento_advogadoJa_plus.zip` contém os arquivos `dados/cronograma.json`, `dados/entregas.json`, `dados/laboratorios.json`, `dados/ia-juridica.json`, `dados/portal.json` e os motores de acompanhamento e IA. Esta revisão adapta o cronograma original, separa tarefas e entregas em editores independentes e preserva o estudo de IA. Os módulos 1 a 4 do Projeto 13 Modular com Banco permanecem inalterados.

## Propriedade dos dados

- Módulo 5: `tasks[].id`, `taskRef`, rótulo, etapa, datas, percentual, situação do planejamento, dependências entre IDs de cronograma, evidência e nota de planejamento.
- Módulo 6: `items[].id`, título, etapa, descrição, situação da tarefa, notas, pendências, referências de artefatos e `labId`. Os IDs das atividades da referência foram preservados. As pesquisas futuras são propostas, não trabalho realizado.
- Módulo 7: `items[].id`, versão, data de registro, situação da entrega, descrição, `taskId`, referência de artefato, situação de homologação, data de aceite e evidências. Não há aceites iniciais.
- Módulo 8: `items[].id`, título, status, descrição, objetivo, metodologia, critérios, resultados, notas, `taskId` opcional. O estudo da IA é um documento separado, sem mudança de conteúdo.

As referências entre módulos não implicam leitura, gravação ou sincronização automática de outros JSONs. O index apenas muda a visão selecionada. Rótulos do cronograma podem ser atualizados manualmente. Não existe autenticação real ou integração com serviços externos. A aba IA preserva cálculos hipotéticos e as 12 seções; verificar premissas e preços antes de qualquer decisão comercial.

## Verificação desta revisão

Validação de sintaxe dos cinco novos motores e do motor principal; conferência da integridade dos JSONs, IDs, caminhos e arquivos preexistentes. Testes isolados em Chromium com os arquivos carregados em memória: edição de datas e progresso, calendário e Gantt, exportação do cronograma, tarefas e pendências, pesquisa, versionamento e homologações, edição das três fichas, renderização das 12 seções de IA e navegação nos simuladores. O acesso HTTP no ambiente de teste foi bloqueado; a navegação integral de iframes pelo servidor não foi homologada.
