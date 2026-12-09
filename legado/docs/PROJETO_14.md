> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Projeto 14 — Central de Conclusão

## Congelamento e escopo

A versão de origem é `projeto_13_front_atualizado.zip`, e a referência de jornadas é `AdvogadoJa_Jornadas_Front_Atual_v04.html`. O SHA-256 do ZIP de origem está em `dados/modulo_9/inventario.json`. Não houve alteração no ZIP de origem. Esta é uma árvore independente; caminhos de publicação e chaves locais de projeto foram renomeados para P14. O comportamento funcional das telas do Front não foi redesenhado.

A Central de Conclusão é o módulo 9. O menu Telas e Jornadas abre o catálogo do Front atual; o contrato visual e documentos auxiliares permanecem disponíveis para os componentes e consultas técnicas, não são a referência visual ativa da revisão. O catálogo contém uma captura executável dos componentes do Front v4, com adaptador e estados de entrada. A aplicação continua sendo o Front Next.js.

## Abrir e trabalhar

1. Extraia `projeto_14.zip`. Dentro da pasta `projeto_14`, execute `python -m http.server 8080` e abra `http://localhost:8080/`. (Alternativa: qualquer servidor estático HTTP.) A Central pode ser usada sem instalar Next.js.
2. Abra Central de Engenharia → Cronograma → Revisão sequencial. Comece em C01, Splash; avance pelos caminhos e etapas. Consulte `docs/PROTOCOLO_CONCLUSAO.md`. Use a Central de Conclusão para decisões, pendências, telas, variáveis e catálogo de planos. Em Telas e Jornadas, modo Navegar, use **Registrar ajuste na Central** para preencher a rota automaticamente.
3. Registre somente a decisão necessária: descrição, bloco, rotas, entidades/campos existentes e evidência, quando aplicável. Rotas vazias abrangem todo o bloco; selecione rotas específicas para alterações pontuais. Não marque implementado/validado sem evidência.
4. Em Sincronização e entregas, visualize os arquivos afetados. **Aplicar nos módulos deste navegador** atualiza Mapa, Banco, Cronograma, Tarefas e Entregas nas chaves locais. Abra/recarregue os módulos para ver os dados. O registro persiste no navegador; exporte para fazer backup.
5. **Exportar transação JSON** usa SHA-256 dos arquivos carregados. Requer contexto seguro (localhost/HTTPS). Em seguida, na raiz do projeto, execute:

```sh
node scripts/aplicar-conclusao.mjs /caminho/projeto14-transacao.json --check
node scripts/aplicar-conclusao.mjs /caminho/projeto14-transacao.json
```

A ferramenta verifica todos os caminhos/hashes antes da gravação e limita os arquivos aos documentos registrados no inventário. Em conflito, não sobrescreve: recarregue e reconcilie os dados. Recarregue a Central após aplicar. Se houver edições locais independentes, exporte e reconcilie antes de substituir arquivos. A transação não executa SQL, não altera o código React e não representa homologação automática. Faça backup ou commit antes de aplicar. O arquivo JSON é um documento editável, não um formato de assinatura criptográfica.

## Fonte das regras e fechamento

- Inventário: 156 rotas, 135 IDs de tela, 106 jornadas, 282 etapas do catálogo v4. Os blocos são categorias de impacto (podem se sobrepor); entradas/saídas são derivadas das sequências, não um grafo exaustivo da execução.
- Dicionário: 13 variáveis observadas; a origem e os escritores estão no inventário. Relações de impacto por bloco são candidatas, não uma análise estática completa de todos os usos.
- Mapa e Banco: foram acrescentadas as fichas dos IDs faltantes. As associações novas são candidatas pelo domínio; as tabelas existentes foram mantidas, sem impor novos tipos/constraints. Campos ainda não modelados são pendências específicas, não colunas criadas automaticamente.
- Planos: 17 itens atuais do Mock. É possível ajustar nome, preço, período e benefícios por decisão. Os preços não estão homologados comercialmente. Não foi efetuada mudança comercial inicial. A relação com a assinatura e com a permissão deve ser testada em cada mudança. O catálogo de planos no arquivo seed muda ao aplicar a transação; o Mock mantém dados locais existentes. Para testar a nova configuração, use um perfil/navegador novo ou exporte os dados de teste antes de restaurar seeds pelo painel. Não aplique reset em dados que precisa preservar. O catálogo executável de jornadas precisa ser regenerado a partir do Front e dos seeds após alterações relevantes; ainda não há pipeline automático de rebuild.
- Componente de menu: OAB approved → Atendimentos/Online; demais → Validar OAB. Escritório depende do vínculo ativo; Estudante de `estudante.cursos`; IA de `jurisprudencia` para advogado. Essas são regras observadas no Front atual, não novas decisões comerciais.
- Integrações Google e Apple, documentos legais oficiais, catálogo comercial, permissões internas, pesquisa jurídica/custos e homologação de build são sete pendências iniciais. A conclusão de uma pendência não conclui a aplicação inteira.
- A execução do Front e dos testes do Mock é separada. Após implementar uma decisão, atualizar a jornada a partir do Front, conferir transições, persistência, estados de bloqueio e registrar evidência. Só então marcar como validado.

## Validação da criação do Projeto 14

- `node scripts/teste-conclusao.mjs`: inventário e referências das 156 rotas, decisões, alteração de benefício, atualização documental, idempotência, evidência obrigatória, referência inválida.
- `node aplicacoes/mock/teste.mjs`, `teste-dominios.mjs`, `teste-jornadas.mjs`: aprovados.
- Interface da Central testada em Chromium carregando os mesmos scripts e dados inline com armazenamento em memória: edição, sincronização, plano, link e responsividade. O ambiente bloqueou o acesso HTTP local do navegador; a integração completa por servidor e o download pelo navegador precisam de confirmação no ambiente do projeto.
- Validação da transação via CLI com hashes testada. Não foi executado o build Next.js completo nem homologadas todas as rotas e integrações nesta revisão.

## Revisão sequencial

O cronograma contém as linhas de execução e o cursor, com referências às prévias existentes. A nova visão do Módulo 5 permite salvar checklist, situação e evidência por ocorrência, abrir a prévia exata e registrar decisão no Módulo 9. As páginas adicionais do Front são verificadas em H02. Veja `docs/PROTOCOLO_CONCLUSAO.md` e `docs/ATUALIZACAO_REVISAO_SEQUENCIAL.md`.
