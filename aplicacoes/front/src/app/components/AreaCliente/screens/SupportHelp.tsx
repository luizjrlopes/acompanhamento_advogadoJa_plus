'use client';
import {Main,Card,Go} from '../ui';
import {faqs} from '@/app/lib/area-cliente/conteudo';
import {routes} from '@/app/utils/routes';
export function SupportHelp(){return <Main><h2>Central de ajuda</h2><Go to={routes.client_support}>← Suporte</Go><Card><div className="ajc-faq">{faqs.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></Card></Main>}
