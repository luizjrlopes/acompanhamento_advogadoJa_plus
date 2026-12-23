# AdvogadoJá — Roteiro de homologação visual interativa por jornadas

## 1. Objetivo

Conduzir uma revisão colaborativa do frontend real, tela por tela, seguindo as jornadas documentadas, com participação do responsável pelo produto. Avaliar design, bibliotecas, componentes, comportamento e conformidade com decisões vigentes. Separar auditoria, decisão, execução e validação.

## 2. Fontes e precedência

Consultar o Contrato Universal vigente, a Central de Decisões, o projeto universal, as jornadas, o roteamento documental, o código do frontend e os dados de teste. Usar o protótipo como referência visual quando aplicável, sem presumir que substitui decisões aprovadas. Localizar as versões efetivamente vigentes. Em caso de conflito documental, apresentar as referências e solicitar resolução; não escolher silenciosamente. Aproveitar documentos existentes, sem duplicar nem simplificar conteúdo válido.

## 3. Preparação obrigatória

- Identificar o comando de execução, dependências, ambiente de teste e URL do frontend.
- Executar o frontend real e abrir um navegador capaz de navegar e capturar telas.
- Localizar os perfis fakes e dados de teste existentes; não inventar credenciais, permissões ou jornadas.
- Inventariar jornadas documentadas, etapas, rotas, estados, pré-condições e perfis necessários.
- Propor a ordem de revisão com base nas dependências das jornadas e obter aprovação.
- Registrar versão do código, ambiente, viewport e referências documentais.
- Usar ambiente de teste isolado; não efetuar operações reais, pagamentos ou comunicações externas.

Se não for possível executar o frontend, acessar o perfil fake ou mostrar a tela real, declarar o bloqueio. Não substituir a evidência por HTML reconstruído, imagem gerada ou descrição textual.

## 4. Contextos de acesso

Respeitar as regras aprovadas de cliente, advogado, escritório e estudante. Escritório não constitui perfil independente: depende do vínculo do advogado. O acesso à área estudante depende das condições de contratação vigentes para cliente ou advogado. Verificar essas condições nos documentos e nos fakes existentes. Não confundir presença de itens no menu com autorização de acesso. Cabeçalho e menu já aprovados não devem ser redesenhados automaticamente.

## 5. Matriz inicial das jornadas

Preencher a tabela a partir das fontes reais, antes de iniciar a navegação. Não inventar etapas.

| ID da jornada | Etapa | Fake/contexto | Pré-condição | Rota/tela | Ação para avançar | Estado esperado | Referência | Status |
|---|---|---|---|---|---|---|---|---|
| A preencher | | | | | | | | Pendente |

Incluir caminhos principais, alternativas, retornos, restrições de acesso e estados relevantes. Quando uma tela for compartilhada, referenciar a homologação anterior e revisar apenas diferenças e impactos.

## 6. Ciclo obrigatório por tela

### 6.1 Abrir e contextualizar

Acessar o fake correspondente e navegar pelas interações reais da jornada. Usar acesso direto à rota apenas quando necessário e registrar essa exceção. Informar jornada, etapa, perfil, rota, estado, viewport e ação que trouxe o usuário até ali.

### 6.2 Mostrar antes de discutir

Apresentar captura atual do frontend renderizado. Permitir que o responsável veja a tela antes de receber uma lista extensa de sugestões. Quando necessário, mostrar partes ampliadas, rolagem, modais e estados adicionais. Manter a sessão navegável e preservar o contexto de teste.

### 6.3 Auditar

Consultar somente as referências necessárias à tela, seus componentes e dependências, seguindo o roteamento documental. Distinguir conformidade comprovada, divergência, oportunidade de melhoria e item não verificável. Citar arquivo, seção ou ID da decisão. Não considerar uma implementação correta apenas porque existe.

### 6.4 Discutir interativamente

Perguntar primeiro: **O que você deseja manter ou mudar nesta tela?** Trabalhar um ponto por vez. Apresentar alternativas quando úteis, incluindo referências visuais ou demonstrações reais, claramente diferenciadas da implementação atual. Aguardar resposta antes de avançar. Não transformar sugestões em decisões aprovadas.

### 6.5 Analisar impactos e confirmar

Classificar a alteração como local, variante de componente compartilhado, global ou mudança de regra de negócio. Identificar telas, jornadas, componentes, permissões, estados, testes e documentos afetados. Se houver conflito com decisão vigente, mostrar a decisão anterior, a proposta, as consequências e pedir confirmação explícita.

### 6.6 Executar somente quando autorizado

Apresentar o escopo da alteração e solicitar autorização. Preservar componentes e regras não afetados. Fazer mudanças incrementais, registrar arquivos alterados e executar verificações adequadas. Não instalar bibliotecas, alterar dados de produção ou ampliar escopo sem autorização.

### 6.7 Renderizar e homologar

Reabrir a mesma tela, com o mesmo contexto e viewport, e mostrar o resultado real. Comparar antes/depois, testar interações e estados afetados. Solicitar aprovação. Se houver rejeição, repetir o ciclo sem avançar. Se não houver execução, registrar aprovação conceitual ou pendência, nunca homologação da implementação alterada.

### 6.8 Avançar

Registrar a homologação e aguardar autorização para avançar. Realizar a ação prevista na jornada para chegar à próxima tela. Não pular etapas silenciosamente.

## 7. Checklist de avaliação visual e funcional

