> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Card de plano
**ID:** `plan_card`
## Função e composição
Componente compartilhado. A tela informa as propriedades de contexto; preservar identidade e ordem visual.
## Propriedades
| Propriedade | Tipo | Obrigatória |
|---|---|---|
| `plan` | object | Sim |
| `kind` | string | Sim |
| `status` | string | Sim |
| `hasStatus` | boolean | Sim |
| `actionLabel` | string | Sim |
| `actionRef` | string | Sim |

## Estrutura visual e estilo
- `plan_card` · column · backgroundColor=#ffffff, borderRadius=14, borderColor=#dce4e7, borderWidth=1, gap=9, padding=20
- `label` · text — `props.plan.label` · color=#806020, fontSize=10, fontWeight=750
- `name` · text — `props.plan.name` · role: heading · color=#10233f, fontSize=21, fontWeight=750, lineHeight=1.25
- `desc` · text — `props.plan.desc` · color=#60717b, fontSize=13
- `price` · text — `props.plan.price` · color=#10233f, fontSize=25, fontWeight=750, lineHeight=1.2
- `status` · text — `props.status` · backgroundColor=#eaf5ef, color=#267a62, fontSize=11, fontWeight=650, borderRadius=5, padding=5
- `divider` · box · backgroundColor=#dce4e7, marginTop=7, marginBottom=4, height=1, width=100%
- `features` · column · gap=8, paddingBottom=7
- `feature` · row · gap=9, alignItems=start
- `tick` · text — ✓ · color=#267a62, fontWeight=700
- `feature_text` · text — `feature` · color=#60717b, fontSize=13
- `detail` · button — `props.actionLabel` · backgroundColor=#ffffff, color=#10233f, fontSize=13, fontWeight=700, borderRadius=9, borderColor=#becbd1, borderWidth=1, paddingTop=11, paddingRight=14, paddingBottom=11, paddingLeft=14, minHeight=40, width=100%, textAlign=center

## Uso
Reutilizar nos estados de Planos e benefícios; conteúdo depende do plano e contexto de assinatura. Exibir preços e benefícios definidos no catálogo, sem alterar condições comerciais a partir dos exemplos.
