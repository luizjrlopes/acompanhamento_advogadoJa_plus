> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Módulo 3 — Mapa de Definições

Origem: `AdvogadoJa_Mapa_Definicoes_Documento_V2.html`. O HTML, o CSS, o motor e os dados foram separados. A apresentação de documento e as funções de edição, importação e exportação foram preservadas.

## Arquivos
- `modulo_3/index.html`: interface.
- `modulo_3/estilo.css`: estilos do mapa.
- `modulo_3/motor.js`: árvore, documentos, edição, importação/exportação e persistência local.
- `dados/modulo_3/mapa_master.json`: schema `advogadoja.map`, versão `1.0.0-draft`, 82 telas e 6 componentes.

## Contrato
Cada registro contém `identity`, `classification` e `map.modules`. Cada módulo mantém `id`, `name`, `status` e `definitions` (seções com `id`, `title` e `text`). O mapa não executa o renderizador de telas e não lê automaticamente o contrato de outro módulo. As definições iniciais continuam preliminares.

A atualização do catálogo é explícita, mediante importação do contrato do módulo 1. A exportação do mapa não altera os JSONs de outros módulos. Consulte o LEIA-ME para o procedimento de persistência e abertura local.
