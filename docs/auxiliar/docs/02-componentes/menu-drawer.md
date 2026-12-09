# AdvogadoJá Plus — Menu unificado v04 (V1)

**Vigente para as regras aprovadas.** DEC-ID-001, DEC-JOR-001, DEC-NAV-001–003, DEC-SEG-001, DEC-OAB-002, DEC-ESC-001/003. O menu agrega todos os acessos autorizados; o header indica somente a área corrente.

## Áreas

| Grupo | Condição | Itens |
|---|---|---|
| Área Cliente | Perfil habilitado | Início, Minhas solicitações, Contatos liberados, Meu perfil, Planos |
| Área Profissional | Perfil habilitado | Início, Atendimentos (OAB válida) **ou** Validar OAB (não válida), Meu perfil, Disponibilidade, Planos |
| Escritório (dentro da Área Profissional) | OAB válida e vínculo ativo | Início Escritório, Equipe jurídica, Convites, Distribuição interna, Dados do escritório; permissões granulares pendentes Q075 |
| IA Jurídica | Benefício ativo conforme referência existente | Preservar catálogo existente; detalhes pendentes, sem nova liberação |
| Área Estudante | Plano ativo | Início Estudante, Catálogo de cursos, Meus cursos, Dados acadêmicos |
| Configurações | Conta autenticada | Configurações da conta, Perfis e áreas; Configurações de Cliente e de Advogado conforme perfis habilitados |

- Cartão Online/Offline somente se perfil Advogado e OAB principal validada. Agenda e controle manual conforme Q057–Q058.
- Configurações é seção independente; retirar duplicação nos grupos Cliente e Advogado. Localização final do acesso ao escritório nas configurações permanece a revisar; preservar destino de vínculo existente.
- Rodapé Sair, versão e Disque 190 preservados.
- Após Login, Home do primeiro perfil cadastrado; mudar de área ou ativar outro perfil não muda essa Home.
- Header: Cliente, Advogado ou Estudante conforme a tela; cadastro comum sem subtítulo. Nunca Cliente + Advogado como subtítulo. Não aprovar novo subtítulo de Escritório sem decisão específica.
- O menu de demonstração não concede permissões; o backend valida todas as operações. Q075 e demais decisões de gestão permanecem pendentes.

## Prévia

[Menu unificado v04](../../menus/AdvogadoJa_Menu_Unificado_Variacoes_v04.html). O override no Estúdio usa `study.componentOverrides.menu_drawer`; M2 ainda não alterado. A IA é preservada como referência documental; o contrato M2 original não possuía bloco específico de IA no drawer e sua integração está pendente.
