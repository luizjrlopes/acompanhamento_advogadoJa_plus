'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useClientArea} from '../ClientAreaProvider';
import {Main,Card,Missing,Go,useRequest,requestPath} from '../ui';
import {routes} from '@/app/utils/routes';
const options=['Já conversei','Não preciso mais','Escolhi outro profissional','Não houve resposta','Outro'];
export function RequestClose(){const r=useRequest(),router=useRouter(),{act,busy}=useClientArea();const [reasons,setReasons]=useState<string[]>(['Já conversei']),[note,setNote]=useState('');if(!r)return <Missing/>;return <Main><Card><h2>Encerrar solicitação</h2><p>{r.professional.name} · {r.id}</p><form onSubmit={async e=>{e.preventDefault();if(await act('confirm_close',{requestId:r.id,reasons,note}))router.push(requestPath(routes.experience_review,r))}}><div className="ajc-stack">{options.map(o=><label key={o}><input type="checkbox" checked={reasons.includes(o)} onChange={e=>setReasons(old=>e.target.checked?[...old,o]:old.filter(x=>x!==o))}/> {o}</label>)}</div><label className="ajc-field">Observação<textarea value={note} maxLength={2000} onChange={e=>setNote(e.target.value)}/></label><button className="ajc-primary" disabled={busy||r.status!=='accepted'||!reasons.length}>Confirmar encerramento</button></form></Card><Go to={requestPath(routes.client_request_detail,r)}>← Voltar</Go></Main>}
