'use client';
import {useSearchParams} from 'next/navigation';
import {useClientArea} from '../ClientAreaProvider';
import {RequestDetail} from '../RequestDetail';
import {Missing,Go} from '../ui';
import {routes} from '@/app/utils/routes';
export function ProfessionalProfile(){const {area}=useClientArea(),params=useSearchParams();const p=area?.professionals.find(x=>x.id===params.get('professional'));if(!p)return <Missing/>;const r=area?.requests.find(x=>x.professional.id===p.id&&['pending','accepted'].includes(x.status));return <main className="professional-profile-page"><section className="profile-card profile-identity"><div className="profile-avatar">{p.initials}</div><div className="profile-identity-copy"><h1>{p.name}</h1><p>{p.oab}</p></div></section><section className="profile-card profile-info"><div className="profile-info-row"><span>Áreas</span><strong>{p.areaLabels}</strong></div><div className="profile-info-row"><span>Disponibilidade</span><strong>{p.statusLabel} · {p.distance}</strong></div></section><RequestDetail request={r} professional={p} fromProfile/><Go to={routes.client_home}>← Voltar ao mapa</Go></main>}
