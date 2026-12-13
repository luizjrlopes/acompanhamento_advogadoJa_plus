'use client';
import {useRef,useState} from 'react';import {IdentityUnavailable} from '../auth/usuarios';
export function useAsyncAction(){const lock=useRef(false);const [busy,setBusy]=useState(false);const [error,setError]=useState('');async function run(action:()=>Promise<void>){if(lock.current)return;lock.current=true;setBusy(true);setError('');try{await action();}catch(e){setError(e instanceof IdentityUnavailable?e.message:'Não foi possível concluir a operação. Tente novamente.');}finally{lock.current=false;setBusy(false);}}return {busy,error,setError,run};}
