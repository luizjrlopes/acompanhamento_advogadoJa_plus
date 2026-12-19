# AGENTS.md — AdvogadoJá Plus V1 · Projeto 19

## Escopo aprovado
Implementar Frontend, Backend e Mock em B00, J01–J11, H01 e BF. Acompanhamento é fonte somente leitura. Preservar Flutter e os arquivos existentes. O Frontend consome o Backend por padrão; Backend persiste no MongoDB; Mock simula integrações externas. Modo Mock direto exige configuração explícita em desenvolvimento ou homologação. Não executar testes, builds, instalações, servidores, deploy, homologação ou exportação ZIP nesta etapa.

## Contas e conteúdo
Google e Apple usam identidades simuladas pelo Mock e contas comuns do Backend. Vínculo único por provider + subject. Primeiro acesso completa J01; conta com e-mail igual exige autenticação segura antes do vínculo. E-mail verificado depende do adaptador. Atributos ausentes são solicitados; relay Apple é válido. Conta pode iniciar sem senha; J02 cria ou redefine senha por token seguro sem perder vínculos. Onboarding determina acesso; aceites jurídicos ocorrem apenas em J03/J05. Termos e Privacidade atuais para Cliente e Advogado, versão v0.1, estão aprovados.

## Arquitetura B00-R
Manter page.tsx como Server Component que renderiza Main. Layouts de área compõem AreaGuard, gate e CommercialShell; Main usa variante de largura explícita. Header, menu, navegação, onboarding, serviços, controladores Backend e adaptadores Mock são módulos por responsabilidade. Preservar rotas, visual, contratos, painel e persistência. Evitar duplicação e novos aplicativos por jornada.

## Trabalho com a árvore
Editar código nativo em trabalho/aplicacoes. data/files guarda wrappers textuais; data/assets guarda binários. Sincronizar wrappers, hashes, IDs, árvore e manifesto por trabalho/sincronizar.py. Não escrever código avulso em data. Registrar estado real em planejamento/CONTEXTO_EXECUCAO.md e CHECKLIST_GERAL.md. Conferência estática é permitida; implementação escrita não equivale a teste ou homologação.
