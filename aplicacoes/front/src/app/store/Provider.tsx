'use client';
import {useEffect,useState,useMemo} from 'react';
import {StoreContext} from './Context';
import type {User,Draft} from '@/app/_types/usuarios';
import {me} from '@/app/auth/usuarios';
export default function StoreProvider({children}:{children:React.ReactNode}){const [user,setUser]=useState<User|null>(null),[initializing,setInitializing]=useState(true),[registration,setRegistration]=useState<Draft>({country:'BR'});
useEffect(()=>{let active=true;me().then(u=>{if(active)setUser(u)}).catch(()=>{}).finally(()=>{if(active)setInitializing(false)});const sync=(e:StorageEvent)=>{if(e.key==='aj.projeto14.next.demo.v1.session'||e.key===null)me().then(u=>{if(active)setUser(u)}).catch(()=>{if(active)setUser(null)})};window.addEventListener('storage',sync);return()=>{active=false;window.removeEventListener('storage',sync)}},[]);
const value=useMemo(()=>({user,setUser,initializing,registration,setRegistration}),[user,initializing,registration]);return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>}
