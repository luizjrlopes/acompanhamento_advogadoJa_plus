'use client';
import ChannelSelection from '../ChannelSelection';
import {Button,Secondary,Field,Input} from '../../styles/forms';
import type {ClientFlow} from '../../hooks/useClientOnboarding';
export default function ClientPreferencesStep({flow}:{flow:ClientFlow}){return <><h2>Preferências de contato</h2><ChannelSelection value={flow.channels} onChange={flow.setChannels}/><Field>Melhor horário<Input value={flow.time} onChange={e=>flow.setTime(e.target.value)} placeholder="Ex.: 18h às 21h"/></Field><Button disabled={flow.busy||!flow.channels.length||!flow.time.trim()} onClick={flow.preferences}>Continuar</Button><Secondary onClick={()=>flow.setStep('confirm')}>Voltar</Secondary></>}
