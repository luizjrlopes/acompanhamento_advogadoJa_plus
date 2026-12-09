# Conciliação pendente com o Estúdio e implementação

As aprovações registradas em `registro.json` são posteriores ao conteúdo de referência do ZIP. Não se alterou `estudo.json`, questionário, contratos visuais ou laboratório: a Central documenta as decisões, e a futura consolidação deve atualizar as fontes de trabalho sob autorização. Não executar uma regra antiga incompatível sem revisão.

| Fonte anterior | Definição nova a considerar | Impacto a verificar |
|---|---|---|
| C01-D01, C01-P04 | DEC-ID-001, DEC-JOR-001/002, DEC-NAV-002 | Identidade multiperfil, guard por perfil e Home inicial; eliminar pressuposto de perfil único e rascunho local automático. |
| C01-D02, C01-D08 | DEC-JOR-002 | Salvar etapas concluídas, retomar primeira incompleta; não criar autosave de rascunho. Não presumir persistência física específica. Conclusão só após sucesso. |
| C01-D04/D05/D06, C01-P01/P02 | DEC-CAD-006, DEC-LOC-001/002 | GPS opcional, endereço residencial confirmado ou outro endereço completo, referência geocodificada; não usar centro municipal padrão. Rever contratos/telas e transições. |
| C01-D07, C01-P03 | DEC-CLI-001, DEC-JOR-002 | Nenhum canal pré-selecionado; manter etapa opcional e melhor horário opcional conforme regra anterior. Rever salvamento por etapa. |
| C01-P05 | DEC-AUTH-005, DEC-CAD-001–012 | Campos, validações, termos, edição e falhas; autoria dos documentos pelo responsável. Não reabrir confirmação obrigatória. |
| C01-P06, C01-D09/D13 | DEC-AUTH-001–006 | Aceitar prazos nativos Firebase; 60 min de recuperação e 24 h de confirmação no Node. |
| A01/A02 | DEC-PRO-001–005, DEC-OAB-001–004, DEC-ESC-001 | Onboarding sem OAB validada, formação opcional, validação manual com notificações, revalidação e gates. Preservar áreas/especialidades implementadas. |
| A04 | DEC-DISP-001–004 | Agenda automática e override manual, fuso, raio livre e origem de localização. |
| A10/A11 | DEC-ESC-001–004 | Escritório opcional, OAB validada, vínculo único e convite identificado pela inscrição, automático em 72 h; não usar solicitação espontânea ou aceite manual como condição. |

## Limites da revisão

- Q075 (gestão, saída, remoção, transferência, exclusão) e restantes perguntas continuam pendentes. Os papéis estão aprovados, não a matriz granular de poderes.
- Convites automáticos: consentimento/ciência do destinatário, recusa ou desvinculação, concorrência de convites e revogação de OAB de integrante/proprietário exigem análise antes da implementação. Não converter essas lacunas em regras aprovadas. A revogação bloqueia permissões profissionais, mas a consequência sobre o vínculo persistido não foi fechada.
- Q050 manda preservar implementação vigente; este lote não inspecionou código do catálogo nem alterou o Front.
- O conteúdo de `questionario/questionario.json` permanece histórico e pode apresentar alternativas não equivalentes ao complemento aprovado. Consultar a decisão mais recente na Central. Respostas locais não são importadas nem sobrescritas.
- Não há autorização para ativar serviços pagos ou declarar homologação. Antes de implementar, seguir AGENTS.md, reconciliar M1/M2/M4, contratos e mocks, e registrar tarefas e evidências sob IDs DEC estáveis.
