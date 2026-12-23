# Patch incremental — roteamento documental V6 / AdvogadoJá Plus

**Data:** 23/12/2026. **Base:** acompanhamento_advogadoJa_plus-main.zip desta conversa, mais os documentos de projeto V5, Modelo, Projeto Universal e Auditoria disponibilizados separadamente. Este pacote contém somente arquivos novos ou efetivamente alterados, com caminhos relativos à raiz do projeto. Não substitui o ZIP completo, não altera código funcional, não modifica banco e não declara homologação.

## Aplicação segura

1. Guardar backup/commit da árvore atual e dos documentos de projeto. Conferir os caminhos e hashes em MANIFESTO_PATCH_ROTEAMENTO.json. Os quatro MDs originais são documentos companheiros do ZIP; usar as revisões verificadas, não um MD produzido em outra conversa/revisão. Se a base divergir, **não sobrescrever**: conciliar por ID e preservar alterações mais recentes. O Contrato_Universal_V5.md permanece inalterado e não está no patch; manter sua cópia original na raiz junto aos documentos do projeto.
2. Sobrepor somente os arquivos listados no manifesto às suas localizações. Os arquivos novos devem não existir; se já estiverem presentes, comparar/consolidar. O manifest fornece hashes das bases e resultados por arquivo. Arquivos de substituição são completos, não recortes. Nenhum arquivo deve ser removido.
3. Rodar os comandos de consulta descritos em roteamento/Roteamento_Projeto.md. O índice vem gerado para esta base; se houver alterações, o comando validar bloqueia o uso do cache e a regeneração exige MD e Central conciliados.
4. Atualizar as instruções do projeto da IA para começar por AGENTS.md e roteamento/Roteamento_Projeto.md. Em agentes de código compatíveis, manter as instruções locais existentes. A IA deve aplicar as rotas e ler as fontes exatas; só o arquivo não garante obediência.
5. Quando autorizada, seguir a geração de compatibilidade e validação já existente em MIGRACAO_V2.md (data/gerar_compatibilidade.py, data/validar.py), a sincronização dos derivados e centrais aplicáveis e critérios de teste. A eventual adoção do MD como única fonte editável requer migração e homologação coordenadas; não editar duas fontes concorrentes nem reexecutar o motor antigo como UI comercial. Não sobrescrever os JSONs de telas operacionais a partir deste MD ainda não homologado.

## Conteúdo e razões

| Arquivo | Situação | Motivo |
|---|---|---|
| Contrato_Universal_V6.md | Novo | R01–R06; incorpora V5 integralmente, sem modificar schema de representação 5.0.0. |
| Modelo_Projeto_Universal.md | Alterado | Exige entrada, roteamento, índice derivado e gates; preserva seções e manifesto. |
| AdvogadoJa_Projeto_Universal.md | Alterado | Concilia decisões com Central mais recente, registra histórico da revisão e nova clarificação; sem alteração de telas. |
| data/controle/03_Central_de_Decisoes/data.json | Alterado | Acrescenta DEC-0001, clarificação expressa do responsável, sem modificar as 128 decisões existentes. |
| AGENTS.md | Alterado | Acrescenta entrada obrigatória e referência a decisões protegidas, preserva todo texto anterior. |
| aplicacoes/nextjs/AGENTS.md | Alterado | Complementa consulta e corrige interpretação de redação histórica page/main conforme FE-PAGE-001. |
| aplicacoes/nextjs/frontend/AGENTS.md | Alterado | Direciona à norma, proteção do visual e consulta por escopo, sem alterar blocos gerados Next. |
| governanca/docs/CONTRATO_DE_SINCRONIZACAO.md | Alterado | Esclarece autoridade e transição de fonte; preserva mecanismos e histórico. |
| Auditoria_Descritiva_Frontend_AdvogadoJa.md | Alterado | Complemento de classificação e evidências, não fonte de aprovação. |
| roteamento/Roteamento_Projeto.md | Novo | Autoridade, matriz, instruções de acesso, limites e execução. |
| roteamento/rotas.json | Novo | 10 temas, IDs e seções reais; sem copiar regras de negócio. |
| roteamento/consultar.py | Novo | Indexação, consulta, validação, análise de referências/impacto. |
| roteamento/indice_gerado.json | Novo/derivado | Índice de registros, hashes, dependências diretas/reversas e diagnóstico regeneráveis. |
| LEIA_ME_PATCH_ROTEAMENTO.md, MANIFESTO_PATCH_ROTEAMENTO.json | Novos | Aplicação segura, evidências e integridade do pacote. |

Não foram substituídos o Padrão Genérico Next.js v1.1, padrões visuais, contrato V5, catálogos de componentes, código do protótipo, código Next.js, Mock, Backend, Flutter, data/index.json ou ferramentas de sincronização existentes. As restrições de execução originais permanecem em vigor.

## Conciliação localizada

O MD original tinha 123 registros de decisão; a Central no ZIP atual tinha 128. Recuperados DEC-CLI-002, DEC-EDU-005, DEC-EDU-006, DEC-VIS-J03-001 e DEC-VIS-J05-001. DEC-BUS-003 foi atualizado pelo texto completo da Central, com revisão expressa de 22/12/2026; a versão anterior integral está em import/import_0002. O trecho do raio fixo de DEC-VIS-J03-001 é histórico somente nesse ponto; demais regras permanecem. DEC-0001 registra os esclarecimentos de 23/12 (Header/identidade do Menu já aprovados, escritório subordinado ao advogado, estudante condicionado ao plano e áreas colapsáveis pendentes). Nenhuma aprovação de nova aparência foi presumida. O documento conserva snapshots antigos e fontes auxiliares como evidência, não como decisões concorrentes.

## Verificação efetivamente executada neste patch

Aplicação simulada em cópia isolada dos documentos da base:
- Texto V5 integral preservado byte a byte dentro do contrato V6.
- 277 registros anteriores no MD: 275 semanticamente idênticos, 2 atualizados (manifesto e DEC-BUS-003), nenhum removido. Sete registros acrescentados (seis decisões e um histórico), total 284.
- 130 telas, 332 estados e oito componentes com payloads preservados integralmente; 128 decisões anteriores da Central integralmente preservadas, mais uma clarificação; 129 decisões iguais entre MD e Central.
- Dez rotas verificadas; registro exato, consulta por texto, seção documental, plano de Menu/Header, plano de mapa e impacto de menu testados.
- Indexação e reconstrução/validação bem-sucedidas; zero referências concretas não resolvidas **entre os tipos cobertos**. 466 combinações registro/tipo de referência demandam resolução local/domínio (não são 466 erros). O grafo não cobre importações de código nem toda a semântica.
- Em cópia isolada, alterar uma fonte invalidou o cache; divergência simulada Central/MD bloqueou indexação. Após restaurar bytes, a validação passou.
- Todas as decisões e telas não afetadas foram preservadas; não foram executados build, lint, typecheck, validador do produto, testes de navegador, integração, homologação ou regeneração de derivados do repositório. A verificação do novo indexador não prova ausência de regressões na aplicação.

## Rollback

Restaurar os oito arquivos existentes alterados a partir do backup correspondente e remover exclusivamente os arquivos novos do manifesto se não tiverem alterações posteriores a preservar. Não usar o rollback para apagar decisões já aprovadas ou mudanças de outros trabalhos; conciliar quando a revisão tiver avançado.
