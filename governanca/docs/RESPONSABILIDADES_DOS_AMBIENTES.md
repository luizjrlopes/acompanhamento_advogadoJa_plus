# Responsabilidades dos ambientes

| Ambiente | Autoridade e responsabilidade | Quando atualizar |
|---|---|---|
| Controle | Regras comuns, aprovações, perguntas, definições, revisão e evolução. | Mudança de regra, tela, estado, jornada, componente ou referência relevante. |
| HTML/JSON (`prototipo/`) | Referência visual vigente e implementação declarativa simulada. | Mudança comum visual/funcional ou específica dos seus motores e contratos. |
| React/Node (futuro) | Implementação web independente, serviços e APIs. | Mudança comum quando o ambiente existir; mudança técnica própria. |
| Flutter (futuro) | Implementação mobile independente, widgets e serviços. | Mudança comum quando o ambiente existir; mudança técnica própria. |

## Módulos do Controle
01 Componentes: definições visuais, variantes, layout e consumidores. 02 Definições por bloco: regras vigentes, metadados, catálogo, jornadas e estados. 03 Central de decisões: registros aprovados, base comum e escopos técnicos. 04 Questionário: perguntas, respostas locais e projeção das aprovações. 05 Revisão visual: telas e estados equivalentes, prévias próprias. 06 Central de evolução: linha do tempo e situação de implementação por ambiente.

Alterações originadas em qualquer ambiente passam pela autoridade correspondente. Se a mudança nascer numa prévia do Controle, altere a definição visual responsável e regenere as projeções, sem fazer o Controle carregar a implementação em tempo de execução. React/Node e Flutter não são réplicas do contrato físico HTML; compartilham a semântica, não a construção.
