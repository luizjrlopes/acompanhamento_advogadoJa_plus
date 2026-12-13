> Atualização: a topologia vigente e a cobertura deste incremento estão em `aplicacoes/docs/API_DUPLA.md`. Instruções anteriores de proxy e NEXT_PUBLIC_API_URL são históricas e não devem ser usadas.

# Incremento Next.js + Mock — cobertura e limites

## Alterações efetivas
- Next.js: 22 páginas novas, sobre 11 existentes, estados e formulários React, filtros por área/raio/tipo, detalhe profissional, solicitações e seus estados, agenda semanal, preferências com patch seletivo, notificações, suporte, perfil básico, seis planos, checkout, catálogo de cursos e convite de escritório.
- Interfaces `auth/conta`, `auth/comercial`, adaptadores Axios, inicialização de sessão, menu e saída.
- Backend local Express: proxy candidato `/v1` autenticado internamente, CORS localhost, sem banco próprio. A validação de domínio está no Mock neste ambiente; a fronteira comercial definitiva e as autorizações do backend real exigem homologação.
- Mock: base persistente em arquivo, hash scrypt, sessão em memória, chaves distintas do painel e backend, painel de pendências, cadastro/e-mail fictício, recuperação, solicitações, preferências, agenda, perfil, pagamento e notificações. Nenhum serviço externo chamado.
- Flutter: não alterado.

## Pendências de código (não apenas build)
- Fluxo completo de onboarding profissional e cliente, documentos/OAB e validação acadêmica, foto/upload, dados cadastrais completos, múltiplos perfis e seleção inicial, OAuth, termos oficiais, validação de e-mail por token, sessão/reautenticação completas. Cadastro com dados fictícios; validação servidor ainda parcial.
- Mapa cartográfico, GPS/manual/geocodificação, sincronização de mapa/lista, atualização periódica de disponibilidade; lista de profissionais inicial usa coordenadas sintéticas e Haversine.
- Avaliações, comunicação externa por WhatsApp/tel/mailto, regras de agenda automática, confirmação de contato e estados de erro completos, exclusão de conta, cancelamento de renovação e histórico financeiro detalhado.
- Escritório: criação, edição, gestão de vínculos/equipe, aceite de convite e distribuição. Endpoint de convite é apenas início de pendência; base inicial não possui escritório.
- Estudante: verificação e inscrição de perfil, acesso/progresso reais The Members; acesso externo retorna indisponível.
- Painel conectado tem somente pendências; demais menus do painel original não migrados. Base de três contas foi escolhida para prova (não substitui a base de seis contas prevista). Relógio controlado, idempotência generalizada, modos de falha, eventos completos, auditoria, retenção, backups, importação e migração de dados pendentes.
- OAB e acadêmico não estão disponíveis para aprovação de novos cadastros nesta versão; use a conta profissional inicial para testar.
- Validação visual/responsiva completa, revisão de todas as jornadas/estados e proteção de navegação por perfil; alerta de alterações não salvas ainda não cobre todas as transições internas. O menu compartilhado foi implementado como candidato, não homologado.
- IA: futura.

## Decisões técnicas candidatas
Express 5.x, CORS 2.x, dotenv 17.x, JWT 9.x (dependências previstas no manifesto, não todas usadas) e nodemon 3.x. Não instalados; lockfiles dos servidores pendentes. API `/v1` local, portas 3000/3002/3003, cookie HttpOnly SameSite Strict para teste local, chaves em variáveis de ambiente. Prazo de sessão de 24 horas e dados iniciais de teste são escolhas provisórias de implementação. Nenhuma infraestrutura contratada. O servidor de prova não implementa todos os requisitos de segurança/produção e deve permanecer restrito ao loopback.

## Evidências
Typecheck Next.js passou com node_modules da base. 8 testes de domínio/diagnóstico passaram. Não houve HTTP integrado, build novo, execução de navegador ou homologação visual. Registro npm indisponível por DNS. Não alterar baseline visual ou histórico Q097.
