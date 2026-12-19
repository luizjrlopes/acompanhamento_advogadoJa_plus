import api from '../../services/api';
export type AiResult={id:string;title:string;court:string;reference:string;summary:string;sourceUrl:null;simulated:true};
export type AiEntry={id:string;query:string;results:AiResult[];saved:boolean;createdAt:string;notice?:string;simulated?:boolean};
export type AiStatus={limit:number;remaining:number;nextResetAt:string;pool:'individual'|'escritorio';historyEnabled:boolean;simulated:true};
const enc=encodeURIComponent;
export const aiService={
 status:async()=>(await api.get<AiStatus>('/v1/ai/status')).data,
 history:async()=>(await api.get<AiEntry[]>('/v1/ai/history')).data,
 search:async(query:string,tribunal:string,area:string,key:string)=>(await api.post<AiEntry>('/v1/ai/search',{query,tribunal,area,key})).data,
 save:async(id:string,saved:boolean)=>(await api.patch<AiEntry>('/v1/ai/history/'+enc(id),{saved})).data,
 remove:async(id:string)=>(await api.delete('/v1/ai/history/'+enc(id))).data,
 setHistory:async(enabled:boolean)=>(await api.patch('/v1/ai/history',{enabled})).data
};
