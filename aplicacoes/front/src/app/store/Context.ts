import {createContext,useContext} from 'react';
import type {User,Draft} from '@/app/_types/usuarios';
export interface Store {user:User|null; initializing:boolean; setUser:(u:User|null)=>void; registration:Draft; setRegistration:React.Dispatch<React.SetStateAction<Draft>>;}
export const StoreContext=createContext<Store|null>(null);
export function useStore(){const s=useContext(StoreContext);if(!s)throw new Error('StoreProvider ausente');return s;}
