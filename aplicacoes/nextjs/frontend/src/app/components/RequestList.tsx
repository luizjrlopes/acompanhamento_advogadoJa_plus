'use client';
import {useCallback,useState} from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import {commercialGateway,type Role,type RequestStatus} from '../auth/comercial';
import {useRemoteData} from '../hooks/useRemoteData';
import RemoteStatus from './RemoteStatus';
import {Card} from '../styles/forms';

const statuses:[RequestStatus|'todos',string][]=[['todos','Todas'],['pendente','Pendentes'],['aceita','Aceitas'],['recusada','Recusadas'],['cancelada','Canceladas'],['encerrada','Encerradas'],['expirada','Expiradas']];
const Intro=styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--muted);font-size:14px;line-height:1.45;`;
const Count=styled.span`display:grid;place-items:center;flex:none;min-width:30px;height:30px;padding:0 7px;border-radius:50%;background:#e7f0ff;color:var(--navy);font-size:12px;font-weight:800;`;
const Filters=styled.div`display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;@media(max-width:600px){grid-template-columns:repeat(2,minmax(0,1fr))}`;
const Filter=styled.button`display:flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:8px 10px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;color:#475569;font-size:12px;font-weight:800;&[aria-pressed='true']{border-color:var(--navy);background:var(--navy);color:#fff}small{font-size:10px;opacity:.8}`;
const Results=styled.div`display:grid;gap:8px;`;
const RequestCard=styled(Card)`padding:0;gap:0;border-radius:11px;overflow:hidden;box-shadow:0 4px 12px #0f172a09;`;
const RequestLink=styled(Link)`display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:14px 16px;color:var(--navy);text-decoration:none;&:hover{background:#f8fafc}h2{font-size:15px;line-height:1.25}p{color:var(--muted);font-size:12px;line-height:1.45;overflow-wrap:anywhere}small{color:var(--muted);font-size:11px}`;
const RequestText=styled.div`display:grid;gap:4px;min-width:0;`;
const RequestMeta=styled.div`display:flex;align-items:center;gap:12px;min-width:96px;`;
const Badge=styled.span<{$status:RequestStatus}>`padding:6px 9px;border-radius:999px;background:${p=>p.$status==='aceita'?'#e8faf0':p.$status==='pendente'?'#fff7e4':p.$status==='recusada'?'#fcecec':'#eef2f6'};color:${p=>p.$status==='aceita'?'#15703d':p.$status==='pendente'?'#805b00':p.$status==='recusada'?'#a23a3a':'#475569'};font-size:11px;font-weight:800;text-transform:capitalize;`;
const Empty=styled(Card)`gap:8px;text-align:center;padding:30px 20px;h2{font-size:16px}p{color:var(--muted);font-size:13px;line-height:1.5}`;

export default function RequestList({role,contactsOnly=false}:{role:Role;contactsOnly?:boolean}){
  const remote=useRemoteData(useCallback(()=>commercialGateway().requests(role),[role]));
  const [filter,setFilter]=useState<RequestStatus|'todos'>('todos');
  const available=remote.data?.filter(request=>!contactsOnly||request.status==='aceita');
  const list=available?.filter(request=>filter==='todos'||request.status===filter);
  const base=role==='advogado'?'/advogado/atendimentos':'/cliente/solicitacoes';
  const count=(status:RequestStatus|'todos')=>available?.filter(request=>status==='todos'||request.status===status).length??0;
  return <>
    <Intro><span>{contactsOnly?'Acompanhe os contatos aceitos e liberados.':role==='advogado'?'Acompanhe os pedidos recebidos e seus atendimentos.':'Acompanhe solicitações pendentes, aceitas e recusadas.'}</span><Count aria-label={available?`${available.length} solicitações`:undefined}>{available?.length??'–'}</Count></Intro>
    {!contactsOnly&&<Filters role="group" aria-label="Filtrar solicitações">{statuses.map(([status,label])=><Filter type="button" key={status} aria-pressed={filter===status} onClick={()=>setFilter(status)}>{label}<small>{count(status)}</small></Filter>)}</Filters>}
    <RemoteStatus {...remote}/>
    <Results>{list?.map(request=><RequestCard key={request.id}><RequestLink href={base+'/detalhe?id='+encodeURIComponent(request.id)}><RequestText><h2>{request.area}</h2><p>{request.type} · {request.name}</p><small>{request.description}</small></RequestText><RequestMeta><Badge $status={request.status}>{request.status}</Badge><span aria-hidden="true">›</span></RequestMeta></RequestLink></RequestCard>)}</Results>
    {list?.length===0&&<Empty><h2>{contactsOnly?'Nenhum contato liberado.':'Nenhuma solicitação encontrada.'}</h2><p>{filter==='todos'?'As solicitações aparecerão aqui quando forem criadas.':'Selecione outro filtro para ver as demais solicitações.'}</p></Empty>}
  </>;
}
