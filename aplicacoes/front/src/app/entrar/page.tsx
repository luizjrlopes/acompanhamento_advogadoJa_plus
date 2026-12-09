'use client';
import {frontPath} from '@/app/utils/deployPaths';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/login';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('login'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes" title="Login"/>
<section className={"login"}>
<div className={"login__shell"}>
<div className={"login__brand"}>
<h1 >{"Entre na sua conta"}</h1>
<p >{"Acesse sua jornada na plataforma."}</p>
</div>

<form className={"card"} id={"login-form"} onSubmit={e => { e.preventDefault(); void act("sign_in", e.currentTarget); }}>
<div className={"field"}>
<input id={"email"} type={"email"} placeholder={" "} required={true} name={"email"} autoComplete={"email"} value={String(draft["email"] ?? "")} onChange={e => change("email",e.target.value)} />
<label htmlFor={"email"}>{"E-mail"}</label>
</div>
<div className={"field"}>
<input id={"password"} type={"password"} placeholder={" "} required={true} name={"password"} autoComplete={"current-password"} value={String(draft["password"] ?? "")} onChange={e => change("password",e.target.value)} />
<label htmlFor={"password"}>{"Senha"}</label>
</div>
<a className={"help"} href={frontPath("/esqueceu-senha/")} onClick={e => {e.preventDefault(); void act("recover_password");}}>{"Esqueci minha senha"}</a>
<button className={"button"} type="submit" disabled={busy}>{"Entrar"}</button>
<button type="button" className="secondary" disabled={busy} onClick={e=>void act("resend_confirmation",e.currentTarget.form)}>Reenviar confirmação de e-mail</button><div className={"divider"}>{"ou"}</div>
<button className={"secondary"} type={"button"} disabled={true} title={"Login social não habilitado nesta versão"} onClick={e => {void act("google_sign_in",e.currentTarget.form);}}>{"Continuar com Google"}</button>
<button className={"secondary"} type={"button"} disabled={true} title={"Login social não habilitado nesta versão"} onClick={e => {void act("apple_sign_in",e.currentTarget.form);}}>{"Continuar com Apple"}</button>
<p className={"signup"}>
<span className={"auth-text"}>{"Ainda não tem conta? "}</span>
<button className={"link-button"} type={"button"} onClick={e => {void act("create_account",e.currentTarget.form);}} disabled={busy}>{"Criar uma conta"}</button>
</p>
<p className={"status"} aria-live={"polite"}>{status}</p>
</form>
</div>
</section>
</div>{busy && <Loading/>}</>; }
