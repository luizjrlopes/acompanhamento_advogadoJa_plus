// Identidade única, compatibilidade com seeds da versão anterior (somente Mock).
export function profiles(u){return u.profiles??(u.accountType==='admin'?{}:{[u.accountType]:{complete:u.onboardingComplete!==false,steps:[]}})}
export function migrateIdentity(u){u.profiles=profiles(u);u.firstProfile??=u.accountType;u.emailConfirmed??=true;return u}
export function hasProfile(u,role){return role==='admin'?u.accountType==='admin':Object.hasOwn(profiles(u),role)}
export function completeProfile(u,role){return !!profiles(u)[role]?.complete}
export function cpfValid(value){const s=String(value??'').replace(/\D/g,'');if(!/^\d{11}$/.test(s)||/^(\d)\1{10}$/.test(s))return false;for(const n of [9,10]){let sum=0;for(let i=0;i<n;i++)sum+=Number(s[i])*(n+1-i);if(Number(s[n])!==(sum*10%11)%10)return false}return true}
export function adult(value,now){const s=String(value??'');if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T00:00:00Z');if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s)return false;const t=new Date(now);const limit=new Date(Date.UTC(t.getUTCFullYear()-18,t.getUTCMonth(),t.getUTCDate()));return d<=limit}
export const phoneValid=v=>/^\+[1-9]\d{7,14}$/.test(String(v??''));
