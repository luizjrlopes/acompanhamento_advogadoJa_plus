> Atualização: a topologia vigente e a cobertura deste incremento estão em `aplicacoes/docs/API_DUPLA.md`. Instruções anteriores de proxy e NEXT_PUBLIC_API_URL são históricas e não devem ser usadas.

> Registro histórico da fundação. Para o incremento atual, consulte [INCREMENTO_NEXT_MOCK.md](INCREMENTO_NEXT_MOCK.md).

# Fronteiras e divergências a resolver
O contrato específico exige Mock único, base viva e regras/eventos validados, e proíbe duplicação nos clientes. O manual web MOCK-02 determina API comercial Express separada e autoridade de negócio no backend, com Mock interno de persistência/efeitos. Não interpretar a expressão “motor de regras” do contrato como autorização para duplicar regras comerciais. Proposta técnica a aprovar: Next e Flutter consomem a mesma API comercial de teste, que delega persistência/efeitos ao Mock interno; o painel emite eventos correlacionados, nunca concede permissões diretamente. A futura variante Firebase precisa de adaptação equivalente e homologação independente. Esta prova só encaminha `/health` e não decide contratos comerciais nem autoridade de sessão.

O HTML recebido mantém localStorage e executa transições no navegador. Preservado como demonstração, não como painel conectado. Sua migração deve remover a base local operacional, mover estado/efeitos para o servidor e validar contratos antes de permitir comandos. Não conectar diretamente o HTML original à API administrativa nem importar registros de produção.

O manual web restringe Leaflet e prevê SVG próprio; contrato específico exige avaliar renderizador/fonte de mapa e custo. Sem aprovação, manter apenas mapa esquemático original e não instalar bibliotecas. Replit, persistência definitiva, eventos, segurança e configuração dos modos continuam pendentes.
