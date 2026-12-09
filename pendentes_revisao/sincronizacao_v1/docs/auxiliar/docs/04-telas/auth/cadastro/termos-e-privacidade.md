# Termos e privacidade — V1

**ID:** `consents` · **Rota de referência:** `/cadastro/termos-privacidade` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Dois aceites separados com versão, data/hora e conta; sem marketing.

- **DEC-CAD-009**: Termos e Política de Privacidade obrigatórios; exibir cada documento em modal e registrar aceites separadamente. Botão de aceite disponível sem exigir rolagem; marcar checkbox ao aceitar. Registrar versão, data/hora e conta para cada documento. Sem marketing, notícias ou ofertas na V1.
- **DEC-CAD-010**: Dispensar uma definição funcional adicional para autoria/publicação de documentos legais: o responsável pelo produto escreverá e alterará os textos. A aplicação exibe os documentos e registra os aceites conforme DEC-CAD-009.

## Campos da prévia

| Campo | Tipo | Obrigatório na prévia |
|---|---|---|
| Termos de Uso aceitos | checkbox | Sim |
| Política de Privacidade aceita | checkbox | Sim |

## Estados e transições

- Inicial
- Advogado · Criar conta · estado 0

- Abrir documento — Modal; aceite explícito → `registration_legal_document`.
- Revisar — Ambos aceitos → `registration_review`.

## Critérios de aceite

- Impedir conclusão sem ambos os aceites; verificar versões e registros separados.
- Confirmar disponibilidade dos textos oficiais antes da publicação.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
