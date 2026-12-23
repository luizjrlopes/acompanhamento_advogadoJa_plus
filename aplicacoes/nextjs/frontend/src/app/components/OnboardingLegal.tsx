'use client';
import PublicPage from './PublicPage';
import {useLegalOnboarding} from '../hooks/useLegalOnboarding';
import LegalConsentSelection,{LegalDocumentLink} from './legal/LegalConsentSelection';
import LegalDocumentReading from './legal/LegalDocumentReading';
import {Button,Secondary,Notice} from '../styles/forms';
import {LegalCard,DocumentList,ConsentList,LegalActions} from '../styles/legal';
export default function OnboardingLegal({profile,onBack,onComplete,completeLabel,completeBusy=false,completeError}:{profile:'Cliente'|'Advogado';onBack:()=>void;onComplete:()=>void;completeLabel:string;completeBusy?:boolean;completeError?:string}){
 const flow=useLegalOnboarding(profile);
 const {status,error,busy,view,setView,terms,setTerms,privacy,setPrivacy,refresh,accept}=flow;
 async function complete(){if(!status)return;if(status.accepted||await accept())onComplete()}
 if(status&&view!=='selection'){
  const kind=view;
  return <PublicPage layoutB compactHeader title="Termos e privacidade" variant="reading"><LegalDocumentReading label={kind==='terms'?'Termos de Uso':'Política de Privacidade'} role={status.role} document={status.documents[kind]} onBack={()=>setView('selection')} backLabel="Voltar aos termos e privacidade"/></PublicPage>;
 }
 const accepted=Boolean(status?.accepted);
 return <PublicPage layoutB compactHeader title="Termos e privacidade"><LegalCard>
  {!status&&!error&&<p role="status">Carregando documentos...</p>}
  {status&&<><DocumentList><LegalDocumentLink kind="terms" onRead={()=>setView('terms')}/><LegalDocumentLink kind="privacy" onRead={()=>setView('privacy')}/></DocumentList><ConsentList><LegalConsentSelection kind="terms" checked={accepted||terms} onChange={setTerms} disabled={accepted}/><LegalConsentSelection kind="privacy" checked={accepted||privacy} onChange={setPrivacy} disabled={accepted}/></ConsentList></>}
  {error&&<><Notice role="alert">{error}</Notice><Secondary type="button" onClick={()=>void refresh()}>Tentar novamente</Secondary></>}
  {completeError&&<Notice role="alert">{completeError}</Notice>}
  <LegalActions><Secondary type="button" disabled={busy||completeBusy} onClick={onBack}>Voltar</Secondary><Button type="button" disabled={busy||completeBusy||!status?.documents.terms.version||!status?.documents.privacy.version||(!accepted&&(!terms||!privacy))} onClick={()=>void complete()}>{completeLabel}</Button></LegalActions>
 </LegalCard></PublicPage>;
}
