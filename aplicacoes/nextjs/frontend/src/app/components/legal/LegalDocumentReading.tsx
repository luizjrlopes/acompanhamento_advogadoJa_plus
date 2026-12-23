import type {LegalDoc} from '../../auth/onboarding';
import {LegalArticle,LegalReading,ReadingBack} from '../../styles/legal';

export default function LegalDocumentReading({label,role,document,onBack,backLabel='Voltar'}:{label:string;role:string;document:LegalDoc;onBack:()=>void;backLabel?:string}){
 const blocks=document.text.split(/\n\s*\n/).map(block=>block.trim()).filter(Boolean);
 if(blocks[0]?.toLocaleLowerCase('pt-BR')===label.toLocaleLowerCase('pt-BR'))blocks.shift();
 if(blocks[0]?.toLocaleLowerCase('pt-BR')===role.toLocaleLowerCase('pt-BR'))blocks.shift();
 return <LegalReading><ReadingBack type="button" onClick={onBack} aria-label={backLabel}><span aria-hidden="true">←</span></ReadingBack><LegalArticle aria-label={label}>
  <h2>{label}</h2><p className="legal-profile">{role}</p>
  <p className="legal-notice">{document.version==='v0.1'?`Minuta ilustrativa · ${document.version} · não vigente. Sujeita à revisão jurídica e validação das práticas reais.`:`Versão ${document.version}`}</p>
  {blocks.map((block,index)=>/^\d+\.\s+/.test(block)?<h3 key={index}>{block}</h3>:<p key={index}>{block}</p>)}
 </LegalArticle></LegalReading>;
}
