'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/consents';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('consents'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes" title="Termos e privacidade"/>
<section className={"registration"}>
<div className={"registration__shell"}>
<div className={"registration__intro"}>
<h1 >{"Termos e privacidade"}</h1>
<p >{"Antes de criar a conta, confirme a leitura dos documentos legais."}</p>
</div>
<div className={"progress"} aria-label={"Etapa 3 de 4"}>
<span style={{"width": "75%"} as React.CSSProperties}>
</span>
</div>
<form className={"form-card"} onSubmit={e => { e.preventDefault(); void act("review", e.currentTarget); }}>
<div className={"legal-links"}>
<button type={"button"} className={"legal-link"} onClick={e => {void act("view_terms",e.currentTarget.form);}} disabled={busy}>
<span >
<strong >{"Termos de Uso"}</strong>
<small >{"Consultar documento"}</small>
</span>
<b >{"›"}</b>
</button>
<button type={"button"} className={"legal-link"} onClick={e => {void act("view_privacy",e.currentTarget.form);}} disabled={busy}>
<span >
<strong >{"Política de Privacidade"}</strong>
<small >{"Consultar documento"}</small>
</span>
<b >{"›"}</b>
</button>
</div>
<label className={"check-row"}>
<input type={"checkbox"} name={"legalAccepted"} required={true} checked={Boolean(draft["legalAccepted"])} onChange={e => change("legalAccepted",e.target.checked)} />
<span >{"Li e aceito os Termos de Uso e a Política de Privacidade."}</span>
</label>
<div className={"form-actions"}>
<button className={"secondary-action"} type={"button"} onClick={e => {void act("back",e.currentTarget.form);}} disabled={busy}>{"Voltar"}</button>
<button className={"button"} type="submit" disabled={busy}>{"Revisar cadastro"}</button>
</div>
<p className={"form-status"} aria-live={"polite"}>{status}</p>
</form>
</div>
</section>
<p role={"status"} style={{"padding": "12px"} as React.CSSProperties}>{status}</p>
</div>{busy && <Loading/>}</>; }
