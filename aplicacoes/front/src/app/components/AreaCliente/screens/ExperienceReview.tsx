'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useClientArea} from '../ClientAreaProvider';
import {Main,Card,Missing,Go,useRequest,requestPath} from '../ui';
import {routes} from '@/app/utils/routes';
import type {Review} from '@/app/lib/area-cliente/types';
const ratings=[['overall','Experiência geral'],['clarity','Clareza'],['response','Tempo de resposta']] as const;
export function ExperienceReview(){const r=useRequest(),router=useRouter(),{act,busy}=useClientArea();const [review,setReview]=useState<Review>({overall:'',clarity:'',response:'',comment:''});if(!r)return <Missing/>;const back=requestPath(routes.client_request_detail,r);return <Main><Card><h2>Avalie sua experiência</h2><p>A avaliação não mede o resultado jurídico da causa.</p><p>{r.professional.name} · {r.professional.oab}</p>{r.status==='closed'&&!r.review?<form onSubmit={async e=>{e.preventDefault();if(await act('submit_review',{requestId:r.id,review}))router.push(back)}}>{ratings.map(([k,label])=><fieldset key={k}><legend>{label}</legend><div className="ajc-wrap">{[1,2,3,4,5].map(n=><label key={n}><input type="radio" name={k} required value={n} checked={review[k]===String(n)} onChange={e=>setReview({...review,[k]:e.target.value})}/>{n}</label>)}</div></fieldset>)}<label className="ajc-field">Comentário (opcional)<textarea maxLength={600} value={review.comment} onChange={e=>setReview({...review,comment:e.target.value})}/></label><button className="ajc-primary" disabled={busy}>Enviar avaliação</button></form>:<p>Avaliação indisponível para este estado.</p>}</Card><Go to={back}>Pular / Voltar aos detalhes</Go></Main>}
