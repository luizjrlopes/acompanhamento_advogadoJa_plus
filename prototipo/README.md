# Protótipo — AdvogadoJá Plus

## Responsabilidade vigente
Editar fontes modulares HTML/JSON/JS, preservar oito blocos, IDs, componentes e motores independentes. Executar python testes/validar.py e python exportar.py quando aplicável; não editar só dist/Visualizador_Autocontido.html. Atualizar index.html se HTML publicado mudar. Validar navegação, estados e responsividade; propagar alterações a todas as jornadas consumidoras.

## Fase atual
Consultar [AGENTS.md](AGENTS.md) e [regras gerais](../AGENTS.md). Trabalho por tela ou jornada; homologação com Protótipo e Frontend + Mock. Backend opcional e integração real futura; Flutter suspenso. Acompanhar em `../central_execucao/JORNADAS.json`.

## Referência anterior — histórica, não normativa
Os comandos e detalhes abaixo são preservados para consulta; instruções de integração real, sequência, governança e estados anteriores não autorizam execução nesta fase.
O texto abaixo é preservado para consulta. Afirmações sobre governança obrigatória, aprovação na Central de Padrões Visuais e status de implementação são históricas, não substituem a responsabilidade vigente.

# AdvogadoJá Plus — Projeto 16

Visualizador modular das telas do aplicativo, da abertura às funcionalidades pós-Home de Cliente, Advogado, Escritório, Estudante e IA Jurídica. Uma tela por vez, catálogo por área, roteiros opcionais, formatos selecionáveis e inspeção técnica. O aplicativo é renderizado pelo contrato canônico, isolado da interface do visualizador.

## Execução

- **Offline:** abra `dist/Visualizador_Autocontido.html` no navegador.
- **Desenvolvimento:** abra `index.html` com o Live Server ou execute `python -m http.server 8000` na raiz e abra `http://localhost:8000`.
- **Validar:** `python testes/validar.py`.
- **Gerar contrato completo:** `python docs/gerar_contrato.py`.
- **Validar contrato gerado e equivalência:** `python docs/gerar_contrato.py --check --schema` (instale a dependência de desenvolvimento com `python -m pip install jsonschema`).
- **Gerar HTML:** `python exportar.py`.

## Configuração do motor de inspeção

`dados/interacoes.json` contém `roteiros_destaque`, `inspecao_decisoes` e `servicos_inspecao`, além das configurações locais das telas. Os critérios são avaliados em ordem: `telas` ou `prefixo_tela` selecionam uma regra; a última usa `padrao`. Nela, `categorias`, `ids` e `prefixos_id` selecionam decisões registradas. Os serviços descritos são metadados de inspeção e não executam chamadas. Atualize o JSON e execute `python testes/validar.py`; a atualização não aprova novas regras nem altera a aparência. Outros comportamentos específicos por tela ainda estão no motor e exigem migração cuidadosa.

## Organização

```text
AGENTS.md                   # regras de trabalho do agente
README.md                   # entrada da documentação
index.html                  # interface externa
componentes/                # layout base + componentes compartilhados
telas/                      # JSON único por tela, agrupado por área
dados/                      # contrato-base, catálogo, jornadas, decisões e inspeção
assets/                     # imagens/ícones e manifesto
motores/                    # motor_tela.js e motor_visualizador.js
estilos/                    # tela.css e visualizador.css
testes/                     # validação estrutural e evidências
docs/                       # especificações, schema e gerador do contrato
exportar.py                 # exportação autocontida
dist/                       # contrato completo e HTML gerados
```

Inventário atual: 130 páginas, 344 estados, 6 componentes, um layout base, 108 roteiros e 17 assets. As telas pré-Home e as Homes permanecem as do Projeto 16 recebido. As telas pós-Home usam as definições canônicas do Módulo 1 e, para destinos exclusivos, as definições do Estúdio de Jornadas v1.0.4. Os roteiros adicionais são referências de simulação.

## Uso do visualizador

A barra inferior disponibiliza catálogo de Telas, Jornada, Formato, Estados e Inspeção. Anterior/Próxima segue o catálogo ou o roteiro selecionado. Formato oferece larguras reais de 320, 360, 390, 540, 720, 1024 e 1280 px ou largura disponível; altura e escala de ajuste pertencem ao visualizador. Inspecionar abre a descrição de controles e Navegar simula transições locais. Seções expansíveis permanecem dentro da página.

