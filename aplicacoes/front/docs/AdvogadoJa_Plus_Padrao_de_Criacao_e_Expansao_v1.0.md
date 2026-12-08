> Nota de publicação vigente (AJ-DEPLOY-004): `/` é o Portal e `/app` é a Splash. As árvores e exemplos anteriores são referências históricas de criação, não instruções de deploy. Consulte `../../docs/DEPLOY_EXECUCAO.md`.

# AdvogadoJá Plus — Padrão de criação e expansão incremental

**ID:** AJ-CRI-001  
**Versão:** 1.0  
**Documento complementar:** AJ-ARQ-001 — Padrão de arquitetura e desenvolvimento v1.1  
**Escopo:** aplicação web Next.js e API Node.js/Express.  
**Status:** proposta operacional para validação; não altera o Projeto 11.

## 1. Objetivo [CRI-01]

Criar uma aplicação a partir de uma estrutura base reutilizável e incorporar telas progressivamente. A entrada de cada tela determina os incrementos de código necessários, sem reconstruir a aplicação, alterar padrões consolidados ou criar dependências por antecipação.

O documento AJ-ARQ-001 v1.1 é a referência normativa de stack, dependências, organização e segurança. Este documento define o procedimento de criação. Em caso de divergência, registrar a questão e preservar a baseline até decisão explícita. DEVE indica obrigação; PODE indica recurso condicionado à necessidade; exemplos não são requisitos de negócio aprovados.

## 2. Unidade de entrada: especificação de tela [CRI-02]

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

Campos desconhecidos devem ser marcados como pendentes. Não criar endpoints, entidades, integrações ou credenciais com base apenas na aparência de um botão. A especificação existente do Projeto 11 é a fonte de verdade para identidade, classificação, navegação, estados, ações, dados, componentes, estrutura, variantes, interações e mocks.

## 3. Criação inicial da aplicação [CRI-03]

1. Identificar as aplicações front-end e back-end e seus limites. A organização em monorepo ou repositórios separados permanece pendente conforme AJ-ARQ-001.
2. Inicializar Next.js com TypeScript e App Router; Node.js com Express e JavaScript/CommonJS conforme a baseline.
3. Criar configurações de execução, lint, formatação e lockfiles com npm; selecionar versões compatíveis e suportadas, registrando-as antes de fechar a baseline de produção.
4. Criar a estrutura de diretórios de referência e implementar os elementos base: tema, estilos globais, layout, Context/Provider, Loading próprio, error boundary, Axios e configuração de ambiente; implementar proteção de acesso conforme contrato de sessão disponível.
5. No back-end, preparar inicialização Express, configuração Mongoose/MongoDB Atlas, CORS, processamento JSON e tratamento de erros. Configurar JWT para autenticação quando o fluxo correspondente for implementado; não simular autenticação válida em produção.
6. Criar somente as páginas e recursos de domínio fornecidos. Não preencher pastas com funções fictícias para parecer completo. Diretórios vazios podem ser registrados no inventário ou materializados quando usados.
7. Executar validações aplicáveis e registrar pendências e resultados reais.

### 3.1. Árvore inicial do front-end [CRI-03.1]

```text
advogadoja-frontend/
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
│   └── page.tsx                  # primeira tela fornecida
├── .env.example
├── .gitignore
├── next.config.mjs
├── tsconfig.json
├── prettier.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

`.env.local` é criado no ambiente local, nunca versionado. Configuração ESLint conforme versão adotada. A árvore é lógica: a presença de uma pasta não obriga criar arquivos vazios ou instalar suas bibliotecas condicionais.

### 3.2. Árvore inicial do back-end [CRI-03.2]

```text
advogadoja-backend/
├── src/
│   ├── config/database.js
│   ├── controller/
│   ├── model/
│   ├── routes/
│   ├── middleware/               # proteção e erros compartilhados
│   ├── utils/
│   └── index.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

