# Criar conta

**ID:** `account_type`
**Área:** auth / cadastro
**Rota funcional:** `/auth/cadastro/tipo-de-conta`

## 1. Finalidade e contexto
Tela de criar conta. Textos de orientação apresentados: Como você vai usar o AdvogadoJá? · Tipo de conta · Cliente · Quero encontrar e entrar em contato com profissionais..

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
- `title_header`: title: Criar conta; layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0_0` · showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- **title_header** `shared_title_0` · title: Criar conta; layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, width=100%, textAlign=start, position=relative, overflowY=visible
  - **container** `n0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, maxWidth=100%, width=100%, textAlign=start
    - **container** `n5` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **text** `n9` — Como você vai usar o AdvogadoJá? · role: heading · color=#10233f, fontFamily=Arial, sans-serif, fontSize=27.16, fontWeight=700, lineHeight=30.42, maxWidth=100%, width=100%, textAlign=start
      - **container** `n11` — Etapa 1 de 7 · accessibleName: Etapa 1 de 7 · backgroundColor=#dce4ed, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=999.0, marginBottom=18.0, maxWidth=100%, textAlign=start, overflowY=hidden
      - **form** `n13` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=18.0, borderTopColor=#dbe3ee, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, maxWidth=100%, textAlign=start
        - **grid** `n14` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, maxWidth=100%, textAlign=start
          - **text** `n15` — Tipo de conta · color=#10233f, fontFamily=Arial, sans-serif, fontSize=12.0, fontWeight=800, lineHeight=normal, paddingRight=2.0, paddingLeft=2.0, marginBottom=10.0, maxWidth=100%, textAlign=start
          - **grid** `n16` · role: label · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=14.0, paddingRight=14.0, paddingBottom=14.0, paddingLeft=14.0, minHeight=78.0, maxWidth=100%, width=100%, textAlign=start, alignItems=center, columns=[{"size":"fixed","value":26.0},{"size":"flex","value":226.0},{"size":"fixed","value":8.0}], rows=["auto"]
            - **input** `n17` — accountType · type: radio; name: accountType; required: True · color=#000000, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, height=18, textAlign=start
            - **text** `n19` — Cliente · color=#10233f, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
            - **text** `n20` — Quero encontrar e entrar em contato com profissionais. · color=#667085, fontFamily=Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `n21` — › · color=#173c6b, fontFamily=Arial, sans-serif, fontSize=24.0, fontWeight=500, lineHeight=normal, maxWidth=100%, textAlign=start
          - **grid** `n22` · role: label · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=14.0, borderTopColor=#dbe3ee, gap=12.0, paddingTop=14.0, paddingRight=14.0, paddingBottom=14.0, paddingLeft=14.0, minHeight=78.0, maxWidth=100%, width=100%, textAlign=start, alignItems=center, columns=[{"size":"fixed","value":26.0},{"size":"flex","value":226.0},{"size":"fixed","value":8.0}], rows=["auto"]
            - **input** `n23` — accountType · type: radio; name: accountType; required: True · color=#000000, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=3.0, height=18, textAlign=start
            - **text** `n25` — Advogado · color=#10233f, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
            - **text** `n26` — Quero criar meu perfil profissional e receber solicitações. · color=#667085, fontFamily=Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=17.4, marginTop=4.0, maxWidth=100%, width=100%, textAlign=start
            - **text** `n27` — › · color=#173c6b, fontFamily=Arial, sans-serif, fontSize=24.0, fontWeight=500, lineHeight=normal, maxWidth=100%, textAlign=start
        - **grid** `n31` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, marginTop=20.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":106.39},{"size":"flex","value":197.61}], rows=["auto"]
          - **button** `n32` — Voltar · backgroundColor=#ffffff, color=#10233f, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **button** `n33` — Continuar · backgroundColor=#10233f, color=#ffffff, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":161.61}], rows=["auto"]

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| accountType | radio | Sim | type: radio; name: accountType; required: True |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Dados pessoais](dados-pessoais.md) | conforme origem → 0 |
| [Login](../acesso/login.md) | conforme origem → 0 |
| [Revisão do cadastro](revisao-cadastro.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Continuar | [Dados pessoais](dados-pessoais.md) | 0 |
| Voltar | [Login](../acesso/login.md) | 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Inicial | Título: Criar conta; Textos: Como você vai usar o AdvogadoJá? · Tipo de conta · Cliente · Quero encontrar e entrar em contato com profissionais. · Advogado · Quero criar meu perfil profissional e receber solicitações. · Voltar · Continuar · Ações/campos: accountType / Voltar / Continuar |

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
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Criar conta (etapa 2/7; estado 0)

---
[Índice geral](../../../README.md)
