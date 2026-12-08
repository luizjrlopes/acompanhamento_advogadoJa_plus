# Termos e privacidade

**ID:** `consents`
**Área:** auth / cadastro
**Rota funcional:** `/auth/cadastro/termos-e-privacidade`

## 1. Finalidade e contexto
Tela de termos e privacidade. Textos de orientação apresentados: Termos de Uso · Consultar documento · Política de Privacidade · Li e aceito os Termos de Uso e a Política de Privacidade..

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
- `title_header`: title: Termos e privacidade; layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0_0` · showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- **title_header** `shared_title_0` · title: Termos e privacidade; layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, width=100%, textAlign=start, position=relative, overflowY=visible
  - **container** `n0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, maxWidth=100%, width=100%, textAlign=start
    - **container** `n5` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **form** `n13` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=18.0, borderTopColor=#dbe3ee, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, maxWidth=100%, textAlign=start
        - **grid** `n14` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=8.0, marginBottom=14.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":314.0}], rows=["auto","auto"]
          - **button** `n15` — Termos de Uso · Consultar documento · › · backgroundColor=#ffffff, color=#10233f, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=13.0, paddingRight=14.0, paddingBottom=13.0, paddingLeft=14.0, minHeight=60, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
            - **text** `n17` — Termos de Uso · color=#10233f, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `n18` — Consultar documento · color=#667085, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=500, lineHeight=normal, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `n19` — › · color=#10233f, fontFamily=Arial, sans-serif, fontSize=22.0, fontWeight=500, lineHeight=normal, maxWidth=100%, textAlign=left
          - **button** `n20` — Política de Privacidade · Consultar documento · › · backgroundColor=#ffffff, color=#10233f, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=13.0, paddingRight=14.0, paddingBottom=13.0, paddingLeft=14.0, minHeight=60, height=auto, maxWidth=100%, width=100%, textAlign=left, alignItems=center, justifyContent=spaceBetween
            - **text** `n22` — Política de Privacidade · color=#10233f, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=left
            - **text** `n23` — Consultar documento · color=#667085, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=500, lineHeight=normal, marginTop=3.0, maxWidth=100%, width=100%, textAlign=left
            - **text** `n24` — › · color=#10233f, fontFamily=Arial, sans-serif, fontSize=22.0, fontWeight=500, lineHeight=normal, maxWidth=100%, textAlign=left
        - **grid** `n25` · role: label · color=#172033, fontSize=12.0, fontWeight=400, lineHeight=18.0, gap=10.0, maxWidth=100%, textAlign=start, alignItems=start, columns=[{"size":"fixed","value":18.0},{"size":"flex","value":286.0}], rows=["auto"]
          - **input** `n26` — legalAccepted · type: checkbox; name: legalAccepted; required: True · color=#000000, fontFamily=Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, marginTop=1.0, height=18, textAlign=start
          - **text** `n27` — Li e aceito os Termos de Uso e a Política de Privacidade. · color=#172033, fontFamily=Arial, sans-serif, fontSize=12.0, fontWeight=400, lineHeight=18.0, maxWidth=100%, textAlign=start
        - **grid** `n31` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, marginTop=20.0, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":106.39},{"size":"flex","value":197.61}], rows=["auto"]
          - **button** `n32` — Voltar · backgroundColor=#ffffff, color=#10233f, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, borderTopColor=#dbe3ee, paddingTop=14.0, paddingRight=16.0, paddingBottom=14.0, paddingLeft=16.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center
          - **button** `n33` — Revisar cadastro · backgroundColor=#10233f, color=#ffffff, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":161.61}], rows=["auto"]

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| legalAccepted | checkbox | Sim | type: checkbox; name: legalAccepted; required: True |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Dados pessoais](dados-pessoais.md) | conforme origem → 0 |
| [Leitura de documentos legais](leitura-documento-legal.md) | conforme origem → 0 |
| [Revisão do cadastro](revisao-cadastro.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Abrir termos de uso | [Leitura de documentos legais](leitura-documento-legal.md) | 0 |
| Abrir política de privacidade | [Leitura de documentos legais](leitura-documento-legal.md) | 1 |
| Revisar cadastro | [Revisão do cadastro](revisao-cadastro.md) | 0 |
| Voltar | [Dados pessoais](dados-pessoais.md) | 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Inicial | Título: Termos e privacidade; Textos: Termos de Uso · Consultar documento · Política de Privacidade · Li e aceito os Termos de Uso e a Política de Privacidade. · Voltar · Revisar cadastro · Ações/campos: Termos de Uso · Consultar documento · › / Política de Privacidade · Consultar documento · › / legalAccepted / Voltar / Revisar cadastro |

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
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Criar conta (etapa 4/7; estado 0); Ler termos durante cadastro (etapa 1/3; estado 0); Ler termos durante cadastro (etapa 3/3; estado 0); Ler privacidade durante cadastro (etapa 1/3; estado 0); Ler privacidade durante cadastro (etapa 3/3; estado 0)

---
[Índice geral](../../../README.md)
