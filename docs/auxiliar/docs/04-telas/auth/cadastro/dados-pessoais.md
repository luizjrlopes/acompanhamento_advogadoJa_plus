# Dados pessoais

**ID:** `identification`
**Área:** auth / cadastro
**Rota funcional:** `/auth/cadastro/dados-pessoais`

## 1. Finalidade e contexto
Tela de dados pessoais. Textos de orientação apresentados: Identificação · Nome · Sobrenome · Nome de usuário.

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
- `title_header`: title: Dados pessoais; layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0_0` · showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- **title_header** `shared_title_0` · title: Dados pessoais; layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, width=100%, textAlign=start, position=relative, overflowY=visible
  - **container** `n0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, maxWidth=100%, width=100%, textAlign=start
    - **container** `n5` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **form** `n13` · gap=12, width=100%
        - **column** `block_identification` · backgroundColor=#ffffff, borderRadius=14, borderColor=#dbe3ee, borderWidth=1, width=100%
          - **button** `toggle_identification` — Identificação · accessibleName: Identificação · backgroundColor=#ffffff, color=#10233f, fontSize=16, fontWeight=800, borderWidth=, padding=16, minHeight=56, width=100%, textAlign=left
          - **input** `n15` —   · type: text; name: name; fieldName: reg-name; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `n16` — Nome · role: label; labelFor: reg-name · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `n18` —   · type: text; name: surname; fieldName: reg-surname; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `n19` — Sobrenome · role: label; labelFor: reg-surname · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `n21` —   · type: text; name: username; fieldName: reg-username; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `n22` — Nome de usuário · role: label; labelFor: reg-username · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `n24` —   · type: text; name: cpf; fieldName: reg-cpf; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `n25` — CPF · role: label; labelFor: reg-cpf · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `n27` —   · type: date; name: birthday; fieldName: reg-birthday; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `n28` — Data de nascimento · role: label; labelFor: reg-birthday · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **text** `n30` — Gênero · role: label; labelFor: reg-gender · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `n31` — gender · type: select; name: gender; fieldName: reg-gender; required: True; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"Feminino","value":"feminino","disabled":false},{"label":"Masculino","value":"masculino","disabled… · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=40.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, alignItems=center
          - **grid** `n36` · role: label · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=13.0, paddingRight=14.0, paddingBottom=13.0, paddingLeft=14.0, marginTop=4.0, marginBottom=14.0, maxWidth=100%, textAlign=start, alignItems=center, position=relative, columns=[{"size":"flex","value":181.7},{"size":"flex","value":90.3}], rows=["auto","auto"]
            - **text** `n38` — Foto de perfil · color=#10233f, fontFamily=Arial, sans-serif, fontSize=13.0, fontWeight=700, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
            - **text** `n39` — Opcional · JPG ou PNG · color=#667085, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
            - **text** `n40` — Escolher foto · backgroundColor=#eef3f8, color=#10233f, fontFamily=Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=9.0, paddingTop=9.0, paddingRight=10.0, paddingBottom=9.0, paddingLeft=10.0, maxWidth=100%, textAlign=start
            - **input** `n41` · type: file; fieldName: reg-photo · color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, width=100%, textAlign=start, position=absolute, overflowY=clip
            - **text** `n42` — Nenhum arquivo selecionado · color=#667085, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start, overflowY=hidden
        - **column** `block_contact` · backgroundColor=#ffffff, borderRadius=14, borderColor=#dbe3ee, borderWidth=1, width=100%
          - **button** `toggle_contact` — Contato · accessibleName: Contato · backgroundColor=#ffffff, color=#10233f, fontSize=16, fontWeight=800, borderWidth=, padding=16, minHeight=56, width=100%, textAlign=left
          - **input** `contact_n15` —   · type: email; name: email; fieldName: reg-email; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `contact_n16` — E-mail · role: label; labelFor: reg-email · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `contact_n18` —   · type: tel; name: phoneE164; fieldName: reg-phone; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `contact_n19` — Telefone com DDI · role: label; labelFor: reg-phone · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
        - **column** `block_address` · backgroundColor=#ffffff, borderRadius=14, borderColor=#dbe3ee, borderWidth=1, width=100%
          - **button** `toggle_address` — Endereço · accessibleName: Endereço · backgroundColor=#ffffff, color=#10233f, fontSize=16, fontWeight=800, borderWidth=, padding=16, minHeight=56, width=100%, textAlign=left
          - **input** `address_n15` —   · type: text; name: zipCode; fieldName: reg-zip; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `address_n16` — CEP · role: label; labelFor: reg-zip · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `address_n18` —   · type: text; name: address; fieldName: reg-address; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `address_n19` — Logradouro · role: label; labelFor: reg-address · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **grid** `address_n20` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":314.0}], rows=["auto","auto"]
            - **input** `address_n22` —   · type: text; name: addressNumber; fieldName: reg-number; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
            - **text** `address_n23` — Número · role: label; labelFor: reg-number · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
            - **input** `address_n25` —   · type: text; name: complement; fieldName: reg-complement; placeholder:   · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
            - **text** `address_n26` — Complemento · role: label; labelFor: reg-complement · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **grid** `address_n27` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":314.0}], rows=["auto","auto"]
            - **input** `address_n29` —   · type: text; name: neighborhood; fieldName: reg-neighborhood; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
            - **text** `address_n30` — Bairro · role: label; labelFor: reg-neighborhood · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
            - **input** `address_n32` —   · type: text; name: district; fieldName: reg-district; placeholder:   · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
            - **text** `address_n33` — Distrito · role: label; labelFor: reg-district · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `address_n35` —   · type: text; name: city; fieldName: reg-city; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `address_n36` — Cidade · role: label; labelFor: reg-city · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **grid** `address_n37` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start, columns=[{"size":"flex","value":314.0}], rows=["auto","auto"]
            - **text** `address_n39` — UF · role: label; labelFor: reg-uf · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
            - **input** `address_n40` — uf · type: select; name: uf; fieldName: reg-uf; required: True; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","va… · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=40.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, alignItems=center
            - **text** `address_n70` — País · role: label; labelFor: reg-country · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
            - **input** `address_n71` — country · type: select; name: country; fieldName: reg-country; options: [{"label":"Brasil","value":"BR","disabled":false}] · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=40.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, alignItems=center
        - **column** `block_security` · backgroundColor=#ffffff, borderRadius=14, borderColor=#dbe3ee, borderWidth=1, width=100%
          - **button** `toggle_security` — Acesso e segurança · accessibleName: Acesso e segurança · backgroundColor=#ffffff, color=#10233f, fontSize=16, fontWeight=800, borderWidth=, padding=16, minHeight=56, width=100%, textAlign=left
          - **input** `security_n15` —   · type: password; name: password; fieldName: reg-password; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `security_n16` — Senha · role: label; labelFor: reg-password · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
          - **input** `security_n18` —   · type: password; name: passwordConfirmation; fieldName: reg-password-confirm; placeholder:  ; required: True · backgroundColor=#ffffff, color=#172033, fontFamily=Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=12.0, borderTopColor=#dbe3ee, paddingTop=22.0, paddingRight=14.0, paddingBottom=9.0, paddingLeft=14.0, minHeight=57, height=auto, width=100%, textAlign=start, overflowY=clip
          - **text** `security_n19` — Confirmar senha · role: label; labelFor: reg-password-confirm · color=#10233f, fontFamily=Arial, sans-serif, fontSize=10.0, fontWeight=800, lineHeight=normal, maxWidth=calc(100% - 20px), textAlign=start, position=absolute
        - **button** `data_continue` — Continuar · backgroundColor=#10233f, color=#ffffff, fontSize=14, fontWeight=800, borderRadius=12, borderWidth=, padding=12, minHeight=52, width=100%
        - **button** `data_back` — Voltar · backgroundColor=#ffffff, color=#10233f, fontSize=14, fontWeight=800, borderRadius=12, borderColor=#dbe3ee, borderWidth=1, padding=12, minHeight=48, width=100%

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| reg-name | text | Sim | type: text; name: name; fieldName: reg-name; placeholder:  ; required: True |
| reg-surname | text | Sim | type: text; name: surname; fieldName: reg-surname; placeholder:  ; required: True |
| reg-username | text | Sim | type: text; name: username; fieldName: reg-username; placeholder:  ; required: True |
| reg-cpf | text | Sim | type: text; name: cpf; fieldName: reg-cpf; placeholder:  ; required: True |
| reg-birthday | date | Sim | type: date; name: birthday; fieldName: reg-birthday; placeholder:  ; required: True |
| reg-gender | select | Sim | type: select; name: gender; fieldName: reg-gender; required: True; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"Feminino","value":"feminino","disabled":false},{"label":"Masculino","value":"masculino","disabled… |
| reg-photo | file | Não marcado | type: file; fieldName: reg-photo |
| reg-email | email | Sim | type: email; name: email; fieldName: reg-email; placeholder:  ; required: True |
| reg-phone | tel | Sim | type: tel; name: phoneE164; fieldName: reg-phone; placeholder:  ; required: True |
| reg-zip | text | Sim | type: text; name: zipCode; fieldName: reg-zip; placeholder:  ; required: True |
| reg-address | text | Sim | type: text; name: address; fieldName: reg-address; placeholder:  ; required: True |
| reg-number | text | Sim | type: text; name: addressNumber; fieldName: reg-number; placeholder:  ; required: True |
| reg-complement | text | Não marcado | type: text; name: complement; fieldName: reg-complement; placeholder:   |
| reg-neighborhood | text | Sim | type: text; name: neighborhood; fieldName: reg-neighborhood; placeholder:  ; required: True |
| reg-district | text | Não marcado | type: text; name: district; fieldName: reg-district; placeholder:   |
| reg-city | text | Sim | type: text; name: city; fieldName: reg-city; placeholder:  ; required: True |
| reg-uf | select | Sim | type: select; name: uf; fieldName: reg-uf; required: True; options: [{"label":"Selecionar","value":"","disabled":false},{"label":"AC","value":"AC","disabled":false},{"label":"AL","value":"AL","disabled":false},{"label":"AP","va… |
| reg-country | select | Não marcado | type: select; name: country; fieldName: reg-country; options: [{"label":"Brasil","value":"BR","disabled":false}] |
| reg-password | password | Sim | type: password; name: password; fieldName: reg-password; placeholder:  ; required: True |
| reg-password-confirm | password | Sim | type: password; name: passwordConfirmation; fieldName: reg-password-confirm; placeholder:  ; required: True |
Não alterar o tipo de conta durante a edição sem retornar à seleção. Conferir confirmação de senha; as restrições exatas não indicadas nos campos permanecem em aberto.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Criar conta](tipo-de-conta.md) | conforme origem → 0 |
| [Termos e privacidade](termos-e-privacidade.md) | conforme origem → 0 |
| [Revisão do cadastro](revisao-cadastro.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Continuar | [Termos e privacidade](termos-e-privacidade.md) | 0 |
| Voltar | [Criar conta](tipo-de-conta.md) | 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Inicial | Título: Dados pessoais; Textos: Identificação · Nome · Sobrenome · Nome de usuário · CPF · Data de nascimento · Gênero · Foto de perfil · Opcional · JPG ou PNG · Escolher foto · Nenhum arquivo selecionado · Contato · E-mail · Telefone com DDI · Endereço · CEP · Logradouro · Número · Complemento · Bairro · Distrito · Cidade · UF · País · Acesso e segurança · Senha · Confirmar senha · Continuar · Voltar · Ações/campos: Identificação /   / gender / n41 / Contato / Endereço / uf / country / Acesso e segurança / Continuar / Voltar |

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
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Criar conta (etapa 3/7; estado 0)

---
[Índice geral](../../../README.md)
