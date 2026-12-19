# Roteiros de homologação — derivado dos contratos canônicos

> Gerado de `data/dados/jornadas.json` e `aplicacoes/docs/AJ01_TELAS_ESTADOS.csv` por `node aplicacoes/docs/gerar_homologacao.cjs`. URLs AJ01 são candidatas; não equivalem a cobertura implementada. Resultados observados estão em branco porque testes foram suspensos pelo usuário.

Aplicação: https://advogadoja-plus-frontend.netlify.app · Mock administrativo: https://advogadoja-mock-homologacao.onrender.com/painel

A senha das contas é definida exclusivamente em `HOMOLOGATION_TEST_PASSWORD` fora do repositório. Os logins usam `aj-hom-<slug>@example.test`. Use sessões separadas para Cliente, Advogado e operador. O seed nunca cria uma conta para o cenário de cadastro inexistente.

Restauração: `npm run seed:reset:jornada -- --jornada=<ID> --confirm=<HOMOLOGATION_DB_NAME>`. A restauração só reverte registros próprios do seed; operações criadas pela aplicação exigem conciliação individual e não são apagadas automaticamente.

## J01 · Inicialização e cadastro · Cadastro Cliente

ID do caminho: `principal-cad` · Situação na fonte: proposed.

Pré-condição: Sem sessão; cadastro pendente

Conta: entrada de cadastro inexistente. Janela: janela anônima.

Resultado esperado: Cadastro concluído; confirmação de e-mail conforme cenário

MongoDB: User novo; confirmação por e-mail simulado; nenhum aceite legal de onboarding.

Mock: E-mail de confirmação pelo adaptador simulado; ação administrativa real apenas quando prevista.

Descrição oficial: Permissão concedida e município identificado A confirmação externa de e-mail é representada por uma ponte simulada ao avançar de Cadastro concluído para o Login (C01-D10), sem envio real. | Cenário independente; origem C01/principal.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| principal-01 | Splash | splash:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/) | candidata AJ01 | não executado |
| principal-02 | Boas-vindas | welcome:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/boas-vindas) | candidata AJ01 | não executado |
| principal-03 | Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| principal-04 | Criar conta | account_type:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/tipo-conta) | candidata AJ01 | não executado |
| principal-05 | Dados pessoais | identification:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/dados-pessoais/identificacao) | candidata AJ01 | não executado |
| principal-07 | Revisão do cadastro | registration_review:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/revisao) | candidata AJ01 | não executado |
| principal-08 | Cadastro concluído — confirmação de e-mail (ponte simulada) | registration_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/concluido) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J01 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J01 · Inicialização e cadastro · Reenvio de confirmação · sucesso

ID do caminho: `reenvio-confirmacao-sucesso` · Situação na fonte: proposed.

Pré-condição: Sem sessão; cadastro pendente

Conta: entrada de cadastro inexistente. Janela: janela anônima.

Resultado esperado: Cadastro concluído; confirmação de e-mail conforme cenário

MongoDB: User novo; confirmação por e-mail simulado; nenhum aceite legal de onboarding.

Mock: E-mail de confirmação pelo adaptador simulado; ação administrativa real apenas quando prevista.

Descrição oficial: Simulação sintética do reenvio de confirmação conforme C01-D13. Não envia e-mail real. O estado de espera dura 60 segundos pelo operador existente; o contador numérico dinâmico não é suportado pelo motor. | Cenário independente; origem C01/reenvio-confirmacao-sucesso.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| reenvio-confirmacao-sucesso-01 | Login · credenciais válidas e e-mail pendente | login:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| reenvio-confirmacao-sucesso-02 | Resultado do reenvio · aguardar intervalo | login:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| reenvio-confirmacao-sucesso-03 | Intervalo concluído · novo reenvio disponível | login:3 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J01 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J01 · Inicialização e cadastro · Reenvio de confirmação · falha

ID do caminho: `reenvio-confirmacao-falha` · Situação na fonte: proposed.

Pré-condição: Sem sessão; cadastro pendente

Conta: entrada de cadastro inexistente. Janela: janela anônima.

Resultado esperado: Cadastro concluído; confirmação de e-mail conforme cenário

MongoDB: User novo; confirmação por e-mail simulado; nenhum aceite legal de onboarding.

Mock: E-mail de confirmação pelo adaptador simulado; ação administrativa real apenas quando prevista.

Descrição oficial: Simulação sintética do reenvio de confirmação conforme C01-D13. Não envia e-mail real. O estado de espera dura 60 segundos pelo operador existente; o contador numérico dinâmico não é suportado pelo motor. | Cenário independente; origem C01/reenvio-confirmacao-falha.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| reenvio-confirmacao-falha-01 | Login · credenciais válidas e e-mail pendente | login:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| reenvio-confirmacao-falha-02 | Resultado do reenvio · aguardar intervalo | login:4 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| reenvio-confirmacao-falha-03 | Intervalo concluído · novo reenvio disponível | login:3 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J01 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J01 · Inicialização e cadastro · Cadastro Advogado

ID do caminho: `A01.01-cad` · Situação na fonte: referência.

Pré-condição: Sem sessão; cadastro pendente

Conta: entrada de cadastro inexistente. Janela: janela anônima.

Resultado esperado: Cadastro concluído; confirmação de e-mail conforme cenário

MongoDB: User novo; confirmação por e-mail simulado; nenhum aceite legal de onboarding.

Mock: E-mail de confirmação pelo adaptador simulado; ação administrativa real apenas quando prevista.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A01/A01.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A01.01.01 | Abertura | splash:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/app) | canônica | não executado |
| A01.01.02 | Boas-vindas | welcome:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/boas-vindas) | canônica | não executado |
| A01.01.03 | Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | canônica | não executado |
| A01.01.04 | Criar conta (ponte de sessão) | account_type:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/tipo-conta) | canônica | não executado |
| A01.01.05 | Dados pessoais | identification:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/dados-pessoais/identificacao) | canônica | não executado |
| A01.01.07 | Revisão do cadastro | registration_review:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/revisao) | canônica | não executado |
| A01.01.08 | Cadastro concluído | registration_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/concluido) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J01 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J02 · Recuperação e redefinição de senha · Subjornada — recuperação de senha

ID do caminho: `recuperacao-senha` · Situação na fonte: proposed.

Pré-condição: Conta existente, sem sessão

Conta: cliente-inicial. Janela: janela normal.

Resultado esperado: Retorno ao Login após redefinição

MongoDB: User.passwordHash atualizado; sessões anteriores revogadas.

Mock: E-mail de recuperação pelo adaptador simulado.

Descrição oficial: Conta fictícia já cadastrada, sem sessão; termina no Login sem autenticação. O avanço da solicitação para a redefinição representa abertura simulada do link; nenhum e-mail real ou validação de código é executado. Cenário complementar, não altera a entrada/saída do caminho principal. | Cenário independente; origem C01/recuperacao-senha.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| recuperacao-senha-01 | Login — Esqueci minha senha | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| recuperacao-senha-02 | Recuperação — solicitar e simular abertura do link | password_recovery:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/esqueceu-senha) | candidata AJ01 | não executado |
| recuperacao-senha-03 | Redefinição de senha | password_reset:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/redefinir-senha) | candidata AJ01 | não executado |
| recuperacao-senha-04 | Retorno ao Login — recuperação concluída | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J02 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J02 · Recuperação e redefinição de senha · Recuperação → redefinição → login

ID do caminho: `C03.01` · Situação na fonte: referência.

Pré-condição: Conta existente, sem sessão

Conta: cliente-inicial. Janela: janela normal.

Resultado esperado: Retorno ao Login após redefinição

MongoDB: User.passwordHash atualizado; sessões anteriores revogadas.

Mock: E-mail de recuperação pelo adaptador simulado.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C03/C03.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C03.01.01 | Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | canônica | não executado |
| C03.01.02 | Recuperação de senha | password_recovery:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/esqueceu-senha) | canônica | não executado |
| C03.01.03 | Redefinição de senha (ponte de sessão) | password_reset:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/redefinir-senha) | canônica | não executado |
| C03.01.04 | Login (ponte de sessão) | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J02 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J03 · Onboarding até Home · Cadastro + localização automática

