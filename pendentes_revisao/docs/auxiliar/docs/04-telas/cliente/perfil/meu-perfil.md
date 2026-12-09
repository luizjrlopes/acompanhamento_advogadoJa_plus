> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Meu perfil

**ID:** `client_profile`
**Área:** cliente / perfil
**Rota funcional:** `/cliente/perfil/meu-perfil`

## 1. Finalidade e contexto
Tela de meu perfil. Textos de orientação apresentados: Consulte e atualize os dados da sua conta. · MO · Mariana Oliveira · Cliente · São Paulo / SP.

## 2. Acesso e sinais de contexto
Sessão Cliente. Registros, solicitações e contatos são limitados à própria conta; contato somente após aceite quando aplicável.

## 3. Composição visual e componentes

**H3-C — Cliente:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header.
- `title_header`: title: Meu perfil; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
  - **title_header** `shared_title_0` · title: Meu perfil; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **stack** `page_root` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
      - **scroll** `page_scroll` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, width=100%, textAlign=start, overflowY=auto
        - **container** `main` · role: main · color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **text** `main_intro` — Consulte e atualize os dados da sua conta. · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
          - **container** `summary` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **grid** `avatar` · backgroundColor=#e0eafa, color=#173c6b, fontSize=14.0, fontWeight=800, lineHeight=20.3, borderTopLeftRadius=50%, maxWidth=100%, textAlign=start, alignItems=center, columns=[{"size":"flex","value":50.0}], rows=["auto"]
              - **text** `text_s0_2_0_0_0_0_1_2_0_0` — MO · maxWidth=100%
            - **text** `profile_name` — Mariana Oliveira · role: heading · color=#10233f, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=20.8, marginBottom=8.0, maxWidth=100%, textAlign=start
            - **text** `role` — Cliente · São Paulo / SP · color=#667085, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=13.0, fontWeight=400, lineHeight=18.85, marginTop=5.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `status` — Ativo · backgroundColor=#e7f0fb, color=#173c6b, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=11.0, fontWeight=400, lineHeight=15.95, borderTopLeftRadius=20.0, paddingTop=4.0, paddingRight=8.0, paddingBottom=4.0, paddingLeft=8.0, maxWidth=100%, width=40.47, textAlign=start
          - **container** `view` · role: region · backgroundColor=#ffffff, color=#172033, fontSize=14.0, fontWeight=400, lineHeight=20.3, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, paddingTop=16.0, paddingRight=16.0, paddingBottom=16.0, paddingLeft=16.0, marginBottom=12.0, maxWidth=100%, textAlign=start
            - **text** `label_name` — Nome · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `value_name` — Mariana Oliveira · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `label_email` — E-mail · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `value_email` — mariana@example.invalid · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `label_phone` — Telefone · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `value_phone` — (11) 98888-1010 · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `label_city` — Cidade · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `value_city` — São Paulo · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `label_uf` — UF · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=400, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **text** `value_uf` — SP · color=#172033, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=20.3, maxWidth=100%, textAlign=start
            - **button** `edit` — Editar dados · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=112.8, textAlign=center
            - **button** `delete` — Excluir conta · backgroundColor=#ffffff, color=#a12626, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#e4b7b7, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=115.92, textAlign=left
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Confirmar exclusão](confirmar-exclusao.md) | conforme origem → 0 |
| [Dados pessoais](dados-pessoais.md) | conforme origem → 0 |
| [Alterações salvas](alteracoes-salvas.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Editar | [Dados pessoais](dados-pessoais.md) | 0 |
| Excluir conta | [Confirmar exclusão](confirmar-exclusao.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Confirmar exclusão](confirmar-exclusao.md) | 0 → 0 |
| [Dados pessoais](dados-pessoais.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Meu perfil | Título: Meu perfil; Textos: Consulte e atualize os dados da sua conta. · MO · Mariana Oliveira · Cliente · São Paulo / SP · Ativo · Nome · E-mail · mariana@example.invalid · Telefone · (11) 98888-1010 · Cidade · São Paulo · UF · SP · Editar dados · Excluir conta · Ações/campos: Editar dados / Excluir conta |
| 1 | Meu perfil · Menu aberto | Título: Meu perfil; Textos: Consulte e atualize os dados da sua conta. · MO · Mariana Oliveira · Cliente · São Paulo / SP · Ativo · Nome · E-mail · mariana@example.invalid · Telefone · (11) 98888-1010 · Cidade · São Paulo · UF · SP · Editar dados · Excluir conta · Ações/campos: Editar dados / Excluir conta |

### Estado 1 — Meu perfil · Menu aberto
- `shared_header_grid_s1_0` header — showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: 2; layoutRegion: header
- `shared_title_1` title_header — title: Meu perfil; layoutRegion: title
- `main_intro` text — Consulte e atualize os dados da sua conta.
- `text_s1_2_0_0_0_0_1_2_0_0` text — MO
- `profile_name` text — Mariana Oliveira · role: heading
- `role` text — Cliente · São Paulo / SP
- `status` text — Ativo
- `label_name` text — Nome
- `value_name` text — Mariana Oliveira
- `label_email` text — E-mail
- `value_email` text — mariana@example.invalid
- `label_phone` text — Telefone
- `value_phone` text — (11) 98888-1010
- `label_city` text — Cidade
- `value_city` text — São Paulo
- `label_uf` text — UF
- `value_uf` text — SP
- `edit` button — Editar dados · backgroundColor=#10233f, color=#ffffff, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#10233f, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=112.8, textAlign=center
- `delete` button — Excluir conta · backgroundColor=#ffffff, color=#a12626, fontFamily="Plus Jakarta Sans", "Segoe UI", Arial, sans-serif, fontSize=14.0, fontWeight=650, lineHeight=20.3, borderTopLeftRadius=10.0, borderTopColor=#e4b7b7, paddingTop=11.0, paddingRight=13.0, paddingBottom=11.0, paddingLeft=13.0, marginTop=4.0, minHeight=44.3, height=auto, maxWidth=100%, width=115.92, textAlign=left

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
- [cliente · Meu perfil](../../../05-jornadas/cliente/meu-perfil.md): Editar dados (etapa 1/4; estado 0); Editar dados (etapa 4/4; estado 0); Excluir conta (etapa 1/4; estado 0)

---
[Índice geral](../../../README.md)
