# AdvogadoJá Plus — regras obrigatórias do Projeto 16

Escopo: este diretório e seus descendentes. Preserve a independência entre Controle, HTML/JSON, React/Node e Flutter. A identidade visual, regras de produto, estados e permissões comuns não são diferentes por tecnologia.

## Antes de editar
1. Leia `governanca/README.md` e consulte os documentos específicos da tarefa. Execute `python governanca/validar_consistencia.py` e `python governanca/sincronizar.py` (somente diagnóstico). Não apague mudanças de outro agente/usuário. Se já houver divergências, identifique a origem e não as atribua à sua tarefa.
2. Consulte a Central de decisões para regras aprovadas; o Questionário contém perguntas e rascunhos, não novas aprovações. Identifique a fonte responsável e os ambientes afetados. Não trate o protótipo visual como autorização para alterar regras de negócio.
3. Faça mudanças pequenas e preserve IDs, oito blocos canônicos, motores independentes, contratos e design vigente.

## Ao editar e concluir
- Alterações de tela, estado, componente, jornada e referência devem atualizar catálogos, documentos vigentes e projeções de todos os ambientes aplicáveis. Não mantenha HTMLs antigos, backups, nem aliases de telas excluídas sem decisão explícita.
- Para visual/estrutura, altere a fonte modular HTML/JSON vigente (mesmo se a solicitação nasceu no Controle), depois execute `python governanca/sincronizar.py --aplicar --regerar-previas`. O Controle terá suas próprias definições e prévias; não importe o motor do Protótipo em tempo de execução. Para alterações exclusivamente documentais/decisões, use `--aplicar` se as projeções forem afetadas. Não faça sincronização cega; conflitos de regra, exclusão de referência e classificação exigem conciliação explícita.
- Atualize o conteúdo normativo dos documentos e as referências, não apenas contagens. Mantenha as decisões aprovadas e vincule novas aprovações ao Questionário sem sobrescrever respostas locais. As futuras implementações têm estados de implementação separados; não invente entregas.
- Regere o contrato, o HTML autocontido e a cópia offline do Controle quando as fontes mudarem. Execute os testes estruturais e funcionais aplicáveis, compare os visuais nas resoluções previstas e registre o que foi efetivamente testado. Não confunda consistência estrutural com homologação visual.
- O único histórico de alterações de produto/implementação é o módulo 06, alimentado por `governanca/registrar_alteracao.py`; o Git retém versões de arquivos. Não criar relatórios históricos dispersos. A Central de decisões conserva aprovações e substituições por ID, não o diário de execução.
- Preencha uma ficha temporária fora do repositório, seguindo `governanca/ficha_exemplo.json`. Execute `python governanca/validar_consistencia.py --antes-de-registrar`, depois `python governanca/registrar_alteracao.py <ficha.json>`, e finalmente `python governanca/validar_consistencia.py`. Nenhuma tarefa pode ser declarada concluída se houver alteração não registrada ou inconsistência. Se houver bloqueio, registre-o como pendência, sem declarar validação inexistente.

Documentação por assunto: `governanca/docs/`; especificações técnicas HTML/JSON: `prototipo/docs/`. As regras locais de cada ambiente complementam estas, nunca as anulam.

## Diretrizes aprovadas em 11/12/2026
- Consultar DEC-ARQ-001/002/003 e DEC-INF-001/002 antes de qualquer implementação: três tecnologias, processamento local prioritário, custo, qualidade, segurança e critérios de aceite.
- Aplicar `controle/POLITICA_TESTES_PUBLICACAO_APK.md` para cada entrega, registrando evidências e bloqueando exposição de funcionalidades críticas com falhas. Produção restrita não substitui testes.

- Aplicar DEC-ARQ-004: não concluir questão com parâmetros, limites ou comportamentos necessários indefinidos. Conciliar perguntas já respondidas; registrar aprovação e implementação separadamente.

## Proteção visual obrigatória
- Consulte `central_padroes_visuais/README.md`. Antes de editar, confira a integridade estrutural; após alterações, execute `python central_padroes_visuais/validar.py --visual --relatorio` com caminho externo ao projeto. Em caso de fonte inalterada, selecione as telas pertinentes com `--tela`.
- Não exporte oficialmente alterações de produto com divergência não autorizada ou teste visual pendente. Aprovação explícita do responsável vinculada ao relatório é necessária para promover referência; o agente não deve aprovar em seu nome. Registre na governança. Mudança funcional não autoriza redesenho, textos extras ou alteração de componentes compartilhados.

## Qualidade visual para agentes
- Antes de mudar uma tela, identifique os padrões e decisões aplicáveis. Avalie a composição em larguras e alturas representativas, incluindo hierarquia, alinhamento, agrupamento, espaços vazios, legibilidade, imagem e acesso às ações.
- Use o navegador integrado quando disponível para inspecionar o resultado real; siga também a validação visual automatizada e o processo de aprovação da Central de Padrões Visuais. Registre o que foi efetivamente observado e eventuais bloqueios.
- Preserve identidade, cores, tipografia, marca, headers, menus, componentes, conteúdo, jornadas e regras aprovados. Ajuste apenas o necessário dentro da autorização; proposta que altere padrão aprovado requer decisão e aprovação pertinentes.
- Aplique os critérios de `prototipo/docs/03_Padrao_Visual_e_Design_System.md`, `09_Responsividade.md` e `10_Auditoria_e_Prevencao_de_Regressoes.md` aos ambientes aplicáveis, respeitando suas implementações independentes.