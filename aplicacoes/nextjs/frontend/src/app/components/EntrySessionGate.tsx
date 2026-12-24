'use client';
import {useContext, useEffect, type ReactNode} from 'react';
import {useRouter} from 'next/navigation';
import Context from '../store/Context';
import {entryDestination} from '../lib/entryDestination';
import SplashScreen from './SplashScreen';

export default function EntrySessionGate({redirectAnonymous = false, children}: {
  redirectAnonymous?: boolean;
  children?: ReactNode;
}) {
  const session = useContext(Context);
  const router = useRouter();
  useEffect(() => {
    const destination = entryDestination(session, redirectAnonymous);
    if (destination) router.replace(destination);
  }, [session, router, redirectAnonymous]);

  if (session.status === 'unavailable') {
    return <SplashScreen onRetry={() => window.dispatchEvent(new Event('aj-session-changed'))} />;
  }
  if (session.status === 'authenticated' && !session.user?.roles.some(role => role === 'Cliente' || role === 'Advogado')) {
    return <p role="alert">Destino de sessão inválido.</p>;
  }
  if (session.status === 'anonymous' && !redirectAnonymous) return <>{children}</>;
  return <SplashScreen />;
}
