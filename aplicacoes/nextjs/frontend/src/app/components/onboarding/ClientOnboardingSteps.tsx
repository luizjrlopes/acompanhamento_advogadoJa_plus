'use client';
import styled from 'styled-components';
import PublicPage from '../PublicPage';
import ClientLocationStep from './ClientLocationStep';
import ClientPreferencesStep from './ClientPreferencesStep';
import ClientLegalStep from './ClientLegalStep';
import ClientCompleteStep from './ClientCompleteStep';
import {useClientOnboarding} from '../../hooks/useClientOnboarding';
import {Card,Notice} from '../../styles/forms';
const ContactCard=styled(Card)`background:#f7f9fc;border-color:#dce5f0;`;
export default function ClientOnboardingSteps({onComplete}:{onComplete:()=>void}){
  const flow=useClientOnboarding(onComplete);
  if(flow.step==='legal')return <ClientLegalStep flow={flow}/>;
  if(flow.step==='preferences')return <PublicPage layoutB compactHeader title="Onboarding Cliente"><ContactCard><ClientPreferencesStep flow={flow}/>{flow.error&&<Notice role="alert">{flow.error}</Notice>}</ContactCard></PublicPage>;
  if(flow.step==='complete')return <PublicPage layoutB compactHeader title="Cadastro concluído" variant="confirmation"><ClientCompleteStep flow={flow}/></PublicPage>;
  return <PublicPage layoutB compactHeader title="Onboarding Cliente"><Card><ClientLocationStep flow={flow}/>{flow.error&&<Notice role="alert">{flow.error}</Notice>}</Card></PublicPage>;
}
