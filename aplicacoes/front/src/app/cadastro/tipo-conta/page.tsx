'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/account_type';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('account_type'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes" title="Perfil inicial"/>
<section className={"registration"}>
<div className={"registration__shell"}>
<div className={"registration__intro"}>
<h1>Como deseja começar?</h1>
<p>Escolha seu primeiro perfil. Ele define a Home inicial; você poderá habilitar outro depois.</p>
</div>
<div className={"progress"} aria-label={"Etapa 1 de 4"}>
<span style={{"width": "25%"} as React.CSSProperties}>
</span>
</div>
<form className={"form-card"} onSubmit={e => { e.preventDefault(); void act("continue", e.currentTarget); }}>
<fieldset className={"choice-group"}>
<legend >{"Escolha uma opção"}</legend>
<label className={"choice-card"}>
<input type={"radio"} name={"accountType"} value={"cliente"} required={true} checked={draft["accountType"] === "cliente"} onChange={e => change("accountType",e.target.value)} />
<span >
<strong >{"Cliente"}</strong>
<small >{"Quero encontrar e entrar em contato com profissionais."}</small>
</span>
<b aria-hidden={"true"}>{"›"}</b>
</label>
<label className={"choice-card"}>
<input type={"radio"} name={"accountType"} value={"advogado"} required={true} checked={draft["accountType"] === "advogado"} onChange={e => change("accountType",e.target.value)} />
<span >
<strong >{"Advogado"}</strong>
<small >{"Quero criar meu perfil profissional e receber solicitações."}</small>
</span>
<b aria-hidden={"true"}>{"›"}</b>
</label>
</fieldset>
<div className={"form-actions"}>
<button className={"secondary-action"} type={"button"} onClick={e => {void act("back",e.currentTarget.form);}} disabled={busy}>{"Voltar"}</button>
<button className={"button"} type="submit" disabled={busy}>{"Continuar"}</button>
</div>
<p className={"form-status"} aria-live={"polite"}>{status}</p>
</form>
</div>
</section>
</div>{busy && <Loading/>}</>; }
