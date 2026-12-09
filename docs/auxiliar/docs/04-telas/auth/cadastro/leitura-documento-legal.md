# Documento legal — V1

**ID:** `registration_legal_document` · **Rota de referência:** `/cadastro/documento-legal` · **Situação:** Regras aprovadas · prévia revisada · implementação pendente.

## Definição vigente

Modal independente para cada documento; botão disponível sem exigir rolagem.

- **DEC-CAD-009**: Termos e Política de Privacidade obrigatórios; exibir cada documento em modal e registrar aceites separadamente. Botão de aceite disponível sem exigir rolagem; marcar checkbox ao aceitar. Registrar versão, data/hora e conta para cada documento. Sem marketing, notícias ou ofertas na V1.
- **DEC-CAD-010**: Dispensar uma definição funcional adicional para autoria/publicação de documentos legais: o responsável pelo produto escreverá e alterará os textos. A aplicação exibe os documentos e registra os aceites conforme DEC-CAD-009.

## Estados e transições

- Cliente · Política de privacidade · estado 0

- Aceitar — Registrar documento específico e retornar → `consents`.

## Critérios de aceite

- Impedir conclusão sem ambos os aceites; verificar versões e registros separados.
- Confirmar disponibilidade dos textos oficiais antes da publicação.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