ID do caminho: `principal-onb` · Situação na fonte: proposed.

Pré-condição: Cadastro confirmado; onboarding pendente

Conta: cliente-pendente. Janela: janela normal.

Resultado esperado: Primeira Home Cliente

MongoDB: UserConsent Cliente e User.clientOnboarding.completedAt após aceite separado.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Permissão concedida e município identificado A confirmação externa de e-mail é representada por uma ponte simulada ao avançar de Cadastro concluído para o Login (C01-D10), sem envio real. | Cenário independente; origem C01/principal.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| principal-09 | Retorno ao Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| principal-10 | Localização | client_onboarding_location:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| principal-11 | Confirme sua localização | client_location_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| principal-12 | Preferências de contato (opcional) | client_contact_preferences:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| principal-onb-aceites | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| principal-13 | Onboarding concluído | client_onboarding_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| principal-14 | Home Cliente | client_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J03 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J03 · Onboarding até Home · Localização manual

ID do caminho: `manual-onb` · Situação na fonte: proposed.

Pré-condição: Cadastro confirmado; onboarding pendente

Conta: cliente-pendente. Janela: janela normal.

Resultado esperado: Primeira Home Cliente

MongoDB: UserConsent Cliente e User.clientOnboarding.completedAt após aceite separado.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: UF e município escolhidos A confirmação externa de e-mail é representada por uma ponte simulada ao avançar de Cadastro concluído para o Login (C01-D10), sem envio real. | Cenário independente; origem C01/manual.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| manual-09 | Retorno ao Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| manual-10 | Localização | client_onboarding_location:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| manual-11 | Informe sua localização | client_location_manual:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| manual-12 | Confirme sua localização | client_location_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| manual-13 | Preferências de contato (opcional) | client_contact_preferences:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| manual-onb-aceites | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| manual-14 | Onboarding concluído | client_onboarding_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| manual-15 | Home Cliente | client_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J03 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J03 · Onboarding até Home · Permissão negada / caminho manual

ID do caminho: `negada-onb` · Situação na fonte: proposed.

Pré-condição: Cadastro confirmado; onboarding pendente

Conta: cliente-pendente. Janela: janela normal.

Resultado esperado: Primeira Home Cliente

MongoDB: UserConsent Cliente e User.clientOnboarding.completedAt após aceite separado.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Alternativa manual após falha A confirmação externa de e-mail é representada por uma ponte simulada ao avançar de Cadastro concluído para o Login (C01-D10), sem envio real. | Cenário independente; origem C01/negada.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| negada-09 | Retorno ao Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| negada-10 | Localização | client_onboarding_location:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| negada-11 | Localização indisponível | client_location_unavailable:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| negada-12 | Informe sua localização | client_location_manual:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| negada-13 | Confirme sua localização | client_location_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| negada-14 | Preferências de contato (opcional) | client_contact_preferences:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| negada-onb-aceites | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| negada-15 | Onboarding concluído | client_onboarding_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| negada-16 | Home Cliente | client_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J03 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J03 · Onboarding até Home · Alterar cidade detectada

ID do caminho: `alterar-onb` · Situação na fonte: proposed.

Pré-condição: Cadastro confirmado; onboarding pendente

Conta: cliente-pendente. Janela: janela normal.

Resultado esperado: Primeira Home Cliente

MongoDB: UserConsent Cliente e User.clientOnboarding.completedAt após aceite separado.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Corrigir município antes de confirmar A confirmação externa de e-mail é representada por uma ponte simulada ao avançar de Cadastro concluído para o Login (C01-D10), sem envio real. | Cenário independente; origem C01/alterar.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| alterar-09 | Retorno ao Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | candidata AJ01 | não executado |
| alterar-10 | Localização | client_onboarding_location:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| alterar-11 | Confirme sua localização | client_location_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| alterar-12 | Informe sua localização | client_location_manual:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| alterar-13 | Confirme sua localização | client_location_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| alterar-14 | Preferências de contato (opcional) | client_contact_preferences:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| alterar-onb-aceites | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| alterar-15 | Onboarding concluído | client_onboarding_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/localizacao) | candidata AJ01 | não executado |
| alterar-16 | Home Cliente | client_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J03 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J03 · Onboarding até Home · Termos de uso

ID do caminho: `C01.04` · Situação na fonte: referência.

Pré-condição: Cadastro confirmado; onboarding pendente

Conta: cliente-pendente. Janela: janela normal.

Resultado esperado: Primeira Home Cliente

MongoDB: UserConsent Cliente e User.clientOnboarding.completedAt após aceite separado.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Minuta do perfil cliente durante o onboarding autenticado. O aceite de cada documento é independente.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C01.04.01 | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| C01.04.02 | Leitura de documentos legais | registration_legal_document:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/documento-legal) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J03 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J03 · Onboarding até Home · Política de privacidade

ID do caminho: `C01.05` · Situação na fonte: referência.

Pré-condição: Cadastro confirmado; onboarding pendente

Conta: cliente-pendente. Janela: janela normal.

Resultado esperado: Primeira Home Cliente

MongoDB: UserConsent Cliente e User.clientOnboarding.completedAt após aceite separado.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Minuta do perfil cliente durante o onboarding autenticado. O aceite de cada documento é independente.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C01.05.01 | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| C01.05.02 | Leitura de documentos legais | registration_legal_document:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/documento-legal) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J03 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Login com conta existente → Home

ID do caminho: `C02.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C02/C02.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C02.01.01 | Abertura | splash:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/app) | canônica | não executado |
| C02.01.02 | Boas-vindas | welcome:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/boas-vindas) | canônica | não executado |
| C02.01.03 | Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | canônica | não executado |
| C02.01.04 | Home Cliente (ponte de sessão) | client_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/home) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Buscar profissional

ID do caminho: `C04.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C04/C04.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C04.01.01 | Home Cliente | client_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/home) | canônica | não executado |
| C04.01.02 | Perfil público do profissional | professional_profile:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/profissionais/perfil) | canônica | não executado |
| C04.01.03 | Confirme sua solicitação | contact_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/inicio/confirme-sua-solicitacao) | canônica | não executado |
| C04.01.04 | Detalhe da solicitação | client_request_detail:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Nenhum resultado

ID do caminho: `C04.02` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C04/C04.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C04.02.01 | Nenhum profissional encontrado | map_empty:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/inicio/nenhum-profissional-encontrado) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Lista e detalhe

ID do caminho: `C05.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C05/C05.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C05.01.01 | Minhas solicitações | client_requests:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes) | canônica | não executado |
| C05.01.02 | Detalhe da solicitação | client_request_detail:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Lista vazia

ID do caminho: `C05.02` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C05/C05.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C05.02.01 | Minhas solicitações | client_requests:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Contato já aceito

ID do caminho: `C06.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C06/C06.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C06.01.01 | Home Cliente | client_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/home) | canônica | não executado |
| C06.01.02 | Perfil público do profissional | professional_profile:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/profissionais/perfil) | canônica | não executado |
| C06.01.03 | Aviso antes do WhatsApp | external_contact_notice:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contato/whatsapp) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · WhatsApp

ID do caminho: `C06.02` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C06/C06.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C06.02.01 | Contatos liberados | client_contacts:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contatos) | canônica | não executado |
| C06.02.02 | Detalhe da solicitação | client_request_detail:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| C06.02.03 | Aviso antes do WhatsApp | external_contact_notice:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contato/whatsapp) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Ligação

ID do caminho: `C06.03` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C06/C06.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C06.03.01 | Contatos liberados | client_contacts:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contatos) | canônica | não executado |
| C06.03.02 | Detalhe da solicitação | client_request_detail:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| C06.03.03 | Confirmar contato | call_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contatos-liberados/confirmar-contato) | canônica | não executado |
| C06.03.04 | Retorno ao AdvogadoJá | external_return:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contatos-liberados/retorno-ao-advogadoja) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Sem contatos

ID do caminho: `C06.04` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C06/C06.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C06.04.01 | Contatos liberados | client_contacts:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contatos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Cancelar solicitação