- [ ] Identidade visual, cores, tipografia, contraste e ícones.
- [ ] Hierarquia, espaçamentos, alinhamentos, densidade e legibilidade.
- [ ] Layout, cabeçalho, menu, navegação e componentes compartilhados.
- [ ] Componentes exclusivos, variantes e consistência entre telas.
- [ ] Mapas, gráficos, calendários, tabelas, formulários e demais elementos especializados.
- [ ] Interações, feedback, modais, filtros, transições e acessibilidade.
- [ ] Estados de carregamento, vazio, erro, sucesso, bloqueio e dados preenchidos, quando aplicáveis.
- [ ] Responsividade em desktop, tablet e celular, conforme escopo aprovado.
- [ ] Regras de negócio, permissões, vínculos e continuidade da jornada.
- [ ] Conformidade com decisões e referências vigentes.

Marcar itens não aplicáveis ou não testados com justificativa. Não declarar aprovação automática por checklist preenchido.

## 8. Avaliação e escolha de bibliotecas

Quando houver oportunidade de melhorar um elemento visual ou funcional, verificar primeiro o componente existente e as bibliotecas já instaladas. Consultar manifesto e lockfile para identificar versões reais. Avaliar reutilização, extensão ou substituição.

| Elemento | Implementação atual | Alternativa e versão | Benefício visual/funcional | Compatibilidade e acessibilidade | Custo, licença e desempenho | Impactos | Decisão |
|---|---|---|---|---|---|---|---|
| A preencher | | | | | | | Pendente |

Considerar compatibilidade com o frontend, manutenção, dependências, responsividade, acessibilidade, privacidade, licenciamento e peso. Quando necessário, verificar documentação oficial atual e apresentar exemplos. Não confundir referência visual com biblioteca escolhida. Não instalar automaticamente. Registrar a escolha aprovada e a correspondência com os componentes universais, quando aplicável.

## 9. Controle de decisões e regressões

Uma preferência manifestada durante a sessão não revoga automaticamente uma decisão anterior. Aplicar o seguinte tratamento:

| Situação | Ação |
|---|---|
| Conforme e aprovado | Registrar homologação |
| Divergência sem mudança de decisão | Registrar não conformidade e correção proposta |
| Escolha contrária à decisão vigente | Apresentar conflito, impacto e solicitar confirmação |
| Nova decisão confirmada | Atualizar a fonte oficial com histórico e referência à decisão substituída |
| Componente compartilhado afetado | Mapear consumidores e definir alcance local, variante ou global |
| Tela anteriormente homologada afetada | Marcar apenas o escopo afetado para revalidação |
| Mudança não autorizada | Manter como proposta ou pendência |

Preservar integralmente decisões não revisadas. Não apagar histórico nem criar uma central paralela de decisões. Atualizar a documentação existente conforme o roteamento do projeto.

## 10. Formato da apresentação em cada turno

```text
Jornada / etapa:
Fake / contexto:
Tela / rota / estado:
Viewport:
[Captura real atual]
Decisões aplicáveis (referências):
Conformidades e divergências relevantes:
Ponto em discussão:
Alternativas e impactos (se necessários):
Pergunta ao responsável:
```

Manter a conversa objetiva. Uma pergunta de decisão por vez. Não exigir que o responsável leia todo o relatório antes de visualizar a tela.

## 11. Registro persistente da sessão

Usar os documentos de controle já existentes, se cumprirem esta função. Caso não existam, propor um registro Markdown antes de criar novas fontes oficiais.

| Jornada/etapa | Tela/estado | Evidência | Decisões relacionadas | Alteração autorizada | Execução | Validação | Status |
|---|---|---|---|---|---|---|---|
| A preencher | | | | | | | Pendente |

Estados sugeridos: pendente, em auditoria, aguardando decisão, aprovado sem alteração, aguardando execução, aguardando validação, homologado, revalidação necessária, bloqueado. Registrar decisões por ID, data, justificativa, escopo, referência anterior e nova referência oficial. Registrar caminhos das evidências e arquivos modificados, sem expor segredos.

Ao encerrar cada sessão, salvar: última tela e estado, fake utilizado (sem senha), jornada, rota, versão do código, decisões confirmadas, pendências, próxima ação e bloqueios. Outra IA deve conseguir retomar sem repetir a auditoria concluída.

## 12. Critérios de conclusão

Uma tela só é homologada quando o responsável aprovar a implementação efetivamente visualizada e os testes aplicáveis estiverem registrados. Uma jornada só é concluída quando suas etapas e transições previstas estiverem verificadas, incluindo pendências ou exceções explicitamente aceitas. A conclusão global exige revisão das regressões decorrentes das decisões tomadas.

## 13. Comando inicial para a IA executora

Leia este roteiro e localize as fontes vigentes do AdvogadoJá. Verifique a possibilidade de executar o frontend real, acessar os perfis fakes e apresentar capturas pelo navegador. Identifique as jornadas documentadas e proponha a ordem de homologação. Aguarde minha aprovação da ordem. Depois, abra o primeiro fake e mostre a primeira tela real para que possamos avaliá-la juntos. Não faça alterações antecipadas. Siga o ciclo de auditoria, decisão, execução autorizada e validação, uma tela por vez.

## 14. Limites deste roteiro

Este documento define o procedimento, não certifica o frontend nem inventaria jornadas específicas. Rotas, fakes, bibliotecas, versões e IDs de decisões devem ser extraídos das fontes vigentes pela IA executora. A divisão de registros e os estados sugeridos devem ser adaptados ao controle documental existente, sem duplicidade. Nenhum código ou decisão do projeto foi alterado por este documento.
