# Cadastro concluído — V1

**ID:** `registration_complete` · **Rota de referência:** `/cadastro/concluido` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Link de confirmação de e-mail válido por 24 horas no Node. Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login.

- **DEC-AUTH-003**: Link de confirmação de e-mail válido por 24 horas no Node. Separar confirmação de e-mail da recuperação de senha. Não liberar acesso protegido sem confirmação válida.
- **DEC-AUTH-005**: Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login. Não liberar acesso a partir de link inválido. Reenvio condicionado a credenciais válidas e limites aplicáveis.

## Critérios de aceite

- Conferir o tratamento de links válidos e expirados.
- Conferir os três cenários de link.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
