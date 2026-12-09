# Projeto 14 V1 — correção das prévias de Telas e Jornadas

## Causa e correção
A versão anterior atualizava as fontes e os contratos, mas `modulo_1/front-atual.html` continuava executando um bundle embutido antigo. O catálogo agora executa as fontes atuais de Front e Mock, com adaptadores locais de navegação e fixtures de laboratório. O gerador conserva somente as bibliotecas de terceiros extraídas do bundle anterior, sem reutilizar o código antigo da aplicação.

- `scripts/gerar-previas-m1.cjs`: geração de 267 módulos e 188 rotas de fonte; manifesto de hashes para módulos, insumos e bundle.
- `scripts/teste-previas-m1.cjs`: verificação de consistência e presença das 161 rotas catalogadas.
- `aplicacoes/front/scripts/prepare-central.cjs`: geração antes de copiar a Central para o Front.
- Catálogo M1: 161 rotas, 306 etapas distintas; referências M5 e M9 conciliadas. 27 páginas antigas ainda aguardam classificação.
- Fontes de cadastro: escolha do primeiro perfil (não tipo exclusivo da conta), dados pessoais, aceites, revisão, conclusão e confirmação de e-mail. Títulos redundantes removidos em telas afetadas. Menu com perfis simultâneos, configurações, confirmação de e-mail e jornadas ajustadas. As Home ainda não foram redefinidas (Q024 pendente).
- Cenários: endereço residencial confirmado, endereço manual completo, GPS indisponível, convite expirado/ingresso automático, perfis combinados. Mantidos componentes, marca e estilos existentes, sem redesenho geral.

## Executar e verificar
Na raiz do projeto, execute `node scripts/gerar-previas-m1.cjs` e `node scripts/teste-previas-m1.cjs` após mudanças nas fontes. O gerador usa TypeScript local do Front ou global. Para somente visualizar o pacote já gerado, abra `index.html` pelo servidor estático habitual, sem instalar dependências. Não edite manualmente o bundle embutido.

## Evidências e testes
- Chromium: catálogo M1 carregado diretamente em documento de teste; seleção real da rota, escolha Cliente e avanço, identificação sem username e confirmação de e-mail, menu com ambas as áreas. Capturas em `evidencias/previas_m1/`.
- 35 contextos de prévia montados a 390px, sem erros de execução capturados nesses testes. Isso verifica renderização e algumas interações, não todos os campos e caminhos.
- Testes de consistência da prévia, revisão sequencial, conclusão e quatro testes do Mock: PASS. 30 linhas de revisão, 351 ocorrências, 306 etapas distintas.

## Limites
O ambiente bloqueou navegação HTTP local; o Chromium executou o HTML real do catálogo e a prévia isolada, não o painel completo publicado via Live Server. Não houve build Next.js completo nem homologação de todos os viewports, 161 rotas, ou estados. O Estúdio M10 e renderizadores declarativos são superfícies distintas, ainda sujeitos a revisão visual; não se presume que todas as telas tenham sido corrigidas. Permanecem refinamentos funcionais, inclusive localização profissional, suplementos OAB e criação de escritório durante onboarding, além das integrações reais Node/MongoDB e Flutter/Firebase. Nenhuma regra nova de negócio aprovada. A Central mantém 45 registros (40/93 questões). A seleção de perfil inicial usa as opções existentes com texto revisado, respeitando a decisão de habilitar o segundo perfil depois.
