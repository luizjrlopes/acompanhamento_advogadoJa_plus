# Contrato de sincronização

A chave de tela, componente, jornada e estado é seu ID estável. As referências físicas podem mudar; não reutilize um ID excluído para significado diferente. A fonte visual vigente é o conjunto modular em `prototipo/`; a fonte de aprovação é a Central de decisões. O contrato consolidado e os HTMLs são derivados, não fontes paralelas de edição.

| Operação | Projeções obrigatórias |
|---|---|
| Adicionar tela/estado | Catálogo, contrato, grupos, módulos 01/02/04/05, transições e jornadas aplicáveis; classificar por domínio. |
| Alterar tela/estado | Mesma identidade, novas definições, variantes, dependências, prévias e critérios de aceite. |
| Excluir tela/estado | Remover fontes e entradas vigentes, referências de navegação, jornadas, prévias e documentos; reavaliar perguntas/decisões vinculadas sem apagar aprovações. |
| Alterar componente/layout | Atualizar definição, consumidores diretos/transitivos, variantes, prévias e testes de regressão. |
| Aprovar decisão | Central, Questionário, definições, planejamento dos ambientes e registro de evolução; não declarar implementação automática. |
| Corrigir motor específico | Somente implementação/documentação técnica afetada; regenerar derivados e validar equivalência se houver impacto visual. |

`sincronizar.py` calcula o impacto estrutural e aplica projeções mecânicas a partir das fontes. A regeneração da revisão é local e independente em execução. Não há sobrescrita bidirecional cega. Se uma questão ou jornada perder sua referência, corrija o vínculo com o significado vigente antes de aplicar. Remoção de fonte exige remoção das referências; ausência de arquivo não autoriza apagar histórico de decisão. Questões de produto pendentes continuam pendentes. Textos e destinos semânticos, variantes específicas e implementações futuras exigem revisão humana/Codex.
