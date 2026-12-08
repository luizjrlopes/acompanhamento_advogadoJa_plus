'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useClientArea} from '../ClientAreaProvider';
import {Main,Card,Go} from '../ui';
import {routes} from '@/app/utils/routes';
const subjects=['Acesso e conta','Busca de profissionais','Solicitações e contatos','Avaliação','Denúncia de conduta','Outro'];
export function SupportContact(){const router=useRouter(),{act,busy}=useClientArea(),[subject,setSubject]=useState(subjects[0]),[message,setMessage]=useState('');return <Main><h2>Falar com o suporte</h2><Go to={routes.client_support}>← Suporte</Go><Card><form onSubmit={async e=>{e.preventDefault();if(await act('create_ticket',{subject,message}))router.push(routes.support_tickets)}}><label className="ajc-field">Assunto<select value={subject} onChange={e=>setSubject(e.target.value)}>{subjects.map(s=><option key={s}>{s}</option>)}</select></label><label className="ajc-field">Mensagem<textarea value={message} required maxLength={4000} onChange={e=>setMessage(e.target.value)}/></label><p className="ajc-note">Você poderá acompanhar a resposta em Meus chamados.</p><button className="ajc-primary" disabled={busy||!message.trim()}>Enviar chamado</button></form></Card><Go to={routes.client_support}>Cancelar</Go></Main>}
