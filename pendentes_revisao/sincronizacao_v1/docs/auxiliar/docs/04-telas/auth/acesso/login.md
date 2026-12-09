# Login — V1

**ID:** `login` · **Rota de referência:** `/entrar` · **Situação:** Regras conciliadas · visual preservado / revisão de implementação pendente.

## Definição vigente

Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail. Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase. Link de confirmação de e-mail válido por 24 horas no Node. Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa. Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login. A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão.

- **DEC-AUTH-001**: Intervalo mínimo de 60 segundos entre reenvios de confirmação de e-mail. Apresentar a espera antes de disponibilizar novo reenvio. Preservar as demais regras de confirmação existentes.
- **DEC-AUTH-002**: Limite de 5 envios por hora por conta no Node.js, respeitando os limites nativos no Firebase. Controle por conta no Node. Preservar cotas e mecanismos nativos do Firebase.
- **DEC-AUTH-003**: Link de confirmação de e-mail válido por 24 horas no Node. Separar confirmação de e-mail da recuperação de senha. Não liberar acesso protegido sem confirmação válida.
- **DEC-AUTH-004**: Informar envio aceito, orientar caixa de entrada e spam e tratar erro com nova tentativa. Não afirmar entrega efetiva do e-mail apenas pela aceitação da solicitação. Nova tentativa respeita intervalo e limite.
- **DEC-AUTH-005**: Link vencido/inválido: retornar ao Login e reenviar após credenciais válidas. E-mail já confirmado: orientar Login. Não liberar acesso a partir de link inválido. Reenvio condicionado a credenciais válidas e limites aplicáveis.
- **DEC-NAV-002**: A Home inicial após o Login corresponde ao primeiro perfil cadastrado. Adicionar perfis, módulos ou mudar de área não altera a Home padrão. Cliente inicial → Home Cliente; Advogado inicial → Home Advogado. A área corrente é independente do perfil inicial.

## Critérios de aceite

- Verificar intervalo de 60 segundos e que a nova tentativa respeita os demais limites.
- Verificar o bloqueio da sexta tentativa no período e respeito às cotas do provedor.
- Conferir o tratamento de links válidos e expirados.
- Simular sucesso, falha e nova tentativa.
- Conferir os três cenários de link.
- Ambos os perfis: simular login com cada perfil inicial e verificar a Home correspondente.

**Limite:** contrato declarativo; validações, persistência, serviços e autorização dependem de implementação. Questões restantes não aprovadas.
