# AdvogadoJá Plus — Padrão de arquitetura e desenvolvimento

**ID:** AJ-ARQ-001  
**Versão:** 1.1 | **Data:** 29/11/2026  
**Status:** baseline técnica consolidada; decisões de domínio e versões de produção ainda sujeitas a validação.  
**Escopo:** Front-end web Next.js e API Node.js do Projeto 11. Não define a implementação Flutter nem altera o ZIP original.

## 1. Objetivo e força normativa [ARQ-01]

Este documento orienta a criação de uma nova aplicação a partir dos padrões de CloudExpertLabs e API Material Cloud Expert School. Não se trata de migrar o conteúdo dos projetos antigos. A nova aplicação mantém a organização, os mecanismos reutilizáveis e a filosofia de implementação, substituindo páginas, identidade visual, entidades, regras de negócio e endpoints pelo domínio AdvogadoJá Plus.

- **DEVE:** requisito obrigatório; sua ausência constitui regressão.
- **PODE:** recurso condicional, adotado quando necessário.
- **NÃO DEVE:** prática proibida ou legado descartado.
- **PENDENTE:** decisão não autorizada; não inventar uma definição.

As correções propostas nas conversas anteriores foram aprovadas pelo solicitante. As especificações adicionais deste manual são critérios técnicos propostos para operacionalizar essas correções, não funcionalidades de negócio já implementadas.

### 1.1. Fontes [ARQ-01.1]

| Fonte | Uso |
|---|---|
| `cloudexpertlabs_arvore.html` | Código, árvore e manifestos do Front-end |
| `apimaterialcloudexpertschool_arvore.html` | Código, árvore e manifestos da API |
| `projeto_11(7).zip` | Contexto do projeto; contém `dados/analise_requisitos.json`, `modulos/analise_requisitos/` e `AGENTS.md` |
| Decisões do solicitante | Preservação da arquitetura, Loading próprio e aprovação das melhorias discutidas |

Os códigos compactados nos HTMLs foram extraídos para inspeção. Não foi executada uma auditoria integral nem um build das aplicações. Os exemplos abaixo são modelos de implementação novos, não transcrições integrais dos códigos legados.

## 2. Arquitetura geral [ARQ-02]

```mermaid
flowchart LR
    UI[Next.js / React] --> AUTH[auth por domínio]
    AUTH --> AX[services/api.tsx / Axios]
    AX --> R[Express Routes]
    R --> M[Autenticação e autorização]
    M --> C[Controller]
    C --> D[Model / persistência]
    D --> DB[(Banco de dados)]
```

O Front-end é responsável por apresentação, navegação, estado de interface e consumo da API. O Back-end é a autoridade sobre identidade, permissões, dados, regras de negócio e integrações privadas. Preservar duas aplicações logicamente independentes; a decisão entre repositórios separados e monorepo permanece pendente. Não substituir Next.js por outra tecnologia, Express por NestJS, Context por Redux ou Styled Components por Tailwind sem revisão formal da baseline.

| Elemento | Padrão |
|---|---|
| Front-end | Next.js, App Router, React, TypeScript |
| Back-end | Node.js, Express, JavaScript/CommonJS como na referência |
| Comunicação | HTTP/JSON e Axios |
| Banco de dados | MongoDB Atlas com Mongoose (ODM) obrigatório; eventual banco SQL complementar permanece pendente |
| Estado compartilhado | React Context API |
| Estilo | Styled Components |
| Dependências | npm e package-lock.json |

## 3. Árvore do Front-end [FE-01]

