# Auditoria descritiva do frontend — AdvogadoJá Plus

**Data:** 23/12/2026  
**Escopo:** bibliotecas, arquitetura, componentização e identidade visual do frontend Next.js.  
**Situação:** diagnóstico estático preliminar; não homologado.

## 1. Objetivo

Identificar divergências entre a implementação existente e o padrão técnico e visual definido para o projeto, preservando as regras de negócio e decisões aprovadas. Este relatório não constitui aprovação de novas bibliotecas ou alterações de design.

## 2. Referências normativas

- `Padrao_Generico_NextJS_Node_MongoDB_v1.1.md`, localizado em `aplicacoes/docs/` e também em `aplicacoes/nextjs/frontend/docs/` no ZIP do projeto: baseline técnica, FE-PAGE-001, catálogo de bibliotecas, COMP-001/002.
- `Contrato_Universal_V5.md`, especialmente §§ 18 e 20: recursos compartilhados, adaptadores e protocolo de conversão.
- `AdvogadoJa_Projeto_Universal.md`, Central de Decisões: DEC-V9-12, DEC-V9-13 e DEC-V9-14.
- `acompanhamento_advogadoJa_plus-main.zip`: implementação analisada em `aplicacoes/nextjs/frontend/`. Os caminhos de código abaixo são relativos a essa pasta.

## 3. Diretrizes aprovadas

| Decisão | Diretriz |
|---|---|
| DEC-V9-12 | Conciliar HTML/JSON e Next.js, inventariando componentes compartilhados antes das telas individuais e comparando renderizações reais. Não promover automaticamente uma representação a referência definitiva. |
| DEC-V9-13 | Reutilizar padrões de tipografia, cores, espaçamento, títulos, containers, formulários, cards, botões e listas, com variantes por finalidade. Priorizar Main e preservar Header e Menu aprovados. |
| DEC-V9-14 | Corrigir menu e navegação conforme regras originais de perfil, validação profissional, benefícios, ordenação e visibilidade. Não transformar o menu atual em referência oficial por conveniência. |
| Contrato V5 §18 | A tela declara intenção; recurso compartilhado fornece comportamento; adaptador encapsula a biblioteca. Não configurar bibliotecas diretamente em cada página. |

## 4. Auditoria de bibliotecas

O padrão diferencia bibliotecas BASE, CONDICIONAL, EXCLUÍDA e NATIVA. Bibliotecas condicionais não devem ser instaladas indiscriminadamente, mas a solução catalogada é normativa quando o requisito aprovado existe e ela o atende. Substituições exigem revisão e aprovação aplicável.

### 4.1. Base declarada

Evidência: `package.json`, versão da aplicação 0.2.0.

| Biblioteca | Versão declarada | Resultado |
|---|---|---|
| Next.js | 16.x | Alinhada nominalmente |
| React / React DOM | 19.x | Alinhada nominalmente |
| TypeScript | 5.x | Alinhada nominalmente |
| Axios | 1.x | Alinhada nominalmente |
| Styled Components | 6.x | Alinhada nominalmente |
| React Error Boundary | 6.x | Alinhada nominalmente |
| ESLint / Prettier | 9.x / 3.x | Alinhadas nominalmente |
| Node.js | >=22.0.0 | Compatibilidade a validar |

A presença no manifesto não comprova uso correto, integração, versão efetivamente instalada ou compatibilidade. O padrão não fixa versões numéricas; exige validação COMP-001/002.

### 4.2. Divergências e verificações condicionais

| Recurso | Padrão definido | Implementação observada | Classificação |
|---|---|---|---|
| Telefone internacional | react-phone-input-2 | react-phone-number-input ^3.4.18 | Divergência documental confirmada; verificar eventual aprovação posterior |
| Ícones | react-icons | Ausente do manifesto; SVG próprio observado | Indício de não conformidade; verificar exceções e consumidores |
| Alertas e confirmações | sweetalert2; complemento React quando necessário | Ausente do manifesto; existe ConfirmAction.tsx | Verificar comportamento e adequação ao catálogo |
| Modais | react-modal | Ausente do manifesto | Condicional; inventariar modais efetivamente exigidos |
| Seleção | react-select | Ausente do manifesto | Condicional; verificar requisitos e uso de controles nativos |
| Datas | date-fns | Ausente do manifesto | Condicional; verificar cálculos e formatação; Intl pode ser suficiente quando permitido |
| Upload | react-dropzone | Ausente do manifesto | Condicional; verificar requisitos de anexos |
| Animações | lottie-react / @react-spring/web | Ausentes do manifesto | Condicional; verificar design aprovado |
| Carrossel | react-multi-carousel | Ausente do manifesto | Condicional; verificar existência do recurso |
| Cookies não sensíveis | js-cookie | Ausente do manifesto | Condicional; verificar necessidade |
| Estilização concorrente | Tailwind CSS não permitido | Não declarado | Alinhamento no manifesto |
| Loading | Componente global próprio; react-loading excluído | Loading.tsx presente; react-loading não declarado | Alinhamento estrutural preliminar |

