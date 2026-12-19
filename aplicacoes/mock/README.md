# Mock — AdvogadoJá Plus V1

## Operações administrativas do Backend

O painel preservado recebeu **Análises Backend** para OAB e acadêmico reais via API de serviço protegida e **Caixa de testes** para links emitidos pelos adaptadores simulados. O Mock não acessa MongoDB diretamente. Configuração e limitações em [manual operacional](../docs/HOMOLOGACAO_OPERACIONAL.md). Esta entrega não executou testes nem deploy por instrução do usuário.

O Mock simula integrações externas consumidas pelo Backend. src/integrations.cjs aplica chave privada antes de montar identidade, e-mail, mapas e verificações. Google/Apple cobrem primeiro acesso, retorno, e-mail coincidente, atributos ausentes, relay Apple, não verificado, cancelamento e falha. Produção real recusa a identidade simulada.

src/domain.cjs preserva instância única de persistência, sessões e eventos. src/domain/ organiza conta, onboarding, profissionais, solicitações, disponibilidade, faturamento, escritório, cursos e verificações. src/legal-documents.json espelha os textos v0.1 aprovados. O painel existente permanece protegido e usa a API única, preservando IDs e estados.

Modo Mock direto no Frontend exige seleção explícita em desenvolvimento/homologação. Não usar dados produtivos ou credenciais reais. Esta tarefa não executa testes, builds, servidores, homologação nem migração remota.

## Simuladores privados adicionados
src/integrations/{payments,courses,ai}.cjs fica atrás da chave privada existente. Pagamentos entregam evento assinado ao Backend e oferecem cenários approved/pending/rejected/expired. Cursos têm acesso e conclusão simulados; IA retorna apenas decisão fictícia identificada, vazio ou falha. Correio simula confirmação de suporte e telefone. Cenários são configuráveis pelo .env.example; nenhuma integração real foi acionada.

## Cenários adicionais
O correio simula confirmação de contato institucional e conclusão de exclusão; SMS simula código de telefone/WhatsApp. A disponibilidade direta persiste modalidade, raio, cidade e UF na instância única do Mock. Regras de distribuição e exclusão são processadas no Backend com MongoDB. Código não executado nesta etapa.
