# AJ-05 — Onboarding Cliente

**Estado inicial:** aberto; reaproveitar código presente.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/cliente/localizacao/main.tsx`
- `aplicacoes/nextjs/frontend/src/app/store/Provider.tsx`
- `aplicacoes/nextjs/frontend/src/app/auth/comercial/extended.ts`
- `aplicacoes/nextjs/backend/src/controller/comercial/extended.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Persistir etapas concluídas, referência de busca independente do endereço residencial.
2. GPS autorizado ou endereço completo geocodificado; nunca centro de município. Confirmar antes de gravar coordenadas; erro mantém referência.
3. Canal opcional múltiplo sem seleção automática; retomar primeira etapa incompleta; liberar Home conforme resposta do servidor.
4. Adapter geocodificação sem fornecedor pago não aprovado; Mock retorna coordenadas fictícias determinísticas.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| PATCH | /v1/location | lat,lon | {} | sessão |

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: client_contact_preferences, client_location_confirm, client_location_manual, client_location_unavailable, client_onboarding_complete, client_onboarding_location. Estados e caminhos em `referencias/AJ-05.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-05.json` contém os registros integrais das decisões Q020, Q021, Q022, Q023, Q028 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-05-T01: Permissão negada, endereço manual, alteração da referência, erro de geocodificação e retomada.
- [ ] AJ-05-T02: sem referência válida não conclui.
- [ ] AJ-05-T03: canais vazios aceitos no onboarding.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-05.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-07, DEC-V9-15. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-05.json`.
