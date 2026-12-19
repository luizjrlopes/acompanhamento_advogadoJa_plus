import type {LegalDoc} from '../../auth/onboarding';
import {Secondary} from '../../styles/forms';
export default function LegalDocumentReading({label,role,document,onBack}:{label:string;role:string;document:LegalDoc;onBack:()=>void}){return <article><h2>{label}</h2><p>{role} · versão {document.version}</p><div style={{whiteSpace:'pre-wrap',lineHeight:1.6}}>{document.text}</div><Secondary type="button" onClick={onBack}>Voltar</Secondary></article>}