```text
advogadoja-frontend/
├── public/
│   ├── favicon.ico
│   └── [recursos da identidade AdvogadoJá]
├── src/
│   └── app/
│       ├── @types/
│       │   ├── index.d.ts
│       │   ├── styled.d.ts
│       │   └── [tipos por domínio].d.ts
│       ├── auth/
│       │   └── [domínio]/index.ts
│       ├── components/
│       │   ├── Headers/
│       │   ├── modais/
│       │   └── [componentes reutilizáveis]/
│       ├── hooks/
│       │   ├── useDocumentLoaded.ts
│       │   ├── useStorage.ts
│       │   ├── useModal.ts
│       │   └── usePasswordVisibility.tsx
│       ├── lib/
│       │   └── [utilidades internas, sem segredos no cliente]
│       ├── services/
│       │   └── api.tsx
│       ├── store/
│       │   ├── Context.ts
│       │   └── Provider.tsx
│       ├── styles/
│       │   ├── theme.ts
│       │   ├── global.ts
│       │   ├── headers.ts
│       │   └── [estilos por tela ou domínio].ts
│       ├── utils/
│       │   ├── AlertService.tsx
│       │   ├── storage.ts
│       │   └── [funções compartilhadas].ts
│       ├── withAuth/
│       │   └── index.tsx
│       ├── [rota da aplicação]/
│       │   ├── page.tsx
│       │   └── main.tsx (quando necessário)
│       ├── components/ErrorFallback.tsx (correção proposta)
│       ├── layout.tsx
│       ├── Loading.tsx
│       ├── error.tsx
│       └── page.tsx
├── .env.example
├── .env.local (não versionado)
├── .gitignore
├── next.config.mjs
├── tsconfig.json
├── prettier.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

A árvore usa exclusivamente o Loading global próprio em `Loading.tsx`. Se um segmento precisar da convenção Next `loading.tsx`, esse arquivo deve apenas renderizar o mesmo componente global, sem criar outro indicador. Não criar os dois arquivos na mesma pasta: se for necessário um adaptador na raiz, mover o componente global para `components/Loading.tsx` e atualizar os imports, registrando a mudança. Não criar diretórios vazios só para reproduzir a árvore.

### 3.1. Responsabilidades [FE-01.1]

| Pasta | Responsabilidade | Restrição |
|---|---|---|
| `@types` | Contratos, interfaces, tipos e extensão do tema | Não desativar tipos de bibliotecas |
| `auth` | Funções de comunicação por domínio, inclusive operações que não são login | Não confundir com autorização real |
| `components` | Header, menu, modal, campos e componentes reutilizáveis | Não duplicar componente compartilhado |
| `hooks` | Lógica React reutilizável | Não usar hooks fora de componentes/hooks |
| `lib` | Infraestrutura interna, quando necessária | Não reproduzir controllers e models privados no navegador |
| `services` | Configuração do transporte HTTP | Não espalhar instâncias Axios |
| `store` | Contrato e implementação do contexto | Não guardar segredos ou todo o banco |
| `styles` | Tema, estilos globais e específicos | Não duplicar tokens visuais |
| `utils` | Funções auxiliares e adaptadores | Não concentrar regras de negócio da API |
| `withAuth` | HOCs de proteção de interface | Não substituir segurança no servidor |

### 3.2. Organização de páginas [FE-01.2]

`page.tsx` representa a rota e compõe header, menu e conteúdo; `main.tsx` pode concentrar o conteúdo e a lógica quando a complexidade justificar. Componentes específicos podem ficar próximos à página. O projeto anterior usa tanto estilos centralizados em `styles/` quanto `styles.ts` locais. Preservar as duas possibilidades; não exigir arquivos vazios. Páginas simples podem permanecer em `page.tsx`. Usar `use client` somente nas fronteiras que dependam de hooks, contexto ou APIs do navegador. A rota final deve corresponder ao mapa aprovado, não a nomes herdados de cursos ou simulados.

```tsx
// Exemplo ilustrativo de page.tsx protegida
'use client';
import withAuth from '@/app/withAuth';
import Conteudo from './main';

