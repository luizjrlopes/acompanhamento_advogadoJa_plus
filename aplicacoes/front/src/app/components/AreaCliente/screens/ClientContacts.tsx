'use client';
import {useClientArea} from '../ClientAreaProvider';
import {Main,Card,Go,requestPath} from '../ui';
import {routes} from '@/app/utils/routes';
export function ClientContacts(){const {area}=useClientArea(),rows=area?.requests.filter(r=>r.status==='accepted')||[];return <Main>{rows.map(r=><Card key={r.id}><Go to={requestPath(routes.client_request_detail,r)}>{r.professional.name} · {r.area} · contato liberado ›</Go></Card>)}{!rows.length&&<Card>Nenhum contato liberado.</Card>}</Main>}
