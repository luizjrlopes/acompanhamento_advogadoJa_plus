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
