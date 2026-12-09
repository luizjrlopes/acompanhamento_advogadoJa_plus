> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Estúdio — Laboratórios de jornadas

## Entrega
Base: `acompanhamento_advogadoJa_plus.zip` enviado pelo usuário, com o patch `Atualizacao_Estudio_M10_Menu_Blocos.zip` aplicado. Entrega integral da árvore do projeto, incluindo histórico Git original, sem instalação adicional. M10 organiza Definições por bloco, Jornadas (Cliente/Advogado) e Laboratórios de jornadas (Cliente/Advogado). Somente João está cadastrado; o grupo Advogado está reservado para expansão futura. Não foi criado um novo conjunto de páginas visuais. O executor usa os contratos e componentes do mesmo estudo.

## Verificação realizada
- Sintaxe JavaScript dos scripts inline e motor principal.
- Chromium com iframe integrado e carregamento simulado dos arquivos reais, incluindo a árvore do menu e supressão do menu duplicado.
- Caminhos principal, manual, negada e alterar executados com cliques reais nos controles renderizados, 14/15/16/16 etapas respectivamente. Todos chegaram à Home.
- Cadastro: modificação do nome refletida na revisão. Localização manual: mudança da UF e cidade refletida na confirmação. Popup simulado para autorização/negação.
- Expansão por JSON: duplicação de um cenário de teste sob novo ID/nome gerou itens de estudo e laboratório automaticamente. A cópia de teste não integra o arquivo entregue.
- M8, Front, Mock e contratos visuais de `pages`, `components`, `layouts` preservados.

## Limites
O executor é declarativo e sequencial. Ações definidas funcionam dentro do caminho escolhido; as alternativas fora dele requerem selecionar outro caminho. O estado é local em memória e reinicia ao recarregar ou reiniciar. As cidades de demonstração não formam uma base completa. O preenchimento sintético e as validações de laboratório não constituem autenticação real, autorização do dispositivo ou persistência. O HTML do Estúdio foi testado com simulação de carregamento no Chromium; o uso no Live Server local deve ser verificado pelo usuário. Não foi executado build do Front, que não foi alterado.
