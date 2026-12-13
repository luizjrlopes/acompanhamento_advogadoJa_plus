# AJ-01 — Inventário, contratos e navegação

Status: aberto, inventário produzido. Base: Projeto16_Aplicacoes_Endpoints_Atualizados.zip; referência: projeto_16.zip, prototipo/dados/catalogo_telas.json e jornadas.json. Não confundir destino candidato com comportamento implementado.

## Evidência
- AJ01_TELAS_ESTADOS.csv: 130 IDs, 332 estados, destino candidato em rota existente ou exclusão justificada (IA futura; chamados internos substituídos por suporte e-mail). Cada linha indica item responsável. Agrupamentos de modal/estado são propostas, não aprovação de design.
- AJ01_JORNADAS.csv: 27 jornadas, 108 caminhos, 356 passos presentes no arquivo atual. Diverge dos 29/110/364 do checklist histórico; não criar IDs para compensar. Conciliar com controle na governança antes de fechar AJ-28.
- AJ01_ROTAS.csv: 37 rotas e respectivos main.tsx. Nenhuma rota órfã no mapeamento candidato.
- AJ01_LINKS.csv: 37 ocorrências literais href/push/replace/assign; nenhuma aponta para rota inexistente. Não cobre todos os destinos dinâmicos (menus, concatenação de ID, retorno do login, notificação e back). 
- AJ01_ENDPOINTS.csv: inventário estático dos contratos comerciais /v1. Entrada/saída são resumo dos gateways e handlers, não schema homologado; não implica paridade. Erros: JSON message no Mock e backend; conferir 400 entrada, 401 sessão, 403 acesso, 404 recurso, 409 conflito, 503 indisponível por operação em AJ-27. Códigos efetivamente retornados podem divergir. Operações admin Mock /admin/pending GET e /admin/resolve POST são segregadas por x-admin-key; /health e /painel não fazem parte do contrato comercial.

## Lacunas encontradas
- Menu compartilhado CommercialPage escolhe área alternativa se perfil não permitido, mas ainda renderiza children; não equivale a guard. Corrigir AJ-04 (servidor continua autoridade).
- Parâmetros id nos detalhes e tipo no documento legal; verificar ausência/invalidez, acesso indevido e retorno contextual nos itens de domínio. Destinos de login dependem do primeiro perfil; onboarding ainda não concluído.
- RemoteStatus/useRemoteData e useAsyncAction existem, mas a cobertura de carregamento, erro, vazio e retorno não foi verificada estado a estado. Tratar nos itens verticais; revisão completa AJ-28.
- Gateways de auth, conta e comercial usam Axios; extended.ts também usa Axios, mas contratos ainda precisam unificação por domínio. Registro real, recuperação, edição sensível, suporte, checkout real e acesso aos cursos possuem handlers indisponíveis. Foto bloqueada. Contratos de escritório, papéis, expiração, avaliações e notificações parciais.
- Nenhuma rota nova criada para estados; matriz utiliza destinos candidatos, cuja composição interna ainda precisa implementação. Não há comprovação de todos os fluxos nem de ausência de destinos dinâmicos inválidos.

## Topologia vigente
API Mock direta (padrão), ou backend real independente por configuração explícita; sem proxy, fallback ou mock dentro do React. A orientação mais recente substitui apenas a topologia histórica. Manter documento CONTRATO_MOCK.md como histórico com adendo de precedência. A governança principal está fora do ZIP de aplicações e ainda precisa receber registro formal; não declarar conciliação completa.

## Registro
Arquivos: cinco matrizes CSV, este documento, checklist e documentação de entrada/topologia. Não houve mudança funcional, instalação, build, testes HTTP ou MongoDB. Verificação estática dos arquivos e integridade do ZIP. AJ-01 permanece aberto porque destinos dinâmicos, cobertura de estados/erros e conciliação formal da governança ainda não foram encerrados. Próximo item permanece AJ-01.

## Incremento AJ-01 — navegação dinâmica
- `lib/navigation.ts` contém a lista de 37 rotas reais, validada por teste contra `page.tsx` e `main.tsx`. Login aceita somente as três áreas existentes; notificações rejeitam destinos externos, desconhecidos e parâmetros inválidos. Detalhes de profissional, curso e atendimento não consultam a API com ID vazio ou malformado. Documentos legais inválidos recebem mensagem explícita. O hook de consulta limpa dados anteriores ao iniciar nova consulta para reduzir exibição de registros obsoletos.
- Testes: `node --experimental-strip-types --test test/navigation.test.mjs` (na raiz frontend): 4/4; `node --test mock/test/*.test.cjs` (na raiz aplicações): 8/8. Node 22.16.0. Aviso experimental de type stripping, sem alteração de dependências.
- A lista de destinos atuais é uma restrição de interface, não autorização. Atualizar junto com novas rotas. O limite de 200 caracteres para ID é proteção local proposta, não regra normativa do servidor. Links de notificação para novos destinos só serão aceitos após implementação da rota. A limpeza em recarga muda a apresentação transitória (sem dados antigos enquanto carrega).
- Permanecem abertos: cobertura dos menus por papel e guards (AJ-04), parâmetros duplicados em acesso direto, retorno contextual, contratos detalhados de erros/autorização e governança principal. O catálogo anterior continua sendo matriz candidata; não foram aprovadas novas rotas nem alterações de negócio. Nenhum build, teste de navegador ou integração HTTP/MongoDB foi executado. AJ-01 não encerrado.
