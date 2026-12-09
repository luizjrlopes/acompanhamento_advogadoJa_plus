> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Barra de título
**ID:** `title_header`
## Função e composição
Componente compartilhado. A tela informa as propriedades de contexto; preservar identidade e ordem visual.
## Propriedades
| Propriedade | Tipo | Obrigatória |
|---|---|---|
| `title` | string | Sim |

## Estrutura visual e estilo
- `title_header_root` · row · backgroundColor=#ffffff, paddingTop=9, paddingRight=18, paddingBottom=9, paddingLeft=18, minHeight=40, width=100%, alignItems=center
- `title_header_text` · text — `props.title` · color=#10233f, fontSize=13, fontWeight=700, lineHeight=19

## Uso
Exibir o título específico da tela abaixo do header. A barra recebe apenas `title`; não contém botão Voltar. Quando previsto, Voltar fica no Main e preserva o contexto anterior. Login usa título literal Login.
