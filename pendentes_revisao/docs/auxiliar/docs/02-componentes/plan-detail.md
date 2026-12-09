> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Detalhe de plano
**ID:** `plan_detail`
## Função e composição
Componente compartilhado. A tela informa as propriedades de contexto; preservar identidade e ordem visual.
## Propriedades
| Propriedade | Tipo | Obrigatória |
|---|---|---|
| `plan` | object | Sim |
| `featuresEmpty` | boolean | Sim |
| `benefitsEmpty` | boolean | Sim |
| `requirementsEmpty` | boolean | Sim |
| `status` | string | Sim |
| `hasStatus` | boolean | Sim |

## Estrutura visual e estilo
- `detail_root` · column · backgroundColor=#ffffff, borderRadius=14, borderColor=#dce4e7, borderWidth=1, gap=12, padding=18
- `label` · text — `props.plan.label` · color=#806020, fontSize=10, fontWeight=750
- `description` · text — `props.plan.desc` · color=#60717b, fontSize=13
- `price` · text — `props.plan.price` · color=#10233f, fontSize=25, fontWeight=750, lineHeight=1.2
- `features_title` · text — Funcionalidades · role: heading · color=#10233f, fontSize=15, fontWeight=700
- `features_items` · column · gap=5
- `features_item` · row · gap=9, alignItems=start
- `features_bullet` · text — • · color=#267a62, fontWeight=700
- `features_text` · text — `entry` · color=#18263d, fontSize=13
- `features_empty` · text — A definir. · color=#60717b, fontSize=13
- `benefits_title` · text — Benefícios · role: heading · color=#10233f, fontSize=15, fontWeight=700
- `benefits_items` · column · gap=5
- `benefits_item` · row · gap=9, alignItems=start
- `benefits_bullet` · text — • · color=#267a62, fontWeight=700
- `benefits_text` · text — `entry` · color=#18263d, fontSize=13
- `benefits_empty` · text — A definir. · color=#60717b, fontSize=13
- `requirements_title` · text — Requisitos e condições · role: heading · color=#10233f, fontSize=15, fontWeight=700
- `requirements_items` · column · gap=5
- `requirements_item` · row · gap=9, alignItems=start
- `requirements_bullet` · text — • · color=#267a62, fontWeight=700
- `requirements_text` · text — `entry` · color=#18263d, fontSize=13
- `requirements_empty` · text — A definir. · color=#60717b, fontSize=13
- `limits_title` · text — Limites e periodicidade · role: heading · color=#10233f, fontSize=15, fontWeight=700
- `limits` · text — A definir, exceto a capacidade expressamente informada. · color=#60717b, fontSize=13
- `note` · text — `props.plan.note` · backgroundColor=#f7efde, color=#66501d, fontSize=12, borderRadius=9, borderColor=#e5d5ae, borderWidth=1, padding=12
- `status` · text — `props.status` · backgroundColor=#eaf5ef, color=#267a62, fontSize=11, fontWeight=650, borderRadius=5, padding=5

## Uso
Reutilizar nos estados de Planos e benefícios; conteúdo depende do plano e contexto de assinatura. Exibir preços e benefícios definidos no catálogo, sem alterar condições comerciais a partir dos exemplos.
