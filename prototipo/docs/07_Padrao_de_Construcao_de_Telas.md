# AdvogadoJá Plus — Padrão de construção de telas

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Unidade de manutenção

Uma página = um arquivo JSON. Uma seção = parte da árvore dessa página. Estado = condição visual/funcional dentro da página. Jornada = sequência referenciada de página e estado. Componentes e layouts são definidos uma única vez.

## 2. Criar ou editar uma página

1. Determine finalidade, área, ID, nome e classificação; confira se a página já existe.
2. Use os oito blocos canônicos. Reutilize layout, header, title_header e demais componentes por referência.
3. Modele `structure[].elements` com nós e `styles.rules`; mantenha IDs de elementos estáveis. Agrupe campos relacionados em seções quando a composição exigir.
4. Defina estados e referências por ID; reutilize a estrutura sempre que as diferenças possam ser representadas por condições, dados e variantes.
5. Defina navegação, interações, dados e mocks no escopo autorizado. Registre os metadados técnicos e roteiros pertinentes sem replicar a página.
6. Inclua o ID, grupo e caminho em `dados/catalogo_telas.json` e na lista de IDs do grupo. Atualize referências e testes dependentes.
7. Valide, renderize nas dimensões previstas e regenere os artefatos.

## 3. Cadastro e seções

`identification` representa o cadastro pessoal; `lawyer_professional` representa o cadastro profissional. Dados acadêmicos são seção deste último. Cabeçalhos expansíveis apontam para um corpo existente e preservam os campos quando recolhidos. O cadastro comum é único; a ativação de outro perfil reutiliza os dados comuns e abre apenas seu onboarding específico, segundo decisões aprovadas. Não criar uma página para cada campo, seção ou combinação de perfil.

## 4. Nomenclatura e evolução

IDs canônicos em snake_case; nomes de apresentação em português; namespaces seguem classificação do domínio vigente. Preserve IDs já existentes mesmo quando a nomenclatura histórica não coincidir com a apresentação. `classification` é obrigatório e descreve perfil/domínio; vinculação efetiva aos roteiros é mantida em `dados/jornadas.json`. Não renumerar estados como efeito de reorganização de árvore. Uma tela com novo estado deve conservar as referências anteriores válidas.

## 5. Reutilização e revisão

Escolha a camada de correção: layout compartilhado, componente, estilo, regra declarativa da página ou motor. Evite copiar árvores semelhantes, usar assets embutidos repetidamente, adicionar versões antigas ou criar exceções por resolução sem justificativa. Use `docs/01_Contrato_Canonico.md` e o schema para a forma; `docs/03_Padrao_Visual_e_Design_System.md` e `docs/04_Macro_Layout_e_Componentes.md` para apresentação. Exija evidência de equivalência e compatibilidade nas telas dependentes.
