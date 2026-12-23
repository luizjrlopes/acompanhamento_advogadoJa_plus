import type {Session} from '../store/Context';

export function entryDestination(session: Session, redirectAnonymous: boolean): string | null {
  if (session.status === 'registration_pending') return '/cadastro/tipo-conta';
  if (session.status === 'unconfirmed') return '/entrar';
  if (session.status === 'anonymous') return redirectAnonymous ? '/boas-vindas' : null;
  if (session.status !== 'authenticated' || !session.user) return null;
  const user = session.user;
  if (!user.roles.some(role => role === 'Cliente' || role === 'Advogado')) return null;
  return user.roles[0] === 'Advogado' ? '/advogado' : '/cliente';
}
