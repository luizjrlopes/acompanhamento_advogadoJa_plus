# Escritório criado — V1

**ID:** `office_created` · **Rota de referência:** `/advogado/escritorio/vinculo/escritorio-criado` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Advogado com OAB validada pode criar escritório individual ou coletivo, físico ou exclusivamente digital; criação na plataforma não constitui sociedade formal.

- **DEC-ESC-001**: No onboarding, opções Criar meu escritório (se OAB validada) ou Agora não; depois, permitir criação ou ingresso exclusivamente mediante convite. Sem solicitação espontânea de ingresso. Mostrar módulo Escritório apenas após criação ou vínculo efetivo. OAB validada obrigatória para ambos.
- **DEC-ESC-002**: Advogado com OAB validada pode criar escritório individual ou coletivo, físico ou exclusivamente digital; criação na plataforma não constitui sociedade formal. Nome e advogado responsável obrigatórios; outros advogados opcionais. Endereço de atendimento obrigatório apenas se houver presencial; telefone, e-mail, WhatsApp institucionais opcionais, com possibilidade de reutilizar contatos profissionais. CNPJ opcional no cadastro; registro da sociedade na OAB exigido quando cadastrado como sociedade formal; logo e descrição opcionais.

## Critérios de aceite

- Pular etapa, bloquear criação sem validação, liberar módulo após vínculo.
- Criar escritório digital individual sem telefone institucional; exigir endereço para presencial e registro quando sociedade formal.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Escritório criado

**ID:** `office_created`
**Área:** escritorio / vinculo
**Rota funcional:** `/advogado/escritorio/vinculo/escritorio-criado`

## 1. Finalidade e contexto
Vínculo ativo na simulação. O acesso ao macroitem Escritório torna-se disponível.

## 2. Acesso e sinais de contexto
Sessão Advogado. Fluxo de criação, solicitação ou convite disponível antes do vínculo ativo, via Configurações.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).

Header H3 compartilhado (símbolo original, perfil, menu e sino), barra de título somente com o título; botão Voltar no Main, conteúdo em card branco. Ação primária azul e secundárias com borda. Sem badge fixo de exemplo.

- Título da faixa: **Escritório**.
- Título do card: Escritório criado
- Texto de apoio: Vínculo ativo na simulação. O acesso ao macroitem Escritório torna-se disponível.
- Ações em ordem: Acessar escritório.

## 4. Dados, campos e validações
Sem formulário nesta tela; recebe os dados e status do contexto da jornada.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Dados do escritório (opcional)](criar-escritorio.md) | 1 → 0, conforme origem → 0 |
| [Convite de escritório](convite-de-escritorio.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Acessar escritório | [Escritório](../inicio/home-escritorio.md) | 2 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Escritório](../inicio/home-escritorio.md) | 0 → 2 |

## 7. Estados e variações
- Estado 0: Escritório criado. Vínculo ativo na simulação. O acesso ao macroitem Escritório torna-se disponível.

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
- [advogado · Configurações](../../../05-jornadas/advogado/configuracoes.md): Vínculo com escritório (etapa 4/5; estado 0)
- [advogado · Escritório](../../../05-jornadas/advogado/escritorio.md): Criar escritório (etapa 4/5; estado 0); Aceitar convite (etapa 4/5; estado 0)

---
[Índice geral](../../../README.md)
