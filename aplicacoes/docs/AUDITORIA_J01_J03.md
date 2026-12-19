# Auditoria estática J01–J03
Base de código: aplicacoes_arvore_V1_J01_J03_formato_corrigido.zip. Referências: Centrais V9 (data/dados/jornadas.json, prototipo/dist/contrato_aplicacao.json, shared/renderer/tela.css), Visualizador V9 UXUI Leaflet (contrato embutido), modelagem V2 (DADOS_MODELO_ORIGINAL.json), repositório main (6) consultado como referência de estrutura.
## Escopo
12 roteiros, 18 telas únicas, 23 pares tela/estado únicos; 25 ocorrências por jornada. Os estados adicionais da Home pertencem à expansão J04 e os documentos de advogado à J05; preservar sem declarar cobertura dessas jornadas.
## Evidências e lacunas
- entrar/main.tsx: botões sociais disabled; countdown.start() somente após sucesso do reenvio.
- utils/legal.js: documentos em env; controller/conta/onboarding.js: consents embutidos, perfil escolhido por roles[0]. Modelo V2 define legal_documents e user_consents (não legal_acceptances). Adaptar SQL conceitual para Mongo, acrescentar texto e perfil.
- ClientOnboarding.tsx: sete etapas locais; refresh só lê complete; não restaura ponto/preferências; GPS sem identificação municipal; geocode fixo no Mock; leitura legal em details; conclusão exige chamada adicional.
- LocationMap.tsx: CDN, marcador simples; erro de carregamento sem retry e sem tratamento de tiles; Home cliente não usa mapa.
- styles/global.ts: main 16/32, y20/32; PublicPage.tsx EntryContent usa largura calc(100% - 36px), padding 20/24 e 40 desktop, card 18/24; forms.ts botão 48 e raio8, EntryContent 54 e raio12. Consolidar por família sem alterar header.
- controller/usuarios/index.js: confirmação e recuperação com hash, expiração, revogação de sessões; envio Mock; falha de envio após gravação do token exige tratamento explícito.
- mock/src/domain.cjs: recuperação e confirmação dependem de operação aprovada no painel; manter ponte simulada e paridade de respostas.
- routes/index.js: clientReady só em profissionais e criação de solicitações; revisar demais recursos e acesso por perfil.
## Limites
Não houve execução, build, teste, inspeção visual em navegador ou validação de Mongo. A matriz registra presença de código e lacunas, não prova cobertura funcional. A revisão de cada elemento e ação do contrato ainda deve ser feita durante a criação; os contratos completos de navegação/interação estão anexados na matriz. Não foram aprovados textos jurídicos definitivos.
