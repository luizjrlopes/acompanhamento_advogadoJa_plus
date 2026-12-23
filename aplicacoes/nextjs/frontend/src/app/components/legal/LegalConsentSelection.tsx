'use client';
import {ConsentCheck,DocumentLink,DocumentText,DocumentHint} from '../../styles/legal';

export function LegalDocumentLink({kind,onRead}:{kind:'terms'|'privacy';onRead:()=>void}){
 const label=kind==='terms'?'Termos de Uso':'Política de Privacidade';
 return <DocumentLink type="button" onClick={onRead} aria-label={`Consultar ${label}`}><span><DocumentText>{label}</DocumentText><DocumentHint>Consultar documento</DocumentHint></span><span aria-hidden="true">›</span></DocumentLink>;
}

export default function LegalConsentSelection({kind,checked,onChange,disabled=false}:{kind:'terms'|'privacy';checked:boolean;onChange:(checked:boolean)=>void;disabled?:boolean}){
 return <ConsentCheck><input type="checkbox" checked={checked} disabled={disabled} onChange={event=>onChange(event.target.checked)}/><span>{kind==='terms'?'Li e aceito os Termos de Uso.':'Li e estou ciente da Política de Privacidade.'}</span></ConsentCheck>;
}