ID do caminho: `C07.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C07/C07.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C07.01.01 | Minhas solicitações | client_requests:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes) | canônica | não executado |
| C07.01.02 | Detalhe da solicitação | client_request_detail:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| C07.01.03 | Confirmar cancelamento | cancel_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/confirmar-cancelamento) | canônica | não executado |
| C07.01.04 | Detalhe da solicitação | client_request_detail:3 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Recusada

ID do caminho: `C07.02` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C07/C07.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C07.02.01 | Detalhe da solicitação | client_request_detail:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Encerrar e avaliar

ID do caminho: `C08.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C08/C08.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C08.01.01 | Minhas solicitações | client_requests:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes) | canônica | não executado |
| C08.01.02 | Detalhe da solicitação | client_request_detail:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| C08.01.03 | Encerrar solicitação | request_close:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/encerrar) | canônica | não executado |
| C08.01.04 | Detalhe da solicitação | client_request_detail:4 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| C08.01.05 | Avaliar experiência | experience_review:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/avaliacao) | canônica | não executado |
| C08.01.06 | Detalhe da solicitação | client_request_detail:5 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Editar perfil

ID do caminho: `C09.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C09/C09.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C09.01.01 | Meu perfil | client_profile:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/perfil) | canônica | não executado |
| C09.01.02 | Dados pessoais | profile_edit:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/perfil/dados-pessoais) | canônica | não executado |
| C09.01.03 | Alterações salvas | profile_saved:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/perfil/alteracoes-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Ofertas e assinaturas

ID do caminho: `C10.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C10/C10.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C10.01.01 | Planos e benefícios | plans:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/planos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Contratar plano

ID do caminho: `C10.02` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C10/C10.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C10.02.01 | Planos e benefícios | plans:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/planos) | canônica | não executado |
| C10.02.02 | Planos e benefícios | plans:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/planos) | canônica | não executado |
| C10.02.03 | Planos e benefícios | plans:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/planos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Assinatura ativa e cancelamento

ID do caminho: `C10.03` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C10/C10.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C10.03.01 | Planos e benefícios | plans:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/planos) | canônica | não executado |
| C10.03.02 | Planos e benefícios | plans:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/planos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Plano Estudante

ID do caminho: `C10.04` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C10/C10.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C10.04.01 | Planos e benefícios | plans:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/planos) | canônica | não executado |
| C10.04.02 | Checkout do Plano Estudante | student_checkout:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/assinatura/checkout-do-plano-estudante) | canônica | não executado |
| C10.04.03 | Planos e benefícios | plans:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/planos) | canônica | não executado |
| C10.04.04 | Minha assinatura | student_subscription:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/assinatura/minha-assinatura) | canônica | não executado |
| C10.04.05 | Dados acadêmicos | student_academic:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/dados/dados-academicos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Contratação concluída

ID do caminho: `C10.05` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C10/C10.05.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C10.05.01 | Contratação concluída | student_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/assinatura/contratacao-concluida) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Preferências

ID do caminho: `C12.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C12/C12.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.01.01 | Configurações | client_settings:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Termos de uso

ID do caminho: `C12.02` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C12/C12.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.02.01 | Configurações | client_settings:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes) | canônica | não executado |
| C12.02.02 | Documento legal | legal_document:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes/legal/documento) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Política de privacidade

ID do caminho: `C12.03` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C12/C12.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.03.01 | Configurações | client_settings:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes) | canônica | não executado |
| C12.03.02 | Documento legal | legal_document:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes/legal/documento) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Suporte por e-mail — abertura e confirmação

ID do caminho: `C12.04` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Fluxo documental vigente: DEC-SUP-001/002. Respostas e histórico pelo e-mail; capturas de telas anteriores ainda podem exibir ações legadas. Não comprova envio real. | Cenário independente; origem C12/C12.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.04.01 | Configurações | client_settings:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes) | canônica | não executado |
| C12.04.02 | Suporte | client_support:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes/suporte) | canônica | não executado |
| C12.04.03 | Falar com o suporte | support_contact:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes/suporte/contato) | canônica | não executado |
| C12.04.04 | Mensagem enviada ao suporte | ticket_sent:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/suporte/chamado-enviado) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Central de ajuda

ID do caminho: `C12.06` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Fluxo documental vigente: DEC-SUP-001/002. Respostas e histórico pelo e-mail; capturas de telas anteriores ainda podem exibir ações legadas. Não comprova envio real. | Cenário independente; origem C12/C12.06.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.06.01 | Suporte | client_support:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes/suporte) | canônica | não executado |
| C12.06.02 | Central de ajuda | support_help:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes/suporte/ajuda) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Notificações recebidas

ID do caminho: `C12.07` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C12/C12.07.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.07.01 | Notificações | notifications:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/notificacoes) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Sem notificações

ID do caminho: `C12.08` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C12/C12.08.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.08.01 | Notificações | notifications:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/notificacoes) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Preferências salvas

ID do caminho: `C12.09` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C12/C12.09.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.09.01 | Preferências salvas | settings_saved:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/configuracoes/preferencias-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Confirmação de envio ao suporte

ID do caminho: `C12.11` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Fluxo documental vigente: DEC-SUP-001/002. Respostas e histórico pelo e-mail; capturas de telas anteriores ainda podem exibir ações legadas. Não comprova envio real. | Cenário independente; origem C12/C12.11.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C12.11.01 | Mensagem enviada ao suporte | ticket_sent:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/suporte/chamado-enviado) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Encerrar sessão

ID do caminho: `C13.01` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C13/C13.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C13.01.01 | Encerrar sessão | exit_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/conta/confirmar-saida) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J04 · Jornada principal autenticada — menu completo · Excluir conta

ID do caminho: `C13.02` · Situação na fonte: referência.

Pré-condição: Conta cliente com onboarding concluído

Conta: cliente-inicial ou cliente-historico. Janela: janela normal.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C13/C13.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C13.02.01 | Meu perfil | client_profile:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/perfil) | canônica | não executado |
| C13.02.02 | Confirmar exclusão | delete_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/perfil/confirmar-exclusao) | canônica | não executado |
| C13.02.03 | Solicitação registrada | delete_done:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/perfil/solicitacao-registrada) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J04 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J05 · Onboarding até Home · Onboarding profissional

ID do caminho: `A01.01-onb` · Situação na fonte: referência.

Pré-condição: Cadastro confirmado; onboarding profissional pendente

Conta: advogado-pendente. Janela: janela anônima.

Resultado esperado: Primeira Home profissional

MongoDB: Operation oab pendente; UserConsent Advogado e lawyerOnboarding.completedAt.

Mock: Aprovar ou rejeitar OAB em Análises Backend; consultar novamente na interface do advogado.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A01/A01.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A01.01.09 | Login (ponte de sessão) | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | canônica | não executado |
| A01.01.10 | Cadastro profissional (ponte de sessão) | lawyer_professional:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/dados-academicos) | canônica | não executado |
| A01.01.16 | Escolha de escritório (opcional) | office_intent:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/escolha-de-escritorio-opcional) | canônica | não executado |
| A01.01.17 | Revisão profissional | lawyer_review:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/revisao-profissional) | canônica | não executado |
| A01.01-onb-aceites | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| A01.01.18 | Cadastro profissional concluído | lawyer_onboarding_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/cadastro-profissional-concluido) | canônica | não executado |
| A01.01.19 | Home Advogado (ponte de sessão) | lawyer_home:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/home) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J05 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J05 · Onboarding até Home · Criar escritório

ID do caminho: `A01.02` · Situação na fonte: referência.

Pré-condição: Cadastro confirmado; onboarding profissional pendente

Conta: advogado-pendente. Janela: janela anônima.

Resultado esperado: Primeira Home profissional

MongoDB: Operation oab pendente; UserConsent Advogado e lawyerOnboarding.completedAt.

Mock: Aprovar ou rejeitar OAB em Análises Backend; consultar novamente na interface do advogado.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A01/A01.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A01.02.01 | Cadastro profissional | lawyer_professional:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/dados-academicos) | canônica | não executado |
| A01.02.07 | Escolha de escritório (opcional) | office_intent:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/escolha-de-escritorio-opcional) | canônica | não executado |
| A01.02.08 | Dados do escritório (opcional) | office_create_onboarding:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/criar-escritorio) | canônica | não executado |
| A01.02.09 | Revisão profissional | lawyer_review:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/revisao-profissional) | canônica | não executado |
| A01.02-aceites | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| A01.02.10 | Cadastro profissional concluído | lawyer_onboarding_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/onboarding/cadastro-profissional-concluido) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J05 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J05 · Onboarding até Home · Termos de uso

ID do caminho: `J05-documento-1` · Situação na fonte: referência.

Pré-condição: Cadastro confirmado; onboarding profissional pendente

Conta: advogado-pendente. Janela: janela anônima.

Resultado esperado: Primeira Home profissional

MongoDB: Operation oab pendente; UserConsent Advogado e lawyerOnboarding.completedAt.

Mock: Aprovar ou rejeitar OAB em Análises Backend; consultar novamente na interface do advogado.

Descrição oficial: Minuta do perfil advogado durante o onboarding autenticado. O aceite de cada documento é independente.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| J05-documento-1-1 | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| J05-documento-1-2 | Leitura de documentos legais | registration_legal_document:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/documento-legal) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J05 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J05 · Onboarding até Home · Política de privacidade

ID do caminho: `J05-documento-2` · Situação na fonte: referência.

Pré-condição: Cadastro confirmado; onboarding profissional pendente

Conta: advogado-pendente. Janela: janela anônima.

Resultado esperado: Primeira Home profissional

MongoDB: Operation oab pendente; UserConsent Advogado e lawyerOnboarding.completedAt.

Mock: Aprovar ou rejeitar OAB em Análises Backend; consultar novamente na interface do advogado.

Descrição oficial: Minuta do perfil advogado durante o onboarding autenticado. O aceite de cada documento é independente.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| J05-documento-2-1 | Termos e privacidade | consents:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/termos-privacidade) | candidata AJ01 | não executado |
| J05-documento-2-2 | Leitura de documentos legais | registration_legal_document:3 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cadastro/documento-legal) | candidata AJ01 | não executado |

Restauração: `seed:reset:jornada -- --jornada=J05 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Enviar documentação

