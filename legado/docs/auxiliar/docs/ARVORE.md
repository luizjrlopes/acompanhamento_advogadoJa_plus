> **Referência anterior / revisão parcial V1.** Não constitui aprovação nova. Em conflito, prevalecem `modulo_10/decisoes/registro.json` e `docs/definicoes/AdvogadoJa_Plus_Regras_Vigentes_V1.md`. Fora do recorte Q001–Q023, Q047–Q060, Q072–Q074, o conteúdo segue pendente de revisão.

# Árvore da documentação

```text
docs/
├── 01-design-visual/
│   └── identidade-visual.md
├── 02-componentes/
│   ├── brand.md
│   ├── header.md
│   ├── menu-advogado.md
│   ├── menu-cliente.md
│   ├── menu-drawer.md
│   ├── padroes-de-interacao.md
│   ├── plan-card.md
│   ├── plan-detail.md
│   └── title-header.md
├── 03-navegacao/
│   ├── convencoes.md
│   └── mapa-de-rotas.md
├── 04-telas/
│   ├── advogado/
│   │   ├── assinatura/
│   │   │   ├── assinatura.md
│   │   │   ├── historico-de-assinatura.md
│   │   │   └── pagamento.md
│   │   ├── atendimentos/
│   │   │   ├── aceitar-contato.md
│   │   │   ├── aceitas.md
│   │   │   ├── analise-da-solicitacao.md
│   │   │   ├── atendimentos.md
│   │   │   ├── confirmar-encerramento.md
│   │   │   ├── contato-aceito.md
│   │   │   ├── contato-liberado.md
│   │   │   ├── continuar-atendimento-fora-do-aplicativo.md
│   │   │   ├── em-andamento.md
│   │   │   ├── encerrado.md
│   │   │   ├── nenhum-atendimento.md
│   │   │   ├── recusa-registrada.md
│   │   │   ├── recusadas.md
│   │   │   ├── recusar-solicitacao.md
│   │   │   └── solicitacoes-recebidas.md
│   │   ├── configuracoes/
│   │   │   ├── central-de-suporte.md
│   │   │   ├── configuracoes.md
│   │   │   ├── consentimentos.md
│   │   │   ├── preferencias-salvas.md
│   │   │   └── termos-e-privacidade.md
│   │   ├── disponibilidade/
│   │   │   ├── agenda-semanal.md
│   │   │   ├── atendimento-presencial.md
│   │   │   ├── disponibilidade.md
│   │   │   ├── preferencias-de-atendimento.md
│   │   │   └── preferencias-salvas.md
│   │   ├── inicio/
│   │   │   ├── home-advogado.md
│   │   │   └── sem-solicitacoes.md
│   │   ├── onboarding/
│   │   │   ├── areas-de-atuacao.md
│   │   │   ├── cadastro-profissional-concluido.md
│   │   │   ├── dados-academicos.md
│   │   │   ├── dados-da-oab.md
│   │   │   ├── dados-profissionais.md
│   │   │   ├── disponibilidade-inicial.md
│   │   │   ├── escolha-de-escritorio-opcional.md
│   │   │   ├── perfil-profissional.md
│   │   │   └── revisao-profissional.md
│   │   ├── perfil/
│   │   │   ├── academico.md
│   │   │   ├── alteracoes-salvas.md
│   │   │   ├── meu-perfil.md
│   │   │   └── profissional.md
│   │   ├── validacao-oab/
│   │   │   ├── correcao-necessaria.md
│   │   │   ├── em-analise.md
│   │   │   ├── oab-validada.md
│   │   │   └── validacao-da-oab.md
│   │   └── README.md
│   ├── auth/
│   │   ├── acesso/
│   │   │   ├── login.md
│   │   │   ├── recuperar-senha.md
│   │   │   └── redefinir-senha.md
│   │   ├── cadastro/
│   │   │   ├── cadastro-concluido.md
│   │   │   ├── dados-pessoais.md
│   │   │   ├── leitura-documento-legal.md
│   │   │   ├── revisao-cadastro.md
│   │   │   ├── termos-e-privacidade.md
│   │   │   └── tipo-de-conta.md
│   │   └── README.md
│   ├── cliente/
│   │   ├── configuracoes/
│   │   │   ├── configuracoes.md
│   │   │   ├── preferencias-salvas.md
│   │   │   └── suporte.md
│   │   ├── contatos-liberados/
│   │   │   ├── aviso-antes-do-whatsapp.md
│   │   │   ├── confirmar-contato.md
│   │   │   ├── contatos-liberados.md
│   │   │   └── retorno-ao-advogadoja.md
│   │   ├── inicio/
│   │   │   ├── confirme-sua-solicitacao.md
│   │   │   ├── home-cliente.md
│   │   │   ├── nenhum-profissional-encontrado.md
│   │   │   └── perfil-publico-do-profissional.md
│   │   ├── onboarding/
│   │   │   ├── confirme-sua-localizacao.md
│   │   │   ├── informe-sua-localizacao.md
│   │   │   ├── localizacao-indisponivel.md
│   │   │   ├── localizacao.md
│   │   │   ├── onboarding-concluido.md
│   │   │   └── preferencias-de-contato-opcional.md
│   │   ├── perfil/
│   │   │   ├── alteracoes-salvas.md
│   │   │   ├── confirmar-exclusao.md
│   │   │   ├── dados-pessoais.md
│   │   │   ├── meu-perfil.md
│   │   │   └── solicitacao-registrada.md
│   │   ├── solicitacoes/
│   │   │   ├── avaliar-experiencia.md
│   │   │   ├── confirmar-cancelamento.md
│   │   │   ├── detalhe-da-solicitacao.md
│   │   │   ├── encerrar-solicitacao.md
│   │   │   └── minhas-solicitacoes.md
│   │   └── README.md
│   ├── compartilhadas/
│   │   ├── conta/
│   │   │   ├── confirmar-saida.md
│   │   │   ├── documento-legal.md
│   │   │   └── notificacoes.md
│   │   ├── planos/
│   │   │   └── planos-e-beneficios.md
│   │   ├── suporte/
│   │   │   ├── central-de-ajuda.md
│   │   │   ├── chamado-enviado.md
│   │   │   ├── falar-com-o-suporte.md
│   │   │   ├── meus-chamados.md
│   │   │   └── protocolo-sup-1042.md
│   │   └── README.md
│   ├── escritorio/
│   │   ├── convites/
│   │   │   ├── convite-enviado.md
│   │   │   └── convites.md
│   │   ├── dados/
│   │   │   ├── dados-do-escritorio.md
│   │   │   ├── dados-salvos.md
│   │   │   └── editar-dados.md
│   │   ├── distribuicao/
│   │   │   ├── distribuicao-interna.md
│   │   │   ├── regra-salva.md
│   │   │   └── visao-da-distribuicao.md
│   │   ├── equipe/
│   │   │   ├── adicionar-advogado.md
│   │   │   ├── dados-do-integrante.md
│   │   │   ├── equipe-juridica.md
│   │   │   ├── integrantes.md
│   │   │   └── visao-da-equipe.md
│   │   ├── inicio/
│   │   │   └── home-escritorio.md
│   │   ├── vinculo/
│   │   │   ├── convite-de-escritorio.md
│   │   │   ├── convite-recusado.md
│   │   │   ├── criar-escritorio.md
│   │   │   ├── escritorio-criado.md
│   │   │   └── vinculo-com-escritorio.md
│   │   └── README.md
│   ├── estudante/
│   │   ├── assinatura/
│   │   │   ├── checkout-do-plano-estudante.md
│   │   │   ├── contratacao-concluida.md
│   │   │   ├── historico-do-plano-estudante.md
│   │   │   ├── minha-assinatura.md
│   │   │   └── planos-estudante.md
│   │   ├── cursos/
│   │   │   ├── acessar-na-the-members.md
│   │   │   ├── catalogo-de-cursos.md
│   │   │   ├── meus-cursos.md
│   │   │   └── modulos-do-curso.md
│   │   ├── dados/
│   │   │   └── dados-academicos.md
│   │   ├── inicio/
│   │   │   ├── aviso-de-acesso-restrito.md
│   │   │   └── home-estudante.md
│   │   └── README.md
│   └── ia-juridica/
│       ├── biblioteca/
│       │   ├── historico.md
│       │   └── julgados-salvos.md
│       ├── consumo/
│       │   ├── limite-atingido.md
│       │   └── meus-creditos.md
│       ├── pesquisa/
│       │   ├── leitura-julgado.md
│       │   ├── nova-pesquisa.md
│       │   ├── resultados.md
│       │   └── sem-resultados.md
│       └── README.md
├── 05-jornadas/
│   ├── advogado/
│   │   ├── README.md
│   │   ├── area-estudante.md
│   │   ├── atendimentos.md
│   │   ├── configuracoes.md
│   │   ├── disponibilidade.md
│   │   ├── escritorio.md
│   │   ├── ia-juridica.md
│   │   ├── inicio.md
│   │   ├── meu-perfil.md
│   │   ├── notificacoes.md
│   │   ├── onboarding.md
│   │   ├── planos.md
│   │   ├── sair.md
│   │   └── validar-oab.md
│   ├── auth/
│   │   ├── README.md
│   │   └── autenticacao-e-cadastro.md
│   └── cliente/
│       ├── README.md
│       ├── area-estudante.md
│       ├── configuracoes.md
│       ├── contatos-liberados.md
│       ├── inicio.md
│       ├── meu-perfil.md
│       ├── minhas-solicitacoes.md
│       ├── notificacoes.md
│       ├── onboarding.md
│       ├── planos.md
│       └── sair.md
├── ARVORE.md
└── README.md
```
