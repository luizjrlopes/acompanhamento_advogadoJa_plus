# AdvogadoJá Plus — Interações, serviços e navegação

**Projeto 16 · Especificação normativa · v1.0 · 11/12/2026**

## 1. Fontes e responsabilidade

As ações declarativas pertencem a `interactions` e `navigation` da página. `dados/jornadas.json` ordena passos de simulação, com `pageRef`, `stateRef`, contexto e informações do laboratório. `dados/interacoes.json` mantém os bindings de formulário e associações de seções utilizados pelo visualizador; `dados/metadados.json` e `dados/decisoes_estudo.json` são referências de inspeção. Decisões aprovadas são registradas em `dados/decisoes.json`.

Um evento deve indicar origem (`origin.nodeRef`, `origin.event`), condições e ações. Uma referência a nó deve resolver no estado correspondente. Exemplo de interação declarativa, baseada no padrão de abertura do menu:

```json
{
  "id": "action_s0_header_0",
  "origin": {"nodeRef":"header_0","event":"click"},
  "conditions": [],
  "actions": [{"id":0,"type":"set","targetRef":"local.menuOpen","value":true}]
}
```

Use `navigate` com referência à saída declarada; destino aponta para a página/estado canônicos. Use `set` para atualização local conforme contrato. Não converta o visualizador em cliente de API de produção.

## 2. Jornada e contexto

Um roteiro contém passos ordenados; cada passo identifica `id`, `pageRef`, `stateRef`, `title`, `context` e configuração `lab` quando pertinente. Os IDs de estado são referências, não índices. A mesma página pode ser reutilizada no cadastro Cliente, Advogado e recuperação. Selecione o roteiro para simular ramificações; não deduza próxima tela pela posição no catálogo.

Regras aprovadas: confirmação de e-mail condiciona primeiro acesso; identidade é única; primeiro perfil determina Home padrão; onboarding adicional não bloqueia áreas já habilitadas; contexto de navegação define subtítulo e permissões aplicáveis. Consulte IDs `DEC-AUTH-*`, `DEC-ID-001`, `DEC-JOR-001`, `DEC-NAV-*`, `DEC-SEG-001` no registro.

## 3. Documentação de uma interação

Em inspeção, indicar evento, elemento/ID, estado de origem, condições, validações, campos, serviço (nome, método, endpoint e fonte somente quando confirmados), resposta esperada, tratamento de erro, destino(s) e decisões relacionadas. Para navegação local ou campo de entrada, distinguir se existe chamada de serviço. Não criar endpoints, textos jurídicos ou novas regras por dedução da interface.

## 4. Serviços e segurança

A simulação usa dados fictícios e resultados controlados. Não executar autenticação, envio de e-mail, recuperação de senha, acesso externo, cobrança ou requisição protegida. A aplicação de produção e o backend devem validar identidade, perfil, vínculo, benefício e autorização da operação. O menu oculto não é controle de acesso. Particularidades de Firebase e Node.js seguem as decisões próprias, sem obrigar Flutter e Next.js a duplicar regras de negócio.
