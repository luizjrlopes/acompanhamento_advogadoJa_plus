// Controle de VISIBILIDADE, não autenticação segura. Este arquivo é público.
// Troque a senha de demonstração antes da apresentação; não reutilize uma senha real.
// Cada regra: 'publico', 'senha' ou 'oculto' (visível somente em modo interno).
// Um filho nunca pode ter acesso mais permissivo que seu pai.
window.AJ_ACCESS_CONFIG = {
  senha: 'AJPlusDemo2026',
  regras: {
    'visao': 'publico',
    'cronograma': 'publico',
    'tarefas': 'publico',
    'entregas': 'publico',
    'tarefas/AJ-005': 'publico',
    'tarefas/AJ-005/estudo': 'senha',
    'tarefas/AJ-005/orcamento': 'senha',
    // Exemplos: 'tarefas/AJ-002': 'oculto', 'tarefas/AJ-003': 'senha'
  },
  padrao: 'publico'
};
