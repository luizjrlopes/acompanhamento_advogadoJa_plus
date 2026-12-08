'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/password_recovery';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('password_recovery'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes" title="Recuperação de senha"/>
<div role="heading" aria-level={1} style={{padding:"12px 18px",background:"white",fontWeight:800,color:"#10233f",borderBottom:"1px solid #dbe3ee"}}>Recuperação de senha</div>
<main className={"simple"}>
<form onSubmit={e => { e.preventDefault(); void act("send_instructions", e.currentTarget); }}>
<label >
<span className={"auth-text"}>{"E-mail cadastrado"}</span>
<input name={"email"} type={"email"} required={true} autoComplete={"email"} value={String(draft["email"] ?? "")} onChange={e => change("email",e.target.value)} />
</label>
<button className={"button"} type="submit" disabled={busy}>{"Enviar instruções"}</button>
</form>
</main>
</div>{busy && <Loading/>}{status && <div role="status" className="aj-screen-status">{status}</div>}</>; }
