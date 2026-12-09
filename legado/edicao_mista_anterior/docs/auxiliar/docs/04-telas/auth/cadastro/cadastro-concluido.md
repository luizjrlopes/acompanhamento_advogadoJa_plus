# Cadastro concluído — V1

**ID:** `registration_complete` · **Rota de referência:** `/cadastro/concluido` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Link de confirmação de e-mail válido por 24 horas no Node. Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login.

- **DEC-AUTH-003**: Link de confirmação de e-mail válido por 24 horas no Node. Separar confirmação de e-mail da recuperação de senha. Não liberar acesso protegido sem confirmação válida.
- **DEC-AUTH-005**: Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login. Não liberar acesso a partir de link inválido. Reenvio condicionado a credenciais válidas e limites aplicáveis.

## Critérios de aceite

- Conferir o tratamento de links válidos e expirados.
- Conferir os três cenários de link.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Cadastro concluído

**ID:** `registration_complete`
**Área:** auth / cadastro
**Rota funcional:** `/auth/cadastro/cadastro-concluido`

## 1. Finalidade e contexto
Tela de cadastro concluído. Textos de orientação apresentados: ✓ · Conta criada · Ir para o acesso.

## 2. Acesso e sinais de contexto
Área pública de autenticação. Redefinição de senha depende do fluxo de recuperação; cadastro mantém o tipo de conta escolhido.

## 3. Composição visual e componentes

**H1 — AUTH:** marca original, subtítulo oculto, menu e sino ausentes. Barra de título branca com o título da etapa; sem botão Voltar embutido.

Não instanciar `menu_drawer` nesta etapa.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- `header`: showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header.
- `title_header`: title: Cadastro concluído; layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0_0` · showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- **title_header** `shared_title_0` · title: Cadastro concluído; layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, width=100%, textAlign=start, position=relative, overflowY=visible
  - **container** `n0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, maxWidth=100%, width=100%, textAlign=start
    - **container** `n5` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **grid** `n7` · backgroundColor=#10233f, color=#ffffff, fontSize=34.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=50%, marginBottom=18.0, maxWidth=100%, width=74, textAlign=center, alignItems=center, columns=[{"size":"flex","value":74.0}], rows=["auto"]
        - **text** `text_s0_0_1_0_0_0` — ✓ · maxWidth=100%
      - **text** `n8` — Conta criada · color=#b88932, fontFamily=Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, marginBottom=10.0, maxWidth=100%, textAlign=center
      - **button** `n15` — Ir para o acesso · backgroundColor=#10233f, color=#ffffff, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":316.0}], rows=["auto"]

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Revisão do cadastro](revisao-cadastro.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Ir para o acesso | [Login](../acesso/login.md) | 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Inicial | Título: Cadastro concluído; Textos: ✓ · Conta criada · Ir para o acesso · Ações/campos: Ir para o acesso |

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
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Criar conta (etapa 6/7; estado 0)

---
[Índice geral](../../../README.md)
