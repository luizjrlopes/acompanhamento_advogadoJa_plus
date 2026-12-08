'use client';
import {useEffect,useContext,type ComponentType} from 'react';import {useRouter} from 'next/navigation';import {StoreContext} from '../store/Context';import Loading from '../Loading';import {routes} from '../utils/routes';import type {Role} from '../_types/usuarios';
function protect<P extends object>(Component:ComponentType<P>,roles?:readonly Role[]){return function Protected(props:P){const store=useContext(StoreContext);const router=useRouter();const ready=!!store&&!store.initializing;const user=store?.user;const allowed=!!user&&(!roles||roles.includes(user.accountType));useEffect(()=>{if(ready&&!allowed)router.replace(!user?routes.login:user.accountType==='cliente'?routes.client_home:user.accountType==='advogado'?routes.lawyer_home:routes.login)},[ready,allowed,user,router]);return ready&&allowed?<Component {...props}/>:<Loading/>}}
export default function withAuth<P extends object>(c:ComponentType<P>){return protect(c)}
export function withAdminAuth<P extends object>(c:ComponentType<P>){return protect(c,['admin'])}
export function withRoleAuth<P extends object>(c:ComponentType<P>,roles:readonly Role[]){return protect(c,roles)}
