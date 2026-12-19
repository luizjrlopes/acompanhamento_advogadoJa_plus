# AJ-06 — Home, mapa e busca sincronizados

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/cliente/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/cliente/localizacao/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/index.ts`
- `aplicacoes/nextjs/frontend/src/app/hooks/useRemoteData.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/index.js`
- `aplicacoes/nextjs/backend/src/model/comercial/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Uma fonte de resultados para mapa e lista; filtrar áreas OU e raio/tipo E, distância Haversine, 10km inicial e opções 5/10/20; online sem limite de raio presencial conforme modalidade e decisão.
2. Consulta geoespacial indexada Mongo, paginação estável de 20, DTO público whitelist; Mock mesma regra.
3. Atualizar ao entrar/retornar e disponibilidade leve 30s visível, cancelar ao sair e não ampliar filtro automaticamente.
4. GPS apenas retorno/abertura, idade mínima 5min, precisão/timeout/deslocamento conforme Q028; não monitorar continuamente.
5. Usar adapter cartográfico; não contratar tiles ou inventar mapa real; preservar referência visual.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| GET | /v1/professionals | radius,areas,type,online | Professional[] | Cliente |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: client_home, map_empty. Estados e caminhos em `referencias/AJ-06.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-06.json` contém os registros integrais das decisões Q024, Q025, Q026, Q027, Q028, Q029, Q030, Q059, Q060 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-06-T01: Distâncias e filtros combinados, mapa/lista mesmos IDs, offline visível mas sem solicitação nova, vazio sugere sem consultar, aba oculta pausa, coordenadas privadas não vazam.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-06.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-03. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-06.json`.