**Evidência específica do telefone:** `src/app/components/InternationalPhoneField.tsx` importa `react-phone-number-input/input` e funções do mesmo pacote, além de utilizar um seletor de país próprio. A divergência não é apenas uma dependência sem uso. Não substituir automaticamente antes de verificar aprovação, equivalência funcional e compatibilidade.

## 5. Design visual e tokens

O padrão técnico estabelece Styled Components como solução única de estilização e centralização de tokens no tema global. A decisão DEC-V9-13 exige padrões reutilizáveis e variantes coerentes.

### 5.1. Situação encontrada

`src/app/styles/theme.ts` contém cinco cores e uma família tipográfica:

| Token | Valor |
|---|---|
| navy | #10233f |
| gold | #d9b65b |
| background | #eef2f6 |
| drawer | #394675 |
| white | #ffffff |
| font | Plus Jakarta Sans, Segoe UI, Arial, sans-serif |

`src/app/styles/global.ts` utiliza `createGlobalStyle` e declara variáveis CSS adicionais para bordas, foco, estados, raios, alturas, tipografia, espaçamentos e responsividade. Portanto, existe centralização parcial, mas os tokens não estão integralmente reunidos em `theme.ts` conforme o padrão.

Na varredura estática de 160 arquivos `.ts` e `.tsx` em `src/app/`, 21 contêm pelo menos uma ocorrência de cor hexadecimal de seis dígitos e 2 contêm o literal `style={{`. Esses números são indicadores de revisão, não contagem de violações: incluem definições legítimas de tema e possíveis estilos dinâmicos.

Exemplo: `InternationalPhoneField.tsx` define localmente cores de borda, foco e fundo, alturas, raio e espaçamento. Verificar se esses valores correspondem aos tokens globais ou a variantes justificadas.

**Resultado:** centralização visual parcial. A equivalência visual com o protótipo não foi comprovada.

## 6. Arquitetura e componentização

FE-PAGE-001 determina que cada rota de página possua `page.tsx` como Server Component de entrada e `main.tsx` como conteúdo efetivo, cliente somente quando necessário. A regra vale inclusive para páginas simples e a inicial.

Foram identificados componentes compartilhados, incluindo `Providers.tsx`, `StyleRegistry.tsx`, `Loading.tsx`, `ConfirmAction.tsx`, `InternationalPhoneField.tsx`, `LocationMap.tsx`, `layouts/MainContainer.tsx` e `layouts/CommercialShell.tsx`. A existência desses arquivos demonstra uma base reutilizável, mas não comprova cobertura, ausência de duplicações ou conformidade de todas as rotas.

Estrutura conceitual a verificar:

```text
page.tsx (entrada servidor)
└── main.tsx (conteúdo da tela)
    ├── Layout compartilhado
    ├── Componentes visuais e variantes
    └── Recursos funcionais compartilhados
        └── Adaptadores de bibliotecas
```

Verificar também a instância centralizada de Axios, Context/Provider, fallback global, tipagem do tema, SSR/hidratação e a separação das responsabilidades de interface e backend.

## 7. Recurso de mapa

Evidência: `src/app/components/LocationMap.tsx`.

- Carrega Leaflet 1.9.4 via CDN unpkg, incluindo CSS e JavaScript, de forma centralizada no componente.
- Utiliza OpenStreetMap e possui tratamento de carregamento e falhas.
- Leaflet não aparece como dependência direta no manifesto; o carregamento externo explica essa ausência.

O Contrato V5 determina preservar Leaflet/OSM na referência HTML quando aplicável e permite implementações equivalentes em outros renderizadores. A solução atual não constitui automaticamente uma violação. É necessário verificar registro do recurso, versão, configuração, dependência de rede, fallback, acessibilidade e equivalência visual e funcional com o protótipo.

## 8. Conciliação visual com o protótipo

