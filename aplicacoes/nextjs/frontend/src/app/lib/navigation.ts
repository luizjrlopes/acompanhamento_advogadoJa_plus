// Rotas existentes; não representa autorização nem catálogo de telas futuras.
export const routes = [
  "/",
  "/advogado",
  "/advogado/agenda",
  "/advogado/atendimentos",
  "/advogado/atendimentos/detalhe",
  "/advogado/dados-profissionais",
  "/advogado/disponibilidade",
  "/boas-vindas",
  "/cadastro/concluido",
  "/cadastro/dados-pessoais/identificacao",
  "/cadastro/documento-legal",
  "/cadastro/revisao",
  "/cadastro/termos-privacidade",
  "/cadastro/tipo-conta",
  "/cliente",
  "/cliente/contatos",
  "/cliente/localizacao",
  "/cliente/profissional",
  "/cliente/solicitacoes",
  "/cliente/solicitacoes/detalhe",
  "/confirmar-email",
  "/conta/configuracoes",
  "/conta/notificacoes",
  "/conta/perfil",
  "/conta/suporte",
  "/entrar",
  "/escritorio",
  "/escritorio/convidar",
  "/escritorio/criar",
  "/esqueceu-senha",
  "/estudante",
  "/estudante/catalogo",
  "/estudante/curso",
  "/estudante/dados-academicos",
  "/estudante/meus-cursos",
  "/planos",
  "/planos/contratar",
  "/redefinir-senha"
] as const;
const allowed = new Set<string>(routes);
const detailRoutes = new Set(['/cliente/profissional','/cliente/solicitacoes/detalhe','/advogado/atendimentos/detalhe','/estudante/curso']);
const plans = new Set(['cliente-essencial','advogado-essencial','advogado-plus','sociedade','sociedade-plus','estudante']);
export function uniqueQueryValue(params: Pick<URLSearchParams, 'getAll'>, key: string): string | null {
  const values = params.getAll(key);
  return values.length === 1 ? values[0] : null;
}
export function validResourceId(id: string | null): id is string {
  return !!id && id.length <= 200 && id.trim() === id && /^[^\s/\\?#\x00-\x1f\x7f]+$/.test(id);
}
export function internalDestination(value: unknown): string | null {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || /[\\\x00-\x20\x7f]/.test(value)) return null;
  try {
    const url = new URL(value, 'https://navigation.invalid');
    if (url.origin !== 'https://navigation.invalid' || !allowed.has(url.pathname) || url.hash || value.split('?')[0] !== url.pathname) return null;
    const params = url.searchParams;
    const key = detailRoutes.has(url.pathname) ? 'id' : url.pathname === '/planos/contratar' ? 'plano' : url.pathname === '/cadastro/documento-legal' ? 'tipo' : [ '/redefinir-senha', '/confirmar-email' ].includes(url.pathname) ? 'token' : null;
    if (!key) return params.size === 0 ? url.pathname : null;
    if (params.size !== 1 || params.getAll(key).length !== 1) return null;
    const v = params.get(key);
    if (!validResourceId(v)) return null;
    if (key === 'plano' && !plans.has(v)) return null;
    if (key === 'tipo' && v !== 'termos' && v !== 'privacidade') return null;
    return url.pathname + '?' + new URLSearchParams({[key]:v}).toString();
  } catch { return null; }
}
export function loginDestination(value: unknown): string | null {
  return typeof value === 'string' && ['/cliente','/advogado','/estudante'].includes(value) ? value : null;
}
