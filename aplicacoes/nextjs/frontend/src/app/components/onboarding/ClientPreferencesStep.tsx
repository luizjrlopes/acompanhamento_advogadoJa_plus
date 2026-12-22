'use client';
import styled from 'styled-components';
import ClientContactOnboardingMain from './ClientContactOnboardingMain';
import {Button} from '../../styles/forms';
import type {ClientFlow} from '../../hooks/useClientOnboarding';

const Primary=styled(Button)`width:100%;min-height:50px;border-radius:12px;box-shadow:0 6px 14px #172f511d;`;
const SecondaryRow=styled.div`display:flex;align-items:center;justify-content:space-between;margin-top:14px;`;
const TextButton=styled.button`border:0;background:none;color:#3f5b7a;font:inherit;font-size:13px;font-weight:650;padding:7px 2px;cursor:pointer;&:last-child{color:#1c4f87;}&:focus-visible{outline:3px solid #86afe3;}`;

export default function ClientPreferencesStep({flow}:{flow:ClientFlow}){
  return <ClientContactOnboardingMain value={flow.contact} onChange={flow.updateContact}>
    <Primary type="button" disabled={flow.busy} onClick={flow.preferences}>Salvar e continuar</Primary>
    <SecondaryRow><TextButton type="button" disabled={flow.busy} onClick={()=>flow.setStep('confirm')}>Voltar</TextButton><TextButton type="button" disabled={flow.busy} onClick={flow.skipPreferences}>Agora não</TextButton></SecondaryRow>
  </ClientContactOnboardingMain>;
}
