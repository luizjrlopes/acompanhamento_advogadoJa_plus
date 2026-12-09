# AdvogadoJá Plus — Projeto 14 · sincronização V1

**Entrega de fontes para revisão, não release homologada.** Base: `acompanhamento_advogadoJa_plus (3).zip` e auditoria integrada fornecida pelo responsável. A Central M10 mantém 45 registros e 40/93 questões resolvidas; Q024, Q075 e as demais pendentes não foram aprovadas nesta revisão.

## Alterações realizadas

| Superfície | Alterações de fonte | Limite |
|---|---|---|
| Front Next.js | Identidade com perfis simultâneos, guarda por perfil, Home inicial pelo primeiro perfil, drawer comum e header contextual; telas Minha conta e Perfis e áreas; cadastro, aceites, confirmação de e-mail, jornadas e formulários profissionais/convites ajustados. | Build, tipos, navegação visual e e2e ainda não homologados; alguns controles de cadastro, localização, OAB, agenda e escritório ainda exigem refinamento e teste de interface. |
| Mock | Perfil por identidade, ativação/conclusão separadas, validações cadastrais, confirmação/recuperação simuladas, OAB principal/suplementares, revogação, notificações, restrições, agenda com fuso e override, convites OAB+UF com 72h e ingresso automático. Painel e seeds ajustados. | Laboratório fictício com código de acesso fixo e e-mails .test; não é autorização de produção. Não testa concorrência distribuída. |
| M1 | Contrato de telas passa de 80 para 90 páginas, inclui contratos novos/afetados; renderer menu compartilhado. | Catálogo de jornadas completas preserva 282 passos históricos; novas rotas precisam de classificação/galeria e evidência de execução. |
| M2 | Contrato canônico do drawer e cenário Multiperfis, controles de perfil inicial, área atual, OAB, escritório, Estudante e IA. | Navegação e visual não homologados; grupos do drawer mantêm apresentação original, escritório recuado na área profissional. |
| M3 | Arquivos do mapa histórico preservados byte a byte. | Não é fonte normativa. M9 deixa de projetar alterações nele. |
| M4 | Modelo lógico v5 com 31 entidades existentes e 139 referências de telas; identidade, perfis, endereços por uso, aceites, OAB, agenda e convites conciliados. | SQL é representação ilustrativa; índices parciais, transações e regras físicas Mongo/Firestore a implementar. Nenhum DDL aplicado. |
| M5–M8 | Cronograma e tarefas V1 reabertos, entrega não homologada, laboratórios de menu e Mock. | Percentuais são controle de revisão de fonte, não medição de cobertura funcional. |
| M9 | Inventário 161 rotas, cinco novas de confirmação/configuração; link à Central normativa, preservação do M3. | Registro de pendências de implementação é distinto da aprovação normativa. |
| M10 | Reutilização do menu canônico sem override antigo; rotas da conta atualizadas no estudo. 137 páginas e decisões preservadas. | Prévia declarativa não comprova execução; fluxos e estados restantes devem ser comparados no navegador. |
| Docs | Versões antigas transferidas para `legado/sincronizacao_v1/`; manual auxiliar não conciliado e materiais pendentes em `pendentes_revisao/sincronizacao_v1/`; índice vigente regenerado. | Ainda requer revisão editorial e verificação de todos os links históricos. |

## Fonte única e preservação visual

- `dados/modulo_2/componentes.json` define as listas e condições do drawer; `aplicacoes/front/scripts/prepare-central.cjs` gera a lista de itens no Front e copia o runtime Mock. M1/M10 usam o contrato canônico; o override antigo do M10 foi removido.
- Estilos, logotipos e catálogo de áreas existentes foram reutilizados. Os três assets de identidade em `aplicacoes/front/public/identidade/` foram comparados com a base e estão idênticos; M3 também. Não houve redesign autorizado. Novas telas usam classes do layout existente; tamanho, scroll, contraste, foco, destaque e fluxo devem ser conferidos visualmente.
- Q075 não define direitos novos: a gestão de convites/dados conserva o responsável do escritório no Mock. O subtítulo de Escritório conserva Advogado; não foi criada uma nova regra aprovada. Seeds fictícias receberam inscrições aprovadas para exercitar a busca e escritório anteriormente existentes. Essas são escolhas de implementação do laboratório, não decisões de negócio adicionais.

