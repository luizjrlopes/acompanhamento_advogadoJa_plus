'use client';

import {useCallback,useContext} from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import MainContainer from '@/app/components/layouts/MainContainer';
import RemoteStatus from '@/app/components/RemoteStatus';
import Context from '@/app/store/Context';
import {commercialGateway} from '@/app/auth/comercial';
import {extendedCommercial} from '@/app/auth/comercial/extended';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {Card,Notice} from '@/app/styles/forms';

const Intro=styled.div`display:flex;justify-content:space-between;align-items:center;gap:18px;@media(max-width:640px){align-items:stretch;flex-direction:column}h1{font-size:clamp(22px,3vw,30px);line-height:1.2;color:var(--navy)}p{color:var(--muted);font-size:14px;line-height:1.5}small{display:block;margin-bottom:6px;color:var(--muted);font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em}`;
const IntroText=styled.div`display:grid;gap:8px;`;
const Status=styled.button<{$online:boolean}>`display:flex;align-items:center;gap:12px;min-height:60px;padding:12px 16px;border:1px solid ${p=>p.$online?'#bfe7d2':'var(--border)'};border-radius:var(--radius-card);background:${p=>p.$online?'#eaf8f0':'var(--surface)'};color:var(--navy);text-align:left;cursor:pointer;strong{display:block;font-size:14px}small{display:block;margin:3px 0 0;color:var(--muted);font-size:11px;text-transform:none;letter-spacing:0}span:first-child{width:10px;height:10px;border-radius:50%;background:${p=>p.$online?'#16a34a':'#94a3b8'};flex:none}span:last-child{min-width:148px}`;
const SectionHead=styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;h2{font-size:19px;color:var(--navy)}p{color:var(--muted);font-size:13px}`;
const Requests=styled.div`display:grid;gap:10px;`;
const RequestLink=styled(Link)`display:grid;gap:6px;padding:16px;border:1px solid var(--border);border-radius:var(--radius-card);background:var(--surface);color:var(--navy);text-decoration:none;&:hover{border-color:var(--navy);background:#f8fafc}strong{font-size:15px}small{font-size:12px;color:var(--muted)}p{font-size:13px;line-height:1.45;color:var(--muted)}`;
const More=styled(Link)`justify-self:start;color:var(--navy);font-size:13px;font-weight:700;text-decoration:none;&:hover{text-decoration:underline}`;

export default function Main(){
  const verification=useRemoteData(useCallback(()=>extendedCommercial.verification('oab'),[]));
  return <MainContainer title="Início" variant="dashboard">
    <RemoteStatus {...verification}/>
    {verification.data&&(verification.data.validated?<ValidatedHome/>:<Card><small>Habilitação profissional</small><h1>Valide sua OAB para começar a atuar</h1><p>Seu perfil já pode ser configurado, mas o recebimento e o aceite de solicitações ficam bloqueados até a validação da OAB.</p><More href="/advogado/dados-profissionais">Validar OAB ›</More></Card>)}
  </MainContainer>;
}

function ValidatedHome(){
  const {user}=useContext(Context);
  const availability=useRemoteData(useCallback(()=>commercialGateway().availability(),[]));
  const requests=useRemoteData(useCallback(()=>commercialGateway().requests('advogado'),[]));
  const action=useAsyncAction();
  const pending=requests.data?.filter(request=>request.status==='pendente')??[];
  const firstName=user?.name?.trim().split(/\s+/)[0]||'Profissional';
  return <>
    <Intro>
      <IntroText><small>Novas solicitações</small><h1>Olá, {firstName}</h1><p>Analise os novos pedidos de contato que aguardam sua resposta.</p></IntroText>
      {availability.data&&<Status type="button" $online={availability.data.online} aria-label="Alternar status online" aria-pressed={availability.data.online} disabled={action.busy} onClick={()=>void action.run(async()=>{const online=!availability.data?.online;await commercialGateway().saveAvailability({online});availability.setData(old=>old?{...old,online}:old);})}><span aria-hidden="true"/><span><strong>{availability.data.online?'Online':'Offline'}</strong><small>{availability.data.online?'Recebendo novas solicitações':'Pausado para novas solicitações'}</small></span></Status>}
    </Intro>
    <RemoteStatus {...availability}/>
    {action.error&&<Notice role="alert">{action.error}</Notice>}
    <Requests>
      <SectionHead><h2>Novas solicitações</h2>{requests.data&&<p>{pending.length} aguardando análise</p>}</SectionHead>
      <RemoteStatus {...requests}/>
      {requests.data&&pending.length===0&&<Card><p>Nenhuma nova solicitação.</p></Card>}
      {pending.slice(0,3).map(request=><RequestLink key={request.id} href={'/advogado/atendimentos/detalhe?id='+encodeURIComponent(request.id)}><small>{request.type}</small><strong>{request.area}</strong><small>{request.type} · {request.name}</small><p>{request.description}</p><small>Ver solicitação ›</small></RequestLink>)}
      {requests.data&&<More href="/advogado/atendimentos">Ver todos os atendimentos ›</More>}
    </Requests>
  </>;
}
