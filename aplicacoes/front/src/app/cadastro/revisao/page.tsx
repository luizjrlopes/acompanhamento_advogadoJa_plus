'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/registration_review';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('registration_review'); return <>
<ScreenStyle/>
<div className={"auth-root screen-scroll"}>
<AppHeader variant="routes" title="Revisão do cadastro"/>
<section className={"registration"}>
<div className={"registration__shell"}>
<div className={"registration__intro"}>
<h1 >{"Revise seus dados"}</h1>
<p >{"Confira os dados antes de criar a conta."}</p>
</div>
<div className={"progress"} aria-label={"Etapa 4 de 4"}>
<span style={{"width": "100%"} as React.CSSProperties}>
</span>
</div>
<div className={"form-card"}>
<div className={"review-section"}>
<div className={"review-section__head"}>
<strong >{"Conta"}</strong>
<button type={"button"} onClick={e => {void act("edit_account",e.currentTarget.form);}} disabled={busy}>{"Editar"}</button>
</div>
<dl >
<div >
<dt >{"Tipo"}</dt>
<dd >{(draft["accountType"] ? draft["accountType"] : "—")}</dd>
</div>
<div >
<dt >{"Nome"}</dt>
<dd >{(String(draft["name"] ?? "") + " " + String(draft["surname"] ?? ""))}</dd>
</div>
<div >
<dt >{"Usuário"}</dt>
<dd >{(draft["username"] ? draft["username"] : "—")}</dd>
</div>
<div >
<dt >{"CPF"}</dt>
<dd >{(draft["cpf"] ? draft["cpf"] : "—")}</dd>
</div>
<div >
<dt >{"Nascimento"}</dt>
<dd >{(draft["birthday"] ? draft["birthday"] : "—")}</dd>
</div>
<div >
<dt >{"Gênero"}</dt>
<dd >{(draft["gender"] ? draft["gender"] : "—")}</dd>
</div>
</dl>
</div>
<div className={"review-section"}>
<div className={"review-section__head"}>
<strong >{"Contato"}</strong>
<button type={"button"} onClick={e => {void act("edit_contact",e.currentTarget.form);}} disabled={busy}>{"Editar"}</button>
</div>
<dl >
<div >
<dt >{"E-mail"}</dt>
<dd >{(draft["email"] ? draft["email"] : "—")}</dd>
</div>
<div >
<dt >{"Telefone"}</dt>
<dd >{(draft["phoneE164"] ? draft["phoneE164"] : "—")}</dd>
</div>
</dl>
</div>
<div className={"review-section"}>
<div className={"review-section__head"}>
<strong >{"Endereço"}</strong>
<button type={"button"} onClick={e => {void act("edit_address",e.currentTarget.form);}} disabled={busy}>{"Editar"}</button>
</div>
<dl >
<div >
<dt >{"Endereço"}</dt>
<dd >{(String(draft["address"] ?? "") + ", " + String(draft["addressNumber"] ?? "") + " · " + String(draft["city"] ?? "") + " / " + String(draft["uf"] ?? ""))}</dd>
</div>
<div><dt>CEP</dt><dd>{draft.zipCode||'—'}</dd></div><div><dt>Bairro</dt><dd>{draft.neighborhood||'—'}</dd></div><div><dt>Complemento</dt><dd>{draft.complement||'—'}</dd></div><div><dt>Distrito</dt><dd>{draft.district||'—'}</dd></div><div><dt>País</dt><dd>Brasil</dd></div>
</dl>
</div>
<div className={"review-section"}>
<div className={"review-section__head"}>
<strong >{"Documentos legais"}</strong>
<button type={"button"} onClick={e => {void act("edit_consents",e.currentTarget.form);}} disabled={busy}>{"Editar"}</button>
</div>
<dl >
<div >
<dt >{"Termos e Privacidade"}</dt>
<dd >{draft["legalAccepted"] ? "Aceitos" : "—"}</dd>
</div>
</dl>
</div>
<div className="review-section"><div className="review-section__head"><strong>Acesso e segurança</strong><button type="button" onClick={()=>void act("edit_security")} disabled={busy}>Editar</button></div><p>Senha definida (não exibida)</p></div><div className={"form-actions single"}>
<button className={"button"} type={"button"} onClick={e => {void act("create_account",e.currentTarget.form);}} disabled={busy}>{"Criar conta"}</button>
</div>
<p className={"form-status"} aria-live={"polite"}>{status}</p>
</div>
</div>
</section>
</div>{busy && <Loading/>}</>; }
