# Frontend V9 — ajuste inicial
Base: acompanhamento_advogadoJa_plus-main (8).zip.
Contrato: data/componentes/title_header.json.
Barra de título: alinhamento inicial, 13px/700, linha 19px, altura mínima 40px, padding 9px 18px, borda #dbe3ee. Removida duplicação do estilo em EntryFrame.
Main, Card, Form e Field: trilhas grid minmax(0,1fr) e proteção de largura mínima; Main permite quebra de texto. Mantidos tokens de espaçamento existentes, pois os contratos variam por tela.
Header e menus: arquivos e regras de header preservados. Backend, Mock, dados e centrais não incluídos nem modificados.
Validação: comparação estática e integridade ZIP; sem compilação, navegador ou homologação. Não representa refinamento completo das 130 telas. Exportação contém código Next.js, não HTML autocontido.
