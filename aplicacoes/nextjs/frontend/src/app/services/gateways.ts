import api from './api';import {configureIdentityGateway,type LoginResult} from '../auth/usuarios';import {configureAccountGateway} from '../auth/conta';import {configureCommercialGateway} from '../auth/comercial';import type {Session} from '../store/Context';
const get=async<T>(path:string,params?:object):Promise<T>=>(await api.get<T>(path,{params})).data;
const post=async<T>(path:string,data:object):Promise<T>=>(await api.post<T>(path,data)).data;
const patch=async<T>(path:string,data:object):Promise<T>=>(await api.patch<T>(path,data)).data;
const enc=encodeURIComponent;
export const session=()=>get<Session>('/v1/session');
export const logout=()=>post<void>('/v1/logout',{});
export const logoutAll=()=>post<void>('/v1/logout-all',{});
export const legalDocuments=()=>get<{terms:{version:string;text:string};privacy:{version:string;text:string}}>('/v1/legal');
export const confirmEmail=(token:string)=>post<void>('/v1/confirm',{token});
export function connectGateways(){
 configureIdentityGateway({login:(email,password)=>post<LoginResult>('/v1/login',{email,password}),resendConfirmation:(email,password)=>post('/v1/resend',{email,password}),recoverPassword:email=>post('/v1/recover',{email}),resetPassword:(token,password)=>post('/v1/reset',{token,password}),register:async(data,password,photo)=>{const encoded=photo?await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(new Error('Foto inválida'));reader.readAsDataURL(photo);}):null;return post<{confirmationQueued:boolean}>('/v1/register',{data,password,photo:encoded});}});
 configureAccountGateway({preferences:()=>get('/v1/preferences'),savePreferences:data=>patch('/v1/preferences',data),agenda:()=>get('/v1/agenda'),saveAgenda:days=>patch('/v1/agenda',{days}),profile:()=>get('/v1/profile'),saveProfile:data=>patch('/v1/profile',data),notifications:()=>get('/v1/notifications'),markRead:ids=>post('/v1/notifications/read',{ids}),support:(subject,message)=>post('/v1/support',{subject,message})});
 configureCommercialGateway({professionals:filter=>get('/v1/professionals',{...filter,areas:filter.areas.join(',')}),professional:id=>get('/v1/professionals/'+enc(id)),requests:role=>get('/v1/requests',{role}),request:id=>get('/v1/requests/'+enc(id)),createRequest:input=>post('/v1/requests',input),changeRequest:(id,action,input)=>post('/v1/requests/'+enc(id)+'/'+action,input),availability:()=>get('/v1/availability'),saveAvailability:data=>patch('/v1/availability',data),subscriptions:()=>get('/v1/subscriptions'),checkout:(plan,method)=>post('/v1/checkout',{plan,method}),courses:()=>get('/v1/courses'),course:id=>get('/v1/courses/'+enc(id)),accessCourse:id=>post('/v1/courses/'+enc(id)+'/access',{}),office:()=>get('/v1/office'),invite:input=>post('/v1/office/invite',input)});
}
