'use client';

import {useCallback,useState,useContext} from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import Context from '@/app/store/Context';
import MainContainer from '@/app/components/layouts/MainContainer';
import OfficeDataForm from '@/app/components/OfficeDataForm';
import OfficeContactForm from '@/app/components/OfficeContactForm';
import OfficeOwnership from '@/app/components/OfficeOwnership';
import OfficeRequests from '@/app/components/OfficeRequests';
import ConfirmAction from '@/app/components/ConfirmAction';
import RemoteStatus from '@/app/components/RemoteStatus';
import {commercialGateway} from '@/app/auth/comercial';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {extendedCommercial} from '@/app/auth/comercial/extended';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {Card,Button,Secondary,Notice} from '@/app/styles/forms';

const OfficePanel=styled(Card)`gap:16px;h2{font-size:20px}h3{font-size:17px}p{font-size:14px;line-height:1.5}a{justify-self:start;font-weight:700;text-decoration:none}a:hover{text-decoration:underline}> form,> section{display:grid;gap:14px;min-width:0}> form + form,> section + section{padding-top:18px;border-top:1px solid var(--border)}`;
const Members=styled.div`display:grid;gap:0;> div{display:grid;gap:10px;padding:12px 0;border-top:1px solid var(--border)}p{font-size:14px}`;
const Meta=styled.p`color:var(--muted)`;

export default function Main(){
  const session=useContext(Context);
  const remote=useRemoteData(useCallback(()=>commercialGateway().office(),[]));
  const actor=remote.data?.members.find(m=>m.id===session.user?.id);
  const canManage=actor?.role==='Proprietário'||actor?.role==='Administrador';
  return <MainContainer postHome title="Escritório" variant="list">
    <RemoteStatus {...remote}/>
    {remote.data&&<>
      <OfficePanel><h2>{remote.data.name}</h2><Meta>{remote.data.modality}</Meta></OfficePanel>
      <OfficePanel><h3>Equipe jurídica</h3><Members>{remote.data.members.map(m=><MemberRow key={m.id} member={m} office={remote.data!} onChanged={remote.reload}/>)}</Members>{canManage&&<Link href="/escritorio/convidar">Adicionar advogado ›</Link>}</OfficePanel>
      <OfficePanel><h3>Distribuição interna</h3><p>{remote.data.distribution}</p></OfficePanel>
      {canManage&&<OfficePanel><OfficeDataForm key={remote.data.id} office={remote.data} onSaved={remote.reload}/></OfficePanel>}
      {canManage&&<OfficePanel><OfficeContactForm office={remote.data} onSaved={remote.reload}/></OfficePanel>}
      {actor?.role==='Proprietário'&&<OfficePanel><OfficeOwnership office={remote.data} onChanged={remote.reload}/></OfficePanel>}
      {canManage&&<OfficePanel><OfficeRequests office={remote.data}/></OfficePanel>}
      {canManage&&<OfficePanel><SentInvitations office={remote.data}/></OfficePanel>}
    </>}
    {remote.data===null&&<OfficePanel><p>Você não possui vínculo ativo com escritório.</p><Link href="/escritorio/criar">Criar escritório ›</Link><IncomingInvitations onChanged={remote.reload}/></OfficePanel>}
  </MainContainer>;
}

function IncomingInvitations({onChanged}:{onChanged:()=>void}){const remote=useRemoteData(useCallback(()=>extendedCommercial.invitations(),[]));const action=useAsyncAction();return <section><h3>Convites recebidos</h3><RemoteStatus {...remote}/>{remote.data?.map(invite=><Card key={invite.id}><p>Convite para escritório · válido até {new Date(invite.expiresAt).toLocaleDateString('pt-BR')}</p><Button disabled={action.busy} onClick={()=>void action.run(async()=>{await extendedCommercial.respondInvitation(invite.id,'accept');remote.reload();onChanged();})}>Aceitar convite</Button><Secondary disabled={action.busy} onClick={()=>void action.run(async()=>{await extendedCommercial.respondInvitation(invite.id,'reject');remote.reload();})}>Recusar</Secondary></Card>)}{remote.data?.length===0&&<p>Nenhum convite pendente.</p>}{action.error&&<Notice role="alert">{action.error}</Notice>}</section>;}

function SentInvitations({office}:{office:import('@/app/auth/comercial').Office}){
 const session=useContext(Context);
 const actor=office.members.find(m=>m.id===session.user?.id);if(!actor||!['Proprietário','Administrador'].includes(actor.role))return null;
 return <SentInvitationsList/>;
}
function SentInvitationsList(){
 const remote=useRemoteData(useCallback(()=>extendedCommercial.sentInvitations(),[]));
 return <section><h3>Convites enviados</h3><RemoteStatus {...remote}/>{remote.data?.map(invite=><p key={invite.id}>{invite.email} · OAB {invite.oab}/{invite.uf} · {invite.status==='pendente'&&new Date(invite.expiresAt)<new Date()?'expirado':invite.status}</p>)}{remote.data?.length===0&&<p>Nenhum convite enviado.</p>}</section>;
}

function MemberRow({member,office,onChanged}:{member:import('@/app/auth/comercial').Office['members'][number];office:import('@/app/auth/comercial').Office;onChanged:()=>void}){
 const session=useContext(Context),action=useAsyncAction();
 const actor=office.members.find(m=>m.id===session.user?.id);
 async function run(kind:'promote'|'demote'|'leave'){await extendedCommercial.memberAction(member.id,kind);onChanged();}
 return <div><p>{member.name} · {member.role}</p>{actor?.role==='Proprietário'&&member.id!==actor.id&&<Button disabled={action.busy} onClick={()=>void action.run(()=>run(member.role==='Administrador'?'demote':'promote'))}>{member.role==='Administrador'?'Retirar administração':'Definir administrador'}</Button>}{member.id===actor?.id&&actor.role!=='Proprietário'&&<ConfirmAction label="Sair do escritório" question="Confirma a saída do escritório?" disabled={action.busy} onConfirm={()=>void action.run(()=>run('leave'))}/>} {action.error&&<Notice>{action.error}</Notice>}</div>;
}