A implementação Next.js deve ser confrontada com o HTML/JSON, sem assumir superioridade automática de qualquer representação. O contrato orienta preferência visual HTML e organização Next.js no processo de conversão, enquanto DEC-V9-12 exige comparação e aprovação das escolhas.

Ordem de trabalho aprovada:

1. Inventariar componentes, variantes e telas das duas representações.
2. Comparar primeiro componentes compartilhados, com renderização real.
3. Comparar telas individuais, incluindo estados, responsividade e comportamento.
4. Apresentar divergências e alternativas para decisão do usuário.
5. Consolidar uma referência visual única, preservando conteúdo exclusivo e regras aprovadas.

O Header e o Menu devem preservar o design aprovado. O Menu também deve ser validado contra a matriz de perfil, validação OAB e benefícios, conforme DEC-V9-14. A autorização efetiva permanece no backend.

## 9. Plano de verificação e correção proposto

As prioridades abaixo são propostas de auditoria, não novas decisões aprovadas.

| Prioridade | Atividade | Critério de conclusão |
|---|---|---|
| Alta | Revisar biblioteca de telefone e eventuais exceções | Escolha rastreável e aprovada |
| Alta | Inventariar recursos e bibliotecas condicionais | Cada recurso tem requisito, implementação e justificativa |
| Alta | Consolidar inventário de tokens e variantes | Valores compartilhados rastreáveis; exceções justificadas |
| Alta | Comparar componentes Main, Header e Menu com protótipo | Evidências renderizadas e escolhas aprovadas |
| Alta | Validar rotas page/main e matriz de navegação | Conformidade FE-PAGE-001 e DEC-V9-14 |
| Alta | Executar COMP-001/002 | Matriz, lockfile, instalação, lint, typecheck, build e testes registrados |
| Posterior | Comparar telas individuais e estados | Equivalências documentadas e referência visual homologada |

## 10. Conclusão e limitações

O frontend utiliza nominalmente a stack central prevista, mas apresenta divergência concreta na biblioteca de telefone e centralização incompleta dos tokens em relação ao padrão. Há componentes reutilizáveis existentes, cuja conformidade e cobertura precisam ser verificadas. A ausência de bibliotecas condicionais, isoladamente, não demonstra irregularidade.

Não é recomendável promover a implementação atual a referência técnica e visual definitiva antes da conciliação e validação previstas nas decisões aprovadas.

Esta auditoria é estática e preliminar. Não foram executados instalação, build, lint, typecheck, testes de integração ou comparação renderizada de todas as telas. Não foi comprovada a inexistência de aprovações posteriores para bibliotecas alternativas. Não foram modificados código, documentos normativos, protótipo ou regras de negócio. A classificação e as prioridades deste relatório são propostas analíticas sujeitas à validação.

## 11. Complemento de classificação e roteamento — 23/12/2026

A leitura da Central atual do ZIP e do macro layout confirmou DEC-ID-001, DEC-NAV-003, DEC-ESC-001, DEC-EDU-006 e as configurações H1 (autenticação/cadastro), H2 (onboarding), H3 (áreas internas), além de H0 (abertura sem Header). O esclarecimento expresso do responsável consolidado em DEC-0001 preserva os três padrões de Header e o fundo do Menu. Não se reabre o design aprovado. Verificar implementação, não perguntar por nova definição: áreas indevidas aparecem no Menu e a organização colapsável está pendente segundo o relato do responsável, sem comprovação adicional em navegador nesta auditoria. Corrigir somente o não conforme. Escritório deriva do Advogado com vínculo e OAB, Estudante é área condicionada ao plano ativo de Cliente ou Advogado; preservar direitos/permissões e regras de negócio completas nos registros oficiais.

O checklist da seção 9 deve ser interpretado por equivalência semântica: botão de Login e link de Menu não são uniformizados; classificar finalidade, contexto, contrato, estados e variantes. A ausência de dependência condicional só constitui divergência quando a funcionalidade requerida existe e o catálogo aplicável a determina.

Consulta pela tarefa: `roteamento/Roteamento_Projeto.md` → registros completos, fontes e dependências; não tratar esta auditoria como fonte normativa. O patch constatou 128 decisões na Central do ZIP e 123 no MD anterior; reconciliou cinco registros ausentes e DEC-BUS-003 (revisão expressa em 22/12), preservando a versão anterior no histórico. DEC-VIS-J03-001 continua em vigor exceto pelo trecho de opções fixas de raio superado por DEC-BUS-003. DEC-0001 é o registro adicional da clarificação direta. Não declarar código, telas ou mapa corrigidos por essa reconciliação documental.
