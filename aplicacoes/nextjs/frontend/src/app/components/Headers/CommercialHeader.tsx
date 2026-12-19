'use client';
import styled from 'styled-components';
import Link from 'next/link';
import Brand from './Brand';
const Header=styled.header`background:var(--navy);color:var(--surface);min-height:var(--header-height);display:flex;align-items:center;padding:8px var(--header-pad-x);gap:12px;`;
const IconButton=styled.button`display:grid;place-items:center;flex:none;width:40px;height:40px;border:0;border-radius:10px;background:#ffffff12;color:var(--surface);font-size:21px;`;
const Identity=styled.div`display:grid;gap:1px;min-width:0;line-height:1.1;font-size:11px;font-weight:700;`;
const Notification=styled(Link)`display:grid;place-items:center;flex:none;width:40px;height:40px;margin-left:auto;border-radius:10px;background:#ffffff12;`;
export default function CommercialHeader({area,open,onMenu}:{area:string;open:boolean;onMenu:()=>void}){return <Header><IconButton aria-label="Menu" aria-expanded={open} onClick={onMenu}>☰</IconButton><Identity><Brand/><span>{area}</span></Identity><Notification href="/conta/notificacoes" aria-label="Notificações"><img width="24" height="24" src="/assets/asset_15.svg" alt=""/></Notification></Header>}
