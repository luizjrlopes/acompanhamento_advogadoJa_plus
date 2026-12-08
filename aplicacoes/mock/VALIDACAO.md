# Registro da entrega

Base: `projeto_13.zip` fornecido nesta etapa. Escopo: Mock, seeds de demonstração e governança de Aplicações. Nenhuma modificação nos contratos, mapa, banco conceitual, módulos 1–8 ou páginas, componentes, estilos e dependências do Next.js. Exceção técnica: ajuste da lista de arquivos sincronizados em `front/scripts/prepare-central.cjs` e regeneração dos módulos `_mock/` (apenas camada de transporte simulada). Removidos somente artefatos regeneráveis: `node_modules`, `.next`, `out`, `public/projeto_13` e `tsconfig.tsbuildinfo`. Não modificado o deploy.

Executado com sucesso em Node 22:
- `node aplicacoes/mock/teste.mjs` (regressão original).
- `node aplicacoes/mock/teste-dominios.mjs` (migração aditiva, planos, pagamentos, benefícios, estudante, mapas, decisão por advogado, agenda, escritório, suporte, falhas, monitor, relógio e reset).
- `node --check` em módulos .mjs do Mock e espelho gerado.
- `prepare-central.cjs` em modo basePath de catálogo.
- comparação byte a byte do ZIP original: todas as fontes não relacionadas preservadas.

Não validado: teste visual/DOM no Chromium, pois a política do ambiente bloqueou a navegação local (ERR_BLOCKED_BY_ADMINISTRATOR). Não recompilado o Next.js nesta entrega; o ZIP não inclui dependências de desenvolvimento. Não afirmar homologação de deploy, comportamento de telas futuras ou integração externa. O SVG cartográfico é uma prévia no painel; o componente React e a escolha/instalação de biblioteca de mapas ficam para etapa autorizada.
