'use client';
import type {ReactNode} from 'react';
import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import {routes} from '@/app/utils/routes';
import {useClientArea} from './ClientAreaProvider';
import type {ClientRequest} from '@/app/lib/area-cliente/types';
export function Main({children}:{children:ReactNode}){return <main className="ajc-main">{children}</main>}
export function Card({children}:{children:ReactNode}){return <section className="ajc-card">{children}</section>}
export function Go({to,children}:{to:string;children:ReactNode}){return <Link className="ajc-link ajc-navlink" href={to}>{children}</Link>}
export function Missing(){return <Main><Card><p>Selecione um registro disponível para continuar.</p><Go to={routes.client_requests}>Minhas solicitações</Go><Go to={routes.client_home}>Início</Go></Card></Main>}
export function useRequest(){const {area}=useClientArea();const params=useSearchParams();return area?.requests.find(r=>r.id===params.get('request'))}
export function requestPath(path:string,r:ClientRequest){return path+'?request='+encodeURIComponent(r.id)}
