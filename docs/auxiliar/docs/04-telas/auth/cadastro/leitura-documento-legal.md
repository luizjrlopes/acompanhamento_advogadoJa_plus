# Leitura de documentos legais

**ID:** `registration_legal_document`
**Área:** auth / cadastro
**Rota funcional:** `/auth/cadastro/leitura-documento-legal`

## 1. Finalidade e contexto
Tela de leitura de documentos legais. Textos de orientação apresentados: Minuta ilustrativa · v0.1 · não vigente. Sujeita à revisão jurídica e validação das práticas reais. · 1. Finalidade · O AdvogadoJá Plus é uma plataforma de aproximação entre clientes e profissionais da advocacia. O uso da plataforma não garante contratação, resultado jurídico ou disponibilidade de atendimento. · 2. Conta e acesso.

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
- `title_header`: title: Termos de Uso; layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0_0` · showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- **title_header** `shared_title_0` · title: Termos de Uso; layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, width=100%, textAlign=start, position=relative, overflowY=visible
  - **container** `n0` · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=, height=auto, maxWidth=100%, width=100%, textAlign=start
    - **container** `n5` · role: region · backgroundColor=#eef2f6, color=#172033, fontSize=16.0, fontWeight=400, lineHeight=normal, minHeight=100%, maxWidth=100%, width=100%, textAlign=start
      - **column** `legal_card` · backgroundColor=#ffffff, borderRadius=16, borderColor=#dbe3ee, borderWidth=1, gap=14, padding=18
        - **text** `legal_notice` — Minuta ilustrativa · v0.1 · não vigente. Sujeita à revisão jurídica e validação das práticas reais. · backgroundColor=#faf4e5, color=#795b22, fontSize=12, borderRadius=8, padding=12
        - **text** `legal_0_0` — 1. Finalidade · color=#10233f, fontSize=16, fontWeight=800
        - **text** `legal_0_1` — O AdvogadoJá Plus é uma plataforma de aproximação entre clientes e profissionais da advocacia. O uso da plataforma não garante contratação, resultado jurídico ou disponibilidade de atendimento. · color=#47566d, fontSize=14, lineHeight=22
        - **text** `legal_1_0` — 2. Conta e acesso · color=#10233f, fontSize=16, fontWeight=800
        - **text** `legal_1_1` — Forneça informações corretas e mantenha suas credenciais em segurança. Não utilize a conta de terceiros nem compartilhe senhas. · color=#47566d, fontSize=14, lineHeight=22
        - **text** `legal_2_0` — 3. Uso responsável · color=#10233f, fontSize=16, fontWeight=800
        - **text** `legal_2_1` — Não publique conteúdo ilícito, fraudulento, discriminatório ou que viole direitos de terceiros. Respeite a confidencialidade das comunicações. · color=#47566d, fontSize=14, lineHeight=22
        - **text** `legal_3_0` — 4. Relação profissional · color=#10233f, fontSize=16, fontWeight=800
        - **text** `legal_3_1` — A contratação, os honorários e as condições do atendimento devem ser acordados entre cliente e profissional. A plataforma não substitui a orientação jurídica individual. · color=#47566d, fontSize=14, lineHeight=22
        - **text** `legal_4_0` — 5. Alterações e encerramento · color=#10233f, fontSize=16, fontWeight=800
        - **text** `legal_4_1` — A versão final deverá detalhar as hipóteses de suspensão, encerramento, alterações dos termos e canais de atendimento. · color=#47566d, fontSize=14, lineHeight=22
        - **button** `legal_back` — Voltar aos termos e privacidade · backgroundColor=#10233f, color=#ffffff, fontSize=14, fontWeight=800, borderRadius=12, borderWidth=, padding=12, minHeight=52, width=100%

## 4. Dados, campos e validações
Sem entrada de formulário definida nesta tela. Dados de apresentação, estado e seleção vêm do contexto descrito nas variações.

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Termos e privacidade](termos-e-privacidade.md) | conforme origem → 0, conforme origem → 1 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Voltar aos termos e privacidade | [Termos e privacidade](termos-e-privacidade.md) | 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Termos de Uso | Título: Termos de Uso; Textos: Minuta ilustrativa · v0.1 · não vigente. Sujeita à revisão jurídica e validação das práticas reais. · 1. Finalidade · O AdvogadoJá Plus é uma plataforma de aproximação entre clientes e profissionais da advocacia. O uso da plataforma não garante contratação, resultado jurídico ou disponibilidade de atendimento. · 2. Conta e acesso · Forneça informações corretas e mantenha suas credenciais em segurança. Não utilize a conta de terceiros nem compartilhe senhas. · 3. Uso responsável · Não publique conteúdo ilícito, fraudulento, discriminatório ou que viole direitos de terceiros. Respeite a confidencialidade das comunicações. · 4. Relação profissional · A contratação, os honorários e as condições do atendimento devem ser acordados entre cliente e profissional. A plataforma não substitui a orientação jurídica individual. · 5. Alterações e encerramento · A versão final deverá detalhar as hipóteses de suspensão, encerramento, alterações dos termos e canais de atendimento. · Voltar aos termos e privacidade · Ações/campos: Voltar aos termos e privacidade |
| 1 | Política de Privacidade | Título: Política de Privacidade; Textos: Minuta ilustrativa · v0.1 · não vigente. Sujeita à revisão jurídica e validação das práticas reais. · 1. Dados tratados · O cadastro solicita dados de identificação, contato, endereço e acesso. Outros dados poderão ser solicitados conforme o perfil e as funcionalidades utilizadas. · 2. Finalidades · Os dados destinam-se à criação e segurança da conta, comunicação, funcionamento da plataforma e prestação dos serviços solicitados. · 3. Compartilhamento · A versão final deve identificar as situações de compartilhamento, fornecedores, destinatários e eventuais transferências de dados. · 4. Proteção e retenção · As credenciais devem ser protegidas e o acesso aos dados limitado às finalidades necessárias. Os prazos de retenção e descarte serão definidos na política final. · 5. Direitos e contato · A política definitiva deverá indicar o responsável pelo tratamento, o canal de atendimento e os procedimentos para solicitações relacionadas a dados pessoais. · Voltar aos termos e privacidade · Ações/campos: Voltar aos termos e privacidade |

### Estado 1 — Política de Privacidade
- `shared_header_grid_s0_0_0` header — showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- `shared_title_0` title_header — title: Política de Privacidade; layoutRegion: title
- `legal_notice` text — Minuta ilustrativa · v0.1 · não vigente. Sujeita à revisão jurídica e validação das práticas reais.
- `legal_0_0` text — 1. Dados tratados
- `legal_0_1` text — O cadastro solicita dados de identificação, contato, endereço e acesso. Outros dados poderão ser solicitados conforme o perfil e as funcionalidades utilizadas.
- `legal_1_0` text — 2. Finalidades
- `legal_1_1` text — Os dados destinam-se à criação e segurança da conta, comunicação, funcionamento da plataforma e prestação dos serviços solicitados.
- `legal_2_0` text — 3. Compartilhamento
- `legal_2_1` text — A versão final deve identificar as situações de compartilhamento, fornecedores, destinatários e eventuais transferências de dados.
- `legal_3_0` text — 4. Proteção e retenção
- `legal_3_1` text — As credenciais devem ser protegidas e o acesso aos dados limitado às finalidades necessárias. Os prazos de retenção e descarte serão definidos na política final.
- `legal_4_0` text — 5. Direitos e contato
- `legal_4_1` text — A política definitiva deverá indicar o responsável pelo tratamento, o canal de atendimento e os procedimentos para solicitações relacionadas a dados pessoais.
- `legal_back` button — Voltar aos termos e privacidade · backgroundColor=#10233f, color=#ffffff, fontSize=14, fontWeight=800, borderRadius=12, borderWidth=, padding=12, minHeight=52, width=100%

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
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Ler termos durante cadastro (etapa 2/3; estado 0); Ler privacidade durante cadastro (etapa 2/3; estado 1)

---
[Índice geral](../../../README.md)