`.env` real não versionado. Não criar models ou endpoints de negócio sem requisito. A API pode ser preparada independentemente de as primeiras telas precisarem de comunicação remota. Não declarar conexão ao Atlas funcional sem configuração e teste reais.

## 4. Regra de distribuição [CRI-04]

| Necessidade | Destino | Ação |
|---|---|---|
| Página inicial | `src/app/page.tsx` | Criar ou integrar conforme rota aprovada |
| Página adicional | `src/app/[Nome]/page.tsx` | Criar rota pelo App Router |
| Conteúdo complexo | `src/app/[Nome]/main.tsx` | Separar quando necessário, não obrigatoriamente |
| Estilos de tela | `src/app/styles/[nome].ts` | Criar ou ampliar arquivo central por tela/domínio |
| Tokens e estilos globais | `styles/theme.ts`, `styles/global.ts` | Reutilizar; alterar apenas por necessidade transversal |
| Componente compartilhado | `components/` | Reutilizar antes de criar |
| Componente exclusivamente local | Pasta da página | Manter próximo do consumidor se não reutilizável |
| Estado local | Página/componente/hook local | Não promover automaticamente ao Context |
| Estado compartilhado | `store/Context.ts`, `store/Provider.tsx` | Atualizar contrato e implementação conjuntamente |
| Preferência persistível | `hooks/useStorage.ts`, `utils/storage.ts` | Chaves únicas, sem dados sensíveis |
| Hook comum | `hooks/` | Reutilizar ou criar |
| Tipos | `@types/` | Centralizar contratos compartilhados |
| Configuração Axios | `services/api.tsx` | Uma instância; não duplicar por tela |
| Requisição por domínio | `auth/[domínio]/index.ts` | Criar função tipada que usa Axios central |
| Navegação | `page.tsx`, componente ou função de navegação pertinente | Link/router; não colocar navegação em Axios |
| Proteção de página | `withAuth/index.tsx` | HOC existente, condição apropriada |
| Loading | `Loading.tsx` | Reutilizar o único componente; convenção `loading.tsx` apenas delega se necessária |
| Erro | `error.tsx`, `components/ErrorFallback.tsx` | Respeitar contratos distintos Next/React Error Boundary |
| Alertas | `utils/AlertService.tsx` | Usar funções padronizadas quando necessário |
| Recursos públicos | `public/` | Não colocar documentos privados |
| Endpoint | Back-end `src/routes/[domínio]/index.js` | Registrar rota no servidor uma vez |
| Regra de negócio | Back-end `src/controller/[domínio]/index.js` | Validar, autorizar e processar |
| Persistência | Back-end `src/model/[domínio]/index.js` | Schema Mongoose e consultas |
| Segurança transversal | Back-end `src/middleware/` | Verificar sessão, permissão e tratar erros |
| Integração privada | Back-end, módulo pertinente | Não expor segredo no navegador |
| Configuração externa | `.env.example`, ambiente real e README da aplicação correspondente | Declarar nomes, finalidade e validação; não publicar valores secretos |
| Dependência | Manifesto e lockfile da aplicação que usa o recurso | Aplicar catálogo AJ-ARQ-001 |

No código de referência, `auth/` representa chamadas HTTP organizadas por domínio, não apenas login. O diretório `services/` contém a instância de transporte. Preservar essa distinção mesmo que o nome `auth` seja menos convencional.

## 5. Algoritmo de expansão por tela [CRI-05]

```mermaid
flowchart TD
 A[Receber especificação da tela] --> B[Inventariar arquivos e recursos existentes]
 B --> C[Mapear necessidades e pendências]
 C --> D[Classificar cada recurso: reutilizar, criar, atualizar ou não aplicar]
 D --> E[Gerar plano de impacto por arquivo]
 E --> F[Implementar somente o incremento necessário]
 F --> G[Validar integrações e telas anteriores]
 G --> H[Registrar mudanças e pendências]
```

