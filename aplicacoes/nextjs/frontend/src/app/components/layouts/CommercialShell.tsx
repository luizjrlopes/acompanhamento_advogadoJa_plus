'use client';
import {useContext,useEffect,useState,type ReactNode} from 'react';
import Context from '../../store/Context';
import {Card,Frame} from '../../styles/forms';
import PublicPage,{EntryIntro} from '../PublicPage';
import Link from 'next/link';
import CommercialHeader from '../Headers/CommercialHeader';
import CommercialMenu,{type Area} from '../navigation/CommercialMenu';
const areas:Area[]=['Cliente','Advogado','Estudante'];
export default function CommercialShell({children,area}:{children:ReactNode;area?:Area}){const session=useContext(Context);const roles=session.user?.roles||[];const studentAccess=session.user?.studentAccess===true;const available=areas.filter(r=>r==='Estudante'?studentAccess:roles.includes(r));const [last,setLast]=useState<Area>();const [open,setOpen]=useState(false);useEffect(()=>{const value=sessionStorage.getItem('aj-active-area');if(areas.includes(value as Area)&&(value==='Estudante'?studentAccess:roles.includes(value!)))setLast(value as Area)},[roles,studentAccess]);useEffect(()=>{if(area&&available.includes(area))sessionStorage.setItem('aj-active-area',area)},[area,available]);useEffect(()=>{if(!open)return;const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open]);const current=area??(last&&available.includes(last)?last:available[0]);if(!current||!available.includes(current))return <PublicPage layoutB compactHeader title="Acesso à conta"><EntryIntro><h2>Área indisponível</h2><p>Não encontramos uma área liberada para sua conta.</p></EntryIntro><Card role="alert"><Link href="/entrar">Voltar ao login</Link></Card></PublicPage>;return <Frame><CommercialHeader area={current} open={open} onMenu={()=>setOpen(v=>!v)}/>{open&&<CommercialMenu area={current} roles={roles} studentAccess={studentAccess} userName={session.user?.name||''} onClose={()=>setOpen(false)}/>} {children}</Frame>}
