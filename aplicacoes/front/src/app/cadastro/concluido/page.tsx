'use client';
import {frontPath} from '@/app/utils/deployPaths';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/registration_complete';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('registration_complete'); if(!draft.accountTypeInline)return <main><h1>Nenhum cadastro concluído nesta sessão</h1><a href={frontPath("/entrar/")}>Ir para o acesso</a></main>; return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes" title="Cadastro concluído"/>
<section className={"registration registration--success"}>
<div className={"registration__shell success-shell"}>
<div className={"success-mark"} aria-hidden={"true"}>{"✓"}</div>
<h1>Confirme seu e-mail</h1>
<p>Sua conta foi criada. Confirme o e-mail antes de entrar. Confira caixa de entrada e spam; no Mock, utilize a caixa de saída fictícia.</p>
<button className={"button"} type={"button"} onClick={e => {void act("go_to_login",e.currentTarget.form);}} disabled={busy}>{"Ir para o acesso"}</button>
<p className={"form-status"} aria-live={"polite"}>{status}</p>
</div>
</section>
</div>{busy && <Loading/>}</>; }
