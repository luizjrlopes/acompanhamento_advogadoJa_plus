'use client';
import {useContext,useState} from 'react';
import Context from '../store/Context';
import type {Office} from '../auth/comercial';
import {extendedCommercial} from '../auth/comercial/extended';
import {useAsyncAction} from '../hooks/useAsyncAction';
import ConfirmAction from './ConfirmAction';
import {Field,Input,Select,Button,Notice} from '../styles/forms';
export default function OfficeOwnership({office,onChanged}:{office:Office;onChanged:()=>void}){
 const session=useContext(Context),actor=office.members.find(m=>m.id===session.user?.id);
 const [memberId,setMemberId]=useState(''),[password,setPassword]=useState('');
 const action=useAsyncAction();
 if(actor?.role!=='Proprietário')return null;
 return <section><h3>Titularidade e encerramento</h3><p>Transferência exige advogado da equipe com OAB validada e plano de sociedade ativo.</p><Field>Novo proprietário<Select value={memberId} onChange={e=>setMemberId(e.target.value)}><option value="">Selecione</option>{office.members.filter(m=>m.id!==actor.id).map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</Select></Field><Field>Senha atual<Input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></Field><ConfirmAction label="Transferir titularidade" question="Confirma a transferência da titularidade?" disabled={!memberId||!password||action.busy} onConfirm={()=>void action.run(async()=>{await extendedCommercial.transferOffice(memberId,password);setPassword('');onChanged();})}/><ConfirmAction label="Encerrar escritório" question="Confirma o encerramento? Solicitações pendentes serão canceladas e a equipe desvinculada." disabled={!password||action.busy} onConfirm={()=>void action.run(async()=>{await extendedCommercial.closeOffice(password);setPassword('');onChanged();})}/>{action.error&&<Notice>{action.error}</Notice>}</section>;
}