ID do caminho: `A02.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A02/A02.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A02.01.01 | Validação da OAB | lawyer_validacao_da_oab:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/validacao-oab/validacao-da-oab) | canônica | não executado |
| A02.01.02 | Em análise | oab_review:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/validacao-oab/em-analise) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Corrigir documentação

ID do caminho: `A02.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A02/A02.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A02.02.01 | Correção necessária | oab_fix:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/validacao-oab/correcao-necessaria) | canônica | não executado |
| A02.02.02 | Validação da OAB | lawyer_validacao_da_oab:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/validacao-oab/validacao-da-oab) | canônica | não executado |
| A02.02.03 | Em análise | oab_review:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/validacao-oab/em-analise) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · OAB validada

ID do caminho: `A02.03` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A02/A02.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A02.03.01 | OAB validada | oab_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/validacao-oab/oab-validada) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · OAB pendente

ID do caminho: `A02.04` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A02/A02.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A02.04.01 | Home Advogado | lawyer_home:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/home) | canônica | não executado |
| A02.04.02 | Validação da OAB | lawyer_validacao_da_oab:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/validacao-oab/validacao-da-oab) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Dados acadêmicos · contexto restrito (homologar)

ID do caminho: `A08.01-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A08/A08.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A08.01.01 | Meu perfil | lawyer_meu_perfil:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/meu-perfil) | canônica | não executado |
| A08.01.02 | Acadêmico | academic_edit:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/academico) | canônica | não executado |
| A08.01.03 | Alterações salvas | profile_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/alteracoes-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Dados profissionais · contexto restrito (homologar)

ID do caminho: `A08.02-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A08/A08.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A08.02.01 | Meu perfil | lawyer_meu_perfil:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/meu-perfil) | canônica | não executado |
| A08.02.02 | Profissional | professional_edit:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/profissional) | canônica | não executado |
| A08.02.03 | Alterações salvas | profile_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/alteracoes-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Agenda semanal · contexto restrito (homologar)

ID do caminho: `A04.01-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A04/A04.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A04.01.01 | Disponibilidade | lawyer_disponibilidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/disponibilidade) | canônica | não executado |
| A04.01.02 | Agenda semanal | lawyer_agenda_semanal:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/agenda-semanal) | canônica | não executado |
| A04.01.03 | Agenda semanal | lawyer_agenda_semanal:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/agenda-semanal) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Preferências · contexto restrito (homologar)

ID do caminho: `A04.02-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A04/A04.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A04.02.01 | Disponibilidade | lawyer_disponibilidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/disponibilidade) | canônica | não executado |
| A04.02.02 | Preferências de atendimento | lawyer_preferencias_de_atendimento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/preferencias-de-atendimento) | canônica | não executado |
| A04.02.03 | Preferências salvas | availability_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/preferencias-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Atendimento presencial · contexto restrito (homologar)

ID do caminho: `A04.03-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A04/A04.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A04.03.01 | Disponibilidade | lawyer_disponibilidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/disponibilidade) | canônica | não executado |
| A04.03.02 | Atendimento presencial | radius:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/atendimento-presencial) | canônica | não executado |
| A04.03.03 | Preferências salvas | availability_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/preferencias-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Ofertas e assinaturas · contexto restrito (homologar)

ID do caminho: `A09.01-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.01.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Contratar plano · contexto restrito (homologar)

ID do caminho: `A09.02-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.02.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |
| A09.02.02 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| A09.02.03 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Assinatura ativa e cancelamento · contexto restrito (homologar)

ID do caminho: `A09.03-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.03.01 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |
| A09.03.02 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Plano Estudante · contexto restrito (homologar)

ID do caminho: `A09.04-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.04.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |
| A09.04.02 | Checkout do Plano Estudante | student_checkout:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/checkout-do-plano-estudante) | canônica | não executado |
| A09.04.03 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| A09.04.04 | Minha assinatura | student_subscription:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/minha-assinatura) | canônica | não executado |
| A09.04.05 | Dados acadêmicos | student_academic:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/dados/dados-academicos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Histórico de assinatura · contexto restrito (homologar)

ID do caminho: `A09.05-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.05.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.05.01 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |
| A09.05.02 | Histórico de assinatura | lawyer_historico_de_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/historico-de-assinatura) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Contratar acesso à IA · contexto restrito (homologar)

ID do caminho: `A09.06-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.06.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.06.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |
| A09.06.02 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| A09.06.03 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| A09.06.04 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Contratação concluída · contexto restrito (homologar)

ID do caminho: `A09.07-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.07.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.07.01 | Contratação concluída | student_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/contratacao-concluida) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Consentimentos · contexto restrito (homologar)

ID do caminho: `A14.01-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.01.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A14.01.02 | Consentimentos | lawyer_consentimentos:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/consentimentos) | canônica | não executado |
| A14.01.03 | Preferências salvas | consents_saved:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/preferencias-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Termos de uso · contexto restrito (homologar)

ID do caminho: `A14.02-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.02.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A14.02.02 | Termos e privacidade | lawyer_termos_e_privacidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/termos-e-privacidade) | canônica | não executado |
| A14.02.03 | Documento legal | legal_document:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/documento-legal) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Política de privacidade · contexto restrito (homologar)

ID do caminho: `A14.03-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.03.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A14.03.02 | Termos e privacidade | lawyer_termos_e_privacidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/termos-e-privacidade) | canônica | não executado |
| A14.03.03 | Documento legal | legal_document:3 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/documento-legal) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Suporte por e-mail — abertura e confirmação · contexto restrito (homologar)

ID do caminho: `A14.04-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Fluxo documental vigente: DEC-SUP-001/002. Respostas e histórico pelo e-mail; capturas de telas anteriores ainda podem exibir ações legadas. Não comprova envio real. | Cenário independente; origem A14/A14.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.04.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A14.04.02 | Central de suporte | law_support:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/central-de-suporte) | canônica | não executado |
| A14.04.03 | Central de ajuda | support_help:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/suporte/central-de-ajuda) | canônica | não executado |
| A14.04.04 | Falar com o suporte | support_contact:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/suporte/falar-com-o-suporte) | canônica | não executado |
| A14.04.05 | Mensagem enviada ao suporte | ticket_sent:100 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/suporte/chamado-enviado) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Notificações recebidas · contexto restrito (homologar)

