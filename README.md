# AdvogadoJá Plus — Projeto 16

O Controle é o ambiente de documentação e revisão. `prototipo/` é a implementação HTML/JSON atual. React/Node e Flutter são implementações futuras, independentes, que deverão respeitar as mesmas definições de produto e design.

O catálogo `index.html` abre o protótipo modular em `prototipo/index.html`. Acesse `controle/index.html` para consultar o Controle. Para uso offline, gere a versão autocontida com `python exportar.py` na pasta `prototipo/`. Consulte os READMEs locais para desenvolvimento.

## Governança
Antes de qualquer alteração, consulte `AGENTS.md` e `governanca/README.md`. O módulo 06 do Controle é a linha do tempo centralizada. Alterações de fontes exigem conciliação, validação e registro.

Após aplicar o patch inicial, execute `python governanca/instalar.py` na raiz do projeto para regenerar a cópia offline do Controle e conferir a instalação. Não substitua as pastas de telas ou assets.
