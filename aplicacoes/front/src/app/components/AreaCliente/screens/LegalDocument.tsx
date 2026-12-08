'use client';
import {useSearchParams} from 'next/navigation';
import {Main,Card,Go} from '../ui';
import {legalDocuments} from '@/app/lib/area-cliente/conteudo';
import {routes} from '@/app/utils/routes';
export function LegalDocument(){const q=useSearchParams();const doc=q.get('legal')==='privacy'?legalDocuments.privacy:legalDocuments.terms;return <Main><div className="aj-client-legal">Versão preliminar — documento ainda não homologado.</div><Card><article className="ajc-doc">{doc.blocks.map((b,i)=>b.heading?<h3 key={i}>{b.text}</h3>:<p key={i}>{b.text}</p>)}</article></Card><Go to={routes.client_settings}>← Configurações</Go></Main>}
