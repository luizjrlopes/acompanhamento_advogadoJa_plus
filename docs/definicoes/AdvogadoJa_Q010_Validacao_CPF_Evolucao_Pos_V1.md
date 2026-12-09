# AdvogadoJá Plus — Q010: validação de CPF e evolução pós-V1

**Referência:** C01-P05 · Q010 · jornadas A01, C01 e C09.
**Status:** Q010 aprovada conforme DEC-CAD-003; alternativas técnicas e evolução futura permanecem propostas. Não representa implementação ou homologação.

## 1. Primeira versão (V1)

- CPF obrigatório e único por identidade, independentemente dos perfis Cliente e Advogado (Q007).
- Normalizar para 11 dígitos, validar dígitos verificadores e rejeitar sequências repetidas, nas duas arquiteturas; validação de interface é complementar. Usar biblioteca gratuita, por exemplo `cpf-cnpj-validator`, após conferir manutenção e licença.
- Garantir unicidade nas duas arquiteturas: índice único no MongoDB e estratégia transacional autorizada a definir no Firestore; tratar conflitos de concorrência e impedir duplicação de identidades.
- Preservar confirmação de e-mail e validação da OAB como controles independentes. Não tratar nenhum deles como prova de titularidade do CPF.
- Aplicar limitação de tentativas, autorização no backend, proteção dos dados e mensagens de cadastro/recuperação que não exponham contas de terceiros. Em duplicidade, orientar login ou recuperação segura; nunca vincular perfis automaticamente apenas pelo CPF informado.
- Registrar o nível de verificação da identidade: CPF com formato/dígitos válidos não significa identidade comprovada. Não exibir selo de titularidade verificada com base nessa validação.
- Prever atendimento seguro para contestação de uso indevido de CPF; não transferir conta ou dados sem comprovação adequada.
- Sem contratação de consulta externa na V1 como regra proposta, desde que a avaliação jurídica e de risco pré-lançamento não identifique exigência específica ou operação que demande comprovação mais forte. Nesses casos, restringir a operação ou implementar o controle antes de liberá-la.

## 2. Evolução planejada após a V1

**Status:** backlog de segurança pós-V1, sem contratação automática.

- Avaliar consulta cadastral oficial (CPF, nome, nascimento) e, quando justificada, comprovação de titularidade com serviço de identidade, como Serpro Datavalid.
- Priorizar operações de maior risco e perfil profissional, conforme avaliação; reutilizar a verificação vigente da identidade entre perfis, sem duplicar consultas desnecessariamente.
- Antes de contratar, definir finalidade, base legal, minimização, retenção, alternativas para pessoas sem biometria disponível, custos e critérios de aprovação. Biometria é dado pessoal sensível.
- Preparar a arquitetura para distinguir validação matemática, correspondência cadastral e titularidade, sem implementar integração paga ou armazenar biometria na V1 por antecipação.
- Reavaliar antes da V1 se obrigação legal específica ou risco inaceitável for identificado. A evolução não é autorização para adiar controle obrigatório.

## 3. Referências externas

- LGPD, arts. 5º, 6º, 11 e 46: https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- Serpro Datavalid: https://apicenter.estaleiro.serpro.gov.br/documentacao/datavalid/

A LGPD exige medidas de segurança adequadas ao risco; não estabelece, de forma geral, contratação de API paga de CPF. Não foi realizada auditoria jurídica específica das operações da plataforma nem cotação comercial.
