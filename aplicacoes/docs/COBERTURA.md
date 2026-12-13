> Registro histórico da fundação. Para o incremento atual, consulte [INCREMENTO_NEXT_MOCK.md](INCREMENTO_NEXT_MOCK.md).

# Cobertura e critérios
A demonstração HTML conserva a cobertura parcial original: cadastro, pendências, OAB/acadêmico, pagamentos, solicitações, IA, mapa esquemático, escritório, notificações, suporte, relógio e JSON local. Não equivale a execução dos requisitos. Não utilizar dados reais. A prova de transporte implementa exclusivamente saúde HTTP; sem persistência compartilhada, autenticação comercial, simulação de webhooks ou migração.

M01–M13 de CONTRATO_MOCK.md: todos PENDENTES como testes integrados. A prova local cobre somente contrato mínimo de diagnóstico e rejeição de status incompatível. Implementar por jornada depois da matriz e da definição de contratos: identidade → mapa/disponibilidade → solicitações → Stripe → estudante → escritórios → IA → notificações/suporte/exclusão. Cada incremento deve rastrear decisões e IDs de tela; testar erros, concorrência, idempotência e não regressão visual. Não há autorização para substituir baseline visual.

Inventário: CONTRATO_MOCK.md REUTILIZADO; dois manuais REUTILIZADOS; HTML REUTILIZADO; docs, fontes de prova e testes CRIADOS. Manifestos definitivos, scaffolds Flutter gerados, lockfiles, CI e API comercial PENDENTES. Integrações reais NÃO APLICÁVEIS nesta prova.
