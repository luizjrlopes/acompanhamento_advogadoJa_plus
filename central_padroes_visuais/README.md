# Central de Padrões Visuais

A referência inicial é a fonte modular do ZIP Projeto16_Questionario_Concluido_Q097. Ela congela o estado recebido, não certifica que todas as telas foram aprovadas visualmente. O arquivo `referencia.zip` contém somente as fontes necessárias à renderização; não há biblioteca de imagens comparativas. `contrato.json` guarda SHA-256 de cada fonte. Os componentes, textos, estilos, dados de apresentação, assets e motores estão protegidos pela mesma regra. A marca original possui matriz `[0.961262,-0.275637,0.275637,0.961262,0,-4]` (Plus −16°, −4 px).

## Operação (na raiz)

- `python central_padroes_visuais/validar.py` — comparação estrutural sem navegador; visual PENDENTE e saída 1 deliberadamente. Não declare aprovação completa.
- `python -m pip install playwright pillow` e `python -m playwright install chromium` — dependências opcionais para comparação visual; pode usar Chromium instalado, ou variável `AJ_REVIEW_CHROMIUM`.
- `python central_padroes_visuais/validar.py --visual --tela splash` — comparação de uma tela inalterada em sete larguras. Se houver alterações, inclui automaticamente as telas afetadas; fontes compartilhadas ou dados agregados implicam todas as telas. Não omite estados por seleção manual. O modo visual usa a mesma versão de navegador e ambiente para ambas as fontes.
- `python central_padroes_visuais/validar.py --visual --relatorio /caminho/fora/do/projeto/relatorio.json` — relatório de alterações para revisão. Use `--imagens /caminho/fora/do/projeto/diffs` somente quando necessário: grava imagens apenas de divergências. Use `--tela ID` se nenhuma fonte mudou.

O teste compara pixels exatos (sem tolerância implícita), texto e dimensões, estados catalogados, menu alternativo quando detectado e rolagem em passos de viewport. Não é teste completo de jornadas, modais dinâmicos, todos os scrolls internos independentes, fontes remotas ou equivalência React/Flutter. Um resultado aprovado vale apenas para o escopo executado. Qualquer erro de renderização mantém visual PENDENTE. Não use dados reais.

## Alterações autorizadas

1. Execute a validação antes e depois da alteração. O relatório lista os campos JSON divergentes (JSON Pointer), hashes e áreas de pixels diferentes. Alterações de CSS/JS são apontadas por arquivo/hash. Nunca edite a referência para fazer passar.
2. O responsável revisa cada divergência, inclusive as funcionais; mudanças visuais não autorizadas devem ser corrigidas. Estados adicionados/removidos exigem inspeção explícita. Gere o hash do relatório (`python -c "import hashlib,sys;print(hashlib.sha256(open(sys.argv[1],'rb').read()).hexdigest())" caminho-do-relatorio`).
3. Somente o responsável autorizado fornece um JSON fora do projeto com `responsavel`, `motivo`, `relatorio_sha256`, `aprovo_todas_as_divergencias: true` e, se aplicável, `estados_novos_revisados: true`. Não cabe ao agente criar aprovação em nome do usuário. O hash vincula a revisão ao relatório, mas não é assinatura digital; proteja o repositório/revisões por permissões e controle de versão.
4. Execute `python central_padroes_visuais/aprovar.py caminho-do-relatorio caminho-da-autorizacao`. O script verifica que a fonte e a referência não mudaram e que a validação visual foi executada. Não há promoção automática. Depois, sincronize e registre a mudança pelo fluxo oficial da governança. O histórico permanece na Central de Evolução/Git.

## Gate de entrega

Não exportar oficialmente alterações de produto com divergência não aprovada ou validação visual pendente. A execução é obrigatória pelo fluxo de AGENTS.md; a validação de consistência existente verifica também os hashes da referência. Exportações técnicas intermediárias do motor continuam possíveis, não significando aprovação. O gate não substitui revisão humana nem mecanismos de proteção de branches. Relatórios e imagens temporários devem ficar fora do projeto. React e Flutter deverão adotar adaptadores de captura equivalentes quando existirem; esta versão executa somente HTML.

## Qualidade visual e inspeção direta
A comparação automatizada detecta divergências em relação à referência; ela não decide, por si, se a composição é equilibrada ou apropriada. O agente deve inspecionar no navegador integrado, quando disponível, as telas e estados pertinentes em dimensões representativas, observando hierarquia, alinhamento, agrupamento, espaços vazios, legibilidade e enquadramento. Registrar dimensões e o que foi efetivamente observado.

A inspeção direta complementa, mas não substitui, o comando visual obrigatório, o relatório e a aprovação explícita vinculada ao relatório para promover referência. Se qualquer etapa estiver bloqueada, registre a pendência e mantenha o gate de entrega. Preserve componentes e identidade aprovados; não crie aprovação em nome do responsável.
## Execução eficiente

O diagnóstico identifica alterações nas telas e informa o motivo do escopo visual no relatório. Alterações em qualquer fonte compartilhada continuam exigindo todas as telas; o seletor não reduz essa cobertura. Use `--processos 2` (até 4) para dividir comparações em processos independentes, ou omita para manter a execução sequencial. A concorrência consome mais CPU e memória e deve ser medida no ambiente disponível. Nenhum erro de processo resulta em aprovação parcial.

Use `--resumo --relatorio /caminho/fora/do/projeto/relatorio.json` para reduzir a saída no terminal; o arquivo mantém todos os detalhes necessários à revisão e à aprovação. As mesmas larguras, estados, menus, posições de rolagem, texto e pixels são verificados; o resumo não é homologação visual. Não há cache de capturas nem redução de escopo para fontes compartilhadas.
