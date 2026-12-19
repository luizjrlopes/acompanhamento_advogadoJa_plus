'use client';
import styled from 'styled-components';
import Link from 'next/link';
import Brand from './Brand';
const Header=styled.header`background:var(--navy);color:var(--surface);min-height:var(--header-height);display:flex;align-items:center;justify-content:space-between;padding:var(--header-pad-y) var(--header-pad-x);gap:var(--entry-actions-gap);`;
const IconButton=styled.button`background:transparent;color:var(--surface);border:0;font-size:22px;padding:6px;`;
export default function CommercialHeader({area,open,onMenu}:{area:string;open:boolean;onMenu:()=>void}){return <Header><IconButton aria-label="Menu" aria-expanded={open} onClick={onMenu}>☰</IconButton><div><Brand/><div>{area}</div></div><Link href="/conta/notificacoes" aria-label="Notificações"><img width="24" height="24" src="/assets/asset_15.svg" alt=""/></Link></Header>}
