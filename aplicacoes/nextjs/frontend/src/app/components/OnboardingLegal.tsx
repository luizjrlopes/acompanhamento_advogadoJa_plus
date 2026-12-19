'use client';
import type {ReactNode} from 'react';
import PublicPage from './PublicPage';
import {useLegalOnboarding} from '../hooks/useLegalOnboarding';
import LegalConsentSelection from './legal/LegalConsentSelection';
import LegalDocumentReading from './legal/LegalDocumentReading';
import {Card,Button,Secondary,Notice} from '../styles/forms';
export default function OnboardingLegal({children,profile}:{children:ReactNode;profile:'Cliente'|'Advogado'}){
 const flow=useLegalOnboarding(profile);
 const {status,error,busy,view,setView,terms,setTerms,privacy,setPrivacy,refresh,accept}=flow;
 if(status&&!status.accepted&&view!=='selection'){
  const kind=view;
  return <PublicPage title={kind==='terms'?'Termos de uso':'Política de privacidade'} variant="reading"><LegalDocumentReading label={kind==='terms'?'Termos de uso':'Política de privacidade'} role={status.role} document={status.documents[kind]} onBack={()=>setView('selection')}/></PublicPage>;
 }
 return <PublicPage layoutB compactHeader title="Termos e privacidade"><Card>{status?.accepted?<><h2>Documentos aceitos</h2>{children}</>:<><h2>Termos e privacidade</h2>{!status&&!error&&<p role="status">Carregando documentos...</p>}{status&&<><LegalConsentSelection kind="terms" checked={terms} onChange={setTerms} onRead={()=>setView('terms')}/><LegalConsentSelection kind="privacy" checked={privacy} onChange={setPrivacy} onRead={()=>setView('privacy')}/></>}{error&&<><Notice role="alert">{error}</Notice><Secondary type="button" onClick={()=>void refresh()}>Tentar novamente</Secondary></>}<Button disabled={busy||!terms||!privacy||!status?.documents.terms.version||!status?.documents.privacy.version} onClick={()=>void accept()}>Continuar</Button></>}</Card></PublicPage>;
}
