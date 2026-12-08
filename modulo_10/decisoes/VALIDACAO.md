# Validação desta entrega

- `node --check motor.js` e `node --check modulo_10/decisoes/central.js`: passaram.
- Conferência estrutural: 93 perguntas com IDs únicos, sete respostas registradas e 13 seções da definição multiperfil preservadas integralmente. Script original de exemplos e simulador idêntico ao HTML de referência. Referências de seções e IDs dos três frames presentes.
- Comparação byte a byte: `estudo.json`, quatro arquivos do questionário e `estilo.css` principal inalterados. Os demais módulos e aplicações não foram modificados.
- Bloqueio: a tentativa de abrir a Central em navegador automatizado recebeu `net::ERR_BLOCKED_BY_ADMINISTRATOR` no ambiente de execução. A navegação integrada, os cliques e a responsividade não foram homologados nesta entrega. Testar no Live Server habitual: abrir Q001, Q007 e seus subitens (header e simulador), Q093, Questionário e Sequências propostas; conferir recarga em cada URL, seleção no menu, retorno e comportamento móvel. O simulador não executa operações reais.
