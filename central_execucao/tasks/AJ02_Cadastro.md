# AJ-02 — Cadastro comum completo

**Estado inicial:** aberto; incremento parcial já entregue.

Leia `central_execucao/EXECUTAR.md` e as regras AGENTS aplicáveis. Especificação técnica proposta sobre a base 26fc3e68, não aprovação de novas regras.

## Arquivos de entrada (existentes)
- `aplicacoes/nextjs/frontend/src/app/cadastro/**`
- `aplicacoes/nextjs/frontend/src/app/store/RegistrationDraft.tsx`
- `aplicacoes/nextjs/frontend/src/app/utils/identityValidation.ts`
- `aplicacoes/nextjs/frontend/src/app/services/gateways.ts`
- `aplicacoes/nextjs/frontend/src/app/auth/usuarios/index.ts`
- `aplicacoes/nextjs/backend/src/controller/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/model/usuarios/index.js`
- `aplicacoes/nextjs/backend/src/utils/registration.js`
- `aplicacoes/nextjs/backend/src/utils/legal.js`
- `aplicacoes/mock/src/registration.cjs`
- `aplicacoes/mock/src/domain.cjs`
- `aplicacoes/mock/src/index.cjs`

Abra somente os arquivos relevantes dentro dos padrões `**`. Se necessário criar arquivo novo, use o padrão do manual; não criar segundo runtime.

## Implementação, na ordem
1. Preservar cadastro real, foto e aceites já implementados.
2. Validar servidor e UI pelos mesmos vetores: normalizar CPF/email/telefone, idade civil, endereço privado, senha mínima, campos opcionais. Índices únicos e migração preflight sem apagar duplicatas.
3. Adapter de CEP com entrada manual e falha recuperável; ViaCEP e biblioteca telefônica sujeitos a COMP e autorização de integração; não bloquear endereço estrangeiro.
4. Renderizar documentos oficiais configurados, aceites separados por versão, revisão por bloco e retorno direto; manter senha apenas memória.
5. Tratar retry pós-falha de envio distinguindo conta criada de conta não criada; foto privada com limites e validação segura.

## Contratos
Inventário anterior (não é prova de implementação nem schema atual; conferir handlers/gateways citados antes de editar):

| Método e caminho | Entrada inventariada | Saída inventariada | Autorização esperada |
|---|---|---|---|
| POST | /v1/register | data,password; foto bloqueada | {} | público |

Para identidade, prevalece o contrato atualizado em `contratos/IDENTIDADE_ATUAL.md` sobre as linhas antigas do CSV.

Toda mutação: validar entrada, autorização, titularidade, pré-condição e concorrência no servidor; documentar resposta e erros realmente retornados. Atualizar contratos do Backend e consumidores juntos; não duplicar regras de negócio no Mock.

## Referência visual e rastreabilidade
IDs: account_type, consents, identification, registration_complete, registration_review. Estados e caminhos em `referencias/AJ-02.json`. Consultar somente os IDs necessários em `prototipo/` e o mapeamento candidato existente; não converter HTML.

## Regras vinculadas
`referencias/AJ-02.json` contém os registros integrais das decisões Q007, Q008, Q009, Q010, Q011, Q012, Q013, Q014, Q015, Q016, Q017, Q018, Q019 (incluindo notas/provisoriedade), extraídos do questionário. Q094–096 são históricos quanto à topologia; aplicar DEC-V9-02/04/05/06/08/11. Conflitos: consultar a fonte normativa e registrar, não improvisar.

## Testes e aceite
- [ ] AJ-02-T01: CPF inválido, menor de 18, duplicatas concorrentes, telefone E.164, documento não aceito, foto inválida, erro de rede e edição retornam estados esperados.
- [ ] AJ-02-T02: conta não confirmada não acessa área privada.

Execute os gates específicos em `testes/GATES.md`; registre esperado/obtido, comando, resultado e artefato. Atualize `FILA.json`, `aplicacoes/docs/CHECKLIST_CONCLUSAO.md` e `evidencias/AJ-02.md`. Faça commit pequeno; não marcar concluído se faltar código.


**Decisões V9 vinculadas:** DEC-V9-03, DEC-V9-07, DEC-V9-15. Consultar a projeção atualizada em `data/central_execucao/referencias/AJ-02.json`.
