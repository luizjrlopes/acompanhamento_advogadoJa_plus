> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Profissional

**ID:** `professional_edit`
**Área:** advogado / perfil
**Rota funcional:** `/advogado/perfil/profissional`

## 1. Finalidade e contexto
Atualize os dados profissionais e áreas de atuação.

## 2. Acesso e sinais de contexto
Sessão Advogado. A validação OAB controla atuação individual e Online/Offline; não bloquear a edição de dados cadastrais por falta de OAB.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Meu perfil**.
- Título do card: Profissional
- Texto de apoio: Atualize os dados profissionais e áreas de atuação.
- Campo `OAB` — exemplo exibido: 123456.
- Campo `UF` — exemplo exibido: SP.
- Campo `Áreas de atuação` — exemplo exibido: Consumidor, Família.
- Campo `Apresentação` — exemplo exibido: Atuação em consultoria jurídica.
- Ações em ordem: Salvar alterações, Validar OAB, Pessoal.

## 4. Dados, campos e validações
| Campo | Valor ilustrativo | Tratamento |
|---|---|---|
| OAB | 123456 | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |
| UF | SP | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |
| Áreas de atuação | Consumidor, Família | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |
| Apresentação | Atuação em consultoria jurídica | Entrada editável do contexto; obrigatoriedade/limites não especificados na tela. |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Acadêmico](academico.md) | conforme origem → 0 |
| [Meu perfil](meu-perfil.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Salvar alterações | [Alterações salvas](alteracoes-salvas.md) | 0 |
| Validar OAB | [Validação da OAB](../validacao-oab/validacao-da-oab.md) | 0 |
| Pessoal | [Meu perfil](meu-perfil.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Validação da OAB](../validacao-oab/validacao-da-oab.md) | 0 → 0 |
| [Alterações salvas](alteracoes-salvas.md) | 0 → 0 |

## 7. Estados e variações
- Estado 0: Profissional. Atualize os dados profissionais e áreas de atuação.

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
- [advogado · Meu perfil](../../../05-jornadas/advogado/meu-perfil.md): Profissional (etapa 2/3; estado 0); Dados da OAB (etapa 2/4; estado 0)

---
[Índice geral](../../../README.md)
