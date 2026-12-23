'use client';

import {useCallback,useState} from 'react';
import {useRouter} from 'next/navigation';
import styled from 'styled-components';
import {internalDestination} from '@/app/lib/navigation';
import MainContainer from '@/app/components/layouts/MainContainer';
import RemoteStatus from '@/app/components/RemoteStatus';
import {accountGateway} from '@/app/auth/conta';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {Card,Button,Secondary,Notice} from '@/app/styles/forms';
import {PageActions,PageTabs} from '@/app/styles/post-home';

const Toolbar=styled.div`display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;`;
const NotificationCard=styled(Card)`gap:10px;h2{font-size:17px;line-height:1.3}p{color:var(--muted);font-size:14px;line-height:1.5}small{color:var(--muted);font-size:12px}`;
const Empty=styled(Card)`p{color:var(--muted);font-size:14px}`;

export default function Main(){
  const remote=useRemoteData(useCallback(()=>accountGateway().notifications(),[]));
  const [unread,setUnread]=useState(false);
  const action=useAsyncAction();
  const router=useRouter();
  async function mark(ids:string[]){if(!ids.length)return;await accountGateway().markRead(ids);remote.setData(old=>old?.map(n=>ids.includes(n.id)?{...n,read:true}:n));}
  const list=remote.data?.filter(n=>!unread||!n.read);
  return <MainContainer postHome title="Notificações" variant="list">
    <Toolbar><PageTabs role="group" aria-label="Filtrar notificações"><Secondary type="button" aria-pressed={!unread} onClick={()=>setUnread(false)}>Todas</Secondary><Secondary type="button" aria-pressed={unread} onClick={()=>setUnread(true)}>Não lidas</Secondary></PageTabs>{remote.data&&<Secondary type="button" disabled={action.busy||!remote.data.some(n=>!n.read)} onClick={()=>void action.run(()=>mark(remote.data!.filter(n=>!n.read).map(n=>n.id)))}>Marcar todas como lidas</Secondary>}</Toolbar>
    <RemoteStatus {...remote}/>
    {list?.map(n=><NotificationCard key={n.id}><small>{new Date(n.createdAt).toLocaleString('pt-BR')}</small><h2>{n.title}</h2><p>{n.message}</p><PageActions><Button type="button" disabled={action.busy} onClick={()=>void action.run(async()=>{if(!n.read)await mark([n.id]);const destination=internalDestination(n.destination);if(destination)router.push(destination);else action.setError('Destino indisponível.');})}>Abrir notificação</Button>{!n.read&&<Secondary type="button" disabled={action.busy} onClick={()=>void action.run(()=>mark([n.id]))}>Marcar como lida</Secondary>}</PageActions></NotificationCard>)}
    {list?.length===0&&<Empty><p>Nenhuma notificação.</p></Empty>}
    {action.error&&<Notice>{action.error}</Notice>}
  </MainContainer>;
}
