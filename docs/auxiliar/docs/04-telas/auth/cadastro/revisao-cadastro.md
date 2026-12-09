# Revisão do cadastro — V1

**ID:** `registration_review` · **Rota de referência:** `/cadastro/revisao` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Edição retorna diretamente à revisão; criação sem duplicidade.

- **DEC-CAD-011**: Abrir a tela original do bloco escolhido na revisão; ao continuar com dados válidos, retornar diretamente à revisão. Preservar os demais blocos. Aplicar também na revisão profissional.
- **DEC-CAD-012**: Preservar dados preenchidos em falha e permitir nova tentativa segura, sem duplicar conta. Erros de campo retornam ao bloco afetado; duplicidade orienta login ou recuperação. Bloquear envios concorrentes e permitir continuidade segura.
- **DEC-CAD-009**: Termos e Política de Privacidade obrigatórios; exibir cada documento em modal e registrar aceites separadamente. Botão de aceite disponível sem exigir rolagem; marcar checkbox ao aceitar. Registrar versão, data/hora e conta para cada documento. Sem marketing, notícias ou ofertas na V1.
- **DEC-JOR-002**: Salvar somente etapas concluídas e retomar a primeira etapa incompleta, sem autosave de rascunho adicional. Etapa incompleta pode precisar ser preenchida novamente. Outro perfil já habilitado continua utilizável.

## Estados e transições

- Inicial
- Advogado · Criar conta · estado 0

- Editar perfil — Abrir bloco original → `account_type`.
- Editar dados — Abrir seção original → `identification`.
- Editar termos — Abrir seção original → `consents`.
- Criar — Sucesso após persistência → `registration_complete`.

## Critérios de aceite

- Editar bloco sem percorrer novamente todas as etapas.
- Simular falha transitória, erro de campo e envio duplo.
- Impedir conclusão sem ambos os aceites; verificar versões e registros separados.
- Interromper uma etapa e retomar; verificar que perfil concluído permanece acessível.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
