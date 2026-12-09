> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Meu perfil

**ID:** `lawyer_meu_perfil`
**Área:** advogado / perfil
**Rota funcional:** `/advogado/perfil/meu-perfil`

## 1. Finalidade e contexto
Tela de meu perfil. Textos de orientação apresentados: DP · Área profissional · Revise e atualize seus dados pessoais, acadêmicos e profissionais. · Pessoal.

## 2. Acesso e sinais de contexto
Sessão Advogado. A validação OAB controla atuação individual e Online/Offline; não bloquear a edição de dados cadastrais por falta de OAB.

## 3. Composição visual e componentes

**H3-A — Advogado:** marca original, subtítulo do perfil, menu e sino presentes; badge somente quando houver contagem de não lidas. Barra de título branca, apenas título. Voltar, quando previsto, pertence ao Main.

Menu do perfil de origem, nunca troca o perfil por Estudante, Escritório ou IA Jurídica. Aplicar visibilidade por OAB, vínculo e plano conforme o perfil.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md) · [Menu lateral](../../../02-componentes/menu-drawer.md) · [Cliente](../../../02-componentes/menu-cliente.md) · [Advogado](../../../02-componentes/menu-advogado.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- [Barra de título](../../../02-componentes/title-header.md) (`title_header`).
- [Menu lateral](../../../02-componentes/menu-drawer.md) (`menu_drawer`).
- `header`: showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header.
- `title_header`: title: Meu perfil; layoutRegion: title.
- `menu_drawer`: layoutRegion: overlay; condição: `local.menuOpen`.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **column** `column_s0` · backgroundColor=#eef2f6, color=#17283e, fontSize=14.0, fontWeight=400, lineHeight=20.3, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start, position=relative, overflowY=hidden
  - **header** `shared_header_grid_s0_0` · showMenu: True; showNotifications: True; subtitle: `context.profileLabel`; notificationCount: ; layoutRegion: header
  - **title_header** `shared_title_0` · title: Meu perfil; layoutRegion: title
  - **scroll** `scroll_s0_2` · layoutRegion: main · backgroundColor=#eef2f6, minHeight=, height=auto, width=100%, overflowY=visible
    - **container** `container_s0_2_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `container_s0_2_0_0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, height=100%, maxWidth=100%, width=100%, textAlign=start
        - **container** `container_s0_2_0_0_0_0` · role: main · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, paddingTop=, paddingRight=, paddingBottom=, paddingLeft=, maxWidth=100%, width=100%, textAlign=start
          - **container** `container_s0_2_0_0_0_0_0_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_0_0_0` — DP · maxWidth=100%
            - **text** `text_s0_2_0_0_0_0_0_0_0_1_0` — Área profissional · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, textAlign=start
            - **text** `text_s0_2_0_0_0_0_0_0_0_1_2` — Revise e atualize seus dados pessoais, acadêmicos e profissionais. · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=16.0, marginBottom=16.0, maxWidth=100%, width=100%, textAlign=start
            - **container** `container_s0_2_0_0_0_0_0_0_1` — Seções do perfil · accessibleName: Seções do perfil · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **button** `pessoal_s0_2_0_0_0_0_0_0_1_0` — Pessoal · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=65.12, textAlign=center
              - **button** `academico_s0_2_0_0_0_0_0_0_1_1` — Acadêmico · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=86.88, textAlign=center
              - **button** `profissional_s0_2_0_0_0_0_0_0_1_2` — Profissional · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=89.34, textAlign=center
            - **container** `container_s0_2_0_0_0_0_0_0_2_0` · role: region · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **form** `form_s0_2_0_0_0_0_0_0_2_0_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_0_0_0` — Dados pessoais · role: heading · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=24.0, fontWeight=700, lineHeight=normal, marginTop=19.92, marginBottom=19.92, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_0_0_1` — Informações da sua conta e contato privado. · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=16.0, marginBottom=16.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_1_0_0` — Nome · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `name_s0_2_0_0_0_0_0_0_2_0_0_1_0_1` — name · type: text; name: name · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_1_1_0` — Sobrenome · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `surname_s0_2_0_0_0_0_0_0_2_0_0_1_1_1` — surname · type: text; name: surname · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_2_0_0` — Nome de usuário · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `username_s0_2_0_0_0_0_0_0_2_0_0_2_0_1` — username · type: text; name: username · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_2_1_0` — CPF · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `cpf_s0_2_0_0_0_0_0_0_2_0_0_2_1_1` — cpf · type: text; name: cpf · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_3_0_0` — Data de nascimento · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `birthday_s0_2_0_0_0_0_0_0_2_0_0_3_0_1` — birthday · type: date; name: birthday · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingLeft=1.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_3_1_0` — Gênero · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `gender_s0_2_0_0_0_0_0_0_2_0_0_3_1_1` — gender · type: select; name: gender; options: [{"label":"Feminino","value":"Feminino","disabled":false},{"label":"Masculino","value":"Masculino","disabled":false},{"label":"Prefiro não informar","value":"P… · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, height=20, width=100%, textAlign=start, alignItems=center
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_5_0` — Contato · role: heading · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.72, fontWeight=700, lineHeight=normal, marginTop=18.72, marginBottom=18.72, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_5_1` — Telefone e e-mail não são exibidos publicamente por padrão. · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=16.0, marginBottom=16.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_6_0_0` — E-mail · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `email_s0_2_0_0_0_0_0_0_2_0_0_6_0_1` — email · type: email; name: email · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_6_1_0` — Telefone com DDI · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `phone_s0_2_0_0_0_0_0_0_2_0_0_6_1_1` — phone · type: tel; name: phone · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_8_0` — Endereço · role: heading · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=18.72, fontWeight=700, lineHeight=normal, marginTop=18.72, marginBottom=18.72, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_8_1` — Endereço associado à conta. · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, marginTop=16.0, marginBottom=16.0, maxWidth=100%, width=100%, textAlign=start
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_9_0_0` — CEP · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `zipcode_s0_2_0_0_0_0_0_0_2_0_0_9_0_1` — zipCode · type: text; name: zipCode · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_9_1_0` — Logradouro · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `address_s0_2_0_0_0_0_0_0_2_0_0_9_1_1` — address · type: text; name: address · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_10_0_0` — Número · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `addressnumber_s0_2_0_0_0_0_0_0_2_0_0_10_0_1` — addressNumber · type: text; name: addressNumber · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_10_1_0` — Complemento · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `complement_s0_2_0_0_0_0_0_0_2_0_0_10_1_1` — complement · type: text; name: complement · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_10_2_0` — Bairro · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `neighborhood_s0_2_0_0_0_0_0_0_2_0_0_10_2_1` — neighborhood · type: text; name: neighborhood · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_11_0_0` — Cidade · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `city_s0_2_0_0_0_0_0_0_2_0_0_11_0_1` — city · type: text; name: city · backgroundColor=#ffffff, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, paddingTop=1.0, paddingRight=2.0, paddingBottom=1.0, paddingLeft=2.0, height=22, width=100%, textAlign=start, overflowY=clip
              - **text** `text_s0_2_0_0_0_0_0_0_2_0_0_11_1_0` — UF · color=#172033, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=16.0, fontWeight=400, lineHeight=normal, maxWidth=100%, width=100%, textAlign=start
              - **input** `uf_s0_2_0_0_0_0_0_0_2_0_0_11_1_1` — uf · type: select; name: uf; options: [{"label":"SP","value":"SP","disabled":false},{"label":"SE","value":"SE","disabled":false},{"label":"RJ","value":"RJ","disabled":false},{"label":"MG","value":"… · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#767676, height=20, width=100%, textAlign=start, alignItems=center
              - **button** `salvar_alteracoes_s0_2_0_0_0_0_0_0_2_0_0_12_0` — Salvar alterações · backgroundColor=#efefef, color=#000000, fontFamily=Inter, "Segoe UI", Arial, sans-serif, fontSize=13.33, fontWeight=400, lineHeight=normal, borderTopColor=#000000, paddingTop=1.0, paddingRight=6.0, paddingBottom=1.0, paddingLeft=6.0, height=22, maxWidth=100%, width=124.83, textAlign=center
  - **menu_drawer** `row_s0_menu` · layoutRegion: overlay · visível se `local.menuOpen`

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| name | text | Não marcado | type: text; name: name |
| surname | text | Não marcado | type: text; name: surname |
| username | text | Não marcado | type: text; name: username |
| cpf | text | Não marcado | type: text; name: cpf |
| birthday | date | Não marcado | type: date; name: birthday |
| gender | select | Não marcado | type: select; name: gender; options: [{"label":"Feminino","value":"Feminino","disabled":false},{"label":"Masculino","value":"Masculino","disabled":false},{"label":"Prefiro não informar","value":"P… |
| email | email | Não marcado | type: email; name: email |
| phone | tel | Não marcado | type: tel; name: phone |
| zipCode | text | Não marcado | type: text; name: zipCode |
| address | text | Não marcado | type: text; name: address |
| addressNumber | text | Não marcado | type: text; name: addressNumber |
| complement | text | Não marcado | type: text; name: complement |
| neighborhood | text | Não marcado | type: text; name: neighborhood |
| city | text | Não marcado | type: text; name: city |
| uf | select | Não marcado | type: select; name: uf; options: [{"label":"SP","value":"SP","disabled":false},{"label":"SE","value":"SE","disabled":false},{"label":"RJ","value":"RJ","disabled":false},{"label":"MG","value":"… |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Acadêmico](academico.md) | conforme origem → 0 |
| [Profissional](profissional.md) | conforme origem → 0 |
| [Alterações salvas](alteracoes-salvas.md) | 0 → 0, conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Acadêmico | [Acadêmico](academico.md) | 0 |
| Profissional | [Profissional](profissional.md) | 0 |
| Salvar alterações | [Alterações salvas](alteracoes-salvas.md) | 0 |

### Transições observadas nas jornadas (inclui Próxima/Anterior)
| Próxima tela na sequência | Estados origem → destino |
|---|---|
| [Acadêmico](academico.md) | 0 → 0 |
| [Profissional](profissional.md) | 0 → 0 |
| [Alterações salvas](alteracoes-salvas.md) | 0 → 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Meu perfil | Título: Meu perfil; Textos: DP · Área profissional · Revise e atualize seus dados pessoais, acadêmicos e profissionais. · Pessoal · Acadêmico · Profissional · Dados pessoais · Informações da sua conta e contato privado. · Nome · Sobrenome · Nome de usuário · CPF · Data de nascimento · Gênero · Contato · Telefone e e-mail não são exibidos publicamente por padrão. · E-mail · Telefone com DDI · Endereço · Endereço associado à conta. · CEP · Logradouro · Número · Complemento · Bairro · Cidade · UF · Salvar alterações · Ações/campos: Pessoal / Acadêmico / Profissional / name / surname / username / cpf / birthday / gender / email / phone / zipCode / address / addressNumber / complement / neighborhood / city / uf / Salvar alterações |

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
- [advogado · Meu perfil](../../../05-jornadas/advogado/meu-perfil.md): Dados pessoais (etapa 1/3; estado 0); Dados pessoais (etapa 3/3; estado 0); Acadêmico (etapa 1/3; estado 0); Profissional (etapa 1/3; estado 0); Dados da OAB (etapa 1/4; estado 0)

---
[Índice geral](../../../README.md)
