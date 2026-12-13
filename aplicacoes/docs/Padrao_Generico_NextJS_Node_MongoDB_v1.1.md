# Padrão de desenvolvimento de aplicações Next.js + Node.js + MongoDB

**ID:** STACK-001 · **Versão:** 1.1 — revisão normativa · **Data:** 12/12/2026  
**Escopo:** aplicações web com Next.js App Router, React, TypeScript, Node.js/Express, MongoDB/Mongoose e, quando necessário, Mock Server independente.  
**Natureza:** manual normativo reutilizável, independente de domínio de negócio. Não é um projeto executável nem uma homologação de versões.

Derivado dos cinco documentos consolidados no arquivo `Padrao_Consolidado_NextJS_Node_MongoDB.md`, originalmente produzidos para uma aplicação específica. As referências históricas a CloudExpertLabs e API Material Cloud Expert School explicam a origem das convenções; não são dependências do novo projeto. Esta edição remove marcas, fases, telas, rotas, dados e procedimentos de publicação particulares. Os IDs internos de requisitos são preservados quando seus conteúdos são reaproveitados; seções específicas foram adaptadas ou omitidas. Os exemplos são ilustrativos. A organização em repositórios, versões, infraestrutura, regras de negócio e fornecedores externos devem ser definidos para cada projeto.

**Decisões desta edição, sujeitas à revisão:** nomes genéricos `frontend/`, `backend/`, `mock/`; `middlewares/` no plural para resolver divergência das fontes; Mock Server opcional, habilitado quando o projeto requer simulação persistente ou isolamento de integrações; layouts compartilhados por jornada e perfil quando aplicáveis. MongoDB Atlas é o padrão de referência para banco gerenciado, sem obrigar uso de um serviço externo durante desenvolvimento. Nenhuma versão numérica de biblioteca ou runtime é fixada por este manual. A seleção é dinâmica e obrigatoriamente validada por projeto (COMP-001/002).

**Histórico da revisão 1.1:** FE-PAGE-001 torna obrigatório o par `page.tsx` / `main.tsx` em todas as páginas; COMP-001 e COMP-002 estabelecem avaliação prévia, matriz, validação e reprodução do conjunto de dependências. As cinco seções e demais regras da edição 1.0 foram preservadas, com ajustes nas referências e exemplos afetados.

## Índice

