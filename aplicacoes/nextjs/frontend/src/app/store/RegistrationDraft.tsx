'use client';
import {createContext,useContext,useState,type ReactNode} from 'react';
type Draft=Record<string,string>;
const Context=createContext<{draft:Draft;save:(patch:Draft)=>void;clear:()=>void;password:string;setPassword:(s:string)=>void;completed:boolean;setCompleted:(v:boolean)=>void;photo:File|null;setPhoto:(f:File|null)=>void}|null>(null);
export function useRegistrationDraft(){const value=useContext(Context);if(!value)throw new Error('RegistrationDraftProvider ausente');return value;}
export default function RegistrationDraftProvider({children}:{children:ReactNode}){const [draft,setDraft]=useState<Draft>({country:'Brasil'});const [password,setPassword]=useState('');const [completed,setCompleted]=useState(false);const [photo,setPhoto]=useState<File|null>(null);return <Context.Provider value={{draft,save:patch=>setDraft(old=>({...old,...patch})),password,setPassword,photo,setPhoto,completed,setCompleted,clear:()=>{setDraft({country:'Brasil'});setPassword('');setPhoto(null);setCompleted(false);}}}>{children}</Context.Provider>;}
