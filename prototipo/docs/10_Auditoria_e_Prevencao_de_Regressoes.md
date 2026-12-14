# AdvogadoJá Plus — Auditoria e prevenção de regressões

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Escopo

Auditoria global com correções pontuais: todas as telas, estados, componentes e resoluções existentes devem ser considerados. Imagens de exemplo não delimitam o universo de revisão. Não redesenhar o aplicativo para corrigir inconsistências.

## 2. Procedimento

1. Inventariar catálogo, estruturas, estados, componentes e dependências.
2. Registrar referência anterior: viewport, escala 100%, estado, roteiro/dados fictícios, capturas e medições relevantes.
3. Identificar a camada responsável: JSON, macro layout, componente, estilos, motor de telas, motor do visualizador ou assets.
4. Reproduzir a ocorrência e corrigir na origem. Alterações comuns exigem verificar todos os consumidores.
5. Comparar antes/depois, repetir interações, validar referências e testar as larguras de `09_Responsividade.md`.
6. Regenerar artefatos, comparar execução modular e autocontida e registrar evidências.

## 3. Matriz de teste

Utilizar uma linha por página/estado/viewport efetivamente verificado. Os 24 arquivos e 35 estados do inventário v1.1 dão 245 combinações com as sete larguras fixas; incluir largura disponível, estados de interação e alturas pertinentes. Não registrar aprovação automática de uma combinação não executada.

| Página | Estado | Largura/altura | Regiões | Espaçamento | Overflow/rolagem | Interações | Evidência | Resultado |
|---|---|---|---|---|---|---|---|---|
| ID | ID | px | conferir | conferir | conferir | conferir | captura/log | a preencher durante a execução |

## 4. Checklist de aceite

- Todos os oito blocos presentes; classificação, árvore, referências, estados, IDs, catálogo e assets válidos.
- Regiões e componentes comuns consistentes; design vigente preservado.
- Formulários, botões, rótulos, imagens e seções expansíveis acessíveis, alinhados e funcionais.
- Menu, header, título, overlays, foco e estados correspondem à definição aplicável.
- Largura real e scroll corretos; escala de prévia não mascara falhas.
- Modais, catálogo, seleção de formato/estado e navegação continuam funcionais.
- Sem duplicação de telas ou componentes; sem dependências externas na distribuição autocontida.
- Sem alterações não autorizadas de negócio, serviços ou permissões.

## 5. Comandos

```sh
python testes/validar.py
python docs/gerar_contrato.py
python docs/gerar_contrato.py --check --schema
python exportar.py
```

Use `node --check` nos motores quando modificados. Abra a versão modular por HTTP e a versão offline, confira o console, renderização e interações. Registre os testes executados em `testes/VALIDACAO.md`; diferencie validação estrutural, funcional, visual e de autorização de produção. Uma execução sem erro de JavaScript não constitui homologação visual.

## Revisão da composição por agentes
Inspecione a tela renderizada antes e depois da alteração, usando o navegador integrado quando disponível e os mesmos estado, dados, largura, altura e escala na comparação. Observe a tela inteira e, quando houver rolagem, as demais áreas: avalie hierarquia, alinhamento, proximidade da ação ao conteúdo, distribuição do espaço, legibilidade e enquadramento. Examine formatos pequenos e grandes pertinentes, alturas reduzidas e estados afetados.

Registre dimensões, estado, observações, verificações efetivamente feitas e pendências. A inspeção direta avalia a composição observada; não substitui a comparação visual automatizada nem a aprovação da referência. Uma comparação sem diferença também não comprova boa composição. Respeite o fluxo e os bloqueios da Central de Padrões Visuais.