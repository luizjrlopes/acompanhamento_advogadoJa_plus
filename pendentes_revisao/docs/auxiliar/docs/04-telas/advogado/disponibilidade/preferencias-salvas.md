> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Preferências salvas

**ID:** `availability_ok`
**Área:** advogado / disponibilidade
**Rota funcional:** `/advogado/disponibilidade/preferencias-salvas`

## 1. Finalidade e contexto
Tipos de atendimento, agenda e região atualizados na demonstração.

## 2. Acesso e sinais de contexto
Sessão Advogado. A validação OAB controla atuação individual e Online/Offline; não bloquear a edição de dados cadastrais por falta de OAB.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Disponibilidade**.
- Título do card: Preferências salvas
- Texto de apoio: Tipos de atendimento, agenda e região atualizados na demonstração.
- Ações em ordem: Voltar à disponibilidade, Voltar ao início.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Agenda semanal](agenda-semanal.md) | 0 → 0, conforme origem → 0 |
| [Disponibilidade](disponibilidade.md) | 0 → 0, conforme origem → 0 |
| [Preferências de atendimento](preferencias-de-atendimento.md) | 0 → 0, conforme origem → 0 |
| [Atendimento presencial](atendimento-presencial.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Voltar à disponibilidade | [Disponibilidade](disponibilidade.md) | 0 |
| Voltar ao início | [Home Advogado](../inicio/home-advogado.md) | 0 |

## 7. Estados e variações
- Estado 0: Preferências salvas. Tipos de atendimento, agenda e região atualizados na demonstração.

## 8. Feedback e comportamento responsivo
Aplicar o padrão de estados transitórios do documento de componentes. Não apresentar sucesso antes da confirmação da ação. Em erro, preservar os dados editados quando seguro; em restrição, manter explicação e retorno. A área principal deve rolar sem encobrir ações; em mobile, manter os controles em largura adequada.

## 9. Critérios de aceite
- [ ] Título, header e menu respeitam o contexto e a composição descrita.
- [ ] Ordem dos elementos, labels, campos e estados correspondem às variações documentadas.
- [ ] Ações de saída abrem a tela correta com o estado e entidade selecionados.
- [ ] Cancelar/voltar preserva o contexto sem registrar sucesso indevido.
- [ ] Restrições de perfil e assinatura respeitam as regras de acesso.
- [ ] Campos e elementos interativos têm rótulo acessível e feedback claro.

## 10. Jornadas relacionadas
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Agenda (etapa 3/3; estado 0); Preferências (etapa 3/3; estado 0)
- [advogado · Disponibilidade](../../../05-jornadas/advogado/disponibilidade.md): Tipos de busca (etapa 2/2; estado 0); Agenda semanal (etapa 3/3; estado 0); Raio de atendimento (etapa 3/3; estado 0); Preferências de atendimento (etapa 3/3; estado 0)

---
[Índice geral](../../../README.md)