### 5.1. Inventário e plano de impacto

Antes de escrever, ler a árvore real, as páginas e módulos relacionados, manifestos e configuração. Para cada recurso, pesquisar implementação equivalente. Verificar contratos e consumidores antes de modificar arquivos compartilhados.

O plano deve indicar caminho, operação (`CRIAR`, `ATUALIZAR`, `REUTILIZAR`, `NÃO APLICÁVEL`, `PENDENTE`), justificativa, requisito de origem e validação. Remoção ou renomeação que afete consumidores exige análise de impacto e autorização quando alterar a baseline.

### 5.2. Ordem de implementação

Quando houver dados remotos, definir contrato antes de implementar os consumidores; criar ou atualizar model, controller, middleware e rota; implementar função de domínio que usa Axios; atualizar tipos e estado apenas se necessário; implementar componentes, estilos, página, navegação e feedback. Quando a tela for puramente visual, pular as etapas de API e banco. Não criar recursos apenas porque aparecem na árvore padrão.

### 5.3. Dependências e ambiente

Instalar base conforme catálogo v1.1. Para uma biblioteca condicional, registrar funcionalidade real e verificar se a solução escolhida já está instalada. Não instalar alternativa duplicada. Styled Components é a solução de estilo; Loading próprio é a solução única; Azure Blob Storage e react-loading estão excluídos. MongoDB Atlas/Mongoose e JWT são decisões da arquitetura. Nodemailer é instalado quando o envio de e-mail for requerido; hash de senha é obrigatório se a aplicação gerenciar senhas.

Quando uma nova integração exigir configuração, adicionar a chave sem valor secreto ao `.env.example`, documentar e validar no ponto apropriado; configurar o valor real fora do versionamento. `NEXT_PUBLIC_API_URL` é configuração pública do front-end; URI do Atlas, segredo JWT e credenciais SMTP pertencem ao servidor. Nunca inventar valores ou deixar segredo em código. Não sobrescrever configurações locais existentes.

## 6. Exemplo incremental: Splash e Boas-vindas [CRI-06]

As rotas `/` e `/BoasVindas` são propostas ilustrativas compatíveis com a estrutura de referência. Não são confirmação das rotas canônicas do Projeto 11. A identidade visual e as condições de transição virão da especificação das telas.

### 6.1. Entrada da tela Splash

| Recurso | Operação | Arquivo |
|---|---|---|
| Rota inicial | CRIAR | `src/app/page.tsx` |
| Estilos | CRIAR | `src/app/styles/splash.ts` |
| Identidade visual | REUTILIZAR/CRIAR | `public/` e `styles/theme.ts` |
| Layout | REUTILIZAR | `layout.tsx` |
| Feedback de carregamento | REUTILIZAR se aplicável | `Loading.tsx` |
| Validação de sessão | PENDENTE se não houver contrato | Provider e função de domínio, quando especificados |
| Banco/endpoint | NÃO APLICÁVEL à apresentação pura | Nenhum arquivo de domínio |

A Splash é uma tela de entrada da aplicação, não uma segunda implementação do Loading global. Se precisar indicar carregamento, deve reutilizar o mecanismo compartilhado. Não inventar tempo fixo, condições de sessão ou destino autenticado.

### 6.2. Entrada da tela Boas-vindas

| Recurso | Operação | Arquivo |
|---|---|---|
| Rota | CRIAR | `src/app/BoasVindas/page.tsx` |
| Estilos | CRIAR | `src/app/styles/boasVindas.ts` |
| Tema/layout | REUTILIZAR | `theme.ts`, `layout.tsx` |
| Navegação Splash → Boas-vindas | ATUALIZAR | `src/app/page.tsx`, quando condição aprovada |
| Botões Entrar/Cadastrar | PENDENTE até destinos definidos | Não criar links quebrados ou páginas fictícias |
| Context/API/banco | NÃO APLICÁVEL se puramente visual | Nenhum incremento |

