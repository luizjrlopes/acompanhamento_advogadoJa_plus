'use client';
import {useState} from 'react';
import {useClientArea} from '../ClientAreaProvider';
import {Main,Card,Go,requestPath} from '../ui';
import {statusLabels} from '@/app/lib/area-cliente/types';
import {routes} from '@/app/utils/routes';
export function ClientRequests(){const {area}=useClientArea(),[filter,setFilter]=useState('all');const requests=area?.requests||[];const rows=requests.filter(r=>filter==='all'||r.status===filter);return <Main><section className="requests-summary"><div><h2>Minhas solicitações</h2><p>Acompanhe seus pedidos de contato.</p></div><span className="requests-total">{requests.length}</span></section><div className="ajc-wrap">{[['all','Todas'],...Object.entries(statusLabels)].map(([id,label])=><button key={id} className="ajc-chip" aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label} ({id==='all'?requests.length:requests.filter(r=>r.status===id).length})</button>)}</div>{rows.map(r=><Card key={r.id}><h3>{r.professional.name}</h3><p className="ajc-muted">{r.id} · {r.area} · {r.summary}</p><span className="ajc-badge">{statusLabels[r.status]}</span><Go to={requestPath(routes.client_request_detail,r)}>Ver detalhes ›</Go></Card>)}{!rows.length&&<Card>Nenhuma solicitação neste filtro.</Card>}</Main>}
