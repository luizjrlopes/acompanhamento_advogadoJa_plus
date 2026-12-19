'use client';
import {uniqueQueryValue} from '@/app/lib/navigation';
import {useContext,useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
import PublicPage from '@/app/components/PublicPage';
import LegalDocumentReading from '@/app/components/legal/LegalDocumentReading';
import Context from '@/app/store/Context';
import {legalDocuments} from '@/app/services/gateways';
import type {LegalDoc} from '@/app/auth/onboarding';
export default function Main(){const router=useRouter();const session=useContext(Context);const [kind,setKind]=useState<'terms'|'privacy'>();const [doc,setDoc]=useState<LegalDoc>();const [error,setError]=useState('');const role=session.user?.roles.includes('Advogado')?'Advogado':'Cliente';useEffect(()=>{let active=true;const value=uniqueQueryValue(new URLSearchParams(window.location.search),'tipo');const next=value==='termos'?'terms':value==='privacidade'?'privacy':undefined;setKind(next);if(!next){setError('Documento inválido.');return()=>{active=false}}legalDocuments(role).then(data=>{if(active)setDoc(data[next])},()=>{if(active)setError('Documento indisponível.')});return()=>{active=false}},[role]);const title=kind==='privacy'?'Política de privacidade':'Termos de uso';function back(){if(window.history.length>1)router.back();else router.replace(session.status==='authenticated'?'/conta/configuracoes':'/entrar')}return <PublicPage title={title} variant="reading">{doc?<LegalDocumentReading label={title} role={role} document={doc} onBack={back}/>:<p role={error?'alert':'status'}>{error||'Carregando documento...'}</p>}</PublicPage>}
