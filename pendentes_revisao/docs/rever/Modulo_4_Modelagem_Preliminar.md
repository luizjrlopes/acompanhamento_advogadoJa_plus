> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Módulo 4 — Modelagem preliminar

A interface do HTML AdvogadoJa_Banco_Autocontido foi reutilizada. Seu conteúdo anterior não é fonte de verdade. O contrato visual atual contém identidade, classificação, campos e apresentações; não estabelece a persistência. O modelo relacional é uma proposta independente, organizada por domínio, com vínculos conceituais por tela. O catálogo registra as 82 telas, inclusive as que não justificam entidade própria. Campos visuais não equivalem a colunas; obrigatoriedade visual não equivale a NOT NULL. Chaves, cardinalidades, normalização, índices, retenção, segurança, autorização, provedor de autenticação e pagamento precisam de revisão. As informações de preço, funcionalidades e benefícios não foram materializadas como registros de banco. O SQL PostgreSQL e a projeção NoSQL são para discussão, não migrações homologadas. A validação básica verifica referências e tipos, não garante integridade semântica ou segurança.

As associações tela–entidade ficam em `telas.<id>.tabelaRefs`, sem duplicação nas tabelas.
