'use client';
import ClientContactPreferences from '../ClientContactPreferences';
import {Button,Secondary,LinkButton} from '../../styles/forms';
import type {ClientFlow} from '../../hooks/useClientOnboarding';
export default function ClientPreferencesStep({flow}:{flow:ClientFlow}){return <><ClientContactPreferences value={flow.contact} onChange={flow.updateContact}/><Button disabled={flow.busy} onClick={flow.preferences}>Salvar e continuar</Button><LinkButton type="button" disabled={flow.busy} onClick={flow.skipPreferences}>Agora não</LinkButton><Secondary type="button" disabled={flow.busy} onClick={()=>flow.setStep('confirm')}>Voltar</Secondary></>}
