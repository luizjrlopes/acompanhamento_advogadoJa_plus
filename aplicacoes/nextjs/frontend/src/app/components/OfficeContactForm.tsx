'use client';
import {useContext,useEffect,useState} from 'react';
import Context from '../store/Context';
import type {Office} from '../auth/comercial';
import {extendedCommercial} from '../auth/comercial/extended';
import {useAsyncAction} from '../hooks/useAsyncAction';
import {Form,Field,Input,Select,Button,Notice} from '../styles/forms';
type ContactField='email'|'phone'|'whatsapp';
export default function OfficeContactForm({office,onSaved}:{office:Office;onSaved:()=>void}){
 const session=useContext(Context),actor=office.members.find(m=>m.id===session.user?.id);
 const [field,setField]=useState<ContactField>('email'),[value,setValue]=useState(''),[password,setPassword]=useState(''),[token,setToken]=useState(''),[message,setMessage]=useState('');
 const action=useAsyncAction();
 useEffect(()=>{const q=new URLSearchParams(window.location.search);if(q.get('contact')==='email'&&q.get('token')){setField('email');setToken(q.get('token')||'');window.history.replaceState(null,'','/escritorio');}},[]);
 if(!actor||!['Proprietário','Administrador'].includes(actor.role))return null;
 return <section><h3>Contatos institucionais</h3><p>E-mail: {office.contact?.email||'Não confirmado'} · Telefone: {office.contact?.phone||'Não confirmado'} · WhatsApp: {office.contact?.whatsapp||'Não confirmado'}</p>
 <Form onSubmit={e=>{e.preventDefault();void action.run(async()=>{await extendedCommercial.requestOfficeContact(field,value,password);setMessage(field==='email'?'Link enviado ao novo e-mail.':'Código enviado ao novo número pelo Mock.');setPassword('');onSaved();});}}>
 <Field>Contato<Select value={field} onChange={e=>{setField(e.target.value as ContactField);setToken('');}}><option value="email">E-mail</option><option value="phone">Telefone</option><option value="whatsapp">WhatsApp</option></Select></Field>
 <Field>Novo valor<Input type={field==='email'?'email':'tel'} value={value} onChange={e=>setValue(e.target.value)} required/></Field>
 <Field>Senha atual<Input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/></Field>
 <Button disabled={!value.trim()||!password||action.busy}>Enviar confirmação</Button></Form>
 {(office.contactPending?.[field]||token)&&<Form onSubmit={e=>{e.preventDefault();void action.run(async()=>{await extendedCommercial.confirmOfficeContact(field,token);setMessage('Contato confirmado.');setToken('');setValue('');onSaved();});}}><Field>{field==='email'?'Token do link':'Código de seis dígitos'}<Input value={token} onChange={e=>setToken(e.target.value)} required/></Field><Button disabled={!token||action.busy}>Confirmar contato</Button></Form>}
 {message&&<p role="status">{message}</p>}{action.error&&<Notice>{action.error}</Notice>}</section>;
}