function PerfilPage() {
  return <Conteudo />;
}
export default withAuth(PerfilPage);
```

## 4. Dependências Front-end [FE-02]

### Política normativa de seleção de bibliotecas (aplica-se também ao Back-end)

O catálogo é uma lista de soluções autorizadas, não uma lista de instalação integral. A presença no catálogo não cria um requisito funcional.

- **BASE:** instalar e utilizar desde a fundação da aplicação; não substituir sem aprovação.
- **CONDICIONAL:** instalar apenas quando um requisito aprovado exigir o recurso e o recurso for efetivamente implementado. Se a solução catalogada atender ao requisito, ela é o padrão a utilizar, não uma sugestão de troca por biblioteca equivalente.
- **EXCLUÍDA:** não instalar, importar ou configurar no escopo atual. Reintrodução exige aprovação explícita.
- **NATIVO:** usar a funcionalidade da plataforma, sem instalar pacote redundante.

Antes de acrescentar uma dependência, registrar requisito, recurso necessário, pacote escolhido, ambiente (cliente, servidor ou desenvolvimento), versão e justificativa. Verificar se a base ou a plataforma já fornece o recurso. Não instalar alternativas concorrentes para a mesma responsabilidade; complementos que entregam recursos distintos são permitidos quando justificados. Se o catálogo não atender, propor extensão antes de instalar. Remover dependências diretas que deixarem de ter uso, verificando scripts, imports e build; dependências transitivas legítimas não são proibidas. Manter package-lock.json e instalação reproduzível.

### 4.0. Base obrigatória e recursos condicionais transversais

As versões abaixo são as declaradas no manifesto histórico, não versões recomendadas para produção em 2026. Antes da implementação, selecionar versões compatíveis e corrigidas, testar e registrar no lockfile. Não atualizar silenciosamente major versions nem instalar todo o manifesto antigo.

| Biblioteca | Versão histórica | Classe | Gatilho / responsabilidade |
|---|---|---|---|
| next | 14.2.4 | BASE | Base App Router |
| react / react-dom | ^18 / ^18 | BASE | Base de interface; alinhar com Next |
| typescript | ^5.6.3 | BASE | Obrigatória, strict |
| axios | ^1.7.7 | BASE | Instância centralizada |
| styled-components | ^6.1.13 | BASE | Estilização e Loading global |
| react-error-boundary | ^4.0.13 | BASE | Fallback global |
| sweetalert2 / sweetalert2-react-content | ^11.14.2 / ^5.0.7 | CONDICIONAL | Quando houver alertas/confirmações; complemento React somente se conteúdo React for necessário |
| react-modal | ^3.16.1 | CONDICIONAL | Quando houver modal; padrão único de modais |
| react-icons | ^5.2.1 | CONDICIONAL | Quando houver ícones na interface |
| js-cookie | ^3.0.5 | CONDICIONAL | Apenas cookies não sensíveis, quando necessário |
| eslint / eslint-config-next | ^8.57.1 / 14.2.4 | BASE | Lint compatível com Next |
| prettier | ^3.3.3 | BASE | Formatação |
| @types/node, @types/react, @types/react-dom | conforme manifesto | BASE | Tipagem da base; @types/js-cookie somente se js-cookie for usado |
| eslint-config-prettier / eslint-plugin-prettier | ^9.1.0 / ^5.1.3 | BASE | Integração de formatação |

### 4.1. Dependências condicionais [FE-02.1]

| Recurso | Bibliotecas da referência | Regra |
|---|---|---|
| Upload | react-dropzone | Usar se houver anexos, validação também na API |
| Telefone e seleção | react-phone-input-2, react-select | Conforme tela |
| Datas | date-fns | Padrão para formatação e cálculo de datas; moment excluído para evitar duplicidade |
| Animações | lottie-react, @react-spring/web | Conforme design; não substituir Loading |
| Carrossel | react-multi-carousel | Padrão se houver carrossel; react-slick e slick-carousel não entram sem revisão justificada |
| Conteúdo | html-react-parser, react-reader, react-syntax-highlighter | Somente conteúdo necessário; sanitizar HTML não confiável |
| Interações | react-beautiful-dnd, react-copy-to-clipboard, react-swipeable, react-tabs | Avaliar manutenção e acessibilidade antes de adotar |
| Diagramas | reactflow | Somente se funcionalidade exigir |
| Imagens | react-svg, sharp | Conforme ambiente e recurso |
| Utilidades | lodash, uuid | Somente quando necessário |
| Tipos adicionais | @types/react-slick | Excluído enquanto react-slick estiver excluído |

### 4.2. Dependências excluídas ou restritas [FE-02.2]

- `@azure/storage-blob`: excluído do Front-end e Back-end; Azure Blob Storage não faz parte do escopo atual. Provedor alternativo de armazenamento permanece pendente.
- Tailwind CSS e outras soluções concorrentes de estilização: não adotar; Styled Components é o padrão obrigatório.
- `moment`, `moment-timezone`, `react-slick`, `slick-carousel`: excluídos como alternativas redundantes no escopo atual. Para datas e fusos, usar date-fns quando necessário e recursos nativos Intl quando suficientes.


- `react-loading`: não utilizar; substituído pelo componente global próprio.
- `crypto`, `fs` e `path` publicados como pacotes: não instalar para substituir módulos nativos Node; nunca usar recursos Node no navegador sem necessidade.
- `mongoose`, `bcryptjs`, `jsonwebtoken`, `nodemailer`, `cors`, `dotenv`: não copiar para o cliente. Operações privadas pertencem à API.
- `babel-plugin-styled-components`: avaliar necessidade; a referência já habilita o compilador Styled Components em `next.config.mjs`.
- `@types/styled-components` v5: não instalar automaticamente junto do Styled Components v6, que fornece tipos próprios.
- Remover `services/api.d.ts` legado caso contenha apenas `declare module 'axios';`, pois Axios já fornece tipos e essa declaração pode degradar a tipagem.

## 5. Layout, tema e renderização [FE-03]

O `layout.tsx` original é Client Component, configura React Modal quando houver modais, usa `useDocumentLoaded` e compõe `ThemeProvider > StoreProvider > GlobalStyle + ErrorBoundary > children`. Preservar a composição. O novo layout deve definir idioma pt-BR, identidade da aplicação e, quando houver modais, raiz acessível de modais. Não esperar o carregamento de todos os recursos para renderizar todas as páginas: restringir a espera a operações dependentes do navegador. O hook `useDocumentLoaded` permanece disponível. Avaliar registro SSR de Styled Components conforme a versão escolhida, evitar flash de estilos e erros de hidratação.

```tsx
// Esquema de composição; imports conforme a árvore final.
<ThemeProvider theme={theme}>
  <StoreProvider>
    <GlobalStyle />
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      {children}
    </ErrorBoundary>
  </StoreProvider>
