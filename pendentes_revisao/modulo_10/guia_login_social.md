# Guia de implementação futura — Login Google e Apple

**AdvogadoJá Plus · C01-D12 · P14-001 / P14-002**

Estado: adiamento definido; implementação futura proposta, não autorizada nem homologada. A versão inicial utiliza exclusivamente e-mail e senha. Os botões Google e Apple e o separador continuam visíveis no Login, desabilitados e sem ações. Este roteiro é o detalhamento técnico da decisão C01-D12, não uma autorização de ativação. Revalidar SDKs, preços e regras das lojas quando a implementação for autorizada.

## 1. Regras comuns e pré-requisitos

1. Preservar a identidade visual, o header, a faixa de título e a composição do Login. Respeitar os requisitos de marca e acessibilidade de cada provedor ao ativar os botões; eventuais diferenças visuais exigem curadoria.
2. Definir previamente o comportamento do primeiro acesso social, o vínculo com conta existente, a verificação do e-mail do provedor, os campos obrigatórios faltantes e a recuperação de acesso de contas sem senha. Não decidir essas questões silenciosamente. O perfil e o onboarding continuam sendo determinados pelo contexto da conta, nunca escolhidos no Login de uma conta existente.
3. Usar a identidade estável do provedor (issuer + subject, ou UID do Firebase com vínculo nativo), não apenas e-mail. Evitar contas duplicadas. Para vincular uma conta existente, exigir prova confiável de posse das identidades conforme política aprovada; não mesclar automaticamente só por coincidência de e-mail. Considerar o comportamento automático de vínculo do Firebase com provedores confiáveis antes de escolher a política.
4. Não usar a autenticação social para contornar confirmação de e-mail, cadastro comum, termos ou autorização do perfil. Tratar o e-mail privado da Apple (relay) e atributos ausentes; não presumir que nome/e-mail sejam sempre retornados.
5. Usar HTTPS, validar credenciais na camada confiável e manter chaves privadas fora do cliente e do repositório. Separar ambientes de teste e produção. Não habilitar serviços pagos, Blaze ou adesão à Apple sem autorização.

## 2. HTML / CSS / JavaScript — Estúdio e laboratório

1. Preservar `pages.login`, nós `n22` (Google) e `n23` (Apple), `properties.disabled: true`, e o separador existente. O motor já interpreta a propriedade como botão nativo desabilitado e não conecta handlers de clique a esses nós.
2. Somente após aprovação do fluxo social, declarar cenários de sucesso, cancelamento, falha, primeiro acesso, vínculo e retorno por referências de tela, estados e eventos fictícios. Não usar SDK real, credenciais, redirecionamentos externos ou banco remoto no laboratório.
3. Avaliar se o executor sequencial suporta os novos cenários; registrar eventual extensão necessária separadamente, sem código executável dentro do JSON. Homologar navegação e paridade visual.

## 3. Next.js / Node.js / MongoDB — Google

1. No Google Cloud Console, configurar a tela de consentimento e o cliente OAuth para Web; cadastrar origens HTTPS autorizadas e redirecionamentos exatos conforme o modo escolhido. Usar apenas escopos de identidade necessários. Configurar usuários de teste e requisitos de publicação.
2. No Next.js, integrar Google Identity Services (`https://accounts.google.com/gsi/client`), inicializar com o Client ID público e renderizar o botão oficial ou solução compatível com a marca. Tratar cancelamento e carregamento. Não usar o antigo Google Sign-In JS como padrão novo.
3. Enviar a credencial ID token à API Node por HTTPS, com proteção CSRF/nonce conforme o fluxo. Proposta: instalar `google-auth-library` e utilizar `OAuth2Client.verifyIdToken({idToken, audience: GOOGLE_CLIENT_ID})`; verificar assinatura, emissor, audiência, validade e nonce quando aplicável. Não confiar em e-mail/nome enviados isoladamente pelo Front.
4. Resolver a identidade por `sub` e emissor, aplicar as políticas aprovadas de vínculo, verificação e cadastro. Em MongoDB, avaliar uma relação de identidades externas com índice único por provedor/emissor e subject; criar somente na consolidação do M04. Não armazenar tokens de acesso se não houver necessidade.
5. Reaproveitar a emissão de sessão, guards e roteamento por perfil/onboarding existentes; erros genéricos e proteção contra abuso. Testar antes de habilitar o botão.

## 4. Next.js / Node.js / MongoDB — Apple

1. Confirmar autorização de custo e pré-requisitos Apple Developer Program. Criar/associar App ID principal com Sign in with Apple, Services ID para Web, domínios e URLs de retorno. Gerar chave privada e guardar Team ID, Key ID, Services ID e chave exclusivamente em configuração segura do servidor (identificadores públicos conforme necessidade).
2. Integrar Sign in with Apple JS no Next.js ou fluxo oficial de autorização; gerar `state` e `nonce` seguros, correlacionados à tentativa. Usar callback HTTPS compatível com a resposta Apple (`form_post` quando aplicável), com validação de state.
3. Na API Node, trocar authorization code pelo endpoint de token da Apple usando client secret JWT assinado ES256 no servidor, conforme documentação vigente. Validar ID token usando chaves públicas oficiais, assinatura, issuer, audience, expiração e nonce; biblioteca JWT/JWKS como `jose` é candidata, não dependência instalada agora. Não logar tokens ou chaves.
4. Identificar pelo subject Apple; tratar retorno inicial de nome, e-mail oculto/relay, conflitos e vínculo conforme política aprovada. Registrar remetentes do relay se forem necessários e tratar revogação/remoção de conta conforme requisitos aplicáveis.
5. Reutilizar sessão, guards e regras de produto. Validar callback, expiração, replay, cancelamento e erros; habilitar apenas após aprovação e testes.

