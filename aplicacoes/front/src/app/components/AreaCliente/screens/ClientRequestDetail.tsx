'use client';
import {RequestDetail} from '../RequestDetail';
import {Main,Missing,Go,useRequest} from '../ui';
import {routes} from '@/app/utils/routes';
export function ClientRequestDetail(){const r=useRequest();return r?<Main><RequestDetail request={r} professional={r.professional}/><Go to={routes.client_requests}>← Minhas solicitações</Go></Main>:<Missing/>}