1. [Instruções para agentes](#agentes)
2. [Arquitetura e desenvolvimento](#arquitetura)
3. [Criação e expansão incremental](#criacao)
4. [Mock Server, integrações e evolução](#mock)
5. [Implementação nativa do Next.js](#next)

---
<a id="agentes"></a>

## 1. Instruções para agentes — AGENTS

### 1.1. Missão e precedência

O agente DEVE implementar e evoluir a aplicação sem descaracterizar a arquitetura estabelecida neste manual. Antes de modificar código, ler as cinco seções, README, árvore real, contratos, especificações funcionais e decisões do projeto. A solicitação vigente determina o incremento autorizado. Se uma regra funcional estiver ausente, marcar PENDENTE; se houver conflito entre requisitos, registrar a divergência e não alterar silenciosamente a baseline. Não confundir exemplo de implementação com requisito aprovado.

- **DEVE:** regra obrigatória. **PODE:** recurso condicionado à necessidade. **NÃO DEVE:** prática proibida. **PENDENTE:** decisão a validar.
- Preservar Next.js App Router, React, TypeScript, Axios, Styled Components, Context/Provider, Loading próprio, Node.js/Express, CommonJS e MongoDB/Mongoose. Não substituir bibliotecas centrais sem aprovação.
- Não copiar regras de negócio, credenciais, telas ou dados de outros projetos. Não criar funcionalidades sem requisito, nem inventar contratos, integrações, perfis ou estados.
- Não apagar dados, sobrescrever alterações locais, resetar ambiente, publicar, fazer push ou ativar serviços reais sem autorização. Não usar comandos de limpeza específicos de outro repositório.

### 1.2. Preparar e inventariar

1. Identificar aplicações, versões de runtime, manifestos, lockfiles, configurações, scripts e portas. Registrar a árvore existente antes de modificar.
2. Ler especificações de telas e fluxos completos, inclusive destinos de ações, perfis, dados, permissões, estados, transições e falhas.
3. Antes de instalar, gerar scaffolding ou implementar, avaliar a compatibilidade da stack conforme COMP-001 e COMP-002. Em projeto existente, avaliar a baseline e preservar o conjunto aprovado se continuar adequado; não atualizar por rotina. Verificar `.env.example` e preservar ambientes locais. Não revelar valores de segredos. Usar `npm ci` com lockfile aprovado e consistente; resolver conflitos de forma explícita, sem forçar instalação.
4. Identificar os provedores habilitados e suas configurações. Em modo mock, não conectar a serviços reais. Não interromper processos desconhecidos para liberar portas.

#### 1.2.1. Portão obrigatório de compatibilidade [COMP-001 / COMP-002]

O agente DEVE iniciar cada novo projeto pela avaliação conjunta das versões estáveis e suportadas do runtime, frameworks, bibliotecas, ferramentas de desenvolvimento e banco. Consultar fontes oficiais atuais, requisitos de `engines`, `peerDependencies`, dependências transitivas, notas de lançamento e avisos de segurança. Priorizar o conjunto mais estável, seguro e mutuamente compatível, não a versão mais recente isoladamente. Não fixar números de versão neste manual nem escolher automaticamente a versão histórica de uma referência.

Antes de implementar funcionalidades, registrar a matriz de compatibilidade em `docs/MATRIZ_COMPATIBILIDADE.md`, validar a instalação e uma aplicação mínima integrada, e registrar a baseline aprovada nos manifestos, lockfiles e configuração do runtime. É permitido criar uma estrutura mínima exclusivamente para essa prova técnica. Não avançar com conflitos não resolvidos, nem usar `--force`, `--legacy-peer-deps` ou `npm audit fix --force` como solução. Se a validação estiver bloqueada, registrar PENDENTE/BLOQUEADO e não afirmar compatibilidade comprovada.

A cada incremento, revisar se novas dependências ou mudanças de ambiente afetam a baseline. Se não houver mudança necessária, reutilizar as versões aprovadas; se houver, repetir a avaliação e validação do conjunto afetado, atualizar a matriz e registrar o histórico. A seção 2, COMP-001/002, contém o procedimento e os critérios completos.

### 1.3. Planejar e implementar cada incremento

Inventariar recursos reutilizáveis nas aplicações ativas. Produzir matriz por arquivo e requisito com **CRIAR**, **ATUALIZAR**, **REUTILIZAR**, **NÃO APLICÁVEL** ou **PENDENTE**. Mapear entidade, contrato, estado inicial, atores, autorização, regras, erros, transições e condições terminais. Implementar apenas os recursos necessários, preservando interfaces e compatibilidade.

A sequência preferida para fluxos persistentes é contrato → model/repository → controller → rota/middleware → função HTTP em `auth/` → tipos, estado e UI. Se houver Mock Server, incluir contrato interno, adapter, fixtures, persistência, cenários e testes. Telas exclusivamente visuais não exigem criar endpoints ou modelos.

Cada rota de página DEVE possuir `page.tsx` (Server Component, entrada da rota que renderiza Main) e `main.tsx` (conteúdo da tela; Client Component quando houver interatividade), inclusive a rota inicial e páginas simples. Nunca adicionar `use client` ou JSX de interface diretamente em `page.tsx`; proteção cliente por HOC deve envolver Main ou ficar em layout/provider cliente. Consultar FE-PAGE-001.

Manter um único componente para cada responsabilidade global (transporte HTTP, tema, layout compartilhado, proteção, Loading). Usar JSX explícito e componentes React nativos; HTML/JSON de protótipos é referência, não motor de execução da aplicação. Páginas subordinadas a um layout não recriam header/menu/providers. Não adicionar dependências sem consumidor real e justificativa conforme o catálogo.

### 1.4. Executar, validar e entregar

Quando houver Mock Server, iniciar Mock → Back-end → Front-end; sem mock, validar MongoDB autorizado → Back-end → Front-end. Usar portas documentadas e logs separados. Verificar saúde HTTP e depois fluxos funcionais; saúde não prova autenticação nem persistência.

Executar scripts existentes de typecheck, lint, build, testes de unidade, contrato, integração e navegador conforme impacto. Validar sucesso, erro, sessão, autorização por recurso, recarga, persistência e regressões de fluxos anteriores. Não declarar testes ou homologação que não foram realizados. Se faltar ferramenta, configuração ou serviço, registrar o bloqueio e a evidência disponível.

A entrega DEVE registrar arquivos modificados e reutilizados, contratos, dependências, variáveis (nomes, nunca valores secretos), migrações, comandos, resultados, pendências, exceções e como iniciar/parar serviços quando pertinente. Não promover provedores reais nem realizar publicação sem aprovação do ambiente e dos critérios de aceitação.

---
<a id="arquitetura"></a>

## 2. Arquitetura e desenvolvimento — ARQ-001

### 1. Objetivo e força normativa [ARQ-01]

Preservar a organização, os mecanismos reutilizáveis e a filosofia das referências estruturais, substituindo páginas, identidade visual, entidades, regras e endpoints pelo domínio de cada nova aplicação. Os exemplos a seguir não determinam funcionalidades de negócio. O Front-end e o Back-end são aplicações independentes; o Mock Server é uma extensão opcional de desenvolvimento (seção 4).

### 2. Arquitetura geral [ARQ-02]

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
| Banco de dados | MongoDB com Mongoose (ODM) obrigatório; Atlas como referência de hospedagem; eventual SQL complementar exige decisão |
| Estado compartilhado | React Context API |
| Estilo | Styled Components |
| Dependências | npm e package-lock.json |

### 3. Árvore do Front-end [FE-01]

```text
frontend/
├── public/
│   ├── favicon.ico
│   └── [recursos da identidade da aplicação]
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
│       │   └── main.tsx
│       ├── components/ErrorFallback.tsx (correção proposta)
│       ├── layout.tsx
│       ├── Loading.tsx
│       ├── error.tsx
│       ├── page.tsx
│       └── main.tsx
├── .env.example
├── .env.local (não versionado)
├── .gitignore
├── .nvmrc                        # Node.js aprovado na matriz
├── next.config.mjs
├── tsconfig.json
├── prettier.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

A nomenclatura histórica `@types/` foi preservada. Como o App Router reserva o prefixo `@` para slots de rotas paralelas, verificar o comportamento no build da versão escolhida; se necessário, registrar a adaptação para `_types/` e atualizar todos os imports, sem manter as duas estruturas.

A árvore usa exclusivamente o Loading global próprio em `Loading.tsx`. Se um segmento precisar da convenção Next `loading.tsx`, esse arquivo deve apenas renderizar o mesmo componente global, sem criar outro indicador. Não criar os dois arquivos na mesma pasta, inclusive em sistemas de arquivos que ignoram maiúsculas/minúsculas: se for necessário um adaptador na raiz, mover o componente global para `components/Loading.tsx` e atualizar os imports, registrando a mudança. Não criar diretórios vazios só para reproduzir a árvore.

#### 3.1. Responsabilidades [FE-01.1]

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

#### 3.2. Organização de páginas [FE-01.2]

**FE-PAGE-001 — Separação obrigatória entre entrada da rota e conteúdo da página.**

Toda rota navegável implementada como página do App Router DEVE conter, no mínimo, os dois arquivos irmãos `page.tsx` e `main.tsx`, inclusive páginas estáticas, simples e a página inicial. A exigência é uma convenção deste padrão, não uma imposição do Next.js.

- `page.tsx`: Server Component, sem diretiva `'use client'`. Importa Main e o renderiza; pode declarar metadados/SEO, resolver parâmetros, executar preparação de dados no servidor e passar props serializáveis para a fronteira cliente. Não implementa diretamente conteúdo visual, formulários, hooks cliente ou eventos. Redirecionamento e verificações de servidor, quando necessários, devem respeitar o contrato aprovado.
- `main.tsx`: componente Main com o conteúdo efetivo da tela e composição de componentes locais/compartilhados. Usa `'use client'` quando precisar de estado, efeitos, Context cliente, eventos ou APIs do navegador. Se for estático e não necessitar de interatividade, pode continuar Server Component. Não importar segredos, Mongoose ou código exclusivamente servidor em módulos cliente. As regras de negócio privadas permanecem na API Express.
- Componentes adicionais, hooks, estilos locais ou centralizados podem ser extraídos conforme necessidade. O layout compartilhado mantém header, menu e providers, sem duplicação. `route.ts`, `layout.tsx`, `loading.tsx` e demais arquivos especiais que não representam páginas não exigem Main.

```tsx
// page.tsx — Server Component
import Main from './main';

export default function Page() {
  return <Main />;
}
```

```tsx
// main.tsx — exemplo interativo
'use client';

import { useState } from 'react';

export default function Main() {
  const [nome, setNome] = useState('');

  return (
    <div>
      <label htmlFor="nome">Nome</label>
      <input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} />
    </div>
  );
}
```

Em uma rota protegida por HOC cliente, manter o mesmo `page.tsx` e exportar o Main protegido em `main.tsx` (ou usar a proteção compartilhada do layout, se já existente):

```tsx
// main.tsx — exemplo de fronteira protegida
'use client';

import withAuth from '@/app/withAuth';

function Main() {
  return <div>Conteúdo protegido</div>;
}

export default withAuth(Main);
```

O HOC é proteção de interface; a autorização efetiva permanece no servidor. A importação de um Client Component por `page.tsx` não transforma a página em Client Component. O conteúdo cliente pode participar da pré-renderização HTML e ser hidratado no navegador. A rota final deve corresponder ao mapa aprovado, não a nomes herdados de outro domínio.

### 4. Dependências Front-end [FE-02]

#### Política normativa de seleção de bibliotecas (aplica-se também ao Back-end)

O catálogo é uma lista de soluções autorizadas, não uma lista de instalação integral. A presença no catálogo não cria um requisito funcional.

- **BASE:** instalar e utilizar desde a fundação da aplicação; não substituir sem aprovação.
- **CONDICIONAL:** instalar apenas quando um requisito aprovado exigir o recurso e o recurso for efetivamente implementado. Se a solução catalogada atender ao requisito, ela é o padrão a utilizar, não uma sugestão de troca por biblioteca equivalente.
- **EXCLUÍDA:** não instalar, importar ou configurar no escopo atual. Reintrodução exige aprovação explícita.
- **NATIVO:** usar a funcionalidade da plataforma, sem instalar pacote redundante.

Antes de acrescentar uma dependência, registrar requisito, recurso necessário, pacote escolhido, ambiente (cliente, servidor ou desenvolvimento), versão e justificativa. Verificar se a base ou a plataforma já fornece o recurso. Não instalar alternativas concorrentes para a mesma responsabilidade; complementos que entregam recursos distintos são permitidos quando justificados. Se o catálogo não atender, propor extensão antes de instalar. Remover dependências diretas que deixarem de ter uso, verificando scripts, imports e build; dependências transitivas legítimas não são proibidas. Manter package-lock.json e instalação reproduzível.

#### 4.0. Base obrigatória e recursos condicionais transversais

O catálogo abaixo define responsabilidades e classes, não versões. Os números históricos permanecem no documento consolidado de origem e não são parâmetros de instalação. Selecionar versões conforme COMP-001/002; não atualizar silenciosamente versões major nem instalar todo o catálogo.

| Biblioteca | Classe | Gatilho / responsabilidade |
|---|---|---|
| next | BASE | Base App Router |
| react / react-dom | BASE | Base de interface; alinhar com Next |
| typescript | BASE | Obrigatória, strict |
| axios | BASE | Instância centralizada |
| styled-components | BASE | Estilização e Loading global |
| react-error-boundary | BASE | Fallback global |
| sweetalert2 / sweetalert2-react-content | CONDICIONAL | Quando houver alertas/confirmações; complemento React somente se conteúdo React for necessário |
| react-modal | CONDICIONAL | Quando houver modal; padrão único de modais |
| react-icons | CONDICIONAL | Quando houver ícones na interface |
| js-cookie | CONDICIONAL | Apenas cookies não sensíveis, quando necessário |
| eslint / eslint-config-next | BASE | Lint compatível com Next |
| prettier | BASE | Formatação |
| @types/node, @types/react, @types/react-dom | BASE | Tipagem da base; @types/js-cookie somente se js-cookie for usado |
| eslint-config-prettier / eslint-plugin-prettier | BASE | Integração de formatação |

#### 4.1. Dependências condicionais [FE-02.1]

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

#### 4.2. Dependências excluídas ou restritas [FE-02.2]

- `@azure/storage-blob`: excluído do Front-end e Back-end; Azure Blob Storage não faz parte desta baseline. Provedor alternativo de armazenamento permanece pendente.
- Tailwind CSS e outras soluções concorrentes de estilização: não adotar; Styled Components é o padrão obrigatório.
- `moment`, `moment-timezone`, `react-slick`, `slick-carousel`: excluídos como alternativas redundantes no escopo atual. Para datas e fusos, usar date-fns quando necessário e recursos nativos Intl quando suficientes.


- `react-loading`: não utilizar; substituído pelo componente global próprio.
- `crypto`, `fs` e `path` publicados como pacotes: não instalar para substituir módulos nativos Node; nunca usar recursos Node no navegador sem necessidade.
- `mongoose`, `bcryptjs`, `jsonwebtoken`, `nodemailer`, `cors`, `dotenv`: não copiar para o cliente. Operações privadas pertencem à API.
- `babel-plugin-styled-components`: avaliar necessidade; a referência já habilita o compilador Styled Components em `next.config.mjs`.
- `@types/styled-components`: não instalar automaticamente quando a versão selecionada de Styled Components já fornecer tipos próprios; verificar compatibilidade se necessário.
- Remover `services/api.d.ts` legado caso contenha apenas `declare module 'axios';`, pois Axios já fornece tipos e essa declaração pode degradar a tipagem.

### 5. Layout, tema e renderização [FE-03]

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

`theme.ts` define tokens de cor, tipografia, espaçamento e estados visuais da aplicação. `global.ts` utiliza `createGlobalStyle`. `styled.d.ts` estende o tema do Styled Components. Estilos de tela usam tokens do tema, não copiam a paleta nem os ajustes de React Flow do projeto anterior. Header, menu e estados de perfil devem seguir o design aprovado nas especificações do projeto.

### 6. Context, Provider e persistência [FE-04]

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
| Dados privados, documentos, informações pessoais sensíveis | API e armazenamento autorizado; não persistir indiscriminadamente no browser |

Chaves devem ser únicas, com namespace (`aplicacao:v1:preferencia:tema`). A referência tem colisão de `dbBlocosCursos` em dois estados; não reproduzir. Tratar JSON inválido, quota e indisponibilidade de storage; detectar `window` dentro de operação segura, não no carregamento do módulo. Cookies de fallback apenas para preferências pequenas e não sensíveis. Distinguir hidratação de ausência de sessão para evitar redirecionamento prematuro. Não duplicar dados derivados nem tornar Context repositório de toda a aplicação.

### 7. Loading, tratamento de erros, alertas e modais [FE-05]

#### 7.1. Loading [FE-05.1]

Preservar `Loading.tsx`, componente próprio com Styled Components, `keyframes`, overlay fixo e mensagem Carregando. Adaptar cores ao tema e respeitar redução de movimento. Deve ser acionado durante operações que realmente bloqueiam a interação; operações menores podem usar feedback local sem duplicar o componente global. Garantir encerramento em sucesso e erro via `finally`. Usar `role="status"` e texto acessível. Não instalar `react-loading`.

#### 7.2. Erros [FE-05.2]

Manter `react-error-boundary` e `error.tsx`. Há conflito técnico no código antigo: `error.tsx` usa `FallbackProps` da biblioteca, mas o App Router fornece `error` e `reset`. Separar um componente `components/ErrorFallback.tsx` que recebe `FallbackProps` e o arquivo especial `error.tsx` que recebe o contrato do Next. Ambos podem compartilhar a apresentação. Fallback deve permitir tentar novamente ou retornar à rota adequada; em produção não exibir stack, segredos ou mensagens internas. Erros de requisição e eventos assíncronos exigem tratamento explícito; ErrorBoundary não é substituto de `try/catch`.

#### 7.3. AlertService [FE-05.3]

Preservar `utils/AlertService.tsx`, `sweetalert2`, `sweetalert2-react-content` e as funções `showAlert(title,text)`, `showSuccess(title,text)`, `showError(title,...)` e `showConfirm(title,text,confirmButtonText,cancelButtonText): Promise<boolean>`. Preferir texto seguro em `showError`; HTML somente estático ou sanitizado. Não repetir chamadas Swal em cada tela. Confirmação é obrigatória quando a ação destrutiva exigir consentimento; cancelar não executa a ação.

#### 7.4. Modais [FE-05.4]

Preservar React Modal e `useModal.ts` (abertura, fechamento e mensagens). Configurar `setAppElement` para a raiz real fora do portal, evitar fallback que oculte o próprio modal. Garantir foco inicial, retorno de foco, Escape quando permitido, rótulo e fechamento acessível. Não criar bibliotecas paralelas de modal sem aprovação.

### 8. Services e funções de API [FE-06]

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

### 9. Proteção das páginas [FE-07]

Preservar `withAuth/index.tsx`, com os três HOCs existentes: `withAuth` (sessão), `withAdminAuth` (admin), `withRoleAuth` (perfil permitido). Todos compartilham `useContext`, `useRouter`, `useEffect`, renderização condicional; `useMemo` da referência pode ser preservado quando útil, não é requisito de segurança. Usar tipos genéricos em vez de `any` para props. PODE extrair a lógica comum para função interna sem mudar a interface pública.

Condições: enquanto inicializa, exibir Loading; se não autenticado, redirecionar à rota de login aprovada; se autenticado sem permissão, não renderizar conteúdo protegido e direcionar à resposta adequada; se permitido, renderizar o componente com suas props. Usar perfil confirmado pelo servidor, não um valor arbitrário de localStorage. Validações específicas de negócio não são sinônimo de autenticação. A referência usa `admin` e `teacher`; esses valores não devem ser copiados ao novo domínio. Os perfis definitivos devem vir da documentação funcional.

Aplicar HOC cliente em `main.tsx` ou na fronteira cliente do layout, nunca transformar `page.tsx` em Client Component. A API DEVE conferir autenticação, autorização e propriedade do recurso em cada operação protegida. Nenhum HOC é barreira de segurança suficiente.

### 10. Hooks, tipos e convenções [FE-08]

| Hook original | Uso |
|---|---|
| useDocumentLoaded | Recursos que exigem documento carregado |
| useStorage | Preferências persistíveis |
| useModal | Controle de modal |
| usePasswordVisibility | Visibilidade dos campos de senha; não persistir senha |

Manter tipos compartilhados em `@types/`; tipos locais próximos ao uso. Não utilizar `any` para contornar contratos. Preservar aliases `@/*` → `src/*` e `@public/*` → `public/*`. `tsconfig.json` deve usar strict e noEmit; demais parâmetros conforme compatibilidade. Prettier original: ponto e vírgula, aspas simples, indentação 2, trailing comma all, largura 80, LF. Componentes PascalCase, hooks prefixo use, funções camelCase, rotas conforme mapa aprovado. Escolher uma convenção consistente para novos domínios sem renomear a estrutura base arbitrariamente.

### 11. Back-end — estrutura [BE-01]

A referência histórica usa Node.js, Express, JavaScript, CommonJS, Mongoose, `src/index.js`, `config/database.js`, `controller/`, `model/`, `routes/` e `utils/`. Preservar as responsabilidades e nomes das pastas. A estrutura abaixo inclui `middlewares/` como extensão de segurança proposta, necessária para não duplicar verificações em controllers.

```text
backend/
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
├── .nvmrc                        # Node.js aprovado na matriz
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

Não copiar módulos de cursos, simulados e vagas. Os domínios serão derivados dos requisitos da aplicação. Não introduzir automaticamente NestJS, TypeScript no servidor ou novas camadas de repository/service sem aprovação; pode-se propor extração de lógica complexa se necessária.

### 12. Dependências Back-end [BE-02]

| Pacote | Uso |
|---|---|
| express | BASE — API HTTP |
| cors | BASE — Origem permitida configurada |
| dotenv | BASE — Configuração de ambiente |
| mongoose | BASE — ODM para MongoDB Atlas; schemas, consultas e persistência |
| bcryptjs | CONDICIONAL — Hash de senha, nunca criptografia reversível |
| jsonwebtoken | BASE — emissão e validação JWT no servidor; revisar versão segura |
| axios | CONDICIONAL — Integrações HTTP necessárias |
| nodemailer | CONDICIONAL — instalar quando envio de e-mail for implementado |
| nodemailer-express-handlebars | CONDICIONAL — Templates de e-mail se necessários |
| date-fns | CONDICIONAL — Datas, quando necessário |
| moment-timezone | EXCLUÍDA — usar Intl nativo e date-fns quando necessário |
| nodemon (dev) | BASE — Reinício local |
| body-parser | EXCLUÍDA — usar express.json/urlencoded embutidos |
| crypto, fs, path | NATIVO — usar módulos nativos `node:crypto`, `node:fs`, `node:path` |

Mongoose é BASE para a variante com MongoDB real. Em uma distribuição exclusivamente mock, sua instalação pode ser adiada conforme a seção 4; não inicializar conexão real nesse modo. A seleção de versões finais deve considerar compatibilidade e vulnerabilidades; não tratar as versões antigas como versões de produção aprovadas. O projeto antigo contém `cronJob.js` e `generateCodes.js`; só recriar quando houver requisito correspondente. Códigos de segurança precisam de aleatoriedade criptográfica.

### 13. Inicialização, rotas, controllers e models [BE-03]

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

Controller não deve confiar em IDs ou perfis fornecidos pelo cliente. Validar entrada, usar identidade autenticada, aplicar regra de negócio e retornar apenas campos permitidos. Em Express 4, encaminhar rejeições assíncronas com `try/catch` e `next(error)` ou wrapper equivalente. Models devem definir restrições, índices e integridade conforme banco confirmado. Não permitir atualização de campos arbitrários. MongoDB com Mongoose é o padrão; Atlas é a referência de hospedagem gerenciada; usar Mongoose (ODM, não ORM relacional) com schemas próprios, sem copiar schemas de outro domínio. Para SQL, definição de driver/ORM e migrações permanece pendente.

Contrato de API proposto para padronização: sucesso usa status HTTP adequado e payload tipado por endpoint; erro usa objeto estável `{ "code": "FORBIDDEN", "message": "Acesso não permitido" }`. Não misturar formatos sem documentar. Status 400 entrada inválida, 401 sessão inválida, 403 acesso negado, 404 recurso indisponível, 409 conflito, 500 erro inesperado. Endpoints e formato final devem ser registrados na documentação de contratos.

### 14. Segurança e variáveis de ambiente [SEC-01]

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

`DATA_URL`, `AUTH_JWT`, `EMAIL_USERNAME`, `EMAIL_PASSWORD` e `PORT` aparecem na referência Back-end; `CLIENT_URL` normaliza o nome histórico `CLIENT_URL3`. Adequar os nomes definitivos ao contrato de configuração. `.env.example` é versionado sem segredos; `.env` e `.env.local` não são versionados. Validar configurações obrigatórias no boot. Não logar senhas, tokens, strings de conexão ou documentos privados.

Sessão: preferir cookies HttpOnly, Secure em produção, SameSite conforme topologia, proteção CSRF para operações mutáveis e CORS com lista explícita de origens; validar JWT: verificar assinatura, algoritmo e expiração no servidor. O mecanismo final de emissão/refresh deve ser documentado antes de implementar login. Verificar permissões e acesso a cada recurso. Hash de senhas com parâmetros adequados; rate limit de login e recuperação, uploads com limites e validação; dados pessoais minimizados. Azure Blob Storage está excluído. Envio de e-mail, quando necessário, ocorre exclusivamente no servidor. Para futuro armazenamento externo, definir provedor e autorização antes da implementação. Não copiar URLs ou credenciais antigas.

### 15. Configuração, qualidade e operação [OPS-01]

`next.config.mjs` preserva `reactStrictMode: true` e `compiler.styledComponents: true` quando compatíveis. A referência aplica no-cache global; ajustar apenas respostas privadas/dinâmicas que exigem isso, não desabilitar cache de todos os assets por padrão. `README.md` deve registrar instalação, configuração, scripts, arquitetura e procedimentos de teste. Não copiar `_document.tsx` legado do Pages Router para uma aplicação exclusivamente App Router sem justificativa.

| Comando | Aplicação | Finalidade |
|---|---|---|
| npm ci | ambas | Instalação reproduzível após lockfile |
| npm run dev | ambas | Desenvolvimento (Next / nodemon) |
| npm run build | Front-end | Build de produção |
| npm start | ambas | Inicialização de produção |
| npm run lint | Front-end | Verificação estática |
| npm run format | Front-end | Prettier |

Scripts novos de testes e CI deverão ser definidos; as referências não demonstram suíte automatizada completa. Antes de liberar, executar build, lint, checagem TypeScript, testes de API e testes de fluxo. Registrar o Node.js LTS suportado e aprovado para o projeto em `.nvmrc` (ou equivalente), `engines` e matriz COMP-002; não há versão de runtime aprovada neste manual. Docker e provedor de deploy ainda pendentes.

### 16. Registro de correções herdadas da referência [DEC-01]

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

### 16.1. Avaliação dinâmica de versões [COMP-001]

**Obrigatória antes da implementação inicial e antes de incluir, substituir ou atualizar dependências, runtime ou banco.** O critério é a estabilidade do conjunto integrado. Não existe uma versão universalmente mais estável para todos os projetos. Selecionar versões estáveis, suportadas e seguras, admitindo versões anteriores ainda mantidas quando a compatibilidade justificar. Preferir Node.js LTS suportado, não usar pré-lançamentos (alpha, beta, RC, canary, nightly) sem autorização expressa. Não usar versões sem suporte como solução padrão de conflito.

Procedimento:

1. Inventariar aplicações ativas, versões instaladas (se existirem), runtime, npm, banco, bibliotecas BASE e recursos CONDICIONAIS efetivamente requeridos, sistema operacional, ambiente CI/deploy e lockfiles.
2. Consultar documentação oficial, registro npm, políticas de suporte/LTS, release notes, guias de migração, requisitos de `engines`/`peerDependencies`, dependências transitivas e avisos oficiais de segurança. Exemplos de fontes: [Node.js](https://nodejs.org/), [npm](https://www.npmjs.com/), [Next.js](https://nextjs.org/docs), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Styled Components](https://styled-components.com/docs), [Express](https://expressjs.com/), [Mongoose](https://mongoosejs.com/docs/), [MongoDB](https://www.mongodb.com/docs/), [Axios](https://axios-http.com/docs/intro). Registrar URL, data consultada e restrições concretas. Estas referências não constituem verificação atual de versões pelo manual.
3. Comparar conjuntos candidatos completos: requisitos do Next.js sobre Node/React/React DOM/TypeScript, dependências de UI, SSR, plugins de lint, Express/middlewares, Mongoose/driver/MongoDB, autenticação, integrações e ferramentas. Identificar intervalos incompatíveis, APIs removidas, módulos ESM/CommonJS, vulnerabilidades e dependências nativas conforme ambiente.
4. Selecionar o conjunto que satisfaz conjuntamente os requisitos, com justificativa de estabilidade, manutenção, segurança, compatibilidade e menor risco de regressão. Não escolher `latest` indiscriminadamente; não introduzir pacotes redundantes nem dependências condicionais sem requisito. Se não houver interseção segura, registrar alternativas, bloqueio e decisão necessária.
5. Registrar a matriz preliminar (COMP-002) antes de instalar ou gerar a aplicação definitiva. Usar um ambiente isolado ou estrutura mínima de prova para validar os candidatos, preservando lockfiles e ambientes existentes até aprovação.
6. Validar instalação limpa, resolução de pares/transitivas, lint, typecheck, build e inicialização das aplicações ativas. Validar SSR/hidratação e Styled Components, uma requisição HTTP front → back e, conforme ambiente ativo, conexão e operação de teste em MongoDB autorizado ou persistência Mock. Testar autenticação e demais integrações quando aplicáveis. Revisar avisos de segurança (`npm audit`, quando disponível) e riscos residuais; registrar comandos, ambiente e resultado. Instalação sem erro não comprova integração funcional.
7. Aprovar tecnicamente somente o conjunto com evidências suficientes e sem incompatibilidades impeditivas. Se algo não puder ser verificado, marcar PENDENTE/BLOQUEADO, não declarar homologação. Registrar a baseline reproduzível antes da implementação funcional.

**Proibições:** usar `npm install --force`, `npm install --legacy-peer-deps`, `npm audit fix --force` ou configuração equivalente para mascarar conflitos; desabilitar verificações de tipos/compatibilidade para obter build verde; modificar lockfiles manualmente para esconder erros; atualizar todas as bibliotecas sem análise. Eventual exceção técnica precisa de justificativa, aprovação e teste, nunca de ocultação de incompatibilidade.

### 16.2. Matriz e reprodução da baseline [COMP-002]

Manter `docs/MATRIZ_COMPATIBILIDADE.md` e `docs/HISTORICO_DEPENDENCIAS.md` por projeto (ou caminho central equivalente em repositórios separados). O documento de arquitetura continua sem números fixos. A matriz deve registrar, por pacote/componente e aplicação: versão candidata e selecionada, estabilidade/suporte, restrições de versões relacionadas, fontes oficiais e data, vulnerabilidades/riscos, justificativa, teste/evidência, situação (`PENDENTE`, `VALIDADO`, `BLOQUEADO`, `NÃO APLICÁVEL`). A tabela abaixo é um modelo de relações, não uma seleção de versões; desdobrar linhas agrupadas em uma linha por pacote real.

| Componente | Compatibilidade mínima a verificar | Versão selecionada | Evidência / situação |
|---|---|---|---|
| Node.js / npm | LTS, engines, ambiente de build e deploy, lockfile | A avaliar | PENDENTE |
| Next.js | Node, React, React DOM, TypeScript, App Router | A avaliar | PENDENTE |
| React / React DOM | Alinhamento entre si, Next e peers da UI | A avaliar | PENDENTE |
| TypeScript / @types | Next, React, Node e tipos fornecidos pelos pacotes | A avaliar | PENDENTE |
| Styled Components | React, Next, SSR, hidratação e tipos | A avaliar | PENDENTE |
| Axios | Node/navegador, TS, ESM/CommonJS conforme aplicação | A avaliar | PENDENTE |
| Express / CORS / dotenv | Node, middleware, APIs e CommonJS | A avaliar | PENDENTE |
| Mongoose | Node, driver MongoDB, servidor/Atlas e APIs | A avaliar | PENDENTE |
| MongoDB / driver | Versão do servidor, compatibilidade oficial do driver/ODM | A avaliar | PENDENTE |
| JWT / Bcryptjs | Node, CommonJS e contratos de autenticação, quando aplicáveis | A avaliar | PENDENTE |
| Nodemailer e integrações | Node, protocolo/provedor e plugins, quando aplicáveis | A avaliar | PENDENTE |
| ESLint / eslint-config-next / Prettier | Next, TS, plugins, formato de configuração | A avaliar | PENDENTE |
| Demais bibliotecas BASE ou CONDICIONAIS | Peers, engines, transitivas, ambiente e requisito ativo | A avaliar | PENDENTE |
| Mock Server (se ativo) | Node, Express, clientes HTTP, contratos e persistência | A avaliar | PENDENTE |

| Artefato do projeto | Registro obrigatório |
|---|---|
| `package.json` | Versões ou intervalos aprovados; `engines` coerente com runtime validado |
| `package-lock.json` | Resolução exata direta e transitiva, gerada por npm e versionada |
| `.nvmrc` ou equivalente | Versão concreta do Node.js aprovada; coerente com CI/deploy |
| `docs/MATRIZ_COMPATIBILIDADE.md` | Versões selecionadas, restrições cruzadas, fontes, datas e evidências |
| `docs/HISTORICO_DEPENDENCIAS.md` | Versões anteriores/novas, razão da mudança, impacto, testes, decisão e rollback |

Usar `npm ci` para reproduzir o lockfile aprovado em desenvolvimento/CI. Quando for necessário mudar dependências, gerar novo lockfile com npm após avaliação, revisar diff e repetir testes relevantes; não descartar o lockfile para resolver conflitos sem investigação. Registrar versão do npm e MongoDB utilizados nos testes, além do Node. Se aplicações independentes usarem runtimes diferentes por necessidade comprovada, documentar a combinação e validar a comunicação entre elas. O Mock segue a versão suportada do Back-end por padrão.

A cada tela, revisar impacto nas dependências: se o conjunto aprovado permanecer suficiente, não reinstalar nem atualizar sem necessidade. Reavaliar também quando surgirem avisos de segurança, fim de suporte, alteração de infraestrutura ou falhas de compatibilidade. O histórico deve permitir retorno à baseline anterior segura, incluindo manifestos, lockfiles e configuração. Não confundir uma validação histórica com garantia permanente de compatibilidade.

### 17. Matriz de aceitação e prevenção de regressão [QA-01]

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
| QA-016 | FE-PAGE-001 | Todas as páginas têm `page.tsx` servidor e `main.tsx`; conteúdo e hooks cliente fora de page; build e navegação válidos |
| QA-017 | COMP-001/002 | Matriz atual, fontes e evidências, conjunto aprovado, lockfiles e runtime reproduzíveis; nenhum conflito mascarado |

### 18. Governança de mudanças [GOV-01]

Antes de criar um módulo, identificar requisito de negócio, rota, perfil, estados, componentes, funções de API, modelos, permissões e critérios de aceitação. Reutilizar os padrões existentes antes de propor novos. Registrar exceção com ID, motivo, impacto, arquivos, alternativa, aprovação e testes. Não substituir arquitetura, bibliotecas centrais ou mecanismos globais silenciosamente. Não marcar requisito como implementado sem evidência. Se a documentação de telas ou banco conflitar com esta baseline, registrar a divergência e solicitar decisão, em vez de inventar solução de negócio.

Modelo de registro: `RT-[FE|BE|SEC]-NNN`, título, descrição, fonte, obrigatoriedade, arquivos afetados, critérios de aceitação, status e histórico de alteração. IDs devem permanecer estáveis; novos requisitos não renumeram os existentes.

### 19. Pendências explícitas [GOV-02]

- Versões finais de Next, React, Node, Express e demais dependências após revisão de compatibilidade e segurança.
- Repositórios separados ou monorepo; infraestrutura, CI/CD e ambientes.
- MongoDB/Mongoose definidos como baseline; hospedagem, models, relacionamentos, transações e eventual SQL complementar dependem do projeto.
- Provedor de armazenamento de arquivos e serviço SMTP pendentes; Nodemailer condicionado à funcionalidade de e-mail.
- Contratos finais de sessão, refresh, cookies/CORS/CSRF e matriz de permissões.
- Rotas, endpoints, estados e integrações reais de cada domínio, conforme requisitos do projeto.
- Estratégia de testes automatizados, observabilidade e retenção de logs.
- Aplicações móveis e outros clientes estão fora do escopo deste manual.


---
<a id="criacao"></a>

## 3. Criação e expansão incremental — CRI-001

### 1. Objetivo [CRI-01]

Criar uma aplicação a partir de uma estrutura base reutilizável e incorporar telas progressivamente. A entrada de cada tela determina os incrementos de código necessários, sem reconstruir a aplicação, alterar padrões consolidados ou criar dependências por antecipação.

A seção 2 (ARQ-001) é a referência normativa de stack, dependências, organização e segurança. Este documento define o procedimento de criação. Em caso de divergência, registrar a questão e preservar a baseline até decisão explícita. DEVE indica obrigação; PODE indica recurso condicionado à necessidade; exemplos não são requisitos de negócio aprovados.

### 2. Unidade de entrada: especificação de tela [CRI-02]

Cada tela deve ser identificada antes da geração de código. Uma imagem pode ajudar na identificação visual, mas não determina por si só contratos de API, permissões ou regras de negócio.

| Informação | Uso |
|---|---|
| ID estável e nome | Rastrear tela e arquivos, independentemente da ordem |
| Rota e perfil | Criar página e aplicar proteção apropriada |
| Estados e condições | Implementar renderização e transições |
| Componentes e estilos | Distribuir apresentação e reutilização |
| Ações e eventos | Identificar funções, navegação e operações |
| Dados e mocks | Distinguir dados locais, remotos e simulados |
| Contratos de API | Definir método, endpoint, entrada, saída e erros |
| Persistência e relações | Identificar models e acesso autorizado |
| Integrações e configuração | Determinar dependências e variáveis de ambiente |
| Critérios de aceitação | Verificar a tela e seus efeitos sobre o restante |

Campos desconhecidos devem ser marcados como pendentes. Não criar endpoints, entidades, integrações ou credenciais com base apenas na aparência de um botão. A especificação funcional aprovada para o projeto é a fonte de verdade para identidade, classificação, navegação, estados, ações, dados, componentes, estrutura, variantes, interações e mocks.

### 3. Criação inicial da aplicação [CRI-03]

1. Identificar as aplicações front-end e back-end e seus limites. A organização em monorepo ou repositórios separados permanece pendente conforme ARQ-001.
2. Avaliar as versões do conjunto completo conforme COMP-001/002, registrar matriz preliminar e validar instalação e estrutura mínima integrada antes do desenvolvimento funcional.
3. Inicializar Next.js com TypeScript e App Router; Node.js com Express e JavaScript/CommonJS usando o conjunto aprovado. Criar configurações de execução, lint, formatação, `.nvmrc` e lockfiles reproduzíveis com npm; registrar a baseline e evidências.
4. Criar a estrutura de diretórios de referência e implementar os elementos base: tema, estilos globais, layout, Context/Provider, Loading próprio, error boundary, Axios e configuração de ambiente; implementar proteção de acesso conforme contrato de sessão disponível.
5. No back-end, preparar inicialização Express, configuração Mongoose/MongoDB Atlas, CORS, processamento JSON e tratamento de erros. Configurar JWT para autenticação quando o fluxo correspondente for implementado; não simular autenticação válida em produção.
6. Criar somente as páginas e recursos de domínio fornecidos. Não preencher pastas com funções fictícias para parecer completo. Diretórios vazios podem ser registrados no inventário ou materializados quando usados.
7. Executar validações aplicáveis e registrar pendências e resultados reais.

#### 3.1. Árvore inicial do front-end [CRI-03.1]

```text
frontend/
├── public/
├── src/app/
│   ├── @types/
│   │   ├── index.d.ts
│   │   └── styled.d.ts
│   ├── auth/                     # chamadas por domínio quando necessárias
│   ├── components/
│   │   └── ErrorFallback.tsx
│   ├── hooks/
│   ├── lib/
│   ├── services/api.tsx
│   ├── store/
│   │   ├── Context.ts
│   │   └── Provider.tsx
│   ├── styles/
│   │   ├── global.ts
│   │   └── theme.ts
│   ├── utils/
│   ├── withAuth/index.tsx
│   ├── layout.tsx
│   ├── Loading.tsx
│   ├── error.tsx
│   ├── page.tsx                  # entrada servidor da primeira tela
│   └── main.tsx                  # conteúdo da primeira tela
├── .env.example
├── .gitignore
├── .nvmrc                        # Node.js aprovado na matriz
├── next.config.mjs
├── tsconfig.json
├── prettier.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

`.env.local` é criado no ambiente local, nunca versionado. Configuração ESLint conforme versão adotada. A árvore é lógica: a presença de uma pasta não obriga criar arquivos vazios ou instalar suas bibliotecas condicionais.

#### 3.2. Árvore inicial do back-end [CRI-03.2]

```text
backend/
├── src/
│   ├── config/database.js
│   ├── controller/
│   ├── model/
│   ├── routes/
│   ├── middlewares/               # proteção e erros compartilhados
│   ├── utils/
│   └── index.js
├── .env.example
├── .gitignore
├── .nvmrc                        # Node.js aprovado na matriz
├── package.json
├── package-lock.json
└── README.md
```

`.env` real não versionado. Não criar models ou endpoints de negócio sem requisito. A API pode ser preparada independentemente de as primeiras telas precisarem de comunicação remota. Não declarar conexão ao Atlas funcional sem configuração e teste reais.

### 4. Regra de distribuição [CRI-04]

| Necessidade | Destino | Ação |
|---|---|---|
| Página inicial | `src/app/page.tsx` + `src/app/main.tsx` | Criar ou integrar o par obrigatório |
| Página adicional | `src/app/[Nome]/page.tsx` + `src/app/[Nome]/main.tsx` | Criar rota Server Component e conteúdo Main, mesmo em tela simples |
| Conteúdo da página | `src/app/[Nome]/main.tsx` | Sempre obrigatório; Client Component se interativo |
| Estilos de tela | `src/app/styles/[nome].ts` | Criar ou ampliar arquivo central por tela/domínio |
| Tokens e estilos globais | `styles/theme.ts`, `styles/global.ts` | Reutilizar; alterar apenas por necessidade transversal |
| Componente compartilhado | `components/` | Reutilizar antes de criar |
| Componente exclusivamente local | Pasta da página | Manter próximo do consumidor se não reutilizável |
| Estado local | Main/componente/hook cliente local | Não promover automaticamente ao Context |
| Estado compartilhado | `store/Context.ts`, `store/Provider.tsx` | Atualizar contrato e implementação conjuntamente |
| Preferência persistível | `hooks/useStorage.ts`, `utils/storage.ts` | Chaves únicas, sem dados sensíveis |
| Hook comum | `hooks/` | Reutilizar ou criar |
| Tipos | `@types/` | Centralizar contratos compartilhados |
| Configuração Axios | `services/api.tsx` | Uma instância; não duplicar por tela |
| Requisição por domínio | `auth/[domínio]/index.ts` | Criar função tipada que usa Axios central |
| Navegação | `main.tsx`, componente ou função de navegação pertinente | Link/router cliente; redirecionamento servidor permitido no wrapper; não colocar navegação em Axios |
| Proteção de página | `withAuth/index.tsx` | HOC existente, condição apropriada |
| Loading | `Loading.tsx` | Reutilizar o único componente; convenção `loading.tsx` apenas delega se necessária |
| Erro | `error.tsx`, `components/ErrorFallback.tsx` | Respeitar contratos distintos Next/React Error Boundary |
| Alertas | `utils/AlertService.tsx` | Usar funções padronizadas quando necessário |
| Recursos públicos | `public/` | Não colocar documentos privados |
| Endpoint | Back-end `src/routes/[domínio]/index.js` | Registrar rota no servidor uma vez |
| Regra de negócio | Back-end `src/controller/[domínio]/index.js` | Validar, autorizar e processar |
| Persistência | Back-end `src/model/[domínio]/index.js` | Schema Mongoose e consultas |
| Segurança transversal | Back-end `src/middlewares/` | Verificar sessão, permissão e tratar erros |
| Integração privada | Back-end, módulo pertinente | Não expor segredo no navegador |
| Configuração externa | `.env.example`, ambiente real e README da aplicação correspondente | Declarar nomes, finalidade e validação; não publicar valores secretos |
| Dependência | Manifesto e lockfile da aplicação que usa o recurso | Aplicar catálogo ARQ-001 |

No código de referência, `auth/` representa chamadas HTTP organizadas por domínio, não apenas login. O diretório `services/` contém a instância de transporte. Preservar essa distinção mesmo que o nome `auth` seja menos convencional.

### 5. Algoritmo de expansão por tela [CRI-05]

```mermaid
flowchart TD
 A[Receber especificação da tela] --> B[Inventariar arquivos e recursos existentes]
 B --> C[Mapear necessidades e pendências]
 C --> D[Classificar cada recurso: reutilizar, criar, atualizar ou não aplicar]
 D --> E[Gerar plano de impacto por arquivo]
 E --> V[Revisar baseline e validar novas dependências se necessárias]
 V --> F[Implementar somente o incremento necessário]
 F --> G[Validar integrações e telas anteriores]
 G --> H[Registrar mudanças e pendências]
```

#### 5.1. Inventário e plano de impacto

Antes de escrever, ler a árvore real, as páginas e módulos relacionados, manifestos e configuração. Para cada recurso, pesquisar implementação equivalente. Verificar contratos e consumidores antes de modificar arquivos compartilhados.

O plano deve indicar caminho, operação (`CRIAR`, `ATUALIZAR`, `REUTILIZAR`, `NÃO APLICÁVEL`, `PENDENTE`), justificativa, requisito de origem e validação. Remoção ou renomeação que afete consumidores exige análise de impacto e autorização quando alterar a baseline.

#### 5.2. Ordem de implementação

Quando houver dados remotos, definir contrato antes de implementar os consumidores; criar ou atualizar model, controller, middleware e rota; implementar função de domínio que usa Axios; atualizar tipos e estado apenas se necessário; implementar componentes, estilos, o par obrigatório `page.tsx`/`main.tsx`, navegação e feedback. Quando a tela for puramente visual, pular as etapas de API e banco. Não criar recursos apenas porque aparecem na árvore padrão.

#### 5.3. Dependências e ambiente

Antes de instalar ou atualizar, aplicar COMP-001/002; reutilizar baseline aprovada quando suficiente. Instalar base conforme catálogo da seção 2. Para uma biblioteca condicional, registrar funcionalidade real e verificar se a solução escolhida já está instalada. Não instalar alternativa duplicada. Styled Components é a solução de estilo; Loading próprio é a solução única; Azure Blob Storage e react-loading estão excluídos. MongoDB/Mongoose e JWT são decisões da arquitetura; Atlas é a referência de hospedagem. Nodemailer é instalado quando o envio de e-mail for requerido; hash de senha é obrigatório se a aplicação gerenciar senhas.

Quando uma nova integração exigir configuração, adicionar a chave sem valor secreto ao `.env.example`, documentar e validar no ponto apropriado; configurar o valor real fora do versionamento. `NEXT_PUBLIC_API_URL` é configuração pública do front-end; URI do Atlas, segredo JWT e credenciais SMTP pertencem ao servidor. Nunca inventar valores ou deixar segredo em código. Não sobrescrever configurações locais existentes.

### 6–7. Exemplos genéricos de expansão [CRI-06 / CRI-07]

| Incremento | Front-end | Back-end | Mock (se adotado) |
|---|---|---|---|
| Primeira tela pública | `app/page.tsx` + `app/main.tsx`, layout, tema, componentes | Não aplicável se não houver dados remotos | Não aplicável |
| Nova tela pública | Nova rota `page.tsx` + `main.tsx`; reutilizar layout e estilo | Não aplicável quando apenas visual | Não aplicável |
| Login, se requerido | Página, `auth/usuarios/index.ts`, tipos, Provider, proteção | Rota, controller, model, autenticação e autorização | Repository de usuários, seeds sintéticos, cenários |
| Listagem persistida | Página, função HTTP, filtros, Loading/erro | Contrato de consulta, controller, model e índices | Operações de consulta e fixtures |
| Alteração persistida | Handler tipado, revalidação e feedback | Validar autorização, estado e concorrência | Atualização atômica e teste de persistência |

A ordem dos exemplos não define a jornada do produto. A primeira tela, nomes das rotas e entidades dependem do requisito aprovado.

### 8. Registro de impacto por tela [CRI-08]

Modelo operacional para futuras automações; não substitui a especificação canônica de tela do projeto nem define um novo contrato de importação obrigatório.

```json
{
  "telaId": "ID-CANONICO-A-DEFINIR",
  "nome": "Exemplo de tela",
  "rota": "/exemplo",
  "status": "proposta",
  "impactos": [
    {"aplicacao":"frontend","arquivo":"src/app/exemplo/page.tsx","operacao":"CRIAR","motivo":"Entrada da rota servidor"},
    {"aplicacao":"frontend","arquivo":"src/app/exemplo/main.tsx","operacao":"CRIAR","motivo":"Conteúdo da página"},
    {"aplicacao":"frontend","arquivo":"src/app/styles/exemplo.ts","operacao":"CRIAR","motivo":"Estilos específicos"},
    {"aplicacao":"frontend","arquivo":"src/app/layout.tsx","operacao":"REUTILIZAR","motivo":"Layout global"}
  ],
  "dependenciasNovas": [],
  "variaveisNovas": [],
  "endpointsNovos": [],
  "modelsNovos": [],
  "pendencias": ["Confirmar rotas de destino"],
  "validacoes": ["Rota renderiza", "Rotas anteriores permanecem funcionais"]
}
```

A implementação deve produzir um registro final com arquivos efetivamente alterados, dependências, variáveis (nomes apenas), rotas, testes executados e resultados. Não confundir plano com execução comprovada.

### 9. Critérios de aceitação e antirregressão [CRI-09]

- A nova tela possui o par obrigatório FE-PAGE-001, inclusive páginas simples.
- A nova tela utiliza os caminhos e convenções aprovados; não existe segundo layout global, Axios, Context ou Loading concorrente.
- Estilos específicos usam `styles/` ou arquivos locais quando apropriado; componentes reutilizáveis não são duplicados.
- Rotas Next e endpoints Express possuem papéis distintos; não há destinos quebrados nem rotas registradas duas vezes.
- Context e Provider têm contratos coerentes; estados locais não são promovidos sem necessidade; sessão inicializa e finaliza corretamente.
- Dependências condicionais têm consumidor real e respeitam o catálogo; matriz COMP-002 revisada, conjunto compatível validado e manifestos e lockfiles consistentes.
- Variáveis novas estão declaradas, documentadas e validadas; segredos ausentes do código, logs e bundle público.
- APIs validam entradas, sessão, permissões e propriedade dos recursos quando aplicável; interface não é autoridade de segurança.
- Loading e erros são tratados em sucesso, falha e ausência de configuração; não há estado bloqueado indefinidamente.
- Executar lint, checagem TypeScript, build Next, testes existentes e smoke test da API conforme scripts disponíveis; verificar navegação anterior e nova, estados e casos de erro. Se algum teste não existir ou não puder ser executado, registrar explicitamente.
- Revisar diff: nenhuma alteração não relacionada, perda de funcionalidade anterior, substituição de arquitetura ou sobrescrita de ambiente local.

### 10. Regras para agente de implementação [CRI-10]

O agente deve ler ARQ-001, este documento e as especificações das telas; inventariar o código existente; elaborar plano de impacto; reutilizar antes de criar; aplicar alterações incrementais; validar e relatar resultados. Não recriar o projeto a cada nova tela. Não migrar bibliotecas ou arquitetura sem aprovação. Não preencher lacunas de negócio silenciosamente. Não alterar a documentação canônica ou arquivos de referência sem solicitação.

### 11. Decisões e limites [CRI-11]

As árvores são referência de localização, não obrigação de criar pastas vazias. O plano de impacto é um modelo adaptável, e os exemplos não foram executados. Repositórios, contratos e versões serão definidos por projeto.

---
<a id="mock"></a>

## 4. Mock Server, integrações e evolução — MOCK-001

### 1. Finalidade [MOCK-01]

Quando o desenvolvimento precisar de simulação persistente ou isolamento de integrações, adotar um Mock Server independente. Ele permite exercitar fluxos reais da aplicação sem conectar a MongoDB (Atlas quando adotado), SMTP ou outros provedores externos. Não é uma segunda API comercial. O Mock Server não é obrigatório para aplicações que não necessitam dessa capacidade; uma vez adotado, as regras desta seção são obrigatórias para os módulos ativos. Não desenvolver integrações antes de haver requisito.

### 2. Arquitetura das três aplicações [MOCK-02]

```mermaid
flowchart LR
  F[Front-end Next.js :3000] --> B[Back-end Express :3002]
  B --> R[Repositories e adapters]
  R -->|mock| M[Mock Server :3003]
  R -->|real| P[Provedores reais]
  M --> D[(JSON local e arquivos)]
  M --> S[Painel local]
  F --> V[Adapter visual de mapas]
  V -. recursos públicos locais .-> M
  V -. futuro SDK real .-> P
```

| Aplicação | Responsabilidades | Não deve fazer |
|---|---|---|
| Front-end | Interface, estado visual, navegação, chamadas à API comercial, renderização de mapas | Acessar registros privados do Mock Server ou decidir permissões |
| Back-end | Autenticação JWT, hash de senhas, regras de negócio, autorização, contratos públicos, escolha de provedores | Ler arquivos JSON do Mock diretamente ou depender de detalhes de Mongoose no controller |
| Mock Server | Persistência local, fixtures, efeitos externos simulados, cenários, painel e logs sanitizados | Emitir sessões comerciais, decidir acesso por perfil, reproduzir regras comerciais |

**RT-MOCK-001:** as telas devem utilizar os mesmos endpoints comerciais independentemente do modo. A exceção é a implementação visual de mapas e seus recursos públicos, por intermédio de um adapter de apresentação. O acesso direto ao painel ou ao banco simulado não será incorporado ao Front-end comercial.

#### 2.1. Diferenciação de dados [MOCK-02.1]

| Tipo | Local | Exemplo |
|---|---|---|
| Estado visual transitório | React local | Modal aberto |
| Estado compartilhado | Context/Provider | Usuário autenticado |
| Fixture | Mock Server, `dados/seeds/` | Usuário fictício inicial |
| Registro persistido | Mock Server, `dados/runtime/` | Usuário criado pelo fluxo de cadastro |
| Resposta externa simulada | Módulo de integração | Geocodificação, aprovação de pagamento |
| Cenário | `dados/scenarios/` | Serviço indisponível |
| Contrato comercial | Back-end e tipos do Front-end | Resposta de login |

Uma fixture não é uma resposta fixa para todas as operações: alterações feitas pelo aplicativo devem persistir e ser observáveis nas consultas posteriores. Não armazenar dados comerciais em mocks de página espalhados pelo Front-end.

### 3. Estrutura física [MOCK-03]

```text
aplicacao/
├── frontend/
├── backend/
├── mock/
└── docs/                         # distribuição conjunta, quando existir
    ├── Padrao_Generico_NextJS_Node_MongoDB.md
    ├── MATRIZ_COMPATIBILIDADE.md
    └── HISTORICO_DEPENDENCIAS.md
```

#### 3.1. Mock Server: árvore de referência [MOCK-03.1]

```text
mock/
├── dados/
│   ├── seeds/
│   │   ├── database/usuarios.json
│   │   ├── maps/                 # futuro
│   │   └── README.md
│   ├── runtime/                  # gerado, ignorado no Git
│   │   ├── database/usuarios.json
│   │   ├── email/mensagens.json
│   │   └── scenarios.json
│   ├── scenarios/
│   │   ├── normal.json
│   │   └── indisponibilidade.json
│   └── schemas/                  # contratos JSON dos dados simulados
├── storage/                      # futuro, arquivos privados, ignorado no Git
├── public/
│   ├── painel/
│   │   ├── index.html
│   │   ├── estilo.css
│   │   └── motor.js
│   └── maps/                     # futuro, somente recursos públicos locais
├── src/
│   ├── config/
│   │   ├── env.js
│   │   └── paths.js
│   ├── controller/
│   │   ├── database/index.js
│   │   ├── email/index.js
│   │   └── admin/index.js
│   ├── model/
│   │   ├── database/usuarios.js
│   │   └── email/mensagens.js
│   ├── routes/
│   │   ├── database/index.js
│   │   ├── email/index.js
│   │   └── admin/index.js
│   ├── middlewares/
│   │   ├── internalAuth.js
│   │   ├── adminAuth.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   ├── jsonStore.js
│   │   ├── scenarioRunner.js
│   │   └── logger.js
│   └── index.js
├── test/
├── docs/
│   ├── API.md
│   ├── MODULOS.md
│   └── IMPACTOS.md
├── .env.example
├── .gitignore
├── .nvmrc                        # Node.js aprovado na matriz
├── package.json
├── package-lock.json
└── README.md
```

Pastas futuras são referências de localização, não obrigação de criar diretórios vazios. `model/` valida o formato de persistência, `controller/` executa operações simuladas, `routes/` expõe contratos internos, `utils/jsonStore.js` centraliza acesso a disco. Nunca criar um mecanismo de persistência por módulo. O painel não possui uma cópia própria da base.

#### 3.2. Extensão do Back-end existente [MOCK-03.2]

```text
src/
├── config/
│   ├── database.js               # conexão somente quando mongodb
│   └── providers.js              # seleção e validação de provedores
├── controller/usuarios/index.js  # preserva API e regras
├── model/usuarios/index.js       # schema Mongoose real preservado
├── repositories/
│   └── usuarios/
│       ├── index.js              # contrato e seleção
│       ├── mock.js               # operações HTTP internas
│       └── mongodb.js            # operações Mongoose
├── integrations/
│   ├── mockClient.js             # HTTP centralizado e timeout
│   └── email/
│       ├── index.js              # seleção
│       ├── mock.js
│       └── smtp.js
├── routes/usuarios/index.js
├── middlewares/authenticate.js
├── utils/email.js                # fachada existente, delega ao adapter
└── index.js
```

A pasta `repositories/` concentra persistência; `integrations/` concentra efeitos externos. Não mover ou duplicar controllers, models e rotas sem necessidade. `mockClient.js` deve centralizar base URL, autenticação, correlation ID, timeout e normalização de falhas. A seleção ocorre uma vez na inicialização, não em cada controller. Mongoose e Nodemailer permanecem no catálogo, mas não devem ser inicializados no modo mock. Para uma distribuição exclusivamente local, podem ser dependências condicionais não instaladas; a variante real deverá declarar e instalar suas dependências antes de iniciar.

#### 3.3. Extensão do Front-end [MOCK-03.3]

```text
src/app/
├── services/api.tsx              # mesma instância Axios comercial
├── auth/usuarios/index.ts        # mesmas funções comerciais
├── store/Context.ts
├── store/Provider.tsx
├── components/Maps/              # quando houver tela de mapas
│   ├── index.tsx                 # contrato visual único
│   ├── MockMap.tsx
│   └── GoogleMap.tsx             # somente na fase real
├── styles/maps.ts                # Styled Components
├── @types/maps.d.ts
└── Loading.tsx                   # componente global existente
```

Nenhum adapter de persistência no navegador. Não trocar Context, Axios, Styled Components ou Loading por bibliotecas paralelas. Estados de autenticação e proteção continuam os existentes, ajustados somente se o contrato exigir.

### 4. Catálogo de dependências [MOCK-04]

| Dependência | Aplicação | Política |
|---|---|---|
| Node.js | Mock | Base; mesma versão suportada do Back-end |
| Express | Mock | Base; API e painel estático |
| Dotenv | Mock | Base conforme padrão existente |
| Nodemon | Mock | Desenvolvimento |
| node:fs/promises, node:path | Mock | Nativas, persistência local |
| node:crypto | Mock | Nativa, IDs e controles internos |
| node:test, node:assert | Mock/Back | Nativas, testes |
| Axios | Back | Condicional, necessário para integração HTTP mock conforme catálogo |
| Mongoose | Back | Provedor real, MongoDB (Atlas quando adotado) |
| JWT e Bcryptjs | Back | Autenticação local e real, mantidos |
| Nodemailer | Back | Somente SMTP real |
| SDK Google Maps | Front/Back | Somente integração real, conforme necessidade |
| Leaflet | Front | Não instalar nesta baseline; mapa simulado SVG próprio |
| Azure Blob Storage | Todos | Excluído do escopo atual |

O painel utilizará HTML/CSS/JS nativos servidos pelo Express, sem outra aplicação Next.js. Não adicionar dependências para funcionalidades nativas já atendidas. Aplicar COMP-001/002 também ao Mock Server, considerando sua comunicação com o Back-end. Registrar versões efetivamente testadas no lockfile; este manual não fixa números de versão.

### 5. Ambientes e seleção de provedores [MOCK-05]

#### 5.1. Configuração inicial [MOCK-05.1]

Back-end `.env.example` (nomes existentes preservados quando aplicáveis):

```dotenv
NODE_ENV=development
PORT=3002
CLIENT_URL=http://localhost:3000
DATABASE_PROVIDER=mock
EMAIL_PROVIDER=mock
MOCK_API_URL=http://127.0.0.1:3003
MOCK_INTERNAL_TOKEN=
AUTH_JWT=
DATA_URL=
EMAIL_HOST=
EMAIL_PORT=587
EMAIL_USERNAME=
EMAIL_PASSWORD=
EMAIL_FROM=
```

Mock Server `.env.example`:

```dotenv
NODE_ENV=development
HOST=127.0.0.1
PORT=3003
MOCK_INTERNAL_TOKEN=
MOCK_ADMIN_TOKEN=
MOCK_DATA_DIR=./dados/runtime
MOCK_SEED_DIR=./dados/seeds
MOCK_ALLOW_RESET=false
```

Front-end `.env.example` inicial:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:3002
```

Quando a funcionalidade de mapas for implementada, acrescentar `NEXT_PUBLIC_MAPS_PROVIDER=mock` e uma URL pública de recursos cartográficos apenas se necessária. Variáveis de provedores ainda não usados não devem ser exigidas para iniciar a incremento inicial. Valores secretos ficam em arquivos locais ignorados pelo Git; exemplos ficam vazios. Gerar segredos aleatórios locais, independentes entre JWT, acesso interno e painel. Nenhum token privado deve receber prefixo `NEXT_PUBLIC_`.

#### 5.2. Matriz de inicialização [MOCK-05.2]

| Configuração | Exigências | Comportamento |
|---|---|---|
| database=mock | URL e token interno | Não conectar ao Mongo |
| database=mongodb | DATA_URL e driver disponível | Conectar e verificar banco |
| email=mock | URL e token interno | Registrar e-mail local |
| email=smtp | credenciais SMTP e biblioteca | Enviar pelo provedor real |
| maps=mock (futuro) | dados e renderizador local | Nenhuma chamada Google |
| maps=google (futuro) | configuração e chave apropriada | Adapter real |
| modo desconhecido | — | Falhar na inicialização com mensagem sanitizada |
| produção com mock | — | Bloquear inicialização |

Não realizar fallback silencioso entre real e mock. Uma falha real não pode gerar sucesso simulado; uma falha simulada não pode causar cobrança ou envio real. Modos podem ser misturados deliberadamente em desenvolvimento, mas um teste integralmente offline exige todos os provedores ativos em modo mock. Registrar no startup os nomes dos provedores, nunca segredos.

### 6. Contratos e adaptadores [MOCK-06]

#### 6.1. Princípio de substituição [MOCK-06.1]

O contrato comercial é independente do contrato interno do Mock. Controllers operam com objetos de domínio comuns, e não com documentos Mongoose, query builders ou respostas Axios. Os adapters convertem dados, erros, datas e IDs para o mesmo formato. Métodos assíncronos possuem as mesmas entradas e saídas em todos os provedores.

Exemplo de contrato de usuários, derivado das operações da incremento inicial:

| Método | Retorno / garantia |
|---|---|
| create(data) | Usuário persistido; e-mail único e demais restrições já definidas pelo model |
| findByEmail(email) | Usuário ou null, incluindo campos privados somente no Back |
| findById(id) | Usuário ou null |
| incrementSessionVersion(id) | Atualização atômica |
| setReset(id, hash, expiresAt) | Persistir hash e validade |
| clearResetIfMatches(id, hash) | Remover somente o token correspondente |
| consumeReset(hash, now, passwordHash) | Alterar senha, invalidar token, incrementar sessão atomicamente; null quando inválido |

IDs são strings opacas estáveis. O adapter Mongo pode converter ObjectId; o Mock deve fornecer IDs compatíveis com as expectativas do domínio. Datas são ISO 8601 UTC no transporte, convertidas explicitamente quando necessário. O controller não deve receber `_id` em um modo e `id` em outro. Uma conversão única resolve essa diferença. Nenhuma API comercial deve devolver passwordHash, resetHash ou sessionVersion por conveniência.

#### 6.2. Exemplo de seleção [MOCK-06.2]

```js
// Exemplo normativo de estrutura, não arquivo completo.
function selectUserRepository(provider) {
  switch (provider) {
    case 'mock': return require('./mock');
    case 'mongodb': return require('./mongodb');
    default: throw new Error('DATABASE_PROVIDER inválido');
  }
}
```

A lógica de negócio chama `users.create`, `users.findByEmail` etc. O adapter mock chama endpoints internos específicos; o adapter Mongo usa o model existente. Não construir uma API genérica que aceite operadores Mongo arbitrários, nomes livres de arquivos ou execução de consultas enviadas pelo navegador.

#### 6.3. Erros e compatibilidade [MOCK-06.3]

| Condição interna | Semântica no Back |
|---|---|
| Registro ausente | null ou erro de domínio conforme contrato |
| E-mail duplicado | conflito, mantendo status comercial definido |
| Dados inválidos | erro de validação |
| Serviço indisponível | erro de integração 503 |
| Timeout | erro de integração 504 ou mapeamento existente documentado |
| Falha de autenticação interna | erro de configuração, sem expor credenciais ao usuário |

Os envelopes públicos já existentes não devem ser alterados apenas para acomodar a simulação. Cada adapter normaliza erros para o mecanismo `HttpError`/errorHandler existente. Preservar o código de erro público quando já definido; novos códigos exigem documentação e teste.

### 7. Persistência local [MOCK-07]

#### 7.1. Seeds, runtime e ciclo de vida [MOCK-07.1]

Seeds são versionados, sintéticos e determinísticos. Runtime é gravável e deve sobreviver a reinícios. A inicialização copia seeds somente se a coleção ainda não existir; nunca sobrescreve registros criados durante testes. Reset exige ação explícita, confirmação e ambiente local autorizado. Importação valida o schema antes de alterar qualquer arquivo. Exportação padrão remove hashes, tokens e informações privadas; backup técnico integral é restrito ao administrador local e não deve ser compartilhado.

Exemplo de fixture sintética de usuário, não um schema obrigatório:

```json
{
  "id": "usr-demo-001",
  "nome": "Usuário Demo 01",
  "ativo": true,
  "origem": "fixture"
}
```

Identidades são ilustrativas. Não utilizar identificadores, e-mails ou endereços de pessoas reais. Usuários de teste devem ter credenciais exclusivamente locais; gerar hashes pelo mesmo Bcryptjs usado na autenticação real. Não armazenar senhas em texto puro. A forma de geração de seeds deve respeitar o schema vigente e não depender de API externa.

#### 7.2. Garantias mínimas [MOCK-07.2]

- Centralizar leitura e escrita em `jsonStore.js`, usando caminhos fixos registrados por coleção.
- Serializar operações de leitura-modificação-escrita por coleção em um único processo; unicidade e atualização devem ocorrer dentro da mesma seção crítica.
- Gravar arquivo temporário no mesmo diretório e substituir por rename após escrita bem-sucedida; tratar falhas de I/O sem truncar o original.
- Validar schema, IDs, referências necessárias, unicidade e formatos antes do commit.
- Proibir múltiplas instâncias escrevendo no mesmo runtime sem mecanismo de coordenação explícito.
- Usar backup/versionamento para mudanças de schema; executar migrações idempotentes e preservar registros existentes.
- Se houver operação atômica entre coleções que JSON simples não consiga garantir, usar um único documento transacional, mecanismo de journal ou persistência local apropriada mediante decisão registrada; não fingir atomicidade.

JSON não reproduz índices, agregações, transações distribuídas, performance ou concorrência do MongoDB. O adapter real deverá passar testes de contrato e integração próprios antes da produção.

### 8. API interna do Mock Server [MOCK-08]

Prefixo `/mock/v1` para operações internas; `/admin/v1` para o painel; `/health` para saúde sem dados privados. O Front-end comercial continua utilizando `/api/usuarios/...` do Back-end. A lista a seguir é o contrato inicial proposto, não endpoints já existentes.

| Método | Caminho interno | Finalidade |
|---|---|---|
| POST | `/mock/v1/database/usuarios` | Criar registro |
| POST | `/mock/v1/database/usuarios/lookup` | Consultar por ID ou e-mail, corpo validado |
| POST | `/mock/v1/database/usuarios/:id/session/increment` | Invalidar versão da sessão |
| PUT | `/mock/v1/database/usuarios/:id/reset` | Registrar hash e validade |
| POST | `/mock/v1/database/usuarios/:id/reset/clear` | Limpar hash correspondente |
| POST | `/mock/v1/database/usuarios/reset/consume` | Consumir token atomicamente |
| POST | `/mock/v1/email/messages` | Registrar mensagem simulada |
| GET | `/health` | Disponibilidade básica |

Rotas administrativas separadas permitem listagem paginada, edição validada, importação/exportação e reset autorizado. Não permitir edição de campos privados por um formulário genérico de usuário. O painel pode ter ações dedicadas de preparação de testes, claramente identificadas como não comerciais.

Envelope interno recomendado:

```json
{ "data": { "id": "usr-demo-001" }, "meta": { "requestId": "req-001", "provider": "mock" } }
```

```json
{ "error": { "code": "DUPLICATE_EMAIL", "message": "Registro duplicado" }, "meta": { "requestId": "req-002" } }
```

Status HTTP coerentes (201 criação, 200 leitura/atualização, 400 entrada inválida, 401 autenticação interna inválida, 409 conflito, 503 indisponibilidade). Versão de contrato muda quando houver incompatibilidade; alterações aditivas não devem quebrar clientes existentes.

### 9–11. Módulos condicionais e integrações [MOCK-09 / MOCK-10 / MOCK-11]

- **Usuários e sessão:** quando houver autenticação, o Back-end emite e valida JWT, verifica sessão e permissões e produz hashes com Bcryptjs. O Mock apenas persiste dados e operações internas. Não fabrica sessões comerciais.
- **E-mail:** quando requerido, o Back-end prepara a mensagem e o adapter registra o envio local; o painel exibe mensagens fictícias. Recuperação de senha, se implementada, usa token aleatório, hash, expiração, uso único e consumo atômico, com resposta pública que não revela contas.
- **Mapas:** quando houver requisito, adapter visual no Front, com renderer local e fixtures sintéticas no modo mock; serviços comerciais de geocodificação e busca passam pelo Back. Nenhum SDK externo ou chamada Google antes de aprovação.
- **Outras integrações:** armazenamento, pagamentos, notificações, webhooks e provedores de identidade são condicionais. Definir primeiro contrato, segurança, estados, idempotência e cenários; não enviar ações reais nem instalar SDKs por antecipação.

### 12. Painel do Mock Server [MOCK-12]

#### 12.1. Organização e navegação [MOCK-12.1]

Painel local em `http://127.0.0.1:3003/painel/`, com autenticação administrativa própria, menu lateral e área de conteúdo. Usar HTML/CSS/JS nativos, carregando somente os módulos registrados. Não reproduzir o design comercial nem depender do Next.js. O painel é uma ferramenta de desenvolvimento.

| Módulo | Recursos |
|---|---|
| Visão geral | Saúde, provedores, contagens, cenário ativo, última operação |
| Banco | Listar coleções registradas; pesquisar, filtrar, paginar, editar campos permitidos |
| Usuários | Gerenciar fixtures e registros de teste; preparar estados sem expor hashes |
| E-mails | Caixa de mensagens, filtros, prévia segura, abrir link de recuperação |
| Cenários | Ativar falhas, latência e respostas previstas por operação |
| Logs | Requisições sanitizadas, duração, status e correlation ID |
| Importar/exportar | JSON validado, prévia, merge ou substituição explícita |
| Reset | Prévia de impacto, confirmação, restauração de seeds |
| Mapas e demais integrações | Surgem apenas quando módulos forem registrados |

O painel deve distinguir dados de seed, dados criados pela aplicação e alterações administrativas quando essa informação for útil. Mostrar avisos de que os dados são fictícios. Não guardar token administrativo em localStorage; preferir sessão administrativa local com cookie HttpOnly, SameSite e proteção CSRF, ou mecanismo equivalente de acesso local explicitamente documentado. Não renderizar HTML de e-mail ou registros sem sanitização; usar texto ou prévia isolada e impedir carregamento de recursos remotos.

#### 12.2. Registro incremental de módulos [MOCK-12.2]

Cada módulo implementado registra metadados estáveis para aparecer no menu, informar suas operações, dependências e cenários. O painel usa esse registro; não criar uma aba por tela comercial. Exemplo:

```json
{
  "id": "email",
  "label": "Caixa de e-mails",
  "version": "1.0.0",
  "status": "active",
  "adminPath": "/admin/v1/email",
  "operations": ["list", "view", "scenario"],
  "scenarioIds": ["normal", "email-unavailable", "email-latency"]
}
```

A operação listada deve existir de fato; módulos futuros não aparecem como funcionais. O registro pode residir em `src/config/modules.js` e ser publicado por endpoint administrativo com campos não sensíveis. A UI usa componentes de tabela, formulário e cenário reutilizáveis; não reconstruir todo o painel a cada nova integração.

#### 12.3. Importação, edição e exportação [MOCK-12.3]

Fluxo obrigatório: selecionar coleção registrada → validar versão/schema → exibir diferenças e conflitos → escolher merge por ID ou substituição explícita → confirmar → gravar atomicamente → registrar resultado. Merge preserva registros ausentes do arquivo importado. Conflitos de unicidade devem impedir commit ou ser resolvidos explicitamente. Reset exige confirmação adicional e não deve atingir outra coleção. Dados privados não aparecem em exportações padrão. Não aceitar caminhos ou nomes de arquivos livres enviados pelo navegador.

### 13. Cenários de teste e observabilidade [MOCK-13]

#### 13.1. Contrato de cenário [MOCK-13.1]

```json
{
  "id": "email-unavailable",
  "version": 1,
  "module": "email",
  "operation": "send",
  "effect": { "type": "error", "status": 503, "code": "EMAIL_UNAVAILABLE" },
  "scope": "next-request",
  "enabled": false
}
```

Efeitos permitidos: resposta normal, erro controlado, atraso limitado, resultado vazio quando o contrato permitir, resposta de fixture válida e evento simulado. Um cenário pode atuar na próxima chamada ou persistir até desativação. Contadores de chamadas devem ser atualizados atomicamente. Não aceitar código executável arbitrário. Aplicar cenário antes do efeito persistente, salvo cenários explicitamente definidos para simular falha após commit; nesses casos, testar idempotência. Exibir cenário ativo no painel. Reinicializar configurações de cenário entre testes automatizados.

#### 13.2. Logs [MOCK-13.2]

Gerar correlation ID no Back-end e propagar para o Mock; registrar timestamp, módulo, operação, método, status, duração, provedor e cenário. Não registrar corpo integral, cabeçalhos de autenticação, cookies, senhas, hashes de recuperação, chaves ou mensagens privadas. Limitar retenção local e oferecer limpeza. A indisponibilidade do log não deve mascarar resultado da operação comercial. Em modo real, os logs do Back-end continuam seguindo os mesmos princípios.

### 14. Processo obrigatório de evolução por tela [MOCK-14]

Esta seção é a regra central para a expansão incremental. Cada tela nova, alteração de tela, estado ou funcionalidade deve ser analisada antes de gerar código. O Mock Server cresce por recursos reutilizáveis, não por quantidade de páginas.

#### 14.1. Entrada mínima [MOCK-14.1]

Ler ID da tela, rota, perfil, estados, condições, componentes, ações, dados, mocks, funções, APIs externas e persistência do projeto. Identificar dados de entrada, saída, regras, permissões, origem, necessidade de atualização e efeitos externos. Se faltar contrato ou regra, marcar Pendente e não inventar. Uma imagem isolada não define contrato de integração.

#### 14.2. Algoritmo de decisão [MOCK-14.2]

```mermaid
flowchart TD
  A[Nova tela ou recurso] --> B[Extrair ações, dados e estados]
  B --> C{Depende de persistência ou integração?}
  C -->|Não| D[Não alterar Mock Server]
  C -->|Sim| E{Contrato e módulo existentes?}
  E -->|Sim| F{Atendem ao novo requisito?}
  F -->|Sim| G[Reutilizar e adicionar testes]
  F -->|Não| H[Planejar extensão compatível e migração]
  E -->|Não| I[Definir contrato e criar módulo necessário]
  H --> J[Implementar Mock, adapter e integração comercial]
  I --> J
  J --> K[Atualizar painel, fixtures, ambiente e docs]
  G --> L[Validar fluxo e regressões]
  K --> L
  D --> L
```

Ordem obrigatória de trabalho:

1. Inventariar as três aplicações e os contratos já existentes; identificar fontes de verdade.
2. Classificar cada necessidade: estado local, compartilhado, dado persistido, integração, asset público ou regra comercial.
3. Determinar se o recurso já existe; reutilizar sem copiar implementação.
4. Produzir plano de impacto por arquivo e módulo, classificando Criar, Atualizar, Reutilizar, Não aplicável ou Pendente.
5. Definir contrato de domínio, entradas, saídas, erros, autorização e semântica de persistência antes de criar endpoints.
6. Criar ou estender repository/adapter e API interna mock; manter compatibilidade com contratos vigentes.
7. Adicionar ou migrar schemas e fixtures mínimas; não sobrescrever runtime.
8. Registrar operações e cenários no painel, quando fizer sentido; atualizar variáveis de ambiente e catálogo de bibliotecas.
9. Integrar controller, rota comercial, função `auth/`, tipos, Context e página somente conforme necessidade.
10. Executar testes de contrato, unidade, integração local e regressão das telas anteriores; documentar pendências verificáveis.

#### 14.3. Registro de impacto [MOCK-14.3]

Cada incremento deve gerar registro Markdown ou JSON em `docs/IMPACTOS.md` (ou catálogo versionado equivalente) com ID estável, requisito de origem, tela, dependências, contrato afetado, operações, migração, testes e estado. Exemplo:

```json
{
  "id": "IMP-MOCK-0001",
  "tela": "Esqueceu senha",
  "recursos": ["usuarios", "email"],
  "mudancas": [
    { "app": "mock", "path": "src/routes/email/index.js", "operacao": "Criar" },
    { "app": "backend", "path": "src/utils/email.js", "operacao": "Atualizar" },
    { "app": "frontend", "path": "src/app/services/api.tsx", "operacao": "Reutilizar" }
  ],
  "env": ["EMAIL_PROVIDER", "MOCK_API_URL"],
  "cenarios": ["normal", "email-unavailable"],
  "testes": ["recuperacao-sucesso", "token-expirado"],
  "status": "planejado"
}
```

Os caminhos e operações são exemplos de planejamento; confirmar existência no repositório antes de executar. Atualizar não significa substituir arquivo integralmente sem preservar comportamento. Se nada mudar no Mock, registrar explicitamente Não aplicável. Nunca alterar IDs de recursos anteriores em razão de reordenação das telas.

### 15. Exemplo de expansão [MOCK-15]

Para uma nova funcionalidade de alteração de status: definir transições permitidas e atores no contrato; aplicar autorização e regra no controller; expor repository com atualização condicional e histórico quando requerido; implementar a mesma operação no MongoDB e no Mock; preparar fixtures para estados inicial, terminal, conflito e indisponibilidade; atualizar UI e painel sem permitir PATCH arbitrário; testar concorrência, recarga e regressões. Não criar a funcionalidade apenas para preencher a árvore.

### 16. Execução local e segurança [MOCK-16]

Ordem proposta: iniciar Mock (:3003), validar `/health`, iniciar Back (:3002) com provedores mock, validar `/health`, iniciar Front (:3000). README de cada projeto deve declarar requisitos, comandos, configuração, inicialização, reset e testes. Um script de orquestração local PODE iniciar os três processos depois; não é requisito de um quarto serviço. Utilizar `npm ci` quando lockfile válido existir. Nenhuma credencial real é necessária para o modo integralmente simulado.

Mock deve escutar loopback por padrão, exigir token interno entre servidores, proteger endpoints administrativos, restringir tamanho de payload e bloquear traversal, acesso arbitrário ao filesystem, SSRF e execução de código. CORS não substitui autenticação. Se for necessário testar em Docker ou dispositivo móvel, documentar rede privada e proteção adicional antes de ampliar a interface de escuta. Nunca expor a porta administrativa à internet. Front não pode receber token interno. Em desenvolvimento, configurar cookies e origens conforme hosts consistentes; usar TLS e cookies Secure na produção. Não desativar controles de segurança por causa do modo mock.

O Back deve impedir provedores mock em ambiente de produção. O Mock Server não deve ser incluído no deploy comercial. Não utilizar dados reais de usuários, registros privados ou documentos pessoais no runtime de teste. Dados de teste não são fonte de migração comercial automática.

### 17. Estratégia de testes e critérios de aceitação [MOCK-17]

| ID | Critério | Verificação |
|---|---|---|
| AC-M01 | Inicialização sem serviços externos | Executar três apps com rede externa bloqueada após instalação |
| AC-M02 | Isolamento | Nenhuma chamada Atlas, SMTP ou Google em modo mock |
| AC-M03 | Persistência | Registro criado permanece após reinício |
| AC-M04 | Seeds seguros | Reinício não sobrescreve runtime; reset exige confirmação |
| AC-M05 | Unicidade | Duas criações concorrentes com mesmo e-mail não geram duplicata |
| AC-M06 | Segurança real | JWT e hash de senha utilizados; perfil protegido no Back |
| AC-M07 | Login por perfil | Cada perfil autorizado acessa as rotas permitidas, quando houver perfis |
| AC-M08 | Escopo | Somente funcionalidades aprovadas; módulos futuros não apresentados como funcionais |
| AC-M09 | Recuperação | Link local, senha alterada, token de uso único e expiração |
| AC-M10 | Sessão | Logout/reset invalidam sessão segundo contrato |
| AC-M11 | Falhas | Timeout e indisponibilidade não produzem falso sucesso |
| AC-M12 | Contrato estável | Mesmas entradas/saídas públicas antes e depois do adapter |
| AC-M13 | Segurança interna | Front não acessa dados privados; token interno obrigatório |
| AC-M14 | Logs | Nenhum segredo ou dado privado em logs/exportação padrão |
| AC-M15 | Painel | Módulos ativos, importação validada, cenários e reset funcionais |
| AC-M16 | Dependências | Somente bibliotecas necessárias; nenhum Loading paralelo |
| AC-M17 | Expansão | Registro de impacto, fixtures e testes novos sem perda de anteriores |
| AC-M18 | Produção | Configuração mock rejeitada |
| AC-M19 | Troca de provedor | Testes de contrato comuns passam em mock e real quando disponível |
| AC-M20 | Integridade | Erro de gravação não corrompe arquivo anterior |
| AC-M21 | Mapas futuros | Marcadores e cenários funcionam sem chamadas externas |
| AC-M22 | Importação | Merge preserva dados ausentes; conflito não causa perda parcial |

Separar testes unitários (validação, store, cenários), testes de contrato (mesma suíte para repositories), integração local (HTTP Back/Mock), E2E (navegador e fluxos completos) e integração real (quando houver ambiente autorizado). Utilizar diretório temporário por suíte, seeds determinísticos e portas isoladas. Não executar reset contra runtime de uso manual. Registre resultados reais, comandos executados, testes não executados e limitações. Não declarar aprovação apenas por verificar sintaxe.

### 18. Migração gradual para provedores reais [MOCK-18]

1. Confirmar contrato comercial e comportamento exigido.
2. Selecionar fornecedor e aprovar custos, credenciais, segurança e dependência.
3. Implementar adapter real na pasta do recurso, sem alterar os consumidores.
4. Executar testes de contrato comuns e testes específicos do fornecedor (índices, transações, quotas, webhooks, latência, permissões).
5. Usar ambiente de homologação e dados autorizados; não importar fixtures como clientes reais.
6. Alterar configuração apenas do provedor em homologação e validar fluxos.
7. Registrar decisão, configuração necessária e critérios de rollback.
8. Habilitar produção somente com provedores reais e testes aprovados.

O Mock permanece disponível para desenvolvimento e regressões. Rollback em produção significa retornar a uma versão/configuração real válida ou indisponibilizar a funcionalidade com segurança; nunca substituir silenciosamente um provedor real por um mock. Mudanças de schema do MongoDB e do JSON devem manter mapeamento explícito; uma não prova a correção da outra.

### 19. Governança e instruções para agentes [MOCK-19]

Antes de modificar qualquer projeto, ler as seções 2, 3 e 4 e os contratos atuais do projeto. Não introduzir biblioteca, fornecedor, nova camada ou rota fora das convenções sem justificativa registrada. As novas pastas `repositories/` e `integrations/` são a extensão prevista neste documento, não autorização para reestruturar toda a aplicação.

Manter catálogo de módulos e contratos atualizado. Para cada entrega, registrar: arquivos criados/alterados/reutilizados, dependências instaladas e motivo, novas variáveis e escopo público/privado, alterações de schema e migração, cenários, testes executados e pendências. Quando uma integração não for necessária, não instalar sua biblioteca nem exigir sua configuração. Quando houver ambiguidade de negócio, marcar pendente e preservar o comportamento anterior. Nenhuma atualização pode excluir telas, dados ou funcionalidades existentes sem autorização explícita.


### 20. Pendências e decisão de ativação [MOCK-20]

Registrar módulos e provedores necessários, contratos, estratégia de testes, política de retenção, credenciais autorizadas, infraestrutura e custos. Manter como pendente tudo que não estiver especificado.

---
<a id="next"></a>

## 5. Implementação nativa do Next.js — NEXT-001

### 5.1. Decisão técnica

Utilizar Next.js App Router, React e TypeScript com JSX explícito, layouts nativos e componentes tipados. O Front-end comercial não interpreta descritores de protótipos em runtime. HTML, JSON, screenshots e árvores de referência são insumos de especificação e não substituem a implementação. Dados dinâmicos legítimos podem ser renderizados por componentes React tipados; o que se proíbe é um segundo motor genérico de interface que reproduza scripts e eventos de protótipos.

### 5.2. Estrutura canônica de rotas e jornadas

```text
frontend/src/app/
├── layout.tsx                      # root layout e composição dos providers
├── page.tsx                        # entrada servidor da rota inicial
├── main.tsx                        # conteúdo da rota inicial
├── (publico)/                     # opcional: grupo sem menu autenticado
│   └── entrar/                     # exemplo, se houver login
│       ├── page.tsx
│       └── main.tsx
├── (onboarding)/                  # opcional: jornada com layout próprio
│   └── layout.tsx
├── (privado)/                     # opcional: jornada autenticada
│   ├── layout.tsx                  # guard, provider do domínio, header/menu
│   └── painel/                     # exemplo de rota protegida
│       ├── page.tsx
│       └── main.tsx
├── components/
│   ├── Headers/                    # componentes compartilhados
│   └── [dominio]/                  # componentes de domínio reutilizáveis
├── lib/[dominio]/                 # menu, conteúdo e utilidades quando necessários
├── utils/routes.ts                 # mapa único de rotas, quando necessário
├── auth/[dominio]/index.ts         # HTTP tipado
└── styles/[dominio].ts             # estilos e tokens reutilizados
```

Os grupos entre parênteses são exemplos de organização, não segmentos de URL. Não criar rotas diferentes que resolvam para o mesmo caminho. Não criar `page.tsx` e `route.ts` concorrentes para a mesma rota. Se houver jornada de onboarding, ela não deve herdar automaticamente controles do painel privado. Os layouts e perfis dependem da especificação aprovada; manter um único header/menu por jornada.

### 5.3. Regras de implementação

- Aplicar FE-PAGE-001: todo `page.tsx` é Server Component e renderiza Main; `main.tsx` é obrigatório, com `use client` quando precisar de hooks cliente, contexto, handlers ou APIs do navegador.
- Utilizar `next/link`, `next/navigation` e `Suspense` onde necessário. Não instalar React Router nem criar um segundo roteador.
- Compartilhar providers por escopo de layout; páginas não recriam o estado global ou a proteção. O Back-end continua autoridade sobre autorização.
- Usar um mapa canônico de rotas para links e menus quando a complexidade justificar; não repetir caminhos incompatíveis.
- Manter conteúdo de tela em `main.tsx` e componentes locais/compartilhados conforme responsabilidade; não implementar interface diretamente em `page.tsx`. Estilos usam Styled Components e tokens globais.
- Não executar scripts vindos de HTML de referência, interpretar expressões arbitrárias, usar `dangerouslySetInnerHTML` para incorporar protótipos ou duplicar motores de UI.
- Persistência e efeitos externos privados passam por funções de domínio Axios e API Express. Não acoplar o Front a Mongoose nem ao armazenamento interno do Mock.

### 5.4. Critérios de homologação

| Área | Evidência necessária |
|---|---|
| Estrutura | Rotas nativas, par page/main obrigatório, layouts compartilhados e ausência de motores concorrentes |
| Qualidade | Typecheck, lint e build executados; matriz COMP-002 e baseline reproduzível validadas |
| Navegação | Rotas, links, parâmetros válidos/inválidos e estados anteriores |
| UI | Fidelidade à especificação, responsividade, acessibilidade, Loading e erros |
| Segurança | Sessão, acesso cruzado, autorização por recurso e logout quando aplicáveis |
| Dados | Operações via API, persistência, revalidação, concorrência e falhas |
| Integração | Testes de contrato dos provedores ativos, sem chamadas reais indevidas |
| Entrega | Resultados efetivos, divergências, pendências e decisões documentadas |

Não declarar equivalência visual nem homologação apenas porque o código compila. Não transformar uma revisão de arquitetura em autorização para reescrever telas, adicionar domínio ou publicar.

---

**Regra final:** preservar a arquitetura, adaptar o domínio, evoluir incrementalmente e documentar evidências e exceções.
