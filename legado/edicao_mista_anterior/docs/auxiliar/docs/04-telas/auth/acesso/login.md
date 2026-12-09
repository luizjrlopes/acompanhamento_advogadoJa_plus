# Login — V1

**ID:** `login` · **Rota de referência:** `/entrar` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail. Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase. Link de confirmação de e-mail válido por 24 horas no Node. Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa. Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login. A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão.

- **DEC-AUTH-001**: Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail. Apresentar a espera antes de disponibilizar novo reenvio. Preservar as demais regras de confirmação existentes.
- **DEC-AUTH-002**: Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase. Controle por conta no Node. Preservar cotas e mecanismos nativos do Firebase.
- **DEC-AUTH-003**: Link de confirmação de e-mail válido por 24 horas no Node. Separar confirmação de e-mail da recuperação de senha. Não liberar acesso protegido sem confirmação válida.
- **DEC-AUTH-004**: Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa. Não afirmar entrega efetiva do e-mail apenas pela aceitação da solicitação. Nova tentativa respeita intervalo e limite.
- **DEC-AUTH-005**: Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login. Não liberar acesso a partir de link inválido. Reenvio condicionado a credenciais válidas e limites aplicáveis.
- **DEC-NAV-002**: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Cliente inicial → Home Cliente; Advogado inicial → Home Advogado. A área corrente é independente do perfil inicial.

## Critérios de aceite

- Verificar intervalo de 60 segundos e que a nova tentativa respeita os demais limites.
- Verificar o bloqueio da sexta tentativa no período e respeito às cotas do provedor.
- Conferir o tratamento de links válidos e expirados.
- Simular sucesso, falha e nova tentativa.
- Conferir os três cenários de link.
- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.

## Referência de origem preservada

> Conteúdo anterior abaixo é histórico, não normativo. Em conflito, aplicar a definição vigente acima.

# Login

**ID:** `login`
**Área:** auth / acesso
**Rota funcional:** `/auth/login`

## 1. Finalidade e contexto
Tela de login. Textos de orientação apresentados: Entre na sua conta · Acesse sua jornada na plataforma. · E-mail · Senha.

## 2. Acesso e sinais de contexto
Área pública de autenticação. Redefinição de senha depende do fluxo de recuperação; cadastro mantém o tipo de conta escolhido.

## 3. Composição visual e componentes

**H1 — AUTH:** marca original, subtítulo oculto, menu e sino ausentes. Barra de título branca com o título da etapa; sem botão Voltar embutido.

Não instanciar `menu_drawer` nesta etapa.

[Header](../../../02-componentes/header.md) · [Barra de título](../../../02-componentes/title-header.md)
[Layout Base, identidade visual e responsividade](../../../01-design-visual/identidade-visual.md). [Padrões de interação](../../../02-componentes/padroes-de-interacao.md).
- [Cabeçalho compartilhado](../../../02-componentes/header.md) (`header`).
- `header`: showMenu: false; showNotifications: false; subtitle: vazio; layoutRegion: header.
- `title_header`: title: Login; layoutRegion: title.

### Estrutura visual — estado de referência
A ordem abaixo acompanha a hierarquia dos elementos; valores de tamanho estão em pixels quando numéricos. Textos e valores exibidos são exemplos de interface, não registros reais.
- **header** `shared_header_grid_s0_0_0` · showMenu: false; showNotifications: false; subtitle: ; layoutRegion: header
- **title_header** `login_title` · title: Login; layoutRegion: title
- **scroll** `scroll_s0` · layoutRegion: main · backgroundColor=#eef2f6, width=100%
  - **container** `n5` · role: region · width=100%
    - **text** `n10` — Entre na sua conta · role: heading · color=#10233f, fontSize=27, fontWeight=700, width=100%, textAlign=center
    - **text** `n11` — Acesse sua jornada na plataforma. · color=#667085, fontSize=14, marginTop=8, textAlign=center
    - **form** `n12` · backgroundColor=#ffffff, borderRadius=18, borderColor=#dbe3ee, borderWidth=1, padding=20
      - **input** `n14` —   · type: email; name: email; fieldName: email; placeholder:  ; required: True · fontSize=16, borderRadius=12, borderColor=#dbe3ee, borderWidth=1, paddingTop=22, paddingRight=14, paddingBottom=9, paddingLeft=14, minHeight=57, width=100%
      - **text** `n15` — E-mail · role: label; labelFor: email · color=#10233f, fontSize=10, fontWeight=800, position=absolute
      - **input** `n17` —   · type: password; name: password; fieldName: password; placeholder:  ; required: True · fontSize=16, borderRadius=12, borderColor=#dbe3ee, borderWidth=1, paddingTop=22, paddingRight=14, paddingBottom=9, paddingLeft=14, minHeight=57, width=100%
      - **text** `n18` — Senha · role: label; labelFor: password · color=#10233f, fontSize=10, fontWeight=800, position=absolute
      - **link** `n19` — Esqueci minha senha · color=#10233f, fontSize=13, fontWeight=800, marginTop=2, marginBottom=14
      - **button** `n20` — Entrar · backgroundColor=#10233f, color=#ffffff, fontSize=14, fontWeight=800, borderRadius=13, paddingTop=14, paddingRight=18, paddingBottom=14, paddingLeft=18, minHeight=54, width=100%
      - **text** `text_s0_0_1_0_1_4_1` — ou · fontSize=12
      - **button** `n22` — Continuar com Google · disabled: True · backgroundColor=#ffffff, color=#10233f, fontWeight=800, borderRadius=12, borderColor=#dbe3ee, borderWidth=1, marginTop=9, minHeight=50, width=100%
      - **button** `n23` — Continuar com Apple · disabled: True · backgroundColor=#ffffff, color=#10233f, fontWeight=800, borderRadius=12, borderColor=#dbe3ee, borderWidth=1, marginTop=9, minHeight=50, width=100%
      - **text** `n25` — Ainda não tem conta?  · color=#667085, fontSize=13
      - **button** `n26` — Criar uma conta · backgroundColor=transparent, color=#10233f, fontSize=13, fontWeight=800

