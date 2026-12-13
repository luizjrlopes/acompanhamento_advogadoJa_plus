export const digits=(s:string)=>s.replace(/\D/g,'');
export function maskCpf(s:string){const n=digits(s).slice(0,11);return [n.slice(0,3),n.slice(3,6),n.slice(6,9)].filter(Boolean).join('.')+(n.length>9?'-'+n.slice(9):'');}
export const maskCep=(s:string)=>digits(s).slice(0,8).replace(/^(\d{5})(\d)/,'$1-$2');
export const maskPhone=(s:string)=>s.trim()?`+${digits(s).slice(0,15)}`:'';
export function validCpf(s:string){const n=digits(s);if(n.length!==11||/^(\d)\1{10}$/.test(n))return false;for(const size of [9,10]){const sum=Array.from(n.slice(0,size)).reduce((t,c,i)=>t+Number(c)*(size+1-i),0);if(Number(n[size])!==((sum*10)%11)%10)return false;}return true;}
export function validBirthday(s:string){const d=new Date(s+'T00:00:00Z');const now=new Date();return /^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(+d)&&d.toISOString().slice(0,10)===s&&s<=`${now.getUTCFullYear()-18}-${String(now.getUTCMonth()+1).padStart(2,'0')}-${String(now.getUTCDate()).padStart(2,'0')}`;}
export const validPassword=(s:string)=>s.length>=8&&new TextEncoder().encode(s).length<=72;
export function fieldError(name:string,value:string){if(name==='cpf'&&!validCpf(value))return 'CPF inválido.';if(name==='zipCode'&&digits(value).length!==8)return 'CEP inválido.';if(name==='phoneE164'&&!/^\+[1-9]\d{7,14}$/.test(value))return 'Informe o telefone com DDI.';if(name==='birthday'&&!validBirthday(value))return 'Idade mínima de 18 anos e data válida.';return '';}
