'use client';

import {useEffect,useState,type ReactNode} from 'react';
import styled from 'styled-components';
import {accountGateway,type Channel,type ContactPeriod,type Profile} from '@/app/auth/conta';
import type {ClientContactDraft} from '../ClientContactPreferences';

const Main=styled.div`display:grid;gap:0;min-width:0;color:var(--navy);`;
const Step=styled.p`margin:0 0 8px;color:#946c29;font-size:11px;font-weight:800;letter-spacing:.11em;text-transform:uppercase;`;
const Heading=styled.h2`margin:0;font-size:clamp(24px,4vw,28px);line-height:1.16;letter-spacing:-.03em;`;
const Lead=styled.p`margin:7px 0 25px;color:#607188;font-size:14px;line-height:1.5;`;
const Section=styled.section`margin:0 0 25px;`;
const SectionHead=styled.div`display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:10px;h3{margin:0;font-size:16px;letter-spacing:-.02em;}small{color:#74849a;font-size:12px;}`;
const SectionNote=styled.p`margin:0 0 12px;color:#718198;font-size:12px;`;
const ChannelList=styled.div`overflow:hidden;border:1px solid #d8e2ee;border-radius:16px;background:#fff;box-shadow:0 3px 10px #293f5d08;`;
const ChannelGroup=styled.div`&+&{border-top:1px solid #e8eef5;}`;
const ChannelButton=styled.button`display:flex;align-items:center;gap:13px;width:100%;min-height:68px;padding:15px 17px;border:0;background:#fff;color:var(--navy);text-align:left;font:inherit;cursor:pointer;&[aria-pressed="true"]{background:#f8fbff;}&:focus-visible{outline:3px solid #86afe3;outline-offset:-3px;}`;
const IconBox=styled.span`display:grid;place-items:center;flex:none;width:35px;height:35px;border-radius:10px;background:#edf3fb;color:#1f4d82;svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}`;
const Label=styled.span`display:grid;flex:1;min-width:0;gap:3px;strong{font-size:14px;}small{overflow:hidden;color:#708198;font-size:12px;text-overflow:ellipsis;white-space:nowrap;}`;
const Check=styled.span`display:grid;place-items:center;flex:none;width:22px;height:22px;border:1.7px solid #b7c6d8;border-radius:7px;color:#fff;font-size:14px;font-weight:800;${ChannelButton}[aria-pressed="true"] &{border-color:#173d71;background:#173d71;}`;
const ChannelDetail=styled.div`display:grid;gap:7px;padding:0 17px 17px 65px;background:#f8fbff;color:#344b67;font-size:13px;@media(max-width:380px){padding-left:17px;}`;
const Current=styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;span{overflow-wrap:anywhere;font-weight:650;}`;
const InlineButton=styled.button`border:0;background:none;color:#24598f;font:inherit;font-size:12px;font-weight:700;text-decoration:underline;cursor:pointer;white-space:nowrap;&:focus-visible{outline:3px solid #86afe3;}`;
const ContactField=styled.label`display:grid;gap:6px;color:#344b67;font-size:12px;font-weight:700;input{width:100%;min-height:43px;padding:10px 12px;border:1px solid #c2d0e0;border-radius:10px;background:#fff;color:var(--navy);font:inherit;font-size:13px;}small{color:#708198;font-size:12px;font-weight:400;line-height:1.4;}`;
const Periods=styled.div`display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;`;
const PeriodButton=styled.button`min-height:48px;padding:9px 6px;border:1px solid #ccd8e7;border-radius:12px;background:#fff;color:#243b59;font:inherit;font-size:13px;font-weight:700;cursor:pointer;&[aria-pressed="true"]{border-color:#315b8f;background:#eaf2fd;box-shadow:inset 0 0 0 1px #315b8f;color:#123b6d;}&:focus-visible{outline:3px solid #86afe3;outline-offset:2px;}`;
const Privacy=styled.p`display:flex;gap:9px;margin:0;padding:17px 0 0;border-top:1px solid #dbe4ef;color:#65778e;font-size:12px;line-height:1.45;svg{flex:none;width:15px;height:15px;margin-top:1px;fill:none;stroke:#7085a0;stroke-width:1.7;}`;
const Actions=styled.div`margin-top:23px;`;

function ChannelIcon({channel}:{channel:Channel}){
  return <IconBox aria-hidden="true"><svg viewBox="0 0 24 24">{channel==='WhatsApp'?<><path d="M5 18.5 3 21l4.5-1.1A9 9 0 1 0 5 18.5Z"/><path d="M8.5 8.5c.3 2.8 2.2 4.7 5 5.2l1.5-1.3 2 1.1-1 2c-4.2 1-8.3-3.4-8-7.1Z"/></>:channel==='Ligação'?<path d="M6 3 3.5 5.5c-.6 7 8 15.5 15 15l2.5-2.5-5-4-2.7 2c-2.4-1.3-4.1-3.1-5.4-5.5L10 8Z"/>:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>}</svg></IconBox>;
}