ID do caminho: `A14.06-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.06.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.06.01 | Notificações | notifications:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/notificacoes) | canônica | não executado |
| A14.06.02 | Análise da solicitação | lawyer_analise_da_solicitacao:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/analise-da-solicitacao) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Sem notificações · contexto restrito (homologar)

ID do caminho: `A14.07-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.07.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.07.01 | Notificações | notifications:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/notificacoes) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J06 · Jornada principal — OAB não validada · Encerrar sessão · contexto restrito (homologar)

ID do caminho: `A15.01-restrito` · Situação na fonte: proposed.

Pré-condição: Onboarding concluído; OAB não validada

Conta: advogado-pendente ou advogado-rejeitado. Janela: janela anônima + Mock administrativo.

Resultado esperado: Sair ou mudança confirmada de OAB

MongoDB: Operation oab e User.oabValidated conforme decisão real.

Mock: Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A15/A15.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A15.01.01 | Encerrar sessão | exit_confirm:100 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/confirmar-saida) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J06 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Acesso profissional → Home

ID do caminho: `A03.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A03/A03.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A03.01.01 | Abertura | splash:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/app) | canônica | não executado |
| A03.01.02 | Boas-vindas | welcome:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/boas-vindas) | canônica | não executado |
| A03.01.03 | Login | login:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/entrar) | canônica | não executado |
| A03.01.04 | Home Advogado (ponte de sessão) | lawyer_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/home) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Online

ID do caminho: `A03.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A03/A03.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A03.02.01 | Home Advogado | lawyer_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/home) | canônica | não executado |
| A03.02.02 | Atendimentos | lawyer_atendimentos:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/atendimentos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Nenhuma solicitação

ID do caminho: `A03.04` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A03/A03.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A03.04.01 | Nenhuma nova solicitação | home_empty:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/inicio/sem-solicitacoes) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Aceitar solicitação

ID do caminho: `A05.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A05/A05.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A05.01.01 | Atendimentos | lawyer_atendimentos:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/atendimentos) | canônica | não executado |
| A05.01.02 | Solicitações recebidas | lawyer_solicitacoes_recebidas:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/solicitacoes-recebidas) | canônica | não executado |
| A05.01.03 | Análise da solicitação | lawyer_analise_da_solicitacao:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/analise-da-solicitacao) | canônica | não executado |
| A05.01.04 | Aceitar contato | lawyer_aceitar_contato:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/aceitar-contato) | canônica | não executado |
| A05.01.05 | Contato aceito | accepted:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/contato-aceito) | canônica | não executado |
| A05.01.06 | Contato liberado | lawyer_contato_liberado:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/contato-liberado) | canônica | não executado |
| A05.01.07 | Continuar atendimento fora do aplicativo | contact_external:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/continuar-atendimento-fora-do-aplicativo) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Aceitas

ID do caminho: `A05.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A05/A05.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A05.02.01 | Atendimentos | lawyer_atendimentos:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/atendimentos) | canônica | não executado |
| A05.02.02 | Aceitas | requests_accepted:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/aceitas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Encerrar atendimento

ID do caminho: `A06.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A06/A06.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A06.01.01 | Aceitas | requests_accepted:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/aceitas) | canônica | não executado |
| A06.01.02 | Análise da solicitação | lawyer_analise_da_solicitacao:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/analise-da-solicitacao) | canônica | não executado |
| A06.01.03 | Confirmar encerramento | close_lawyer:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/confirmar-encerramento) | canônica | não executado |
| A06.01.04 | Encerrado | closed_lawyer:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/encerrado) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Lista vazia

ID do caminho: `A06.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A06/A06.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A06.02.01 | Nenhum atendimento | no_attend:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/nenhum-atendimento) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Em andamento

ID do caminho: `A06.03` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A06/A06.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A06.03.01 | Em andamento | ongoing:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/em-andamento) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Recusar solicitação

ID do caminho: `A07.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A07/A07.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A07.01.01 | Atendimentos | lawyer_atendimentos:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/atendimentos) | canônica | não executado |
| A07.01.02 | Solicitações recebidas | lawyer_solicitacoes_recebidas:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/solicitacoes-recebidas) | canônica | não executado |
| A07.01.03 | Análise da solicitação | lawyer_analise_da_solicitacao:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/analise-da-solicitacao) | canônica | não executado |
| A07.01.04 | Recusar solicitação | lawyer_recusar_solicitacao:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/recusar-solicitacao) | canônica | não executado |
| A07.01.05 | Recusa registrada | refused:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/recusa-registrada) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Recusadas

ID do caminho: `A07.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A07/A07.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A07.02.01 | Atendimentos | lawyer_atendimentos:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/atendimentos) | canônica | não executado |
| A07.02.02 | Recusadas | requests_refused:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/recusadas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Dados acadêmicos

ID do caminho: `A08.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A08/A08.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A08.01.01 | Meu perfil | lawyer_meu_perfil:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/meu-perfil) | canônica | não executado |
| A08.01.02 | Acadêmico | academic_edit:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/academico) | canônica | não executado |
| A08.01.03 | Alterações salvas | profile_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/alteracoes-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Dados profissionais

ID do caminho: `A08.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A08/A08.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A08.02.01 | Meu perfil | lawyer_meu_perfil:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/meu-perfil) | canônica | não executado |
| A08.02.02 | Profissional | professional_edit:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/profissional) | canônica | não executado |
| A08.02.03 | Alterações salvas | profile_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/perfil/alteracoes-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Agenda semanal

ID do caminho: `A04.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A04/A04.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A04.01.01 | Disponibilidade | lawyer_disponibilidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/disponibilidade) | canônica | não executado |
| A04.01.02 | Agenda semanal | lawyer_agenda_semanal:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/agenda-semanal) | canônica | não executado |
| A04.01.03 | Agenda semanal | lawyer_agenda_semanal:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/agenda-semanal) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Preferências

ID do caminho: `A04.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A04/A04.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A04.02.01 | Disponibilidade | lawyer_disponibilidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/disponibilidade) | canônica | não executado |
| A04.02.02 | Preferências de atendimento | lawyer_preferencias_de_atendimento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/preferencias-de-atendimento) | canônica | não executado |
| A04.02.03 | Preferências salvas | availability_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/preferencias-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Atendimento presencial

ID do caminho: `A04.03` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A04/A04.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A04.03.01 | Disponibilidade | lawyer_disponibilidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/disponibilidade) | canônica | não executado |
| A04.03.02 | Atendimento presencial | radius:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/atendimento-presencial) | canônica | não executado |
| A04.03.03 | Preferências salvas | availability_ok:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/disponibilidade/preferencias-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Ofertas e assinaturas

ID do caminho: `A09.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.01.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Contratar plano

ID do caminho: `A09.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.02.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |
| A09.02.02 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| A09.02.03 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Assinatura ativa e cancelamento

ID do caminho: `A09.03` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.03.01 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |
| A09.03.02 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Plano Estudante

ID do caminho: `A09.04` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.04.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |
| A09.04.02 | Checkout do Plano Estudante | student_checkout:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/checkout-do-plano-estudante) | canônica | não executado |
| A09.04.03 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| A09.04.04 | Minha assinatura | student_subscription:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/minha-assinatura) | canônica | não executado |
| A09.04.05 | Dados acadêmicos | student_academic:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/dados/dados-academicos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Histórico de assinatura

ID do caminho: `A09.05` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.05.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.05.01 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |
| A09.05.02 | Histórico de assinatura | lawyer_historico_de_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/historico-de-assinatura) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Contratar acesso à IA

ID do caminho: `A09.06` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.06.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.06.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |
| A09.06.02 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| A09.06.03 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| A09.06.04 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Contratação concluída

ID do caminho: `A09.07` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A09/A09.07.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A09.07.01 | Contratação concluída | student_complete:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/contratacao-concluida) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Consentimentos

