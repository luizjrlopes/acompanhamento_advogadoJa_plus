import api from '../../services/api';
const post=async<T>(path:string,data:object):Promise<T>=>(await api.post<T>('/v1/'+path,data)).data;
export type VerificationKind='oab'|'academic';
export const extendedCommercial={
 verification:async(kind:VerificationKind)=>(await api.get<{validated:boolean;pending:boolean;correctionRequired:boolean;data?:Record<string,unknown>|null}>('/v1/verification/'+kind)).data,
 refreshVerification:(kind:VerificationKind)=>post<{status:'pendente'|'aprovado'|'reprovado'}>('verification/'+kind+'/refresh',{}),
 submitOab:(number:string,uf:string,areas:string[])=>post<{id:string;status:'pendente'|'aprovado'|'reprovado'}>('verification/oab',{number,uf,areas}),
 submitAcademic:(institution:string,course:string,period:string,enrollment:string)=>post<{id:string;status:'pendente'|'aprovado'|'reprovado'}>('verification/academic',{institution,course,period,enrollment}),
 location:async(lat:number,lon:number)=>{await api.patch('/v1/location',{lat,lon});},
 cancelRenewal:(id:string)=>post('subscriptions/'+encodeURIComponent(id)+'/cancel',{}),
 rate:(requestId:string,score:number,comment:string)=>post('ratings',{requestId,score,comment}),
 createOffice:(data:{name:string;modality:string;address?:import('./index').OfficeAddress|null;cnpj?:string})=>post('office/create',data),
 updateOffice:async(data:{name?:string;modality?:string;distribution?:string;address?:import('./index').OfficeAddress|null;cnpj?:string;password?:string})=>{await api.patch('/v1/office',data);},
 requestOfficeContact:(field:'email'|'phone'|'whatsapp',value:string,password:string)=>post('office/contact',{field,value,password}),
 confirmOfficeContact:(field:'email'|'phone'|'whatsapp',token:string)=>post('office/contact/confirm',{field,token}),
 transferOffice:(memberId:string,password:string)=>post<import('./index').Office>('office/transfer',{memberId,password}),
 closeOffice:(password:string)=>post('office/close',{password}),
 memberAction:(memberId:string,action:'promote'|'demote'|'leave')=>post<import('./index').Office>('office/members/'+encodeURIComponent(memberId)+'/'+action,{}),
 officeRequests:async()=>(await api.get<Array<{id:string;area:string;type:string;status:string;deadline:string;assignee:string;queued:boolean;createdAt:string}>>('/v1/office/requests')).data,
 assignOfficeRequest:(id:string,memberId:string)=>post('office/requests/'+encodeURIComponent(id)+'/assign',{memberId}),
 sentInvitations:async()=>(await api.get<Array<{id:string;email:string;oab:string;uf:string;status:string;expiresAt:string;createdAt:string}>>('/v1/office/invites/sent')).data,
 invitations:async()=>(await api.get<Array<{id:string;officeId:string;expiresAt:string}>>('/v1/office/invites')).data,
 respondInvitation:(id:string,action:'accept'|'reject')=>post('office/invites/'+encodeURIComponent(id)+'/'+action,{})
};