Árvore do incremento combinado (demais arquivos base permanecem):

```text
src/app/
├── BoasVindas/
│   └── page.tsx              # nova rota
├── styles/
│   ├── global.ts             # preservado
│   ├── theme.ts              # reutilizado
│   ├── splash.ts             # novo
│   └── boasVindas.ts         # novo
├── store/                    # preservado
├── services/                 # preservado
├── layout.tsx                # reutilizado
├── Loading.tsx               # reutilizado
└── page.tsx                  # Splash
```

### 6.3. Exemplo de separação página/estilo

```tsx
// src/app/styles/boasVindas.ts
'use client';
import styled from 'styled-components';
export const Container = styled.main`
  min-height: 100dvh;
  display: grid;
  place-items: center;
`;
```

```tsx
// src/app/BoasVindas/page.tsx
'use client';
import { Container } from '../styles/boasVindas';
export default function BoasVindas() {
  return <Container><h1>Boas-vindas</h1></Container>;
}
```

Exemplo mínimo, não implementação visual final; usar tokens do tema e acessibilidade conforme especificação. Não adicionar `main.tsx` se a página for simples. Respeitar configuração de Styled Components e SSR da baseline.

## 7. Exemplo de expansão posterior: Entrar [CRI-07]

Este cenário demonstra impacto transversal; os caminhos e contrato de login são ilustrativos e precisam de aprovação funcional.

| Arquivo | Ação |
|---|---|
| `src/app/Entrar/page.tsx` | Criar interface e ação de envio |
| `src/app/styles/entrar.ts` | Criar estilos |
| `src/app/@types/usuarios.d.ts` | Criar ou ampliar contrato compartilhado |
| `src/app/auth/usuarios/index.ts` | Implementar função de login via Axios central |
| `src/app/services/api.tsx` | Reutilizar configuração; alterar apenas se necessário |
| `src/app/store/Context.ts` | Ampliar contrato de sessão se necessário |
| `src/app/store/Provider.tsx` | Implementar atualização e limpeza da sessão |
| `src/app/withAuth/index.tsx` | Reutilizar proteção nas rotas privadas, não bloquear a página de login |
| `src/app/Loading.tsx` | Reutilizar durante operação bloqueante |
| `src/app/utils/AlertService.tsx` | Reutilizar/criar se alertas padronizados forem necessários |
| `src/app/BoasVindas/page.tsx` | Conectar botão à rota de Entrar |
| Back-end `src/routes/usuarios/index.js` | Registrar endpoint de login aprovado |
| Back-end `src/controller/usuarios/index.js` | Validar credenciais, responder e emitir sessão |
| Back-end `src/model/usuarios/index.js` | Reutilizar ou criar schema conforme modelo aprovado |
| Back-end `src/middleware/` | Validar JWT nas operações protegidas |
| Back-end `src/index.js` | Montar roteador uma única vez |
| `.env.example` de cada aplicação | Atualizar apenas chaves necessárias |
| Manifestos/lockfiles | Instalar dependências necessárias conforme catálogo |

```mermaid
sequenceDiagram
 participant P as Página Entrar
 participant F as auth/usuarios
 participant A as services/api.tsx
 participant R as Express routes
 participant C as controller
 participant M as model/Mongoose
 P->>F: Credenciais
 F->>A: Requisição tipada
 A->>R: HTTP
 R->>C: Validar e processar
 C->>M: Consultar usuário
 M-->>C: Dados autorizados
 C-->>A: Resultado e sessão conforme contrato
 A-->>F: Resposta
 F-->>P: Resultado
 Note over P: Atualizar Provider e navegar conforme resultado
```

Usar cookie HttpOnly conforme diretriz da baseline, com CORS/CSRF adequados ao ambiente; não guardar token em localStorage. Back-end é autoridade de autenticação e autorização. Não inventar perfis, campos do usuário ou política de sessão. E-mail de recuperação só será implementado quando a funcionalidade correspondente for definida.

