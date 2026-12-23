'use client';
import {loginDestination} from '@/app/lib/navigation';
import {useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import PublicPage, {EntryIntro} from '@/app/components/PublicPage';
import PasswordField from '@/app/components/PasswordField';
import Loading from '@/app/components/Loading';
import {Card,Form,Field,Input,Button,Secondary,Notice} from '@/app/styles/forms';
import {identityGateway} from '@/app/auth/usuarios';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {useResendCountdown} from '@/app/hooks/useResendCountdown';
import {useRegistrationDraft} from '@/app/store/RegistrationDraft';
import styled from 'styled-components';

const SocialRow=styled.div`display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;`;
const SocialButton=styled(Secondary)`display:grid;place-items:center;min-height:54px;padding:12px;`;
const BrandMark=styled.img`display:block;width:24px;height:24px;`;
const SignUp=styled.div`display:grid;justify-items:center;gap:8px;margin-top:8px;text-align:center;font-size:14px;
  a{font-weight:700;color:var(--navy);text-decoration:underline;}
`;

export default function Main(){
  const router=useRouter();
  const {save}=useRegistrationDraft();
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [unconfirmed,setUnconfirmed]=useState('');
  const [socialUnconfirmed,setSocialUnconfirmed]=useState(false);
  const [linkPending,setLinkPending]=useState(false);
  const [message,setMessage]=useState('');
  const [sent,setSent]=useState(false);
  const action=useAsyncAction();
  const countdown=useResendCountdown();
  async function social(provider:'google'|'apple'){
    setMessage('');setUnconfirmed('');setSent(false);
    await action.run(async()=>{
      const result=await identityGateway().social(provider);
      if(result.kind==='cancelled'){setMessage('Autenticação cancelada.');return;}
      if(result.kind==='link_required'){
        setEmail(result.email);setLinkPending(true);
        setMessage('Entre na conta existente para vincular esta identidade.');return;
      }
      if(result.kind==='registration_required'){
        save({social:'true',email:result.email});
        window.dispatchEvent(new Event('aj-session-changed'));
        router.replace('/cadastro/tipo-conta');return;
      }
      if(result.kind==='unconfirmed'){
        setUnconfirmed(result.email);setSocialUnconfirmed(true);
        setMessage('Confirme o e-mail cadastrado e tente novamente com o provedor.');return;
      }
      const destination=loginDestination(result.destination);
      if(!destination){action.setError('Destino de sessão inválido.');return;}
      window.dispatchEvent(new Event('aj-session-changed'));
      router.replace(destination);
    });
  }
  return <PublicPage layoutB compactHeader title="Login"><EntryIntro><h2>Entre na sua conta</h2><p>Acesse sua jornada na plataforma.</p></EntryIntro><Card>
    <Form aria-busy={action.busy} onSubmit={e=>{e.preventDefault();setUnconfirmed('');setSent(false);setMessage('');void action.run(async()=>{
      const result=await identityGateway().login(email.trim(),password);
      if(result.kind==='invalid'){action.setError('E-mail ou senha inválidos.');return;}
      if(result.kind==='unconfirmed'){setUnconfirmed(result.email);setSocialUnconfirmed(false);return;}
      if(linkPending){await identityGateway().linkSocial();setLinkPending(false);}
      const destination=loginDestination(result.destination);
      if(!destination){action.setError('Destino de sessão inválido.');return;}
      setPassword('');window.dispatchEvent(new Event('aj-session-changed'));router.replace(destination);
    });}}>
      <Field>E-mail<Input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required/></Field>
      <PasswordField label="Senha" value={password} onChange={setPassword} autoComplete="current-password"/>
      <Link href="/esqueceu-senha">Esqueci minha senha</Link><Button disabled={action.busy}>Entrar</Button>
    </Form>
    {action.busy&&<Loading label="Carregando..."/>}
    {unconfirmed&&<><p>Confirme seu e-mail antes de entrar.</p>{!socialUnconfirmed&&<Secondary disabled={action.busy||countdown.seconds>0} onClick={()=>void action.run(async()=>{await identityGateway().resendConfirmation(unconfirmed,password);countdown.start();setSent(true);})}>{countdown.seconds?`Reenviar em ${countdown.seconds}s`:'Reenviar confirmação'}</Secondary>}{sent&&<p role="status">Solicitação aceita. Confira a caixa de entrada e o spam.</p>}</>}
    {message&&<p role="status">{message}</p>}
    {action.error&&<Notice role="alert">{action.error}</Notice>}
    <p>ou</p>
    <SocialRow>
      <SocialButton type="button" aria-label="Continuar com Google" title="Continuar com Google" disabled={action.busy} onClick={()=>void social('google')}><BrandMark src="/brands/google.svg" alt=""/></SocialButton>
      <SocialButton type="button" aria-label="Continuar com Apple" title="Continuar com Apple" disabled={action.busy} onClick={()=>void social('apple')}><BrandMark src="/brands/apple.svg" alt=""/></SocialButton>
    </SocialRow>
    <SignUp><span>Ainda não tem conta?</span><Link href="/cadastro/tipo-conta">Criar uma conta</Link></SignUp>
  </Card></PublicPage>;
}