## 5. Flutter / Firebase — Google

1. Configurar projeto Firebase existente e apps Android/iOS/Web conforme alvos, com FlutterFire CLI/configuração gerada, identificadores corretos e arquivos de configuração oficiais. Confirmar que Spark atende ao caso; não habilitar faturamento.
2. Habilitar Google em Authentication > Sign-in method somente na fase autorizada; cadastrar SHA-1/SHA-256 dos certificados Android pertinentes, incluindo assinatura de distribuição, e configurações OAuth/URL schemes no iOS quando necessárias.
3. Integrar `firebase_auth` e `google_sign_in` nas versões compatíveis do projeto. Nas plataformas nativas, obter credencial Google e entregar ao Firebase com `GoogleAuthProvider.credential` e `signInWithCredential`; no Flutter Web, utilizar `GoogleAuthProvider` com popup ou redirect conforme SDK e ambiente. Usar a documentação da versão efetivamente instalada.
4. Para vínculo explícito, usar mecanismos nativos de linking (`linkWithCredential` ou equivalentes suportados), com autenticação prévia e tratamento de conflito; verificar comportamentos automáticos do Auth. Usar UID como identidade de autenticação e reaproveitar perfil existente. Firestore apenas para dados de domínio necessários, nunca para duplicar senhas ou tokens do Auth.
5. Aplicar regras de segurança confiáveis para dados protegidos, verificação de e-mail e autorização conforme decisões consolidadas; não confiar em flags locais. Testar estados e só então habilitar o botão.

## 6. Flutter / Firebase — Apple

1. Após autorização, configurar Apple Developer (App ID, capability Sign in with Apple no iOS/Xcode, Services ID/domínios/retorno e chave quando exigidos pelo alvo). Configurar provedor Apple no Firebase Auth; seguir o callback indicado pelo console para Web/Android. Não embutir chave privada no Flutter.
2. Usar `firebase_auth` com `AppleAuthProvider` e `signInWithProvider` em plataformas nativas compatíveis, ou popup/redirect no Web, conforme documentação vigente. Se o SDK/alvo exigir fluxo nativo separado, avaliar `sign_in_with_apple` com nonce aleatório, hash e credencial Apple entregue ao Auth; não criar Cloud Function por padrão.
3. Resolver UID e vínculo via mecanismos do Firebase Auth. Tratar relay, dados retornados só na primeira autorização, cancelamento, revogação e conflitos. Aplicar regras de cadastro, verificação e autorização de produto; não persistir tokens/senhas no Firestore.
4. Testar em dispositivo e ambientes de distribuição pertinentes; conferir requisitos atuais da App Store, inclusive autenticação equivalente quando aplicável, e habilitar apenas com aceite.

## 7. Custos, impactos e critérios de aceite

- HTML: custo externo zero na simulação. Node: reaproveitar API e banco; bibliotecas candidatas gratuitas, infraestrutura sujeita a custos. Firebase: priorizar Auth nativo no Spark, sem Cloud Functions, sem duplicações no Firestore; confirmar cotas e condições antes de ativar. Apple Developer Program atualmente indica US$ 99/ano (ou valor local; possíveis isenções elegíveis). Nenhum custo ou contratação foi autorizado.
- M01/M02: preservar catálogo e componentes atuais, documentar estado desabilitado; variantes de marca somente se necessárias. M04: preservar modelagem atual, analisar identidade/vínculo futuro. M10: decisão e roteiro. M05–M07/M09: acompanhar pendências P14-001/P14-002 e testes futuros. Front/Mock: preservados agora; atualização seletiva posterior. M03/M08: preservar.
- Agora: botões e separador visíveis, botões sem clique ou foco de ativação, sem chamada externa, e-mail/senha e recuperação intactos. Futuro: testar sucesso, cancelamento, credencial inválida, replay, conta existente, e-mail privado, cadastro incompleto, autorização, erros de rede, regressão e custo. Só habilitar o provedor que estiver autorizado e homologado.

## 8. Referências oficiais para a implementação

- Google Identity Services — validação de token: https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
- Google — boas práticas: https://developers.google.com/identity/siwg/best-practices
- Apple — configuração Web: https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web/
- Apple — configuração do ambiente: https://developer.apple.com/documentation/signinwithapple/configuring-your-environment-for-sign-in-with-apple
- Apple — programa e custos: https://developer.apple.com/help/account/membership/program-enrollment/
- Firebase Flutter — identidade federada: https://firebase.google.com/docs/auth/flutter/federated-auth
- Firebase Flutter — vínculo de contas: https://firebase.google.com/docs/auth/flutter/account-linking
- Firebase Flutter — configuração: https://firebase.google.com/docs/auth/flutter/start
