'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {legalStatus,acceptLegal,type LegalStatus} from '../auth/onboarding';
export type LegalView='selection'|'terms'|'privacy';
export function useLegalOnboarding(profile:'Cliente'|'Advogado'){
 const [status,setStatus]=useState<LegalStatus>();
 const statusRef=useRef<LegalStatus|undefined>(undefined);
 const requestId=useRef(0);
 const [error,setError]=useState('');
 const [busy,setBusy]=useState(false);
 const [view,setView]=useState<LegalView>('selection');
 const [terms,setTerms]=useState(false);
 const [privacy,setPrivacy]=useState(false);
 const refresh=useCallback(async()=>{
  const current=++requestId.current;
  try{
   const next=await legalStatus(profile);if(current!==requestId.current)return;
   setError('');
   const previous=statusRef.current;
   if(!previous||previous.role!==next.role){setTerms(false);setPrivacy(false);setView('selection')}
   else{
    if(previous.documents.terms.version!==next.documents.terms.version)setTerms(false);
    if(previous.documents.privacy.version!==next.documents.privacy.version)setPrivacy(false);
   }
   statusRef.current=next;setStatus(next);
  }catch{if(current===requestId.current)setError('Documentos indisponíveis.')}
 },[profile]);
 useEffect(()=>{const request=requestId;let active=true;statusRef.current=undefined;queueMicrotask(()=>{if(active)void refresh()});return()=>{active=false;request.current++}},[refresh]);
 async function accept(){
  if(!status||!terms||!privacy)return false;
  setBusy(true);setError('');
  try{
   await acceptLegal(profile,status.documents.terms.version,status.documents.privacy.version);
   statusRef.current={...status,accepted:true};setStatus(statusRef.current);
   return true;
  }catch{
   try{
    const next=await legalStatus(profile);
    const changed=next.documents.terms.version!==status.documents.terms.version||next.documents.privacy.version!==status.documents.privacy.version;
    if(next.documents.terms.version!==status.documents.terms.version)setTerms(false);
    if(next.documents.privacy.version!==status.documents.privacy.version)setPrivacy(false);
    statusRef.current=next;setStatus(next);setView('selection');
    setError(changed?'Os documentos foram atualizados. Leia a versão vigente e confira os aceites.':'Não foi possível registrar os aceites.');
   }catch{setError('Não foi possível registrar os aceites nem atualizar os documentos.')}
   return false;
  }finally{setBusy(false)}
 }
 return{status,error,busy,view,setView,terms,setTerms,privacy,setPrivacy,refresh,accept};
}
