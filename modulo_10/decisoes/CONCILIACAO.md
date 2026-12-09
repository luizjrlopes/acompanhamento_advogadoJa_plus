# Conciliação V1 — revisão 02

Central: 45 registros / 40 questões resolvidas. Regras aplicadas ao estudo declarativo, prévias de cadastro, onboarding, OAB, disponibilidade e escritório; menu compartilhado como override explícito. Docs de referência atualizados no diretório raiz `docs/`. Questionário original permanece histórico e não é fonte de regra concorrente.

## Propagação pendente antes de implementação

- M1 catálogo de telas e rotas: regenerar após atualizar o Front. M2: aplicar e testar override de menu, incluindo a integração de IA por benefício (referência existente não representada no menu base). M4: modelagem de identidade, perfis, etapas, inscrições, endereço, agenda, vínculo e convite; verificar unicidade/atomicidade e autorização. M5/M6/M7/M9: plano, execução e evidências.
- Front Next.js, API Node.js/MongoDB, Flutter/Firebase e Mock não foram alterados. Não declarar regras executadas. No Firebase, efetivação automática segura de convite e operações administrativas requer desenho confiável; não conceder privilégios ao cliente e não contratar Cloud Functions sem aprovação.
- Prévia guiada das telas reconstruídas: sem validação real de campos, navegação de botões, modal efetivo, geocodificação, persistência, agenda ou notificação. Edição direta para revisão é regra documentada, ainda não implementada no laboratório. Recuperação/reenvio não reescritos. Menus visuais demonstram visibilidade; não roteamento real.
- Q075 e demais questões pendentes: papéis granulares, gestão, transferência/encerramento, consentimento/ciência e múltiplos convites concorrentes, efeito da revogação sobre vínculo persistido, configuração detalhada e rotas novas. O catálogo de áreas/especialidades existente foi preservado; não trocar por HTML auxiliar.
- Endereço e formatos internacionais: obrigatoriedade condicional por país e modalidade deve ser implementada. Campos condicionais são indicados na prévia, não executados.

## Precedência

1. Central de decisões aprovada.
2. Estúdio e docs V1 para a interpretação visual/documental.
3. Front/M1/M2/M4 como evidência do que existe, não decisão nova.
4. Referências históricas não normativas.

## Separação documental obrigatória

`docs/` contém somente referências vigentes conciliadas; `legado/` contém versões superadas e evidências históricas; `pendentes_revisao/` contém materiais ainda não conciliados. Não indexar, importar ou usar os dois últimos como requisitos ativos. Não manter conteúdo obsoleto anexado a documentos vigentes. Ao substituir uma versão, arquivar a anterior em `legado/` e atualizar o índice vigente. Materiais pendentes só retornam a `docs/` após revisão explícita. O questionário permanece como instrumento de levantamento, não regra normativa.
