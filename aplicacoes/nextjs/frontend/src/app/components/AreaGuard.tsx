'use client';
import {useContext,useEffect,type ReactNode} from 'react';
import {useRouter} from 'next/navigation';
import Link from 'next/link';
import Context from '../store/Context';
import PublicPage,{EntryIntro} from './PublicPage';
import {Button,Card,Secondary} from '../styles/forms';

export default function AreaGuard({children,role}:{children:ReactNode;role?:string}){
  const session=useContext(Context);
  const router=useRouter();
  const signedOut=session.status==='anonymous'||session.status==='registration_pending'||session.status==='unconfirmed';

  useEffect(()=>{if(signedOut)router.replace('/entrar');},[router,signedOut]);

  if(session.status==='loading'||signedOut)return <PublicPage layoutB compactHeader title="Acesso à conta">
    <EntryIntro><h2>{signedOut?'Indo para o login':'Verificando sua sessão'}</h2><p>{signedOut?'Entre novamente para continuar.':'Estamos confirmando seu acesso.'}</p></EntryIntro>
    <Card role="status" aria-live="polite"><p>{signedOut?'Abrindo a página de login...':'Aguarde um instante...'}</p></Card>
  </PublicPage>;

  if(session.status==='unavailable')return <PublicPage layoutB compactHeader title="Acesso à conta">
    <EntryIntro><h2>Não foi possível verificar sua sessão</h2><p>Confira sua conexão e tente novamente.</p></EntryIntro>
    <Card><Secondary onClick={()=>window.dispatchEvent(new Event('aj-session-changed'))}>Tentar novamente</Secondary><Link href="/entrar">Ir para o login</Link></Card>
  </PublicPage>;

  if(role&&!session.user?.roles.includes(role))return <PublicPage layoutB compactHeader title="Acesso à conta">
    <EntryIntro><h2>Esta área não está disponível para sua conta</h2><p>Você pode continuar em uma das áreas liberadas.</p></EntryIntro>
    <Card role="alert"><Button onClick={()=>router.replace(session.user?.roles.includes('Cliente')?'/cliente':'/advogado')}>Ir para minha área</Button><Link href="/planos">Ver planos</Link></Card>
  </PublicPage>;

  return <>{children}</>;
}
