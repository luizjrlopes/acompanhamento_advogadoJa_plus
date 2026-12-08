import api from '@/app/services/api';
import type {ClientArea,ClientAction,ActionResult} from '@/app/lib/area-cliente/types';
export async function getClientArea(){return (await api.get<ClientArea>('/api/cliente/area')).data;}
export async function runClientAction(action:ClientAction,body:Record<string,unknown>){return (await api.post<ActionResult>('/api/cliente/acoes/'+action,body)).data;}
