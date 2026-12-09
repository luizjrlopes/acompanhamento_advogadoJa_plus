# Central de decisões — Módulo 10

## Finalidade e escopo

Catálogo documental de **decisões efetivamente tomadas**, independente do questionário. Uma decisão pode nascer de uma resposta, reunião, revisão de arquitetura, protótipo, análise de tecnologia ou outra definição explicitamente aprovada. Não há relação obrigatória de 1:1, ordem Q001–Q093 ou exigência de que a origem seja uma pergunta. O catálogo não lista perguntas em aberto nem alternativas pendentes como se fossem decisões.

Esta edição reúne 45 registros aprovados: os 12 anteriores (com notas de remissão atualizadas) e 33 novos, cobrindo 40 das 93 questões do levantamento, incluindo Q017 dispensada como definição adicional. Consulte [PROGRESSO.md](PROGRESSO.md) para rastreabilidade, [CONCILIACAO.md](CONCILIACAO.md) para divergências do estudo e [paralelo técnico](../docs/Paralelo_Tecnico_Cadastro_Onboardings_V1.md) para as duas arquiteturas. A Central não lista perguntas pendentes como decisões. Q075 não foi aprovada. O `estudo.json` e o questionário foram preservados; a consolidação de contratos e implementação ainda não foi executada.

## Navegação

- Central de Engenharia → Estúdio de Jornadas → Central de decisões → assunto → decisão. A árvore principal é derivada dos registros aprovados. Categorias vazias não são exibidas.
- `Objetivo e escopo`: consulta geral, busca por título/ID/regra/referência e filtro por escopo. Uma regra geral se aplica conceitualmente às plataformas, sem impor tecnologia de implementação.
- Avulso: `modulo_10/decisoes/index.html` via Live Server; possui árvore própria. No modo integrado, usa apenas o menu principal.
- Exemplos de jornadas, headers e simulador de menu multiperfil ficam nos registros correspondentes. A visualização é fictícia e não executa ações no sistema.

## Assunto versus escopo

O assunto organiza a árvore; o escopo informa onde a decisão se aplica. O catálogo de assuntos prevê produto/regras de negócio, identidade, jornadas, design, arquitetura, Flutter, Next.js, Node.js/APIs, banco, segurança e infraestrutura. Escopos cadastrados: geral/multiplataforma, HTML/JS declarativo, Flutter, Next.js, Node.js, MongoDB, Firebase e infraestrutura. Novos assuntos e escopos podem ser incluídos no JSON; nenhum escopo implica adoção de ferramenta, serviço pago ou implementação sem decisão específica.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `registro.json` | Catálogo de categorias, escopos e decisões aprovadas. |
| `index.html` | Casca documental. |
| `app.js` | Leitura, filtro, navegação e exemplos visuais. |
| `style.css` | Estilo documental e prévias, sem alteração do CSS principal. |
| `visual-assets.js` | Logo e dados/ícones das referências de menu Cliente e Advogado v01. |

## Como acrescentar uma decisão

Edite `registro.json` em controle de versão. Use um ID próprio único e estável (ex.: `DEC-AUTH-001`); não derive o identificador do número da pergunta. O objeto contém:

```json
{
  "id": "DEC-EXEMPLO-001",
  "category": "arquitetura",
  "title": "Título da decisão",
  "status": "approved",
  "date": "AAAA-MM-DD",
  "sourceRefs": ["Referência da aprovação"],
  "scopes": ["geral"],
  "decision": "Texto explicitamente aprovado",
  "rules": [],
  "acceptance": [],
  "notes": "Limites, quando necessários"
}
```

O exemplo acima é **schema ilustrativo**, não decisão registrada. `sourceRefs` pode conter Qxxx, C01-Dxx, outro documento, revisão ou aprovação datada. O campo `visual` é opcional, apenas quando existe exemplo pertinente. `status: approved` é o critério de exibição; outros estados não entram no catálogo. Manter fontes, revisão e histórico no repositório; não duplicar uma regra aprovada sob diferentes escopos. A aprovação funcional não significa que a implementação esteja feita, testada ou homologada. Critérios de aceite são propostas de verificação, não evidências de testes.

## Governança

A Central não modifica respostas do Questionário, `estudo.json`, contratos, banco, aplicações ou ambientes. O Estúdio continua como fonte de trabalho canônica após conciliação/autorização. No ciclo de implementação, seguir os AGENTS.md e o protocolo do Projeto 14. Decisões específicas de plataforma devem registrar diferenças, dependências, segurança e critérios pertinentes, sem extrapolar o escopo aprovado. Não usar o simulador como evidência de autorização real.
