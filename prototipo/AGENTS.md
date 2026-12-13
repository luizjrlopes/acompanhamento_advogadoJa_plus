# Instruções locais — Projeto 16

Este diretório contém exclusivamente o AdvogadoJá Plus. Edite fontes e documentos apenas aqui; não altere outros projetos nem o catálogo raiz salvo pedido explícito.

- Preserve os oito blocos do JSON canônico, identificadores existentes e os dois motores independentes.
- Não incorpore estruturas legadas, não duplique componentes compartilhados e não altere regras de negócio sem autorização.
- Os JSONs modulares são a fonte de verdade; ao alterar fontes, regenere `dist/Visualizador_Autocontido.html` com `python exportar.py`.
- Ao adicionar/remover HTML publicado, atualize `index.html` no mesmo conjunto de alterações.
- Use links relativos e não inclua segredos ou dados pessoais reais.
- Execute `python testes/validar.py` para a validação estrutural. Registre explicitamente verificações visuais não executadas.

## Governança interambientes
Aplicam-se também as instruções de `../AGENTS.md`. Mudanças de telas, estados, componentes, serviços simulados e jornadas devem seguir o ciclo de sincronização, validação e registro em `../governanca/README.md`. Não manter um histórico paralelo no Protótipo. Não atualizar somente o HTML exportado: as fontes modulares permanecem a autoridade visual vigente.
