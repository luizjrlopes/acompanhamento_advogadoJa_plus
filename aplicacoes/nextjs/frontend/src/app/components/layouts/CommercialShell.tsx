'use client';
import {useContext,useEffect,useState,type ReactNode} from 'react';
import Context from '../../store/Context';
import {Frame} from '../../styles/forms';
import CommercialHeader from '../Headers/CommercialHeader';
import CommercialMenu,{type Area} from '../navigation/CommercialMenu';
const areas:Area[]=['Cliente','Advogado','Estudante'];
export default function CommercialShell({children,area}:{children:ReactNode;area?:Area}){const session=useContext(Context);const roles=session.user?.roles||[];const [last,setLast]=useState<Area>();const [open,setOpen]=useState(false);useEffect(()=>{const value=sessionStorage.getItem('aj-active-area');if(areas.includes(value as Area)&&roles.includes(value!))setLast(value as Area)},[roles]);useEffect(()=>{if(area&&roles.includes(area))sessionStorage.setItem('aj-active-area',area)},[area,roles]);useEffect(()=>{if(!open)return;const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open]);const current=area??(last&&roles.includes(last)?last:roles.find((r):r is Area=>areas.includes(r as Area)));if(!current)return <p role="alert">Nenhuma área autorizada para esta conta.</p>;return <Frame><CommercialHeader area={current} open={open} onMenu={()=>setOpen(v=>!v)}/>{open&&<CommercialMenu area={current} roles={roles} userName={session.user?.name||''} onClose={()=>setOpen(false)}/>} {children}</Frame>}
