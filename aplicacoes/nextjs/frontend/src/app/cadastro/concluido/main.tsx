'use client';
import Link from 'next/link';import PublicPage from '@/app/components/PublicPage';import {Card} from '@/app/styles/forms';import {useRegistrationDraft} from '@/app/store/RegistrationDraft';
export default function Main(){const {completed}=useRegistrationDraft();return <PublicPage title="Cadastro"><Card>{completed?<><h2>Cadastro concluído</h2><p>Verifique seu e-mail para confirmar a conta.</p></>:<p>Nenhum cadastro confirmado nesta sessão.</p>}<Link href="/entrar">Ir para login</Link></Card></PublicPage>;}
