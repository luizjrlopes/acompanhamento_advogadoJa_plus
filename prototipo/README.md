# AdvogadoJá Plus — Projeto 16

Visualizador modular das telas do aplicativo, da abertura às funcionalidades pós-Home de Cliente, Advogado, Escritório, Estudante e IA Jurídica. Uma tela por vez, catálogo por área, roteiros opcionais, formatos selecionáveis e inspeção técnica. O aplicativo é renderizado pelo contrato canônico, isolado da interface do visualizador.

## Execução

- **Offline:** abra `dist/Visualizador_Autocontido.html` no navegador.
- **Desenvolvimento:** abra `index.html` com o Live Server ou execute `python -m http.server 8000` na raiz e abra `http://localhost:8000`.
- **Validar:** `python testes/validar.py`.
- **Gerar contrato completo:** `python docs/gerar_contrato.py`.
- **Validar contrato gerado e equivalência:** `python docs/gerar_contrato.py --check --schema` (instale a dependência de desenvolvimento com `python -m pip install jsonschema`).
- **Gerar HTML:** `python exportar.py`.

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