## 8. Registro de impacto por tela [CRI-08]

Modelo operacional para futuras automações; não substitui o JSON canônico de tela do Projeto 11 nem define um novo contrato de importação obrigatório.

```json
{
  "telaId": "ID-CANONICO-A-DEFINIR",
  "nome": "Boas-vindas",
  "rota": "/BoasVindas",
  "status": "proposta",
  "impactos": [
    {"aplicacao":"frontend","arquivo":"src/app/BoasVindas/page.tsx","operacao":"CRIAR","motivo":"Nova página"},
    {"aplicacao":"frontend","arquivo":"src/app/styles/boasVindas.ts","operacao":"CRIAR","motivo":"Estilos específicos"},
    {"aplicacao":"frontend","arquivo":"src/app/layout.tsx","operacao":"REUTILIZAR","motivo":"Layout global"}
  ],
  "dependenciasNovas": [],
  "variaveisNovas": [],
  "endpointsNovos": [],
  "modelsNovos": [],
  "pendencias": ["Confirmar rotas de destino"],
  "validacoes": ["Rota renderiza", "Splash permanece funcional"]
}
```

A implementação deve produzir um registro final com arquivos efetivamente alterados, dependências, variáveis (nomes apenas), rotas, testes executados e resultados. Não confundir plano com execução comprovada.

## 9. Critérios de aceitação e antirregressão [CRI-09]

- A nova tela utiliza os caminhos e convenções aprovados; não existe segundo layout global, Axios, Context ou Loading concorrente.
- Estilos específicos são centralizados em `styles/`; componentes reutilizáveis não são duplicados.
- Rotas Next e endpoints Express possuem papéis distintos; não há destinos quebrados nem rotas registradas duas vezes.
- Context e Provider têm contratos coerentes; estados locais não são promovidos sem necessidade; sessão inicializa e finaliza corretamente.
- Dependências condicionais têm consumidor real e respeitam o catálogo; manifestos e lockfiles consistentes.
- Variáveis novas estão declaradas, documentadas e validadas; segredos ausentes do código, logs e bundle público.
- APIs validam entradas, sessão, permissões e propriedade dos recursos quando aplicável; interface não é autoridade de segurança.
- Loading e erros são tratados em sucesso, falha e ausência de configuração; não há estado bloqueado indefinidamente.
- Executar lint, checagem TypeScript, build Next, testes existentes e smoke test da API conforme scripts disponíveis; verificar navegação anterior e nova, estados e casos de erro. Se algum teste não existir ou não puder ser executado, registrar explicitamente.
- Revisar diff: nenhuma alteração não relacionada, perda de funcionalidade anterior, substituição de arquitetura ou sobrescrita de ambiente local.

## 10. Regras para agente de implementação [CRI-10]

O agente deve ler AJ-ARQ-001, este documento e as especificações das telas; inventariar o código existente; elaborar plano de impacto; reutilizar antes de criar; aplicar alterações incrementais; validar e relatar resultados. Não recriar o projeto a cada nova tela. Não migrar bibliotecas ou arquitetura sem aprovação. Não preencher lacunas de negócio silenciosamente. Não alterar o documento canônico ou ZIP de referência sem solicitação.

## 11. Decisões e limites [CRI-11]

Este documento introduz como propostas operacionais: rotas ilustrativas `/` e `/BoasVindas`, nomes de arquivos de estilo `splash.ts` e `boasVindas.ts`, formato de registro de impacto e ordem de implementação. O padrão de dependências, tecnologia e separação de camadas vem de AJ-ARQ-001 v1.1. As rotas canônicas, contratos funcionais e versões finais de produção devem ser confirmados a partir do Projeto 11; a organização física dos repositórios continua pendente. Nenhum código, ZIP ou JSON do Projeto 11 foi modificado; os exemplos não foram executados como aplicação.
