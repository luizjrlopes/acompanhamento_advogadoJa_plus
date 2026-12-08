'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/password_reset';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('password_reset'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes" title="Redefinição de senha"/>
<div role="heading" aria-level={1} style={{padding:"12px 18px",background:"white",fontWeight:800,color:"#10233f",borderBottom:"1px solid #dbe3ee"}}>Redefinição de senha</div>
<main className={"simple"}>
<form onSubmit={e => { e.preventDefault(); void act("reset_password", e.currentTarget); }}>
<label >
<span className={"auth-text"}>{"Nova senha"}</span>
<input name={"password"} type={"password"} minLength={8} required={true} autoComplete={"new-password"} value={String(draft["password"] ?? "")} onChange={e => change("password",e.target.value)} />
</label>
<label >
<span className={"auth-text"}>{"Confirmar nova senha"}</span>
<input name={"confirm"} type={"password"} minLength={8} required={true} autoComplete={"new-password"} value={String(draft["confirm"] ?? "")} onChange={e => change("confirm",e.target.value)} />
</label>
<button className={"button"} type="submit" disabled={busy}>{"Redefinir senha"}</button>
</form>
</main>
</div>{busy && <Loading/>}{status && <div role="status" className="aj-screen-status">{status}</div>}</>; }
