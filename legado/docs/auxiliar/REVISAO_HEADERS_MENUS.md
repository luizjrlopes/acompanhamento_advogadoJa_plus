> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Revisão dos headers e menus — v1.1

Escopo: telas e documentação de `auxiliar.zip`. Precedência: Headers v1.1 e definições de menus v1.0; as versões de referência permanecem intactas.

## Correções

- Login nos dois catálogos: adicionada barra de título Login, H1 sem menu/sino/subtítulo.
- Telas complementares: H3 com símbolo original, marca, subtítulo do perfil, menu e sino; barra branca recebe só o título; Voltar no Main. Badge não fixado onde não havia contagem.
- Menu das jornadas: apresentação baseada nos modelos enviados, com ícones originais, rodapé e macroáreas condicionais; acesso ao item muda a tela sem substituir Home nem reinicializar os planos.
- Onboarding: inspeção das 16 telas, todas já tinham H2 correto; arquivo mantido. Criação de escritório mantém distinção por estado.
- Markdown das telas: indicação de modelo e links, correção da orientação antiga de header complementar e da barra do Login.

## Inventário conferido

| Catálogo | Páginas do modelo | Complementares | Estados do modelo | Jornadas |
|---|---:|---:|---:|---:|
| Cliente | 29 | 14 | 126 | 46 |
| Advogado | 47 | 41 | 228 | 100 |

116 documentos de tela atualizados. Os fluxos e conteúdo do Main foram preservados, exceto deslocamento do botão Voltar nas complementares. O estado de acesso nos catálogos é simulado. Não define novas permissões comerciais.

## Verificação
- Testes em navegador Chromium: Login com título, abertura do menu em ambas as Homes, cor original do painel, acesso por sino em telas complementares, OAB pendente sem disponibilidade, macroitem Estudante expansível e navegação mantendo plano.
- A inspeção estrutural foi feita em todas as páginas e estados dos três catálogos; os cliques não foram testados individualmente em todas as etapas.
- A documentação preserva os conteúdos e rotas da revisão anterior; não é uma nova revisão funcional de todas as jornadas.

## Complemento — onboarding

16 telas verificadas (6 Cliente, 10 Advogado, incluindo escritório opcional). Componentes compartilhados idênticos aos catálogos revisados; H2-C/H2-A explícitos nas prévias, menu e sino desabilitados. Fluxos preservados. 15 MDs individuais adicionados, e o documento compartilhado office_create recebeu a entrada do onboarding. Índices, mapa de rotas e 7 variações de jornada adicionados. Rotas são nomes funcionais; nenhuma integração real.

Corrigida colisao do identificador JavaScript location com a propriedade global do navegador, sem mudar a logica de localizacao.
