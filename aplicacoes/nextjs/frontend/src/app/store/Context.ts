'use client';
import {createContext} from 'react';
export type SessionStatus='unavailable'|'anonymous'|'authenticated'|'registration_pending'|'unconfirmed'|'loading';
export type Session={status:SessionStatus;user:null|{id:string;name:string;roles:readonly string[];studentAccess?:boolean;email?:string}};
export default createContext<Session>({status:'unavailable',user:null});
