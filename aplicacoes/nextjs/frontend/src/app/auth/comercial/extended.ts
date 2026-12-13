import api from '../../services/api';
const post=async<T>(path:string,data:object):Promise<T>=>(await api.post<T>('/v1/'+path,data)).data;
export type VerificationKind='oab'|'academic';
export const extendedCommercial={
 verification:async(kind:VerificationKind)=>(await api.get<{validated:boolean;pending:boolean}>('/v1/verification/'+kind)).data,
 submitOab:(number:string,uf:string,areas:string[])=>post<{id:string}>('verification/oab',{number,uf,areas}),
 submitAcademic:(institution:string,course:string,period:string,enrollment:string)=>post<{id:string}>('verification/academic',{institution,course,period,enrollment}),
 location:async(lat:number,lon:number)=>{await api.patch('/v1/location',{lat,lon});},
 cancelRenewal:(id:string)=>post('subscriptions/'+encodeURIComponent(id)+'/cancel',{}),
 rate:(requestId:string,score:number,comment:string)=>post('ratings',{requestId,score,comment}),
 createOffice:(name:string,modality:string)=>post('office/create',{name,modality}),
 updateOffice:async(data:{name?:string;modality?:string;distribution?:string})=>{await api.patch('/v1/office',data);}
};
