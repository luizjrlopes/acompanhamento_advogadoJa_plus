# Redefinição de senha — V1

**ID:** `password_reset` · **Rota de referência:** `/redefinir-senha` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions.

- **DEC-AUTH-006**: Manter 60 minutos no Node e aceitar a validade nativa do Firebase, evitando Cloud Functions. Não forçar 60 minutos no Firebase. Preservar as regras de recuperação existentes.

## Critérios de aceite

- Verificar expiração de 60 minutos no Node e comportamento nativo no Firebase.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Redefinição de senha

**ID:** `password_reset`
**Área:** auth / acesso
**Rota funcional:** `/auth/acesso/redefinir-senha`

## 1. Finalidade e contexto
Tela de redefinição de senha. Textos de orientação apresentados: Nova senha · Confirmar nova senha · Redefinir senha.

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
- `title_header`: title: Redefinição de senha; layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0_0` · showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- **title_header** `shared_title_0` · title: Redefinição de senha; layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, width=100%, textAlign=start, position=relative, overflowY=visible
  - **container** `n0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, maxWidth=100%, width=100%, textAlign=start
    - **container** `n5` · role: main · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=16.0, paddingTop=24.0, paddingRight=24.0, paddingBottom=24.0, paddingLeft=24.0, marginTop=, marginBottom=, maxWidth=100%, width=100%, textAlign=start
      - **form** `n8` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
        - **text** `n10` — Nova senha · color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
        - **input** `n11` — password · type: password; name: password; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=14.0, paddingRight=14.0, paddingBottom=14.0, paddingLeft=14.0, marginTop=8.0, marginBottom=16.0, minHeight=48, height=auto, width=100%, textAlign=start, overflowY=clip
        - **text** `n13` — Confirmar nova senha · color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
        - **input** `n14` — confirm · type: password; name: confirm; required: True · backgroundColor=#ffffff, color=#000000, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=10.0, borderTopColor=#dbe3ee, paddingTop=14.0, paddingRight=14.0, paddingBottom=14.0, paddingLeft=14.0, marginTop=8.0, marginBottom=16.0, minHeight=48, height=auto, width=100%, textAlign=start, overflowY=clip
        - **button** `n15` — Redefinir senha · backgroundColor=#10233f, color=#ffffff, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":304.0}], rows=["auto"]

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| password | password | Sim | type: password; name: password; required: True |
| confirm | password | Sim | type: password; name: confirm; required: True |
Nova senha e confirmação devem coincidir; condições específicas de força não foram fixadas neste catálogo.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Recuperação de senha](recuperar-senha.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Redefinir senha com sucesso | [Login](login.md) | 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Inicial | Título: Redefinição de senha; Textos: Nova senha · Confirmar nova senha · Redefinir senha · Ações/campos: password / confirm / Redefinir senha |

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
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Recuperar senha (etapa 3/4; estado 0)

---
[Índice geral](../../../README.md)
