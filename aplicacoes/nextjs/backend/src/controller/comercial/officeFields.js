const {need,text}=require('../../utils/http');
const states='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
function address(value,required){
 if(value==null){need(!required,'Endereço de atendimento obrigatório');return null;}
 need(value&&typeof value==='object'&&!Array.isArray(value),'Endereço inválido');
 const fields=['street','number','zip','neighborhood','district','city','uf'];
 need(Object.keys(value).every(k=>fields.includes(k)),'Campo de endereço inválido');
 const result={};for(const key of fields)result[key]=typeof value[key]==='string'?value[key].trim():'';
 need(!required||['street','number','zip','neighborhood','city','uf'].every(k=>!!result[k]),'Endereço de atendimento incompleto');
 need(Object.values(result).every(v=>v.length<=200)&&(!result.uf||states.includes(result.uf)),'Endereço inválido');
 if(result.zip)need(/^\d{8}$/.test(result.zip.replace(/\D/g,'')),'CEP inválido');
 return result;
}
function cnpj(value){
 if(value==null||value==='')return '';
 need(typeof value==='string','CNPJ inválido');
 const n=value.replace(/\D/g,'');need(n.length===14&&!/^(\d)\1{13}$/.test(n),'CNPJ inválido');
 const digit=(base,weights)=>{const sum=[...base].reduce((s,c,i)=>s+Number(c)*weights[i],0),r=sum%11;return r<2?0:11-r;};
 need(Number(n[12])===digit(n.slice(0,12),[5,4,3,2,9,8,7,6,5,4,3,2])&&Number(n[13])===digit(n.slice(0,13),[6,5,4,3,2,9,8,7,6,5,4,3,2]),'CNPJ inválido');
 return n;
}
module.exports={address,cnpj};
