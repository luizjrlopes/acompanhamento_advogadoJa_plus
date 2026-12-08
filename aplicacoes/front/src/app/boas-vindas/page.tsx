'use client';
import {frontPath} from '@/app/utils/deployPaths';
import React from 'react';
import { ScreenStyle } from '@/app/styles/welcome';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('welcome'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<section className={"welcome"}>
<div className={"welcome__layout"}>
<div className={"welcome__image"}>
<img src={frontPath("/identidade/3903a71143163cde.png")} alt={"Profissionais da advocacia"} />
</div>
<div className={"welcome__copy"}>
<p className={"eyebrow"}>
<span className={"auth-text"}>{"AdvogadoJá"}</span>
<span className={"plus"}>{"Plus"}</span>
</p>
<h1 >{"Olá! Bem-vindo ao AdvogadoJáPlus"}</h1>
<p >{"Conectamos pessoas e profissionais da advocacia de forma simples e segura."}</p>
<div className={"grow"}>
</div>
<button className={"button"} type={"button"} onClick={e => {void act("continue",e.currentTarget.form);}} disabled={busy}>{"Continuar"}</button>
</div>
</div>
</section>
</div>{busy && <Loading/>}{status && <div role="status" className="aj-screen-status">{status}</div>}</>; }