ID do caminho: `A14.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.01.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A14.01.02 | Consentimentos | lawyer_consentimentos:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/consentimentos) | canônica | não executado |
| A14.01.03 | Preferências salvas | consents_saved:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/preferencias-salvas) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Termos de uso

ID do caminho: `A14.02` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.02.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A14.02.02 | Termos e privacidade | lawyer_termos_e_privacidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/termos-e-privacidade) | canônica | não executado |
| A14.02.03 | Documento legal | legal_document:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/documento-legal) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Política de privacidade

ID do caminho: `A14.03` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.03.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A14.03.02 | Termos e privacidade | lawyer_termos_e_privacidade:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/termos-e-privacidade) | canônica | não executado |
| A14.03.03 | Documento legal | legal_document:3 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/documento-legal) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Suporte por e-mail — abertura e confirmação

ID do caminho: `A14.04` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Fluxo documental vigente: DEC-SUP-001/002. Respostas e histórico pelo e-mail; capturas de telas anteriores ainda podem exibir ações legadas. Não comprova envio real. | Cenário independente; origem A14/A14.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.04.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A14.04.02 | Central de suporte | law_support:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/central-de-suporte) | canônica | não executado |
| A14.04.03 | Central de ajuda | support_help:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/suporte/central-de-ajuda) | canônica | não executado |
| A14.04.04 | Falar com o suporte | support_contact:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/suporte/falar-com-o-suporte) | canônica | não executado |
| A14.04.05 | Mensagem enviada ao suporte | ticket_sent:100 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/suporte/chamado-enviado) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Notificações recebidas

ID do caminho: `A14.06` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.06.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.06.01 | Notificações | notifications:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/notificacoes) | canônica | não executado |
| A14.06.02 | Análise da solicitação | lawyer_analise_da_solicitacao:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/analise-da-solicitacao) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Sem notificações

ID do caminho: `A14.07` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A14/A14.07.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A14.07.01 | Notificações | notifications:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/notificacoes) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J07 · Jornada principal — OAB validada · Encerrar sessão

ID do caminho: `A15.01` · Situação na fonte: referência.

Pré-condição: Onboarding concluído; OAB validada

Conta: advogado-online ou advogado-offline. Janela: janela anônima.

Resultado esperado: Sair ou alternativa terminal

MongoDB: Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho.

Mock: Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A15/A15.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A15.01.01 | Encerrar sessão | exit_confirm:100 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/conta/confirmar-saida) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J07 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J08 · Escritório — criação, convite e vínculo · Criar escritório

ID do caminho: `A10.01` · Situação na fonte: referência.

Pré-condição: Sem vínculo ativo ou convite pendente; elegibilidade conforme decisões

Conta: escritorio-proprietario + escritorio-membro. Janela: duas sessões independentes.

Resultado esperado: Vínculo ativo ou alternativa sem vínculo

MongoDB: Office.members e Operation invite conforme ação.

Mock: Convite simulado pelo adaptador de e-mail; vínculo alterado somente pelo Backend.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.01.01 | Vínculo com escritório | office_link:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/vinculo/vinculo-com-escritorio) | canônica | não executado |
| A10.01.02 | Dados do escritório (opcional) | office_create:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/vinculo/criar-escritorio) | canônica | não executado |
| A10.01.03 | Escritório criado | office_created:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/vinculo/escritorio-criado) | canônica | não executado |
| A10.01.04 | Escritório | office_home:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/home) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J08 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J08 · Escritório — criação, convite e vínculo · Aceitar convite

ID do caminho: `A11.01` · Situação na fonte: referência.

Pré-condição: Sem vínculo ativo ou convite pendente; elegibilidade conforme decisões

Conta: escritorio-proprietario + escritorio-membro. Janela: duas sessões independentes.

Resultado esperado: Vínculo ativo ou alternativa sem vínculo

MongoDB: Office.members e Operation invite conforme ação.

Mock: Convite simulado pelo adaptador de e-mail; vínculo alterado somente pelo Backend.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A11/A11.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A11.01.01 | Vínculo com escritório | office_link:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/vinculo/vinculo-com-escritorio) | canônica | não executado |
| A11.01.02 | Escritório | office_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/home) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J08 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J08 · Escritório — criação, convite e vínculo · Recusar convite

ID do caminho: `A11.02` · Situação na fonte: referência.

Pré-condição: Sem vínculo ativo ou convite pendente; elegibilidade conforme decisões

Conta: escritorio-proprietario + escritorio-membro. Janela: duas sessões independentes.

Resultado esperado: Vínculo ativo ou alternativa sem vínculo

MongoDB: Office.members e Operation invite conforme ação.

Mock: Convite simulado pelo adaptador de e-mail; vínculo alterado somente pelo Backend.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A11/A11.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A11.02.01 | Vínculo com escritório | office_link:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/vinculo/vinculo-com-escritorio) | canônica | não executado |
| A11.02.02 | Convite recusado | office_rejected:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/vinculo/convite-recusado) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J08 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J08 · Escritório — criação, convite e vínculo · Vínculo com escritório

ID do caminho: `A11.03` · Situação na fonte: referência.

Pré-condição: Sem vínculo ativo ou convite pendente; elegibilidade conforme decisões

Conta: escritorio-proprietario + escritorio-membro. Janela: duas sessões independentes.

Resultado esperado: Vínculo ativo ou alternativa sem vínculo

MongoDB: Office.members e Operation invite conforme ação.

Mock: Convite simulado pelo adaptador de e-mail; vínculo alterado somente pelo Backend.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A11/A11.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A11.03.01 | Configurações | lawyer_configuracoes:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/configuracoes/configuracoes) | canônica | não executado |
| A11.03.02 | Vínculo com escritório | office_link:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/vinculo/vinculo-com-escritorio) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J08 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J08 · Escritório — criação, convite e vínculo · Convite de escritório

ID do caminho: `A11.04` · Situação na fonte: referência.

Pré-condição: Sem vínculo ativo ou convite pendente; elegibilidade conforme decisões

Conta: escritorio-proprietario + escritorio-membro. Janela: duas sessões independentes.

Resultado esperado: Vínculo ativo ou alternativa sem vínculo

MongoDB: Office.members e Operation invite conforme ação.

Mock: Convite simulado pelo adaptador de e-mail; vínculo alterado somente pelo Backend.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A11/A11.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A11.04.01 | Convite de escritório | office_invitation:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/vinculo/convite-de-escritorio) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J08 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J09 · Escritório — gestão com vínculo ativo · Equipe jurídica

ID do caminho: `A10.02` · Situação na fonte: referência.

Pré-condição: Vínculo ativo; papel autorizado

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Retorno à área profissional

MongoDB: Office, Request e Operation conforme ação.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.02.01 | Escritório | office_home:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/home) | canônica | não executado |
| A10.02.02 | Equipe jurídica | office_equipe_juridica:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/equipe/equipe-juridica) | canônica | não executado |
| A10.02.03 | Adicionar advogado | office_adicionar_advogado:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/equipe/adicionar-advogado) | canônica | não executado |
| A10.02.04 | Convite enviado | office_invited:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/convites/convite-enviado) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J09 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J09 · Escritório — gestão com vínculo ativo · Dados do integrante

ID do caminho: `A10.03` · Situação na fonte: referência.

Pré-condição: Vínculo ativo; papel autorizado

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Retorno à área profissional

MongoDB: Office, Request e Operation conforme ação.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.03.01 | Escritório | office_home:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/home) | canônica | não executado |
| A10.03.02 | Equipe jurídica | office_equipe_juridica:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/equipe/equipe-juridica) | canônica | não executado |
| A10.03.03 | Dados do integrante | office_member:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/equipe/dados-do-integrante) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J09 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J09 · Escritório — gestão com vínculo ativo · Convites

ID do caminho: `A10.04` · Situação na fonte: referência.

Pré-condição: Vínculo ativo; papel autorizado

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Retorno à área profissional

MongoDB: Office, Request e Operation conforme ação.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.04.01 | Escritório | office_home:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/home) | canônica | não executado |
| A10.04.02 | Convites | office_invites:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/convites/convites) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J09 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J09 · Escritório — gestão com vínculo ativo · Distribuição interna

ID do caminho: `A10.05` · Situação na fonte: referência.

Pré-condição: Vínculo ativo; papel autorizado

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Retorno à área profissional

MongoDB: Office, Request e Operation conforme ação.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.05.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.05.01 | Escritório | office_home:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/home) | canônica | não executado |
| A10.05.02 | Distribuição interna | office_distribuicao_interna:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/distribuicao/distribuicao-interna) | canônica | não executado |
| A10.05.03 | Regra salva | distribution_saved:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/distribuicao/regra-salva) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J09 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J09 · Escritório — gestão com vínculo ativo · Editar escritório

ID do caminho: `A10.06` · Situação na fonte: referência.

Pré-condição: Vínculo ativo; papel autorizado

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Retorno à área profissional

MongoDB: Office, Request e Operation conforme ação.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.06.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.06.01 | Escritório | office_home:2 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/home) | canônica | não executado |
| A10.06.02 | Dados do escritório | office_data:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/dados/dados-do-escritorio) | canônica | não executado |
| A10.06.03 | Editar dados | office_edit:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/dados/editar-dados) | canônica | não executado |
| A10.06.04 | Dados salvos | office_saved:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/dados/dados-salvos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J09 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J09 · Escritório — gestão com vínculo ativo · Visão da distribuição

ID do caminho: `A10.07` · Situação na fonte: referência.

Pré-condição: Vínculo ativo; papel autorizado

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Retorno à área profissional

MongoDB: Office, Request e Operation conforme ação.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.07.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.07.01 | Visão da distribuição | office_overview_distribution:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/distribuicao/visao-da-distribuicao) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J09 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J09 · Escritório — gestão com vínculo ativo · Visão da equipe

ID do caminho: `A10.08` · Situação na fonte: referência.

Pré-condição: Vínculo ativo; papel autorizado

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Retorno à área profissional

MongoDB: Office, Request e Operation conforme ação.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.08.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.08.01 | Visão da equipe | office_overview_team:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/equipe/visao-da-equipe) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J09 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J09 · Escritório — gestão com vínculo ativo · Integrantes

ID do caminho: `A10.09` · Situação na fonte: referência.

Pré-condição: Vínculo ativo; papel autorizado

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Retorno à área profissional

MongoDB: Office, Request e Operation conforme ação.

Mock: Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A10/A10.09.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A10.09.01 | Integrantes | office_team_full:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/escritorio/equipe/integrantes) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J09 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J10 · IA Jurídica · Pesquisar e ler julgado

ID do caminho: `A13.01` · Situação na fonte: referência.

Pré-condição: Benefício IA vigente

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Consulta concluída ou retorno permitido

MongoDB: Operation ai-query e Subscription.aiQueryIds quando a busca for confirmada.

Mock: Pesquisa jurídica simulada, sem consulta externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A13/A13.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A13.01.01 | O que você quer descobrir? | ia_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica) | canônica | não executado |
| A13.01.02 | Resultados da pesquisa | ia_results:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/pesquisa/resultados) | canônica | não executado |
| A13.01.03 | EREsp 1.493.162/DF | ia_read_1:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/julgado/eresp-1493162) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J10 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J10 · IA Jurídica · Sem resultados

ID do caminho: `A13.02` · Situação na fonte: referência.

Pré-condição: Benefício IA vigente

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Consulta concluída ou retorno permitido

MongoDB: Operation ai-query e Subscription.aiQueryIds quando a busca for confirmada.

Mock: Pesquisa jurídica simulada, sem consulta externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A13/A13.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A13.02.01 | O que você quer descobrir? | ia_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica) | canônica | não executado |
| A13.02.02 | Nenhum resultado na base | ia_empty:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/pesquisa/sem-resultados) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J10 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J10 · IA Jurídica · Histórico

ID do caminho: `A13.03` · Situação na fonte: referência.

Pré-condição: Benefício IA vigente

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Consulta concluída ou retorno permitido

MongoDB: Operation ai-query e Subscription.aiQueryIds quando a busca for confirmada.

Mock: Pesquisa jurídica simulada, sem consulta externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A13/A13.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A13.03.01 | O que você quer descobrir? | ia_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica) | canônica | não executado |
| A13.03.02 | Histórico de pesquisas | ia_history:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/biblioteca/historico) | canônica | não executado |
| A13.03.03 | Resultados da pesquisa | ia_results:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/pesquisa/resultados) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J10 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J10 · IA Jurídica · Julgados salvos

ID do caminho: `A13.04` · Situação na fonte: referência.

Pré-condição: Benefício IA vigente

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Consulta concluída ou retorno permitido

MongoDB: Operation ai-query e Subscription.aiQueryIds quando a busca for confirmada.

Mock: Pesquisa jurídica simulada, sem consulta externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A13/A13.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A13.04.01 | O que você quer descobrir? | ia_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica) | canônica | não executado |
| A13.04.02 | Julgados salvos | ia_saved:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/biblioteca/julgados-salvos) | canônica | não executado |
| A13.04.03 | EREsp 1.493.162/DF | ia_read_1:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/julgado/eresp-1493162) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J10 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J10 · IA Jurídica · Créditos

ID do caminho: `A13.05` · Situação na fonte: referência.

Pré-condição: Benefício IA vigente

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Consulta concluída ou retorno permitido

MongoDB: Operation ai-query e Subscription.aiQueryIds quando a busca for confirmada.

Mock: Pesquisa jurídica simulada, sem consulta externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A13/A13.05.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A13.05.01 | O que você quer descobrir? | ia_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica) | canônica | não executado |
| A13.05.02 | Meus créditos | ia_credits:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/consumo/meus-creditos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J10 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J10 · IA Jurídica · Limite atingido

ID do caminho: `A13.06` · Situação na fonte: referência.

Pré-condição: Benefício IA vigente

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Consulta concluída ou retorno permitido

MongoDB: Operation ai-query e Subscription.aiQueryIds quando a busca for confirmada.

Mock: Pesquisa jurídica simulada, sem consulta externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A13/A13.06.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A13.06.01 | Limite atingido | ia_limit:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/consumo/limite-atingido) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J10 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J10 · IA Jurídica · REsp 1.937.821/SP · Tema 1113

ID do caminho: `A13.07` · Situação na fonte: referência.

Pré-condição: Benefício IA vigente

Conta: escritorio-proprietario. Janela: janela anônima.

Resultado esperado: Consulta concluída ou retorno permitido

MongoDB: Operation ai-query e Subscription.aiQueryIds quando a busca for confirmada.

Mock: Pesquisa jurídica simulada, sem consulta externa real.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A13/A13.07.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A13.07.01 | REsp 1.937.821/SP · Tema 1113 | ia_read_2:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/ia-juridica/julgado/tema-1113) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J10 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Início e catálogo

ID do caminho: `C11.01` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C11/C11.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C11.01.01 | Home Estudante | student_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/home) | canônica | não executado |
| C11.01.02 | Catálogo de cursos | student_catalog:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/cursos/catalogo-de-cursos) | canônica | não executado |
| C11.01.03 | Módulos do curso | student_course:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/cursos/modulos-do-curso) | canônica | não executado |
| C11.01.04 | Acessar na The Members | course_external:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/cursos/acessar-na-the-members) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Meus cursos

ID do caminho: `C11.02` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C11/C11.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C11.02.01 | Home Estudante | student_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/home) | canônica | não executado |
| C11.02.02 | Meus cursos | student_courses:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/cursos/meus-cursos) | canônica | não executado |
| C11.02.03 | Módulos do curso | student_course:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/cursos/modulos-do-curso) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Dados acadêmicos

ID do caminho: `C11.03` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C11/C11.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C11.03.01 | Home Estudante | student_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/home) | canônica | não executado |
| C11.03.02 | Dados acadêmicos | student_academic:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/dados/dados-academicos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Assinatura e histórico

ID do caminho: `C11.04` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C11/C11.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C11.04.01 | Home Estudante | student_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/home) | canônica | não executado |
| C11.04.02 | Minha assinatura | student_subscription:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/assinatura/minha-assinatura) | canônica | não executado |
| C11.04.03 | Histórico do Plano Estudante | student_history:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/assinatura/historico-do-plano-estudante) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Acesso restrito

ID do caminho: `C11.05` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem C11/C11.05.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| C11.05.01 | Aviso de acesso restrito | student_access:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/inicio/aviso-de-acesso-restrito) | canônica | não executado |
| C11.05.02 | Planos Estudante | student_plan:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/assinatura/planos-estudante) | canônica | não executado |
| C11.05.03 | Checkout do Plano Estudante | student_checkout:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/estudante/assinatura/checkout-do-plano-estudante) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Início e catálogo

ID do caminho: `A12.01` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A12/A12.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A12.01.01 | Home Estudante | student_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/home) | canônica | não executado |
| A12.01.02 | Catálogo de cursos | student_catalog:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/cursos/catalogo-de-cursos) | canônica | não executado |
| A12.01.03 | Módulos do curso | student_course:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/cursos/modulos-do-curso) | canônica | não executado |
| A12.01.04 | Acessar na The Members | course_external:100 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/cursos/acessar-na-the-members) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Meus cursos

ID do caminho: `A12.02` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A12/A12.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A12.02.01 | Home Estudante | student_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/home) | canônica | não executado |
| A12.02.02 | Meus cursos | student_courses:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/cursos/meus-cursos) | canônica | não executado |
| A12.02.03 | Módulos do curso | student_course:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/cursos/modulos-do-curso) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Dados acadêmicos

ID do caminho: `A12.03` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A12/A12.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A12.03.01 | Home Estudante | student_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/home) | canônica | não executado |
| A12.03.02 | Dados acadêmicos | student_academic:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/dados/dados-academicos) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Assinatura e histórico

ID do caminho: `A12.04` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A12/A12.04.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A12.04.01 | Home Estudante | student_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/home) | canônica | não executado |
| A12.04.02 | Minha assinatura | student_subscription:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/minha-assinatura) | canônica | não executado |
| A12.04.03 | Histórico do Plano Estudante | student_history:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/historico-do-plano-estudante) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## J11 · Área Estudante · Acesso restrito

ID do caminho: `A12.05` · Situação na fonte: referência.

Pré-condição: Cliente ou Advogado; plano ativo para conteúdo protegido

Conta: estudante-pendente ou estudante-ativo. Janela: janela separada.

Resultado esperado: Retorno ao contexto de origem

MongoDB: Operation academic, Subscription estudante e Operation course-progress conforme ação.

Mock: Análise acadêmica em Análises Backend; cursos simulados quando contratados.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem A12/A12.05.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| A12.05.01 | Aviso de acesso restrito | student_access:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/inicio/aviso-de-acesso-restrito) | canônica | não executado |
| A12.05.02 | Planos Estudante | student_plan:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/planos-estudante) | canônica | não executado |
| A12.05.03 | Checkout do Plano Estudante | student_checkout:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/estudante/assinatura/checkout-do-plano-estudante) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=J11 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## H01 · Homologação cruzada Cliente ↔ Advogado · Solicitação → aceite → liberação de contato

ID do caminho: `H01.01` · Situação na fonte: referência.

Pré-condição: Cenário inicial do caminho selecionado; consultar contexto e estado da primeira tela.

Conta: cliente-inicial + advogado-online. Janela: janela normal + janela anônima + Mock administrativo.

Resultado esperado: Última etapa do caminho selecionado; não implica conclusão de operação real.

MongoDB: Request muda de pendente para aceita/recusada; contatos só após aceite.

Mock: Mock apenas para administração e integrações; cliente e advogado agem nas respectivas sessões.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem H01/H01.01.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| H01.01.01 | Home Cliente | client_home:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/home) | canônica | não executado |
| H01.01.02 | Perfil público do profissional | professional_profile:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/profissionais/perfil) | canônica | não executado |
| H01.01.03 | Confirme sua solicitação | contact_confirm:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/inicio/confirme-sua-solicitacao) | canônica | não executado |
| H01.01.04 | Detalhe da solicitação | client_request_detail:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| H01.01.05 | Atendimentos (ponte de sessão) | lawyer_atendimentos:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/atendimentos) | canônica | não executado |
| H01.01.06 | Solicitações recebidas | lawyer_solicitacoes_recebidas:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/solicitacoes-recebidas) | canônica | não executado |
| H01.01.07 | Análise da solicitação | lawyer_analise_da_solicitacao:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/analise-da-solicitacao) | canônica | não executado |
| H01.01.08 | Aceitar contato | lawyer_aceitar_contato:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/aceitar-contato) | canônica | não executado |
| H01.01.09 | Contato aceito | accepted:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/contato-aceito) | canônica | não executado |
| H01.01.10 | Contato liberado | lawyer_contato_liberado:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/contato-liberado) | canônica | não executado |
| H01.01.11 | Continuar atendimento fora do aplicativo | contact_external:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/continuar-atendimento-fora-do-aplicativo) | canônica | não executado |
| H01.01.12 | Contatos liberados (ponte de sessão) | client_contacts:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contatos) | canônica | não executado |
| H01.01.13 | Detalhe da solicitação | client_request_detail:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| H01.01.14 | Aviso antes do WhatsApp | external_contact_notice:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/contato/whatsapp) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=H01 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## H01 · Homologação cruzada Cliente ↔ Advogado · Encerramento e avaliação — verificar consistência entre contas

ID do caminho: `H01.02` · Situação na fonte: referência.

Pré-condição: Cenário inicial do caminho selecionado; consultar contexto e estado da primeira tela.

Conta: cliente-inicial + advogado-online. Janela: janela normal + janela anônima + Mock administrativo.

Resultado esperado: Última etapa do caminho selecionado; não implica conclusão de operação real.

MongoDB: Request muda de pendente para aceita/recusada; contatos só após aceite.

Mock: Mock apenas para administração e integrações; cliente e advogado agem nas respectivas sessões.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem H01/H01.02.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| H01.02.01 | Aceitas | requests_accepted:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/aceitas) | canônica | não executado |
| H01.02.02 | Análise da solicitação | lawyer_analise_da_solicitacao:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/analise-da-solicitacao) | canônica | não executado |
| H01.02.03 | Confirmar encerramento | close_lawyer:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/confirmar-encerramento) | canônica | não executado |
| H01.02.04 | Encerrado | closed_lawyer:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/atendimentos/encerrado) | canônica | não executado |
| H01.02.05 | Minhas solicitações (ponte de sessão) | client_requests:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes) | canônica | não executado |
| H01.02.06 | Detalhe da solicitação | client_request_detail:1 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| H01.02.07 | Encerrar solicitação | request_close:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/encerrar) | canônica | não executado |
| H01.02.08 | Detalhe da solicitação | client_request_detail:4 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |
| H01.02.09 | Avaliar experiência | experience_review:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/avaliacao) | canônica | não executado |
| H01.02.10 | Detalhe da solicitação | client_request_detail:5 | [Abrir](https://advogadoja-plus-frontend.netlify.app/cliente/solicitacoes/detalhe) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=H01 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.

## H01 · Homologação cruzada Cliente ↔ Advogado · Pagamento, concessão e revogação de benefícios

ID do caminho: `H01.03` · Situação na fonte: referência.

Pré-condição: Cenário inicial do caminho selecionado; consultar contexto e estado da primeira tela.

Conta: cliente-inicial + advogado-online. Janela: janela normal + janela anônima + Mock administrativo.

Resultado esperado: Última etapa do caminho selecionado; não implica conclusão de operação real.

MongoDB: Request muda de pendente para aceita/recusada; contatos só após aceite.

Mock: Mock apenas para administração e integrações; cliente e advogado agem nas respectivas sessões.

Descrição oficial: Sequência existente no M5, derivada do catálogo M1. Os passos de ligação entre cenários são identificados; avanço guiado não comprova a transição funcional. | Cenário independente; origem H01/H01.03.

| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |
| --- | --- | --- | --- | --- | --- |
| H01.03.01 | Planos e benefícios | plans:48 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/planos) | canônica | não executado |
| H01.03.02 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| H01.03.03 | Pagamento | lawyer_pagamento:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/pagamento) | canônica | não executado |
| H01.03.04 | Assinatura (ponte de sessão) | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |
| H01.03.05 | Assinatura | lawyer_assinatura:0 | [Abrir](https://advogadoja-plus-frontend.netlify.app/advogado/assinatura/assinatura) | canônica | não executado |

Restauração: `seed:reset:jornada -- --jornada=H01 --confirm=<HOMOLOGATION_DB_NAME>`; verificar antes se há operações criadas durante o ensaio.

Divergência/evidência: preencher na Central de Homologação e exportar o registro local.