## Testes executados

- `node aplicacoes/mock/teste.mjs` — PASS
- `node aplicacoes/mock/teste-dominios.mjs` — PASS
- `node aplicacoes/mock/teste-jornadas.mjs` — PASS
- `node aplicacoes/mock/teste-v1.mjs` — PASS (novo: idade/CPF, confirmação/reenvio/limite, ativação nos dois sentidos, primeira Home, restrição, ingresso automático, revogação, expiração de 72h).
- `node scripts/teste-conclusao.mjs` — PASS (161 rotas e projeção que preserva M3).
- `node scripts/teste-revisao-sequencial.mjs` — PASS (30 linhas, 327 ocorrências, 282 etapas originais; 27 páginas antigas sem classificação no catálogo).
- Parser TypeScript: 261 fontes TS/TSX, zero erros sintáticos. Node --check nos motores alterados e 50 JSON ativos lidos. Isso não é typecheck nem build.
- `npm ci --offline` bloqueado por dependência ausente no cache (yocto-queue); Chromium bloqueou navegação local. Build, typecheck completo e homologação visual **não executados**.

## Bloqueadores e trabalho restante

1. Validar o Front com dependências instaladas e testar fluxos no navegador (360/390 px, tablet, desktop). Conferir todas as transições, navegação por refresh e links diretos, formulários, retomada, estados de erro/loading, a composição do menu, rolagem, cabeçalhos e destaque por área. Comparar capturas com base original; não declarar fidelidade visual por inspeção estática.
2. Fechar lacunas de interface: confirmar reuso de endereço e GPS real/pin, ViaCEP/Geoapify e tratamento de falha, upload da foto única, validação de telefone por biblioteca e textos legais oficiais, edição completa de inscrições suplementares, ações de agenda (cópia/fuso) e todos os estados de escritório. Regras parcialmente simuladas pelo Mock não equivalem a integração real. Validar transição de agenda e reenvio/cancelamento em mais cenários; confirmar proteções de cada operação profissional e benefício. As 45 decisões não possuem certificação individual de implementação.
3. Backend Node/Mongo de produção é snapshot independente, não incluído nesta base. Não substituir branch sem confirmação. Fonte Flutter não encontrada no ZIP. Preservar `docs/definicoes/Paralelo_Tecnico_Cadastro_Onboardings_V1.md` e implementar os dois serviços reais com segurança, índices, transações e migração; nenhum serviço pago contratado. Mock não envia e-mail real e não usa provedor de geocodificação real.
4. Não reabrir as Homes nem aprovar Q075 automaticamente. Catálogo M1/Estúdio ainda possui cenários antigos ilustrativos; rastrear as divergências remanescentes por decisão e incorporar rotas novas nas jornadas completas após homologação.

## Instalação para revisão local

Faça backup da pasta e exporte os dados locais/decisões dos módulos antes de substituir o projeto. Extraia o ZIP em uma pasta nova e abra `index.html` pelo Live Server. Acesse **Componentes → Menu → Multiperfis**, combine Cliente/Advogado, OAB, escritório, plano e IA. Não copie sobre o diretório antigo sem remover as referências superadas. O M4 passou a usar chave local v2 para não mascarar o novo esquema com dados antigos; exporte a antiga antes de importar ajustes pertinentes. No Mock, prefira reset após exportação de dados fictícios se seeds antigas não refletirem os novos campos.

Para executar o Front: `cd aplicacoes/front`, `npm ci`, `npm run dev`. O predev gera os espelhos locais. Faça `npm run typecheck` e `npm run build` em ambiente com dependências disponíveis. Utilize exclusivamente contas fictícias `cliente@example.test` / `advogado@example.test`, código `demo1234`. O pacote não contém `.git`, dependências, builds, nem espelhos gerados. Não usar dados reais.
