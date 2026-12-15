# Histórico de entrada da pasta V2

O título V3 abaixo veio do pacote recebido. Para o estado atual consulte [MIGRACAO_V2.md](MIGRACAO_V2.md). O manifesto legado continua preservado para diagnóstico.

# V3 — limpeza parcial
Removidas as cópias de JSON do Protótipo, os dois arquivos duplicados do renderer e os dois catálogos históricos de jornadas. Fonte: data/ e shared/renderer/.
Teste estrutural do Protótipo: aprovado (130 telas, 128 roteiros, 7 componentes, 17 assets; aviso preexistente asset_00.svg).
Ainda necessário: adaptar Controle e Central de Definições para eliminar projeções persistidas e cópias de compatibilidade restantes; atualizar governança e seu manifesto; substituir capturas antigas; implementar DEC-CAD-009 e retirar chamados obsoletos das rotas livres; testar navegador e publicação. Não alterar aplicações. Não tratar migração como aprovação visual.
