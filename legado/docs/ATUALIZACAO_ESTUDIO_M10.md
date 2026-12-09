> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Atualização do Estúdio M10 — menu único, documentação e blocos

Base: `acompanhamento_advogadoJa_plus.zip` enviado pelo responsável. Patch de substituição de arquivos, sem exclusões. Extrair na raiz do projeto preservando caminhos. Não substituir o projeto inteiro. Abrir pelo Live Server já utilizado.

## Arquivos

- `index.html`, `motor.js`, `estilo.css`: integração dinâmica da árvore do Estúdio ao menu da Central; entrada inicial pelo Estúdio; M3 rotulado histórico.
- `modulo_10/index.html`, `modulo_10/estudo.json`: leitura hierárquica, referências, blocos, dependências, recarga. Preserva o contrato e as 15 telas/4 caminhos da versão recebida. O renderizador existente continua incorporado; mantém a correção para Live Server.
- `modulo_10/AGENTS.md`, `modulo_10/LEIA-ME.md`, `AGENTS.md`, `aplicacoes/AGENTS.md`, `docs/PROTOCOLO_CONCLUSAO.md`, `LEIA-ME.md`: novo protocolo de autoridade e revisão, sem exigência de Python.
- Este registro.

## Decisões de arquitetura

M10 concentra definições novas por tela e bloco; M1/Front mostram o que está implementado; M2 fornece os quatro componentes compartilhados (header, title_header, brand, menu_drawer). A reserva local continua necessária para consulta sem a fonte. Divergência de M2 aparece na interface. Overrides explícitos no JSON permitem revisão de um componente sem alterar M2. Os blocos iniciais são autenticação, cadastro, onboarding e Home, sem criar outro personagem ou novas aprovações. M3 obsoleto é preservado como histórico. Não alterar Front, Mock, M1, M2, M3, M4, M5, M6, M7, M9 ou suas bases nesta entrega (exceto orientações de trabalho em `aplicacoes/AGENTS.md`). A transação antiga da Central não foi reescrita e ainda pode tocar M3; não executá-la automaticamente. As dependências exibidas cobrem apenas o recorte do estudo; na implementação, investigar consumidores externos.

## Validação

- Sintaxe do motor da Central e scripts incorporados, JSON e referências de blocos/componentes.
- Chromium: integração do menu e ponte de mensagens, navegação por tela e por bloco, hash de rota, leitura visual/rotas/dependências, consulta ao M2, 15 estados de tela distintos da jornada e respectivas abas de dados/regras/rotas/dependências/JSON/revisão; recarga com alteração do personagem refletida na árvore da Central. Sem erros JS capturados nesses testes.
- HTTP direto bloqueado pelo ambiente (`ERR_BLOCKED_BY_ADMINISTRATOR`); teste realizado com iframe `srcdoc`, respostas de fetch simuladas a partir dos arquivos reais e injeção de script de recarga equivalente ao Live Server. Não comprova a execução no Live Server local do responsável.
- Não homologados: comportamento real de Front/Mock, igualdade visual completa com React, cobertura dos demais personagens, sincronização final dos demais módulos.
