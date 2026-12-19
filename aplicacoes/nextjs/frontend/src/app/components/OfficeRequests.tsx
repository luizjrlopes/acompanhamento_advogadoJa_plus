'use client';
import {useCallback,useContext,useState} from 'react';
import Context from '../store/Context';
import type {Office} from '../auth/comercial';
import {extendedCommercial} from '../auth/comercial/extended';
import {useRemoteData} from '../hooks/useRemoteData';
import {useAsyncAction} from '../hooks/useAsyncAction';
import RemoteStatus from './RemoteStatus';
import {Card,Field,Select,Button,Notice} from '../styles/forms';
export default function OfficeRequests({office}:{office:Office}){
 const session=useContext(Context),actor=office.members.find(m=>m.id===session.user?.id);
 if(!actor||!['Proprietário','Administrador'].includes(actor.role))return null;
 return <List office={office}/>;
}
function List({office}:{office:Office}){
 const remote=useRemoteData(useCallback(()=>extendedCommercial.officeRequests(),[]));
 return <section><h3>Solicitações do escritório</h3><RemoteStatus {...remote}/>{remote.data?.map(r=><RequestRow key={r.id} item={r} office={office} onChanged={remote.reload}/>)}
 {remote.data?.length===0&&<p>Nenhuma solicitação do escritório.</p>}</section>;
}
function RequestRow({item,office,onChanged}:{item:{id:string;area:string;type:string;status:string;deadline:string;assignee:string;queued:boolean};office:Office;onChanged:()=>void}){
 const [memberId,setMemberId]=useState(item.assignee),action=useAsyncAction();
 return <Card><strong>{item.area} · {item.type} · {item.status}</strong><p>{item.queued?'Na fila do responsável':'Designado a '+(office.members.find(m=>m.id===item.assignee)?.name||'integrante')}</p>{item.status==='pendente'&&<><Field>Designar integrante<Select value={memberId} onChange={e=>setMemberId(e.target.value)}>{office.members.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</Select></Field><Button disabled={action.busy||(!item.queued&&memberId===item.assignee)} onClick={()=>void action.run(async()=>{await extendedCommercial.assignOfficeRequest(item.id,memberId);onChanged();})}>Salvar designação</Button></>}{action.error&&<Notice>{action.error}</Notice>}</Card>;
}
