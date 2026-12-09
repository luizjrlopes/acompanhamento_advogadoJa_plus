# Revisão V1 — navegação

**Vigente:** identidade única, perfis independentes, Home inicial pelo primeiro perfil, header pela área corrente, Configurações independente. Sem OAB validada, bloquear operações profissionais; ingresso automático apenas por convite válido em 72h. Rotas novas de Configurações da conta e Perfis e áreas ainda a definir.

Abaixo: mapa ou convenções históricas de referência; não aplicar guard, estado ou fluxo que conflite com `modulo_10/decisoes/registro.json`.

# Formulários, cards, mapa e estados

- Cards brancos, borda #dbe3ee, raio e espaçamento conforme cada tela. Ação primária azul institucional; secundária branca com borda. Nas telas complementares: header 64 px, faixa de título 40 px, conteúdo 20 × 18 px, card com padding 18 px e raio 14 px; ações em largura total, padding 11 px, raio 9 px.
- Formulários: rótulo persistente, entrada apropriada, feedback local e preservação de dados válidos; só marcar como obrigatório o que a especificação ou regra de negócio exigir. Não usar valores de exemplo como defaults reais.
- Home Cliente: mapa, marcadores de profissionais e lista sincronizada por filtros, raio e área; não alterar filtros em retorno sem ação explícita. Falha ou ausência de resultados deve ser distinta de ausência de permissão de localização. A escolha de provedor de mapas não faz parte desta documentação.
- Estados: carregando (não mostrar vazio prematuramente), vazio real, erro (mensagem compreensível e tentar novamente), sucesso após confirmação, acesso restrito quando o módulo não está disponível. Os estados explicitamente desenhados estão em cada MD. Esta lista é uma convenção transversal para lacunas, não novas telas.
- Ações externas: mostrar aviso antes de sair, preservar retorno à origem. Ações destrutivas ou que alterem status exigem confirmação e não devem concluir duas vezes.
- Ícones: usar os ícones de menu da seção correspondente; sino para notificações, menu hambúrguer para abrir drawer, seta para voltar, chevron para detalhes. Ícones precisam de rótulo acessível.
