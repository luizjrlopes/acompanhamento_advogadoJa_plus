'use client';
import React from 'react';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/consents';
import { useScreen } from '@/app/hooks/useScreen';
import Loading from '@/app/Loading';
export default function Page(){ const {draft,change,act,status,busy}=useScreen('consents'); const [legal,setLegal]=React.useState<"terms"|"privacy"|null>(null); return <>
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
<button type={"button"} className={"legal-link"} onClick={e => {setLegal("terms");}} disabled={busy}>
<span >
<strong >{"Termos de Uso"}</strong>
<small >{"Consultar documento"}</small>
</span>
<b >{"›"}</b>
</button>
<button type={"button"} className={"legal-link"} onClick={e => {setLegal("privacy");}} disabled={busy}>
<span >
<strong >{"Política de Privacidade"}</strong>
<small >{"Consultar documento"}</small>
</span>
<b >{"›"}</b>
</button>
</div>
<label className="check-row"><input type="checkbox" required checked={!!draft.termsAccepted} readOnly onClick={()=>setLegal('terms')}/>Aceito os Termos de Uso.</label>
<label className="check-row"><input type="checkbox" required checked={!!draft.privacyAccepted} readOnly onClick={()=>setLegal('privacy')}/>Aceito a Política de Privacidade.</label>
{legal&&<dialog open style={{position:'fixed',inset:'5%',maxWidth:600,width:'90%',zIndex:100,border:'1px solid #dbe3ee',borderRadius:12,padding:20}}><h2>{legal==='terms'?'Termos de Uso':'Política de Privacidade'}</h2>{(legal==='terms'?process.env.NEXT_PUBLIC_TERMS_URL:process.env.NEXT_PUBLIC_PRIVACY_URL)?<iframe title="Documento legal" src={legal==='terms'?process.env.NEXT_PUBLIC_TERMS_URL:process.env.NEXT_PUBLIC_PRIVACY_URL} style={{width:'100%',height:'50vh',border:0}}/>:<p>Prévia demonstrativa. Documento oficial a fornecer pelo responsável do produto.</p>}<button type="button" className="button" onClick={()=>{change(legal==='terms'?'termsAccepted':'privacyAccepted',true);setLegal(null)}}>Aceitar</button><button type="button" className="secondary-action" onClick={()=>setLegal(null)}>Fechar</button></dialog>}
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
