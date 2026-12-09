> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# AdvogadoJá Plus — Documentação das telas e jornadas

Especificação funcional e visual das telas dos catálogos Cliente e Advogado, mais autenticação. Nenhuma especificação de implementação, API ou banco de dados é acrescentada. O pacote documenta as telas desejadas, não a condição de implementação.

## Comece aqui

- [01 · Design visual](01-design-visual/identidade-visual.md)
- [02 · Componentes — header](02-componentes/header.md), [menu Cliente](02-componentes/menu-cliente.md), [menu Advogado](02-componentes/menu-advogado.md)
- [03 · Convenções de navegação](03-navegacao/convencoes.md) e [mapa de rotas](03-navegacao/mapa-de-rotas.md)
- [04 · Telas por área](#telas-por-área)
- [05 · Jornadas Cliente](05-jornadas/cliente/README.md), [Advogado](05-jornadas/advogado/README.md) e [Auth](05-jornadas/auth/README.md)
- [Árvore completa](ARVORE.md)

## Telas por área

| Área | MDs individuais |
|---|---:|
| [auth](04-telas/auth/README.md) | 9 |
| [cliente](04-telas/cliente/README.md) | 27 |
| [advogado](04-telas/advogado/README.md) | 47 |
| [escritorio](04-telas/escritorio/README.md) | 19 |
| [estudante](04-telas/estudante/README.md) | 12 |
| [ia-juridica](04-telas/ia-juridica/README.md) | 8 |
| [compartilhadas](04-telas/compartilhadas/README.md) | 9 |
| **Total** | **131** |

## Abrangência

- Cliente: 46 variações, 175 etapas.
- Advogado: 100 variações, 390 etapas.
- Autenticação: 9 telas, 7 sequências organizadas por ações de acesso, recuperação e cadastro.
- 339 definições/variações de estado das telas documentadas, contando os estados disponíveis nos catálogos e auth, inclusive os 145 de Planos e benefícios. Uma mesma tela tem um MD, não um arquivo por estado. Os dois exemplos de Leitura do julgado são reunidos em um MD.

## Como usar

Comece pela jornada do item do menu; abra o link da tela que deseja detalhar. Consulte os componentes compartilhados antes de alterar o visual. Cada MD inclui finalidade, acesso, rota funcional, composição, campos, entradas, ações, saídas, estados, responsividade e critérios de aceite. Referências cruzadas são links relativos.

## Convenções e limites

As rotas funcionais foram normalizadas neste pacote a partir da identidade das telas. Os fluxos de autenticação foram organizados a partir dos rótulos e etapas de cadastro; os detalhes de confirmação de e-mail, força de senha e expiração de links não foram fixados. Não há novas telas fora deste recorte. As ações das jornadas são especificações de experiência; onde a sequência não comprova um botão, ela aparece como transição de etapa. Os exemplos de valores, planos, nomes, estados de conta e textos legais são demonstrativos; os textos jurídicos finais exigem validação. Papéis internos de Escritório e condições comerciais de IA permanecem sem definição adicional. Foram preservadas as regras discutidas de visibilidade por plano, OAB e vínculo.

## Onboarding

[Cliente](05-jornadas/cliente/onboarding.md): 5 variações. [Advogado](05-jornadas/advogado/onboarding.md): 2 variações. 16 telas conferidas, 15 novos MDs e uma tela de escritório compartilhada atualizada.
