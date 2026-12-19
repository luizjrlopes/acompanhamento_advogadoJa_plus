'use client';
import {LinkButton} from '../../styles/forms';
export default function LegalConsentSelection({kind,checked,onChange,onRead}:{kind:'terms'|'privacy';checked:boolean;onChange:(checked:boolean)=>void;onRead:()=>void}){return <section><LinkButton type="button" onClick={onRead}>Ler {kind==='terms'?'Termos de uso':'Política de privacidade'}</LinkButton><label><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)}/>{kind==='terms'?'Aceito os termos':'Estou ciente da política de privacidade'}</label></section>}
