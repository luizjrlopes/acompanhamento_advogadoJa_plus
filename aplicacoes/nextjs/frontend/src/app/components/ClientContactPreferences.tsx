'use client';
import {useEffect,useState} from 'react';
import styled from 'styled-components';
import {accountGateway,type Channel,type ContactPeriod,type Profile} from '@/app/auth/conta';
import {Field,Input,LinkButton} from '@/app/styles/forms';
import {isPossiblePhoneNumber} from 'react-phone-number-input';
import InternationalPhoneField from './InternationalPhoneField';

export type ClientContactDraft={channels:Channel[];periods:ContactPeriod[];whatsappNumber:string;contactEmail:string};
export const emptyClientContact:ClientContactDraft={channels:[],periods:[],whatsappNumber:'',contactEmail:''};
export function contactFieldError(value:ClientContactDraft){
  if(value.whatsappNumber.trim()&&!isPossiblePhoneNumber(value.whatsappNumber.trim()))return 'Informe um número de WhatsApp válido para o país selecionado.';
  if(value.contactEmail.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.contactEmail.trim()))return 'Informe um e-mail alternativo válido.';
  return '';
}
const Intro=styled.div`display:grid;gap:6px;h2{margin:0;font-size:24px;}p{margin:0;color:var(--muted);line-height:1.5;}`;
const Group=styled.div`display:grid;gap:10px;`;
const Grid=styled.div`display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;@media(max-width:520px){grid-template-columns:1fr;}`;
const PeriodGrid=styled(Grid)`@media(max-width:520px){grid-template-columns:repeat(3,minmax(0,1fr));}`;
const Choice=styled.button`display:grid;justify-items:start;align-content:center;gap:3px;min-width:0;min-height:64px;padding:12px 14px;border:1px solid var(--input-border);border-radius:14px;background:var(--surface);color:var(--navy);text-align:left;font:inherit;cursor:pointer;
  strong{font-size:14px;}small{font-size:12px;color:var(--muted);} &[aria-pressed="true"]{border-color:var(--navy);background:#eaf1fb;box-shadow:inset 0 0 0 1px var(--navy);} &:focus-visible{outline:3px solid #82a9df;outline-offset:2px;}
`;
const Period=styled(Choice)`justify-items:center;min-height:58px;text-align:center;padding:10px 6px;`;
const ContactBox=styled.div`display:grid;gap:8px;padding:14px;border:1px solid var(--border);border-radius:14px;background:#f8fafd;p{margin:0;line-height:1.4;overflow-wrap:anywhere;}small{color:var(--muted);}`;
const Privacy=styled.p`margin:0;padding:12px 14px;border-radius:12px;background:#f2f6fb;color:var(--navy);font-size:13px;line-height:1.5;`;
const channels:Channel[]=['WhatsApp','Ligação','E-mail'];
const periods:ContactPeriod[]=['Manhã','Tarde','Noite'];
const details:Record<Channel,string>={'WhatsApp':'Mensagem','Ligação':'Chamada','E-mail':'Mensagem'};
export default function ClientContactPreferences({value,onChange}:{value:ClientContactDraft;onChange:(patch:Partial<ClientContactDraft>)=>void}){
  const [profile,setProfile]=useState<Pick<Profile,'phone'|'email'>|null>(null);
  const [otherWhatsApp,setOtherWhatsApp]=useState(!!value.whatsappNumber);
  const [otherEmail,setOtherEmail]=useState(!!value.contactEmail);
  useEffect(()=>{let active=true;void Promise.resolve().then(()=>accountGateway().profile()).then(p=>{if(active)setProfile({phone:p.phone,email:p.email});}).catch(()=>{});return()=>{active=false;};},[]);
  const toggleChannel=(channel:Channel)=>onChange({channels:value.channels.includes(channel)?value.channels.filter(x=>x!==channel):[...value.channels,channel]});
  const togglePeriod=(period:ContactPeriod)=>onChange({periods:value.periods.includes(period)?value.periods.filter(x=>x!==period):[...value.periods,period]});
  return <>
    <Intro><h2>Como prefere ser contatado?</h2><p>Escolha os canais que funcionam para você. Pode alterar depois em Configurações.</p></Intro>
    <Group role="group" aria-label="Canais de contato"><Grid>{channels.map(channel=><Choice key={channel} type="button" aria-pressed={value.channels.includes(channel)} onClick={()=>toggleChannel(channel)}><strong>{channel}</strong><small>{details[channel]}</small></Choice>)}</Grid></Group>
    {value.channels.includes('WhatsApp')&&<ContactBox><strong>Número para WhatsApp</strong>{otherWhatsApp?<><InternationalPhoneField value={value.whatsappNumber} onChange={number=>onChange({whatsappNumber:number})} ariaLabel="Número para WhatsApp"/><LinkButton type="button" onClick={()=>{onChange({whatsappNumber:''});setOtherWhatsApp(false);}}>Usar telefone da conta</LinkButton></>:<><p>{profile?.phone||'Telefone da conta não informado'}</p><LinkButton type="button" onClick={()=>setOtherWhatsApp(true)}>Usar outro</LinkButton></>}</ContactBox>}
    {value.channels.includes('E-mail')&&<ContactBox><strong>E-mail para contato</strong>{otherEmail?<><Field>Outro e-mail<Input type="email" autoComplete="email" value={value.contactEmail} onChange={e=>onChange({contactEmail:e.target.value})} placeholder="seu@email.com"/></Field><LinkButton type="button" onClick={()=>{onChange({contactEmail:''});setOtherEmail(false);}}>Usar e-mail da conta</LinkButton></>:<><p>{profile?.email||'E-mail da conta indisponível'}</p><LinkButton type="button" onClick={()=>setOtherEmail(true)}>Usar outro</LinkButton></>}</ContactBox>}
    <Group role="group" aria-label="Melhor período"><div><strong>Melhor período</strong><p>Selecione quantos períodos quiser.</p></div><PeriodGrid>{periods.map(period=><Period key={period} type="button" aria-pressed={value.periods.includes(period)} onClick={()=>togglePeriod(period)}><strong>{period}</strong></Period>)}</PeriodGrid></Group>
    <Privacy>Seus dados de contato só são compartilhados após o aceite da solicitação e a autorização do canal por ambas as pessoas.</Privacy>
  </>;
}
