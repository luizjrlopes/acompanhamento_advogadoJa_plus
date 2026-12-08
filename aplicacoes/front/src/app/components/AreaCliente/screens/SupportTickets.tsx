'use client';
import {useClientArea} from '../ClientAreaProvider';
import {Main,Card,Go} from '../ui';
import {routes} from '@/app/utils/routes';
export function SupportTickets(){const {area}=useClientArea();return <Main><h2>Meus chamados</h2><Go to={routes.client_support}>← Suporte</Go><Go to={routes.support_contact}>Novo chamado</Go>{area?.tickets.map(t=><Card key={t.id}><details><summary><strong>{t.subject}</strong> · {t.status}</summary><p>{t.id} · {t.date}</p><p>{t.message}</p><p className="ajc-note">{t.reply}</p></details></Card>)}{!area?.tickets.length&&<Card>Nenhum chamado registrado.</Card>}</Main>}
