# Revisão do cadastro

**ID:** `registration_review`
**Área:** auth / cadastro
**Rota funcional:** `/auth/cadastro/revisao-cadastro`

## 1. Finalidade e contexto
Tela de revisão do cadastro. Textos de orientação apresentados: Conta · Editar · Tipo de conta · `data.summary_accountType`.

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
- `title_header`: title: Revisão do cadastro; layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0_0` · showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- **title_header** `shared_title_0` · title: Revisão do cadastro; layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, width=100%, textAlign=start, position=relative, overflowY=visible
  - **container** `n0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, maxWidth=100%, width=100%, textAlign=start
    - **container** `n5` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **container** `n13` · backgroundColor=#ffffff, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, borderTopLeftRadius=18.0, borderTopColor=#dbe3ee, paddingTop=18.0, paddingRight=18.0, paddingBottom=18.0, paddingLeft=18.0, maxWidth=100%, textAlign=start
        - **text** `review_account_title` — Conta · color=#10233f, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **button** `n17` — Editar · color=#173c6b, fontFamily=Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, paddingTop=5.0, paddingBottom=5.0, height=22, maxWidth=100%, width=31.19, textAlign=center
        - **grid** `review_accountType_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_accountType_2` — Tipo de conta · maxWidth=100%
          - **text** `review_accountType_4` — `data.summary_accountType` · maxWidth=100%
        - **text** `review_identification_title` — Identificação · color=#10233f, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **button** `edit_identification` — Editar · color=#173c6b, fontFamily=Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, paddingTop=5.0, paddingBottom=5.0, height=22, maxWidth=100%, width=31.19, textAlign=center
        - **grid** `review_name_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_name_2` — Nome · maxWidth=100%
          - **text** `review_name_4` — `data.summary_name` · maxWidth=100%
        - **grid** `review_username_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_username_2` — Nome de usuário · maxWidth=100%
          - **text** `review_username_4` — `data.summary_username` · maxWidth=100%
        - **grid** `review_cpf_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_cpf_2` — CPF · maxWidth=100%
          - **text** `review_cpf_4` — `data.summary_cpf` · maxWidth=100%
        - **grid** `review_birthday_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_birthday_2` — Nascimento · maxWidth=100%
          - **text** `review_birthday_4` — `data.summary_birthday` · maxWidth=100%
        - **grid** `review_gender_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_gender_2` — Gênero · maxWidth=100%
          - **text** `review_gender_4` — `data.summary_gender` · maxWidth=100%
        - **grid** `review_photo_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_photo_2` — Foto de perfil · maxWidth=100%
          - **text** `review_photo_4` — `data.summary_photo` · maxWidth=100%
        - **text** `review_contact_title` — Contato · color=#10233f, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **button** `n40` — Editar · color=#173c6b, fontFamily=Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, paddingTop=5.0, paddingBottom=5.0, height=22, maxWidth=100%, width=31.19, textAlign=center
        - **grid** `review_email_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_email_2` — E-mail · maxWidth=100%
          - **text** `review_email_4` — `data.summary_email` · maxWidth=100%
        - **grid** `review_phoneE164_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_phoneE164_2` — Telefone · maxWidth=100%
          - **text** `review_phoneE164_4` — `data.summary_phoneE164` · maxWidth=100%
        - **text** `review_address_title` — Endereço · color=#10233f, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **button** `n51` — Editar · color=#173c6b, fontFamily=Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, paddingTop=5.0, paddingBottom=5.0, height=22, maxWidth=100%, width=31.19, textAlign=center
        - **grid** `review_zipCode_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_zipCode_2` — CEP · maxWidth=100%
          - **text** `review_zipCode_4` — `data.summary_zipCode` · maxWidth=100%
        - **grid** `review_address_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_address_2` — Logradouro · maxWidth=100%
          - **text** `review_address_4` — `data.summary_address` · maxWidth=100%
        - **grid** `review_addressNumber_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_addressNumber_2` — Número · maxWidth=100%
          - **text** `review_addressNumber_4` — `data.summary_addressNumber` · maxWidth=100%
        - **grid** `review_complement_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_complement_2` — Complemento · maxWidth=100%
          - **text** `review_complement_4` — `data.summary_complement` · maxWidth=100%
        - **grid** `review_neighborhood_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_neighborhood_2` — Bairro · maxWidth=100%
          - **text** `review_neighborhood_4` — `data.summary_neighborhood` · maxWidth=100%
        - **grid** `review_district_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_district_2` — Distrito · maxWidth=100%
          - **text** `review_district_4` — `data.summary_district` · maxWidth=100%
        - **grid** `review_city_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_city_2` — Cidade · maxWidth=100%
          - **text** `review_city_4` — `data.summary_city` · maxWidth=100%
        - **grid** `review_uf_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_uf_2` — UF · maxWidth=100%
          - **text** `review_uf_4` — `data.summary_uf` · maxWidth=100%
        - **grid** `review_country_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_country_2` — País · maxWidth=100%
          - **text** `review_country_4` — `data.summary_country` · maxWidth=100%
        - **text** `review_security_title` — Acesso e segurança · color=#10233f, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **button** `edit_security` — Editar · color=#173c6b, fontFamily=Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, paddingTop=5.0, paddingBottom=5.0, height=22, maxWidth=100%, width=31.19, textAlign=center
        - **grid** `review_passwordStatus_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_passwordStatus_2` — Senha · maxWidth=100%
          - **text** `review_passwordStatus_4` — `data.summary_passwordStatus` · maxWidth=100%
        - **text** `review_legal_title` — Documentos legais · color=#10233f, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=700, lineHeight=normal, maxWidth=100%, textAlign=start
        - **button** `n59` — Editar · color=#173c6b, fontFamily=Arial, sans-serif, fontSize=11.0, fontWeight=800, lineHeight=normal, paddingTop=5.0, paddingBottom=5.0, height=22, maxWidth=100%, width=31.19, textAlign=center
        - **grid** `review_legalStatus_0` · color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, gap=10.0, paddingTop=8.0, paddingBottom=8.0, maxWidth=100%, width=100%, textAlign=start, columns=[{"size":"flex","value":92.0},{"size":"flex","value":212.0}], rows=["auto"]
          - **text** `review_legalStatus_2` — Termos e privacidade · maxWidth=100%
          - **text** `review_legalStatus_4` — `data.summary_legalStatus` · maxWidth=100%
        - **button** `n65` — Criar conta · backgroundColor=#10233f, color=#ffffff, fontFamily=Arial, sans-serif, fontSize=14.0, fontWeight=800, lineHeight=normal, borderTopLeftRadius=13.0, paddingTop=14.0, paddingRight=18.0, paddingBottom=14.0, paddingLeft=18.0, minHeight=54, height=auto, maxWidth=100%, width=100%, textAlign=center, alignItems=center, columns=[{"size":"flex","value":278.0}], rows=["auto"]

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Termos e privacidade](termos-e-privacidade.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Editar tipo de conta | [Criar conta](tipo-de-conta.md) | 0 |
| Editar dados | [Dados pessoais](dados-pessoais.md) | 0 |
| Editar consentimentos | [Termos e privacidade](termos-e-privacidade.md) | 0 |
| Criar conta | [Cadastro concluído](cadastro-concluido.md) | 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Inicial | Título: Revisão do cadastro; Textos: Conta · Editar · Tipo de conta · `data.summary_accountType` · Identificação · Nome · `data.summary_name` · Nome de usuário · `data.summary_username` · CPF · `data.summary_cpf` · Nascimento · `data.summary_birthday` · Gênero · `data.summary_gender` · Foto de perfil · `data.summary_photo` · Contato · E-mail · `data.summary_email` · Telefone · `data.summary_phoneE164` · Endereço · CEP · `data.summary_zipCode` · Logradouro · `data.summary_address` · Número · `data.summary_addressNumber` · Complemento · `data.summary_complement` · Bairro · `data.summary_neighborhood` · Distrito · `data.summary_district` · Cidade · `data.summary_city` · UF · `data.summary_uf` · País · `data.summary_country` · Acesso e segurança · Senha · `data.summary_passwordStatus` · Documentos legais · Termos e privacidade · `data.summary_legalStatus` · Criar conta · Ações/campos: Editar / Criar conta |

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
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Criar conta (etapa 5/7; estado 0)

---
[Índice geral](../../../README.md)