const channels:Channel[]=['WhatsApp','Ligação','E-mail'];
const periods:ContactPeriod[]=['Manhã','Tarde','Noite'];

export default function ClientContactOnboardingMain({value,onChange,children}:{value:ClientContactDraft;onChange:(patch:Partial<ClientContactDraft>)=>void;children:ReactNode}){
  const [profile,setProfile]=useState<Pick<Profile,'phone'|'email'>|null>(null);
  const [otherWhatsApp,setOtherWhatsApp]=useState(!!value.whatsappNumber);
  const [otherEmail,setOtherEmail]=useState(!!value.contactEmail);
  useEffect(()=>{let active=true;void Promise.resolve().then(()=>accountGateway().profile()).then(p=>{if(active)setProfile({phone:p.phone,email:p.email});}).catch(()=>{});return()=>{active=false;};},[]);
  const toggleChannel=(channel:Channel)=>onChange({channels:value.channels.includes(channel)?value.channels.filter(x=>x!==channel):[...value.channels,channel]});
  const togglePeriod=(period:ContactPeriod)=>onChange({periods:value.periods.includes(period)?value.periods.filter(x=>x!==period):[...value.periods,period]});
  const description=(channel:Channel)=>channel==='WhatsApp'?'Mensagens no número informado':channel==='Ligação'?(profile?.phone||'Telefone da conta'):profile?.email||'E-mail da conta';
  return <Main>
    <Step>Etapa 2 de 3 · Opcional</Step><Heading>Como prefere ser contatado?</Heading><Lead>Escolha os canais e os períodos que funcionam para você.</Lead>
    <Section aria-labelledby="client-contact-channels"><SectionHead><h3 id="client-contact-channels">Canais de contato</h3><small>Escolha quantos quiser</small></SectionHead><ChannelList>
      {channels.map(channel=>{const selected=value.channels.includes(channel);return <ChannelGroup key={channel}>
        <ChannelButton type="button" aria-pressed={selected} onClick={()=>toggleChannel(channel)}><ChannelIcon channel={channel}/><Label><strong>{channel}</strong><small>{description(channel)}</small></Label><Check aria-hidden="true">{selected?'✓':''}</Check></ChannelButton>
        {selected&&channel==='WhatsApp'&&<ChannelDetail>{otherWhatsApp||profile&&!profile.phone?<ContactField>Número para WhatsApp<input type="tel" autoComplete="tel" value={value.whatsappNumber} placeholder="+5511999999999" onChange={e=>onChange({whatsappNumber:e.target.value})}/>{!profile?.phone&&<small>Sem telefone na conta. Informe um número aqui.</small>}</ContactField>:<Current><span>{profile?.phone||'Carregando telefone da conta…'}</span><InlineButton type="button" onClick={()=>setOtherWhatsApp(true)}>Usar outro</InlineButton></Current>}{otherWhatsApp&&!!profile?.phone&&<InlineButton type="button" onClick={()=>{onChange({whatsappNumber:''});setOtherWhatsApp(false);}}>Usar telefone da conta</InlineButton>}</ChannelDetail>}
        {selected&&channel==='E-mail'&&<ChannelDetail>{otherEmail?<><ContactField>Outro e-mail<input type="email" autoComplete="email" value={value.contactEmail} placeholder="seu@email.com" onChange={e=>onChange({contactEmail:e.target.value})}/></ContactField><InlineButton type="button" onClick={()=>{onChange({contactEmail:''});setOtherEmail(false);}}>Usar e-mail da conta</InlineButton></>:<Current><span>{profile?.email||'Carregando e-mail da conta…'}</span><InlineButton type="button" onClick={()=>setOtherEmail(true)}>Usar outro e-mail</InlineButton></Current>}</ChannelDetail>}
      </ChannelGroup>})}
    </ChannelList></Section>
    <Section aria-labelledby="client-contact-periods"><SectionHead><h3 id="client-contact-periods">Melhor período</h3><small>Opcional</small></SectionHead><SectionNote>Você pode marcar mais de um.</SectionNote><Periods>{periods.map(period=>{const selected=value.periods.includes(period);return <PeriodButton key={period} type="button" aria-pressed={selected} onClick={()=>togglePeriod(period)}>{selected?'✓ ':''}{period}</PeriodButton>})}</Periods></Section>
    <Privacy><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="9" rx="2"/><path d="M7 9V6a3 3 0 0 1 6 0v3"/></svg><span>Seus contatos só aparecem após o aceite da solicitação e a autorização do canal pelas duas pessoas.</span></Privacy>
    <Actions>{children}</Actions>
  </Main>;
}
