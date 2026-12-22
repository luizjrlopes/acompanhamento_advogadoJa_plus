'use client';
import styled from 'styled-components';
import PublicPage from '../PublicPage';
import ClientLocationStep from './ClientLocationStep';
import ClientPreferencesStep from './ClientPreferencesStep';
import ClientLegalStep from './ClientLegalStep';
import {useClientOnboarding} from '../../hooks/useClientOnboarding';
import {Card,Button,Notice} from '../../styles/forms';
const ContactCard=styled(Card)`background:#f7f9fc;border-color:#dce5f0;`;
export default function ClientOnboardingSteps({onComplete}:{onComplete:()=>void}){
  const flow=useClientOnboarding(onComplete);
  if(flow.step==='legal')return <ClientLegalStep flow={flow}/>;
  if(flow.step==='preferences')return <PublicPage layoutB compactHeader title="Onboarding Cliente"><ContactCard><ClientPreferencesStep flow={flow}/>{flow.error&&<Notice role="alert">{flow.error}</Notice>}</ContactCard></PublicPage>;
  return <PublicPage layoutB compactHeader title="Onboarding Cliente"><Card>{['location','unavailable','manual','confirm'].includes(flow.step)&&<ClientLocationStep flow={flow}/>} {flow.step==='complete'&&<><h2>Cadastro de cliente concluído</h2><p>Você já pode encontrar profissionais.</p><Button onClick={flow.enter}>Ir para início</Button></>}{flow.error&&<Notice role="alert">{flow.error}</Notice>}</Card></PublicPage>;
}
