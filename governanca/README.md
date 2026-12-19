# Governança técnica preservada — AdvogadoJá Plus

## V2 · fonte central

Consulte [MIGRACAO_V2.md](../MIGRACAO_V2.md). Use os caminhos de `data/index.json` para localizar as fontes. Na raiz, execute `python -B data/gerar_compatibilidade.py` e confira com `python -B data/validar.py`. As referências anteriores aos JSONs locais e capturas persistidas são históricas. Preserve aplicações e manifesto legado.

## Responsabilidade vigente
Preservar scripts, manifesto e histórico como diagnóstico legado. Sem fluxo administrativo obrigatório, instalação de hooks, gravação automática ou declaração de hashes conciliados. Não excluir ferramentas sem autorização.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Frontend Next.js e Backend Node.js com MongoDB real; Mock auxiliar consome APIs normais do Backend, sem persistência paralela do domínio ou rotas exclusivas de reset; Flutter suspenso. Acompanhar em `../central_execucao/JORNADAS.json`.

A conferência da cópia offline usa o validador de `controle/gerar_offline.py` para comparar o inventário e os textos recuperados com as fontes, inclusive as jornadas indicadas pelo índice.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# Governança do Projeto 16

## Comandos (executar na raiz)

- `python governanca/instalar.py` — instalação do patch, regeneração offline e verificação inicial. Não sobrescreve telas nem motores.
- `python governanca/sincronizar.py` — diagnóstico sem gravação: adições, exclusões, estados, componentes, arquivos alterados e necessidade de recaptura.
- `python governanca/sincronizar.py --aplicar --regerar-previas` — regeneração das prévias independentes e conciliação mecânica das projeções. Requer Playwright e Chromium (instalação de desenvolvimento: `python -m pip install playwright` e `python -m playwright install chromium`). Se houver conflito semântico, corrija antes de repetir. Para mudanças que não afetam a referência visual, `--aplicar` basta.
- `python governanca/validar_consistencia.py --antes-de-registrar` — conferir estruturas, referências e derivados, permitindo mudanças ainda não registradas.
- `python governanca/registrar_alteracao.py /caminho/ficha.json` — registro central, com arquivos detectados automaticamente. Preencha a ficha de exemplo fora do projeto.
- `python governanca/validar_consistencia.py` — verificação final, incluindo alterações não registradas.
- `python governanca/instalar_hook.py` — opcional, em repositório Git cuja raiz seja o Projeto 16; instala um pre-commit que bloqueia inconsistências. Não sobrescreve hook existente.

A geração visual usa o motor de referência **somente durante a construção**. Em execução, o Controle mantém HTMLs, CSS, dados e motores próprios. Depois de editar uma fonte do protótipo, execute a sincronização para materializar as prévias atualizadas. Para usar uma instalação existente de Chrome ou Chromium nas capturas, indique o caminho completo do executável em `AJ_REVIEW_CHROMIUM`.

O script atualiza as estruturas mecânicas. Revise separadamente aprovações de design, semântica do documento, destinos de negócio, textos normativos, variantes, classificação e decisões. Registre as pendências. React e Flutter são implementações futuras.

O manifesto técnico guarda os hashes da versão registrada e da referência usada para gerar as prévias, sem duplicar arquivos históricos. A linha do tempo é `controle/06_Central_de_Evolucao/data.json`. A revisão visual inicial é uma adoção do catálogo vigente, não uma nova homologação visual. O registro de implantação inicial não representa o histórico anterior retroativamente.

## Documentos
- `docs/GOVERNANCA_DO_PROJETO.md`
- `docs/RESPONSABILIDADES_DOS_AMBIENTES.md`
- `docs/CONTRATO_DE_SINCRONIZACAO.md`
- `docs/CICLO_DE_ALTERACAO.md`
- `docs/POLITICA_DE_VERSIONAMENTO.md`
- `docs/CRITERIOS_DE_CONSISTENCIA.md`

O ZIP é incremental. A cópia offline grande não integra o patch: ela é reconstruída localmente por `instalar.py`. Use Git/backup antes de aplicar, sobretudo se houver mudanças posteriores à base do patch.

As capturas de revisão usam o início da faixa ampla declarado na estrutura de cada estado. Boas-vindas muda para duas colunas a partir de 768 px.
