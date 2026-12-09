> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Marca AdvogadoJá
**ID:** `brand`
## Função e composição
Componente compartilhado. A tela informa as propriedades de contexto; preservar identidade e ordem visual.
## Propriedades
| Propriedade | Tipo | Obrigatória |
|---|---|---|
| `subtitle` | string | Não |

## Estrutura visual e estilo
- `brand_root` · row · gap=9, alignItems=center
- `brand_logo` · image · height=28, width=28
- `brand_labels` · column · justifyContent=center
- `brand_name` · row · gap=2, alignItems=center
- `name` · text — AdvogadoJá · color=#ffffff, fontSize=16, fontWeight=800
- `plus` · text — Plus · color=#d9b65b, fontSize=10, fontWeight=800
- `subtitle` · text — `props.subtitle` · color=#dbe3ee, fontSize=10, fontWeight=600
