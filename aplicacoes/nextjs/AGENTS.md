# Next.js — instruções locais

Leia [../../AGENTS.md](../../AGENTS.md) e README.md local. A V1 aprovada usa Frontend → Backend → MongoDB; o Mock simula integrações externas. Modo Mock direto é explícito e restrito a desenvolvimento/homologação. Google e Apple usam fluxos simulados autorizados.

B00-R: um único layout por área compõe guarda, gate de onboarding e CommercialShell. Cada main.tsx permanece Server Component que renderiza Main; o Main usa MainContainer com variante explícita. Header, menu, largura, estado de sessão e aceite legal têm responsabilidades separadas. Preserve rotas e contratos existentes. Não executar testes, builds, servidores ou homologação nesta etapa.

## Fluxos V1 escritos
Preservar os módulos comerciais atuais, ConfirmAction, serviços HTTP por domínio e modelos MongoDB existentes. Novas integrações simuladas ficam em mock/src/integrations e exigem chave privada. Nenhum módulo foi testado ou homologado nesta etapa. Distribuição e exclusão têm regras principais aprovadas em DEC-ESC-006 e DEC-ACC-001/002; não inferir o algoritmo exato de desempate nem critérios jurídicos de retenção das telas de configuração.

## Complemento de roteamento e precisão FE-PAGE-001

Consulte `../../roteamento/Roteamento_Projeto.md` e a norma `../docs/Padrao_Generico_NextJS_Node_MongoDB_v1.1.md`. A redação histórica acima que menciona main.tsx como Server Component de entrada deve ser lida conforme FE-PAGE-001: **page.tsx** é a entrada Server Component; **main.tsx** contém o conteúdo e pode ser Server ou Client Component conforme interatividade. Não há mudança de arquitetura. Preservar as deliberações V9 e restrições de execução da tarefa vigente; não executar testes, instalações ou serviços se não autorizados.