## Fonte única

Edite JSONs em `telas/` ou `componentes/`; registre novas páginas no catálogo, incluindo seu grupo. O contrato gerado em `dist/contrato_aplicacao.json` contém o conjunto completo de layouts, componentes e páginas, com assets resolvidos em data URI. É uma saída de consulta e validação, não uma segunda fonte. O HTML autocontido também é gerado. A interface funciona sem operações reais de backend; a autorização de produção pertence às aplicações e aos serviços responsáveis.

## Documentação oficial

- [`docs/01_Contrato_Canonico.md`](docs/01_Contrato_Canonico.md)
- [`docs/02_Arquitetura_do_Projeto.md`](docs/02_Arquitetura_do_Projeto.md)
- [`docs/03_Padrao_Visual_e_Design_System.md`](docs/03_Padrao_Visual_e_Design_System.md)
- [`docs/04_Macro_Layout_e_Componentes.md`](docs/04_Macro_Layout_e_Componentes.md)
- [`docs/05_Motor_de_Telas.md`](docs/05_Motor_de_Telas.md)
- [`docs/06_Motor_do_Visualizador.md`](docs/06_Motor_do_Visualizador.md)
- [`docs/07_Padrao_de_Construcao_de_Telas.md`](docs/07_Padrao_de_Construcao_de_Telas.md)
- [`docs/08_Interacoes_Servicos_e_Navegacao.md`](docs/08_Interacoes_Servicos_e_Navegacao.md)
- [`docs/09_Responsividade.md`](docs/09_Responsividade.md)
- [`docs/10_Auditoria_e_Prevencao_de_Regressoes.md`](docs/10_Auditoria_e_Prevencao_de_Regressoes.md)
- [`docs/11_Decisoes_de_Arquitetura.md`](docs/11_Decisoes_de_Arquitetura.md)
- [`docs/12_Processo_de_Exportacao.md`](docs/12_Processo_de_Exportacao.md)
- [`docs/schemas/contrato.schema.json`](docs/schemas/contrato.schema.json)

Agentes devem começar por `AGENTS.md` e consultar somente os documentos pertinentes à tarefa.

## Sessão compartilhada e navegação funcional

Os menus e notificações internos funcionam na própria prévia. Use **Estados e cenários** para mudar perfil, OAB, disponibilidade, plano Estudante, vínculo e notificações. As condições são compartilhadas durante a sessão; o catálogo pode preparar um cenário explícito. **Restaurar tela** limpa apenas a apresentação local, enquanto **Reiniciar sessão simulada** reinicia as condições. Consulte `IMPLEMENTACAO_INTERACOES.md` para a descrição da implementação e os testes reproduzíveis.


## Instruções locais antigas — histórico não normativo

Trecho histórico abaixo; em conflito com o ciclo atual, prevalecem as regras acima e da raiz. Restrições técnicas e de segurança continuam aplicáveis.

# Instruções locais — Projeto 16

Este diretório contém exclusivamente o AdvogadoJá Plus. Edite fontes e documentos apenas aqui; não altere outros projetos nem o catálogo raiz salvo pedido explícito.

- Preserve os oito blocos do JSON canônico, identificadores existentes e os dois motores independentes.
- Não incorpore estruturas legadas, não duplique componentes compartilhados e não altere regras de negócio sem autorização.
- Os JSONs modulares são a fonte de verdade; ao alterar fontes, regenere `dist/Visualizador_Autocontido.html` com `python exportar.py`.
- Ao adicionar/remover HTML publicado, atualize `index.html` no mesmo conjunto de alterações.
- Use links relativos e não inclua segredos ou dados pessoais reais.
- Execute `python testes/validar.py` para a validação estrutural. Registre explicitamente verificações visuais não executadas.

## Governança interambientes
Aplicam-se também as instruções de `../AGENTS.md`. Mudanças de telas, estados, componentes, serviços simulados e jornadas devem seguir o ciclo de sincronização, validação e registro em `../governanca/README.md`. Não manter um histórico paralelo no Protótipo. Não atualizar somente o HTML exportado: as fontes modulares permanecem a autoridade visual vigente.
