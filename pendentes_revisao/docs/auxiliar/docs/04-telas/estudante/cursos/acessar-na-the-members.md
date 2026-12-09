> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Acessar na The Members

**ID:** `course_external`
**Área:** estudante / cursos
**Rota funcional:** `/{perfil}/estudante/cursos/acessar-na-the-members`

## 1. Finalidade e contexto
O conteúdo autorizado será aberto na plataforma de ensino. Neste HTML não há autenticação nem redirecionamento real.

## 2. Acesso e sinais de contexto
Sessão Cliente ou Advogado. Macroitem só aparece com Plano Estudante ativo. Variantes sem plano/pagamento pendente são telas de orientação/contratação, sem liberar conteúdo.

## 3. Composição visual e componentes

**H3-C/H3-A — perfil de origem:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Acesso ao curso**.
- Título do card: Acessar na The Members
- Texto de apoio: O conteúdo autorizado será aberto na plataforma de ensino. Neste HTML não há autenticação nem redirecionamento real.
- Ações em ordem: Voltar aos meus cursos.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Módulos do curso](modulos-do-curso.md) | 1 → 0, conforme origem → 0 |
| [Meus cursos](meus-cursos.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Voltar aos meus cursos | [Meus cursos](meus-cursos.md) | 0 |

## 7. Estados e variações
- Estado 0: Acessar na The Members. O conteúdo autorizado será aberto na plataforma de ensino. Neste HTML não há autenticação nem redirecionamento real.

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
- [advogado · Área Estudante](../../../05-jornadas/advogado/area-estudante.md): Início Estudante (etapa 4/4; estado 0); Catálogo · curso autorizado (etapa 3/3; estado 0); Meus cursos (etapa 3/3; estado 0)
- [cliente · Área Estudante](../../../05-jornadas/cliente/area-estudante.md): Início Estudante (etapa 4/4; estado 0); Catálogo · curso autorizado (etapa 3/3; estado 0); Meus cursos (etapa 3/3; estado 0)

---
[Índice geral](../../../README.md)
