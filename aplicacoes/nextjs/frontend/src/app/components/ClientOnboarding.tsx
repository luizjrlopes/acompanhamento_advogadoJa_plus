'use client';
import {useEffect,useState,type ReactNode} from 'react';
import PublicPage from './PublicPage';
import ClientOnboardingSteps from './onboarding/ClientOnboardingSteps';import Loading from './Loading';
import {clientOnboarding} from '../auth/onboarding';
import {Card,Secondary,Notice} from '../styles/forms';
export default function ClientOnboarding({children}:{children:ReactNode}){const [ready,setReady]=useState(false),[loaded,setLoaded]=useState(false),[error,setError]=useState('');async function refresh(){setError('');try{const data=await clientOnboarding();setReady(data.complete);setLoaded(true)}catch{setError('Não foi possível consultar o cadastro.')}}useEffect(()=>{void refresh()},[]);if(ready)return <>{children}</>;if(!loaded)return <PublicPage layoutB compactHeader title="Onboarding Cliente"><Card><Loading label="Consultando cadastro..."/>{error&&<><Notice role="alert">{error}</Notice><Secondary onClick={()=>void refresh()}>Tentar novamente</Secondary></>}</Card></PublicPage>;return <ClientOnboardingSteps onComplete={()=>setReady(true)}/>}