</ThemeProvider>
```

A fronteira de erro deve abranger também falhas relevantes de providers, usando uma fronteira externa se necessário. O fallback deve funcionar sem depender do provider que falhou. PODE separar Root Layout servidor de um componente cliente de providers se necessário à versão do Next, mantendo a mesma composição e responsabilidades.

`theme.ts` define tokens de cor, tipografia, espaçamento e estados visuais do AdvogadoJá. `global.ts` utiliza `createGlobalStyle`. `styled.d.ts` estende o tema do Styled Components. Estilos de tela usam tokens do tema, não copiam a paleta nem os ajustes de React Flow do projeto anterior. Header, menu e estados de perfil devem seguir o design aprovado no Projeto 11.

## 6. Context, Provider e persistência [FE-04]

`Context.ts` define contrato tipado e cria o contexto; `Provider.tsx` implementa estados, setters, inicialização e exposição de valores. `useStorage.ts` oferece estado persistido com operações de leitura, escrita e remoção, apoiado em `utils/storage.ts`. Na referência, storage utiliza localStorage e fallback JS Cookie. Preservar a interface, não o armazenamento indiscriminado.

```ts
// store/Context.ts — exemplo de contrato, não modelo final de usuário
'use client';
import { createContext } from 'react';
export type SessionStatus = 'loading' | 'anonymous' | 'authenticated';
export interface StoreContextType {
  sessionStatus: SessionStatus;
  displayName: string | null;
  setDisplayName: (value: string | null) => void;
}
export default createContext<StoreContextType | undefined>(undefined);
```

```tsx
// store/Provider.tsx — exemplo parcial
'use client';
import { useState, type ReactNode } from 'react';
import StoreContext, { type SessionStatus } from './Context';
export default function Provider({ children }: { children: ReactNode }) {
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [sessionStatus] = useState<SessionStatus>('loading');
  // Implementar inicialização de sessão na API antes de uso real.
  return <StoreContext.Provider value={{ sessionStatus, displayName, setDisplayName }}>
    {children}
  </StoreContext.Provider>;
}
```

O exemplo é deliberadamente parcial: não autentica usuários nem deve ser utilizado como implementação completa. O Provider real deve finalizar a inicialização mesmo em erro e limpar estados no logout.

| Estado | Local recomendado |
|---|---|
| Estado exclusivo de uma tela | useState ou hook local |
| Identidade mínima e estado de sessão | Context em memória, validado pela API |
| Preferências não sensíveis | useStorage com chaves únicas |
| Token de sessão | Cookie HttpOnly gerenciado pelo servidor como diretriz proposta; nunca localStorage/cookie JS para segredos |
| Dados jurídicos, documentos, informações pessoais sensíveis | API e armazenamento autorizado; não persistir indiscriminadamente no browser |

Chaves devem ser únicas, com namespace (`advogadoja:v1:preferencia:tema`). A referência tem colisão de `dbBlocosCursos` em dois estados; não reproduzir. Tratar JSON inválido, quota e indisponibilidade de storage; detectar `window` dentro de operação segura, não no carregamento do módulo. Cookies de fallback apenas para preferências pequenas e não sensíveis. Distinguir hidratação de ausência de sessão para evitar redirecionamento prematuro. Não duplicar dados derivados nem tornar Context repositório de toda a aplicação.

## 7. Loading, tratamento de erros, alertas e modais [FE-05]

### 7.1. Loading [FE-05.1]

Preservar `Loading.tsx`, componente próprio com Styled Components, `keyframes`, overlay fixo e mensagem Carregando. Adaptar cores ao tema e respeitar redução de movimento. Deve ser acionado durante operações que realmente bloqueiam a interação; operações menores podem usar feedback local sem duplicar o componente global. Garantir encerramento em sucesso e erro via `finally`. Usar `role="status"` e texto acessível. Não instalar `react-loading`.

### 7.2. Erros [FE-05.2]

Manter `react-error-boundary` e `error.tsx`. Há conflito técnico no código antigo: `error.tsx` usa `FallbackProps` da biblioteca, mas o App Router fornece `error` e `reset`. Separar um componente `components/ErrorFallback.tsx` que recebe `FallbackProps` e o arquivo especial `error.tsx` que recebe o contrato do Next. Ambos podem compartilhar a apresentação. Fallback deve permitir tentar novamente ou retornar à rota adequada; em produção não exibir stack, segredos ou mensagens internas. Erros de requisição e eventos assíncronos exigem tratamento explícito; ErrorBoundary não é substituto de `try/catch`.

### 7.3. AlertService [FE-05.3]

Preservar `utils/AlertService.tsx`, `sweetalert2`, `sweetalert2-react-content` e as funções `showAlert(title,text)`, `showSuccess(title,text)`, `showError(title,...)` e `showConfirm(title,text,confirmButtonText,cancelButtonText): Promise<boolean>`. Preferir texto seguro em `showError`; HTML somente estático ou sanitizado. Não repetir chamadas Swal em cada tela. Confirmação é obrigatória quando a ação destrutiva exigir consentimento; cancelar não executa a ação.

### 7.4. Modais [FE-05.4]

Preservar React Modal e `useModal.ts` (abertura, fechamento e mensagens). Configurar `setAppElement` para a raiz real fora do portal, evitar fallback que oculte o próprio modal. Garantir foco inicial, retorno de foco, Escape quando permitido, rótulo e fechamento acessível. Não criar bibliotecas paralelas de modal sem aprovação.

## 8. Services e funções de API [FE-06]

`services/api.tsx` mantém uma instância Axios, com `baseURL` obtida de `NEXT_PUBLIC_API_URL`. A referência não possui interceptadores nessa instância; a diretriz aprovada é avaliar e centralizar os que forem necessários. O exemplo adota sessão por cookie e timeout como proposta operacional; CORS e CSRF devem ser configurados conforme implantação.

```ts
// services/api.tsx
import axios from 'axios';
const baseURL = process.env.NEXT_PUBLIC_API_URL;
if (!baseURL) throw new Error('Configuração pública da API ausente');
const api = axios.create({ baseURL, timeout: 15000, withCredentials: true });
export default api;
```

`auth/[domínio]/index.ts` preserva o padrão original de funções de requisição organizadas por domínio (não somente autenticação). Exemplo ilustrativo, endpoint ainda não aprovado:

```ts
import api from '@/app/services/api';
interface PerfilResumo { id: string; nome: string }
export async function obterPerfil(): Promise<PerfilResumo> {
  const { data } = await api.get<PerfilResumo>('/perfil/me');
  return data;
}
```

Fluxo: página → função de domínio → instância Axios → API. Não espalhar URL base, tokens ou segredos em componentes. Normalizar erros HTTP em camada compartilhada; 401 representa ausência/expiração de autenticação, 403 representa acesso proibido. Evitar loops de refresh e retries automáticos de operações não idempotentes. Não expor mensagens privadas em alertas.

## 9. Proteção das páginas [FE-07]

Preservar `withAuth/index.tsx`, com os três HOCs existentes: `withAuth` (sessão), `withAdminAuth` (admin), `withRoleAuth` (perfil permitido). Todos compartilham `useContext`, `useRouter`, `useEffect`, renderização condicional; `useMemo` da referência pode ser preservado quando útil, não é requisito de segurança. Usar tipos genéricos em vez de `any` para props. PODE extrair a lógica comum para função interna sem mudar a interface pública.

Condições: enquanto inicializa, exibir Loading; se não autenticado, redirecionar à rota de login aprovada; se autenticado sem permissão, não renderizar conteúdo protegido e direcionar à resposta adequada; se permitido, renderizar o componente com suas props. Usar perfil confirmado pelo servidor, não um valor arbitrário de localStorage. Validação OAB é uma condição de negócio adicional, não sinônimo de autenticação. A referência usa `admin` e `teacher`; esses valores não devem ser copiados ao novo domínio. Os perfis definitivos devem vir da documentação funcional.

A API DEVE conferir autenticação, autorização e propriedade do recurso em cada operação protegida. Nenhum HOC é barreira de segurança suficiente.

## 10. Hooks, tipos e convenções [FE-08]

| Hook original | Uso |
|---|---|
| useDocumentLoaded | Recursos que exigem documento carregado |
| useStorage | Preferências persistíveis |
| useModal | Controle de modal |
| usePasswordVisibility | Visibilidade dos campos de senha; não persistir senha |

Manter tipos compartilhados em `@types/`; tipos locais próximos ao uso. Não utilizar `any` para contornar contratos. Preservar aliases `@/*` → `src/*` e `@public/*` → `public/*`. `tsconfig.json` deve usar strict e noEmit; demais parâmetros conforme compatibilidade. Prettier original: ponto e vírgula, aspas simples, indentação 2, trailing comma all, largura 80, LF. Componentes PascalCase, hooks prefixo use, funções camelCase, rotas conforme mapa aprovado. Escolher uma convenção consistente para novos domínios sem renomear a estrutura base arbitrariamente.

## 11. Back-end — estrutura [BE-01]

A referência usa Node.js, Express 4, JavaScript, CommonJS, Mongoose, `src/index.js`, `config/database.js`, `controller/`, `model/`, `routes/` e `utils/`. Preservar as responsabilidades e nomes das pastas. A estrutura abaixo inclui `middlewares/` como extensão de segurança proposta, necessária para não duplicar verificações em controllers.

```text
advogadoja-backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controller/
│   │   └── [domínio]/index.js
│   ├── model/
│   │   └── [domínio]/index.js
│   ├── routes/
│   │   └── [domínio]/index.js
│   ├── middlewares/
│   │   ├── authenticate.js
│   │   ├── authorize.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   └── [funções compartilhadas].js
│   └── index.js
├── .env (não versionado)
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── Procfile (somente se o deploy exigir)
└── README.md
```

| Camada | Responsabilidade |
|---|---|
| index.js | Inicializar ambiente, Express, middlewares, rotas e conexão |
| config | Configuração de infraestrutura e banco |
| routes | Declarar método, caminho, middlewares e controller |
| controller | Validar entrada, coordenar regras do domínio, responder HTTP |
| model | Schemas, relacionamentos e persistência |
| middlewares | Autenticação, autorização, validações transversais e erros |
| utils | Funções reutilizáveis sem estado de requisição global |

Não copiar módulos de cursos, simulados e vagas. Os domínios serão derivados dos requisitos do AdvogadoJá. Não introduzir automaticamente NestJS, TypeScript no servidor ou novas camadas de repository/service sem aprovação; pode-se propor extração de lógica complexa se necessária.

## 12. Dependências Back-end [BE-02]

| Pacote | Versão histórica | Uso |
|---|---|---|
| express | ^4.19.2 | BASE — API HTTP |
| cors | ^2.8.5 | BASE — Origem permitida configurada |
| dotenv | ^16.4.5 | BASE — Configuração de ambiente |
| mongoose | ^6.13.0 | BASE — ODM para MongoDB Atlas; schemas, consultas e persistência |
| bcryptjs | ^2.4.3 | CONDICIONAL — Hash de senha, nunca criptografia reversível |
| jsonwebtoken | ^8.5.1 | BASE — emissão e validação JWT no servidor; revisar versão segura |
| axios | ^1.7.2 | CONDICIONAL — Integrações HTTP necessárias |
| nodemailer | ^6.9.14 | CONDICIONAL — instalar quando envio de e-mail for implementado |
| nodemailer-express-handlebars | ^4.0.0 | CONDICIONAL — Templates de e-mail se necessários |
| date-fns | ^2.30.0 | CONDICIONAL — Datas, quando necessário |
| moment-timezone | ^0.5.45 | EXCLUÍDA — usar Intl nativo e date-fns quando necessário |
| nodemon (dev) | ^2.0.22 | BASE — Reinício local |
| body-parser | ^1.19.1 | EXCLUÍDA — usar express.json/urlencoded embutidos |
| crypto, fs, path | pacotes legados | NATIVO — usar módulos nativos `node:crypto`, `node:fs`, `node:path` |

A seleção de versões finais deve considerar compatibilidade e vulnerabilidades; não tratar as versões antigas como versões de produção aprovadas. O projeto antigo contém `cronJob.js` e `generateCodes.js`; só recriar quando houver requisito correspondente. Códigos de segurança precisam de aleatoriedade criptográfica.

## 13. Inicialização, rotas, controllers e models [BE-03]

`src/index.js` carrega dotenv antes de ler configurações, configura Express, CORS e JSON, registra rotas e middleware de erro. Inicializar conexão antes de aceitar operações dependentes do banco; falha crítica deve encerrar o processo com diagnóstico sem segredos. Rotas devem manter a separação explícita do projeto de referência.

```js
// routes/[dominio]/index.js — exemplo ilustrativo
const express = require('express');
const router = express.Router();
const controller = require('../../controller/perfil');
const authenticate = require('../../middlewares/authenticate');
router.get('/me', authenticate, controller.obterPerfil);
module.exports = router;
```

Controller não deve confiar em IDs ou perfis fornecidos pelo cliente. Validar entrada, usar identidade autenticada, aplicar regra de negócio e retornar apenas campos permitidos. Em Express 4, encaminhar rejeições assíncronas com `try/catch` e `next(error)` ou wrapper equivalente. Models devem definir restrições, índices e integridade conforme banco confirmado. Não permitir atualização de campos arbitrários. MongoDB Atlas é confirmado; usar Mongoose (ODM, não ORM relacional) com schemas próprios, sem copiar schemas do domínio antigo. Para SQL, definição de driver/ORM e migrações permanece pendente.

Contrato de API proposto para padronização: sucesso usa status HTTP adequado e payload tipado por endpoint; erro usa objeto estável `{ "code": "FORBIDDEN", "message": "Acesso não permitido" }`. Não misturar formatos sem documentar. Status 400 entrada inválida, 401 sessão inválida, 403 acesso negado, 404 recurso indisponível, 409 conflito, 500 erro inesperado. Endpoints e formato final devem ser registrados na documentação de contratos.

## 14. Segurança e variáveis de ambiente [SEC-01]

A referência possui nomes de variáveis públicas para JWT, e-mail e SAS Azure (`NEXT_PUBLIC_AUTH_JWT`, `NEXT_PUBLIC_EMAIL_PASSWORD`, `NEXT_PUBLIC_SAS_BLOBS_AZURE`). Isso é uma falha potencial se contiverem segredos ou permissões amplas: não reproduzir. Nunca copiar valores do legado. Caso credenciais reais tenham sido publicadas, revisar e rotacionar com o responsável. `NEXT_PUBLIC_` significa configuração acessível ao navegador.

```dotenv
# Front-end: .env.example
NEXT_PUBLIC_API_URL=http://localhost:3002
```

```dotenv
# Back-end: .env.example (nomes propostos; sem valores secretos)
PORT=3002
CLIENT_URL=http://localhost:3000
DATA_URL=
AUTH_JWT=
EMAIL_USERNAME=
EMAIL_PASSWORD=
```

`DATA_URL`, `AUTH_JWT`, `EMAIL_USERNAME`, `EMAIL_PASSWORD` e `PORT` aparecem na referência Back-end; `CLIENT_URL` normaliza o nome histórico `CLIENT_URL3`. Adequar os nomes definitivos ao contrato de configuração. `.env.example` é versionado sem segredos; `.env` e `.env.local` não são versionados. Validar configurações obrigatórias no boot. Não logar senhas, tokens, strings de conexão ou documentos jurídicos.

Sessão: preferir cookies HttpOnly, Secure em produção, SameSite conforme topologia, proteção CSRF para operações mutáveis e CORS com lista explícita de origens; validar JWT: verificar assinatura, algoritmo e expiração no servidor. O mecanismo final de emissão/refresh deve ser documentado antes de implementar login. Verificar permissões e acesso a cada recurso. Hash de senhas com parâmetros adequados; rate limit de login e recuperação, uploads com limites e validação; dados pessoais minimizados. Azure Blob Storage está excluído. Envio de e-mail, quando necessário, ocorre exclusivamente no servidor. Para futuro armazenamento externo, definir provedor e autorização antes da implementação. Não copiar URLs ou credenciais antigas.

## 15. Configuração, qualidade e operação [OPS-01]

`next.config.mjs` preserva `reactStrictMode: true` e `compiler.styledComponents: true` quando compatíveis. A referência aplica no-cache global; ajustar apenas respostas privadas/dinâmicas que exigem isso, não desabilitar cache de todos os assets por padrão. `README.md` deve registrar instalação, configuração, scripts, arquitetura e procedimentos de teste. Não copiar `_document.tsx` legado do Pages Router para uma aplicação exclusivamente App Router sem justificativa.

| Comando | Aplicação | Finalidade |
|---|---|---|
| npm ci | ambas | Instalação reproduzível após lockfile |
| npm run dev | ambas | Desenvolvimento (Next / nodemon) |
| npm run build | Front-end | Build de produção |
| npm start | ambas | Inicialização de produção |
| npm run lint | Front-end | Verificação estática |
| npm run format | Front-end | Prettier |

Scripts novos de testes e CI deverão ser definidos; as referências não demonstram suíte automatizada completa. Antes de liberar, executar build, lint, checagem TypeScript, testes de API e testes de fluxo. Fixar versão Node suportada no ambiente e registrar; não há versão de runtime aprovada neste documento. Docker e provedor de deploy ainda pendentes.

## 16. Registro de correções aprovadas [DEC-01]

| ID | Legado / risco | Diretriz |
|---|---|---|
| DEC-001 | react-loading instalado e Loading próprio | Usar exclusivamente componente próprio como padrão |
| DEC-002 | Dois estados com chave dbBlocosCursos | Chaves únicas com namespace |
| DEC-003 | Proteção visual baseada em token/perfil local | Validação de sessão, autorização e propriedade no servidor |
| DEC-004 | Persistência ampla no Provider | Persistir somente estados necessários e não sensíveis |
| DEC-005 | Axios sem interceptadores | Centralizar e avaliar interceptadores necessários |
| DEC-006 | Layout espera documento completo | Preservar hook; evitar bloqueio global desnecessário |
| DEC-007 | Configuração pública e privada misturadas | Segredos exclusivamente no servidor |
| DEC-008 | Estrutura de página variada | Preservar flexibilidade page/main/styles |
| DEC-009 | Catálogo confundido com instalação integral | Instalar apenas base e condicionais ativadas |
| DEC-010 | Banco e JWT em aberto | MongoDB Atlas, Mongoose e jsonwebtoken obrigatórios |
| DEC-011 | Azure Blob no legado | Excluir do escopo atual |
| DEC-012 | Alternativas de estilo/loading | Styled Components e Loading próprio únicos |

Correções adicionais identificadas durante a consolidação, propostas como critérios técnicos para a mesma diretriz de não reproduzir falhas: separar fallback Next e React Error Boundary; evitar colisão Loading/loading; remover declaração Axios que apaga tipos; revisar módulos nativos, bibliotecas redundantes, versões e cache global. Essas correções não mudam a arquitetura base.

## 17. Matriz de aceitação e prevenção de regressão [QA-01]

| ID | Verificação | Evidência esperada |
|---|---|---|
| QA-001 | Estrutura base preservada | Árvore comparada com FE-01 e BE-01 |
| QA-002 | Context e Provider separados | Arquivos e contrato tipado |
| QA-003 | Loading próprio | Nenhuma dependência react-loading; teste sucesso/erro |
| QA-004 | Layout composto | Tema, store, global style, fronteira de erro |
| QA-005 | Erro de segmento e fallback global | Teste de cada contrato e recuperação |
| QA-006 | Requisições centralizadas | Uma instância Axios da API principal; funções por domínio |
| QA-007 | Proteção HOC | Testes sessão pendente, anônima, permitida e proibida |
| QA-008 | Segurança API | 401/403 e teste de acesso a recurso de terceiro |
| QA-009 | Persistência | Sem colisão; logout limpa estados; JSON inválido tratado |
| QA-010 | Variáveis de ambiente | Exemplos sem segredos; build cliente sem credenciais |
| QA-011 | Dependências | Lockfile, compatibilidade, revisão de vulnerabilidades; cada dependência direta classificada e vinculada à base ou requisito ativo; nenhum pacote excluído instalado diretamente |
| QA-012 | UI | Header/menu/tema e estados conforme telas aprovadas |
| QA-013 | API | Rotas, controllers, models separados; erros previsíveis |
| QA-014 | Build e qualidade | Instalação, build, lint e testes registrados |
| QA-015 | Escopo | Nenhuma página ou regra legada copiada sem requisito |

## 18. Governança de mudanças [GOV-01]

Antes de criar um módulo, identificar requisito de negócio, rota, perfil, estados, componentes, funções de API, modelos, permissões e critérios de aceitação. Reutilizar os padrões existentes antes de propor novos. Registrar exceção com ID, motivo, impacto, arquivos, alternativa, aprovação e testes. Não substituir arquitetura, bibliotecas centrais ou mecanismos globais silenciosamente. Não marcar requisito como implementado sem evidência. Se a documentação de telas ou banco conflitar com esta baseline, registrar a divergência e solicitar decisão, em vez de inventar solução de negócio.

Modelo de registro: `RT-[FE|BE|SEC]-NNN`, título, descrição, fonte, obrigatoriedade, arquivos afetados, critérios de aceitação, status e histórico de alteração. IDs devem permanecer estáveis; novos requisitos não renumeram os existentes.

## 19. Pendências explícitas [GOV-02]

- Versões finais de Next, React, Node, Express e demais dependências após revisão de compatibilidade e segurança.
- Repositórios separados ou monorepo; infraestrutura, CI/CD e ambientes.
- MongoDB Atlas e Mongoose confirmados; models, relacionamentos, transações e eventual SQL complementar ainda pendentes.
- Provedor de armazenamento de arquivos e serviço SMTP pendentes; Nodemailer condicionado à funcionalidade de e-mail.
- Contratos finais de sessão, refresh, cookies/CORS/CSRF e matriz de permissões.
- Rotas, endpoints, estados e integrações reais de cada domínio, conforme Projeto 11.
- Estratégia de testes automatizados, observabilidade e retenção de logs.
- Aplicação Flutter e relação com o Front-end web fora deste escopo.

## 20. Referências técnicas internas [REF-01]

Arquivos efetivamente inspecionados incluem `package.json` dos dois projetos, `src/app/layout.tsx`, `Loading.tsx`, `error.tsx`, `store/Context.ts`, `store/Provider.tsx`, `services/api.tsx`, `services/api.d.ts`, `hooks/useStorage.ts`, `hooks/useDocumentLoaded.ts`, `hooks/useModal.ts`, `hooks/usePasswordVisibility.tsx`, `withAuth/index.tsx`, `utils/storage.ts`, `utils/AlertService.tsx`, `styles/theme.ts`, `styles/global.ts`, `Perfil/page.tsx`, `Perfil/main.tsx`, `next.config.mjs`, `tsconfig.json`, `prettier.config.mjs`, `src/index.js`, `src/config/database.js` e `src/routes/LabRoutes/index.js`. A estrutura e manifestos foram recuperados dos HTMLs fornecidos. O ZIP foi consultado apenas para confirmar caminhos de documentação, sem alteração.

**Regra final:** preservar a estrutura técnica comprovada, adaptar o domínio, corrigir falhas conhecidas e documentar qualquer exceção antes de implementá-la.
