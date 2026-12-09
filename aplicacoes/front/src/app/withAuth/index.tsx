'use client';
import {useEffect,useContext,type ComponentType} from 'react';import {useRouter} from 'next/navigation';import {StoreContext} from '../store/Context';import Loading from '../Loading';import {routes} from '../utils/routes';import {hasProfile,firstProfile,type Role} from '../_types/usuarios';
function protect<P extends object>(Component:ComponentType<P>,roles?:readonly Role[]){return function Protected(props:P){const store=useContext(StoreContext);const router=useRouter();const ready=!!store&&!store.initializing;const user=store?.user;const allowed=!!user&&(!roles||roles.some(r=>hasProfile(user,r)));useEffect(()=>{if(ready&&!allowed)router.replace(!user?routes.login:firstProfile(user)==='cliente'?routes.client_home:firstProfile(user)==='advogado'?routes.lawyer_home:routes.login)},[ready,allowed,user,router]);return ready&&allowed?<Component {...props}/>:<Loading/>}}
export default function withAuth<P extends object>(c:ComponentType<P>){return protect(c)}
export function withAdminAuth<P extends object>(c:ComponentType<P>){return protect(c,['admin'])}
export function withRoleAuth<P extends object>(c:ComponentType<P>,roles:readonly Role[]){return protect(c,roles)}
