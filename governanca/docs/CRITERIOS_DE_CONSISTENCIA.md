# Critérios de consistência

Obrigatório: igualdade do inventário de telas/estados entre o contrato vigente e as projeções do Controle; componentes e layout equivalentes; referências válidas a telas e estados; ausência de prévias órfãs; decisões aprovadas conciliadas com perguntas; artefatos gerados atualizados; alterações registradas. `validar_consistencia.py` verifica esses aspectos estruturais, os hashes de geração e arquivos rastreados.

Além do verificador: rodar os testes locais de contrato, schema, navegação, menus, notificações, seções, estados compartilhados e equivalência visual conforme impacto. Comparar nas larguras 320, 360, 390, 540, 720, 1024, 1280 e adaptável quando relevante. A renderização de cada estado nas quatro faixas do gerador não substitui a revisão de pixels em todas as resoluções. Cada ambiente tem testes próprios e aceita a mesma regra de produto. Não declarar status validado sem evidência.

Referências textuais livres, regras de negócio, acessibilidade, novos destinos e equivalência de implementações futuras não podem ser garantidos somente por hashes. Revisão explícita é obrigatória. Falhas bloqueiam conclusão; não atualizar manifesto para esconder divergência. O hook Git é opcional e não substitui testes ou revisão.

A política de testes, publicação gradual e APK está em `controle/POLITICA_TESTES_PUBLICACAO_APK.md` (DEC-INF-001/002). Aplicar também as diretrizes DEC-ARQ-001/002/003 ao definir e medir cenários por tecnologia.

DEC-ARQ-004: verificar valores iniciais, fronteiras, exceções e critérios de aceite de cada decisão antes de encerrar a questão; questões técnicas abertas não podem ser tratadas como aprovadas.

## Qualidade visual e evidência
A ausência de overflow ou de erros estruturais não basta para considerar uma tela visualmente bem resolvida. Nas alterações visuais, examine a composição renderizada nos formatos e estados pertinentes: hierarquia, legibilidade, alinhamento, agrupamento das ações, espaços vazios e enquadramento. O navegador integrado pode apoiar a inspeção direta; registre dimensões, resultados e limitações por ambiente.

A revisão direta não substitui a comparação automatizada nem a aprovação de referência exigida pela Central de Padrões Visuais. Preserve cores, marca, headers, menus, componentes e regras aprovadas. Pendências e bloqueios devem permanecer explícitos, sem declarar validação ou implementação não realizada.