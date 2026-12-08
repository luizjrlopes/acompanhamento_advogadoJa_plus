'use client';
import {createContext,useContext,useCallback,useEffect,useRef,useState,type ReactNode} from 'react';
import {getClientArea,runClientAction} from '@/app/auth/cliente';
import {apiError} from '@/app/services/api';
import type {ClientArea,ClientAction,ActionResult} from '@/app/lib/area-cliente/types';
interface AreaStore {area:ClientArea|null;busy:boolean;error:string;notice:string;refresh:()=>Promise<void>;act:(action:ClientAction,body:Record<string,unknown>)=>Promise<ActionResult|null>;clear:()=>void;report:(message:string)=>void}
const AreaContext=createContext<AreaStore|null>(null);
export function ClientAreaProvider({children}:{children:ReactNode}){
 const [area,setArea]=useState<ClientArea|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const mounted=useRef(false),locked=useRef(false),fetching=useRef<number|null>(null),sequence=useRef(0);
 const refresh=useCallback(async()=>{if(locked.current||fetching.current!==null)return;const seq=++sequence.current;fetching.current=seq;try{const data=await getClientArea();if(mounted.current&&seq===sequence.current)setArea(data);}catch(e){if(mounted.current&&seq===sequence.current)setError(apiError(e));}finally{if(fetching.current===seq)fetching.current=null;}},[]);
 useEffect(()=>{mounted.current=true;void refresh();const interval=window.setInterval(()=>void refresh(),5000);const focus=()=>void refresh();window.addEventListener('focus',focus);return()=>{mounted.current=false;sequence.current++;fetching.current=null;window.clearInterval(interval);window.removeEventListener('focus',focus)}},[refresh]);
 async function act(action:ClientAction,body:Record<string,unknown>){if(locked.current)return null;locked.current=true;sequence.current++;setBusy(true);setError('');setNotice('');try{const result=await runClientAction(action,body);if(mounted.current){setArea(result.area);setNotice(result.message);}return result;}catch(e){if(mounted.current)setError(apiError(e));return null;}finally{locked.current=false;if(mounted.current)setBusy(false);}}
 return <AreaContext.Provider value={{area,busy,error,notice,refresh,act,clear:()=>{setError('');setNotice('')},report:setError}}>{children}</AreaContext.Provider>;
}
export function useClientArea(){const ctx=useContext(AreaContext);if(!ctx)throw new Error('ClientAreaProvider ausente');return ctx;}