## 4. Dados, campos e validações
| Campo / ID semântico | Tipo | Obrigatório | Detalhes exibidos |
|---|---|---|---|
| email | email | Sim | type: email; name: email; fieldName: email; placeholder:  ; required: True |
| password | password | Sim | type: password; name: password; fieldName: password; placeholder:  ; required: True |

## 5. Entradas e navegação
| Origem | Contexto / estado |
|---|---|
| [Criar conta](../cadastro/tipo-de-conta.md) | conforme origem → 0 |
| [Solicitação registrada](../../cliente/perfil/solicitacao-registrada.md) | 0 → 0, conforme origem → 0 |
| [Encerrar sessão](../../compartilhadas/conta/confirmar-saida.md) | 0 → 0, conforme origem → 0 |
| [Redefinição de senha](redefinir-senha.md) | conforme origem → 0 |
| [Cadastro concluído](../cadastro/cadastro-concluido.md) | conforme origem → 0 |

## 6. Ações, eventos e saídas
As ações com destino explícito são listadas abaixo. Ações locais alteram seleção, filtros ou estado sem navegar. O caminho de volta utiliza a origem da jornada.
| Ação | Destino | Estado de destino |
|---|---|---|
| Entrar (cliente) | [Home Cliente](../../cliente/inicio/home-cliente.md) | 0 |
| Entrar (advogado com OAB validada) | [Home Advogado](../../advogado/inicio/home-advogado.md) | 0 |
| Entrar (advogado sem OAB validada) | [Home Advogado](../../advogado/inicio/home-advogado.md) | 2 |
| Esqueci minha senha | [Recuperação de senha](recuperar-senha.md) | 0 |
| Criar uma conta | [Criar conta](../cadastro/tipo-de-conta.md) | 0 |

## 7. Estados e variações
| ID | Variação | Conteúdo e controles distintivos |
|---|---|---|
| 0 | Inicial | Textos: Entre na sua conta · Acesse sua jornada na plataforma. · E-mail · Senha · Esqueci minha senha · Entrar · ou · Continuar com Google · Continuar com Apple · Ainda não tem conta?  · Criar uma conta · Ações/campos:   / Esqueci minha senha / Entrar / Continuar com Google / Continuar com Apple / Criar uma conta |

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
- [advogado · Sair](../../../05-jornadas/advogado/sair.md): Encerrar sessão (etapa 2/2; estado 0)
- [auth · Autenticação e cadastro](../../../05-jornadas/auth/autenticacao-e-cadastro.md): Entrar como cliente (etapa 1/2; estado 0); Entrar como advogado · OAB validada (etapa 1/2; estado 0); Entrar como advogado · OAB pendente (etapa 1/2; estado 0); Recuperar senha (etapa 1/4; estado 0); Recuperar senha (etapa 4/4; estado 0); Criar conta (etapa 1/7; estado 0); Criar conta (etapa 7/7; estado 0)
- [cliente · Meu perfil](../../../05-jornadas/cliente/meu-perfil.md): Excluir conta (etapa 4/4; estado 0)
- [cliente · Sair](../../../05-jornadas/cliente/sair.md): Encerrar sessão (etapa 2/2; estado 0)

---
[Índice geral](../../../README.md)
