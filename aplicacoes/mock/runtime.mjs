// Mock demonstrativo: dados fictícios; não fornece segurança nem autorização real.
import {profiles,migrateIdentity,hasProfile,completeProfile,cpfValid,adult,phoneValid} from './identity.mjs';
import createClientArea from './area-cliente.mjs';
import {createDomains,collections} from './domains.mjs';
import {fail,MockError} from './errors.mjs';
export {MockError};
export const CODE='demo1234', KEY='aj.projeto14.next.demo.v1', SESSION=KEY+'.session';
const clone=x=>JSON.parse(JSON.stringify(x));
const names=['usuarios','solicitacoes','profissionais_cliente','area_cliente',...collections];
export function createMock({storage,fetcher,base='/projeto_14/dados/aplicacoes/',clock=()=>Date.now(),uuid=()=>globalThis.crypto.randomUUID(),notify=()=>{}}={}){
 let initial,initPromise,queue=Promise.resolve();
 const getStorage=()=>storage??globalThis.localStorage;
 const read=k=>getStorage().getItem(k);
 const write=(k,v)=>{if(v===null)getStorage().removeItem(k);else getStorage().setItem(k,v);};
 const time=x=>clock()+(x.clockOffset||0);
 const domains=x=>createDomains(x,{clock:()=>time(x),now:()=>new Date(time(x)).toISOString(),uuid});
 const emit=()=>notify();
 function load(){if(!initial)fail(503,'NOT_READY','Mock não inicializado.');let raw=read(KEY);if(!raw){const x=clone(initial);x.usuarios.forEach(migrateIdentity);return x;}let x;try{x=JSON.parse(raw)}catch{fail(500,'BAD_STORAGE','Dados locais inválidos. Exporte ou restaure pelo painel.');}if(x.version!==1)fail(500,'BAD_VERSION','Versão do Mock incompatível.');for(const n of names)if(!Array.isArray(x[n]))x[n]=clone(initial[n]);x.clockOffset??=0;x.usuarios.forEach(migrateIdentity);return x;}
 function save(x){write(KEY,JSON.stringify(x));emit();}
 function log(x,action,detail=''){x.events.unshift({at:new Date(time(x)).toISOString(),action,detail});x.events=x.events.slice(0,100);}
 async function init(){if(!initPromise)initPromise=(async()=>{const rows=await Promise.all(names.map(async n=>{const response=await (fetcher??globalThis.fetch)(base+n+'.json');if(!response.ok)fail(503,'SEED_UNAVAILABLE','Falha ao carregar seed '+n);const data=await response.json();if(!Array.isArray(data))fail(500,'BAD_SEED','Seed inválido '+n);return data;}));initial={version:1,...Object.fromEntries(names.map((n,i)=>[n,rows[i]])),mail:[],events:[],clockOffset:0};if(!read(KEY))save(clone(initial));return load();})().catch(e=>{initPromise=undefined;throw e});return initPromise;}
 const publicUser=u=>({id:u.id,name:u.name,accountType:u.firstProfile??u.accountType,firstProfile:u.firstProfile??u.accountType,profiles:profiles(u)});
 function session(x){let s;try{s=JSON.parse(read(SESSION)||'null')}catch{};return s&&s.expiresAt>time(x)?x.usuarios.find(u=>u.id===s.id)||null:null;}
 function requireUser(x,role){let u=session(x);if(!u)fail(401,'UNAUTHORIZED','Entre na sua conta.');if(role&&!hasProfile(u,role))fail(403,'FORBIDDEN','Acesso não autorizado.');return u;}
 function email(v){const e=String(v||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.test$/.test(e))fail(400,'INVALID_EMAIL','Informe um e-mail válido para este ambiente.');return e;}
 function code(v){if(v!==CODE)fail(400,'DEMO_CODE','Senha inválida para este ambiente.');}
 function text(v,k){if(typeof v!=='string'||!v.trim()||v.length>200)fail(400,'INVALID_INPUT','Campo inválido: '+k);return v.trim();}
 // O callback assíncrono libera o Web Lock também quando a operação lança um erro síncrono no Node.
 function sendConfirmation(x,u){const t=time(x),sent=x.mail.filter(v=>v.kind==='confirmation'&&v.to===u.email);if(sent.some(v=>t-Date.parse(v.at)<60000)||sent.filter(v=>t-Date.parse(v.at)<3600000).length>=5)fail(429,'RESEND_LIMIT','Aguarde o intervalo de reenvio (60 segundos; até cinco por hora).');x.mail.unshift({id:uuid(),kind:'confirmation',to:u.email,subject:'Confirmação de e-mail simulada',token:uuid().replaceAll('-','')+uuid().replaceAll('-',''),at:new Date(t).toISOString(),expiresAt:t+86400000,used:false});}
 function serialize(fn){const guarded=()=>globalThis.navigator?.locks?.request?globalThis.navigator.locks.request(KEY,async()=>fn()):fn();const next=queue.then(guarded,guarded);queue=next.catch(()=>{});return next;}
 async function handle(method,path,body={}){await init();return serialize(async()=>{let x=load(),result,status=200;const url=new URL(path,'https://mock.invalid'),route=url.pathname.replace(/\/$/,'');method=method.toUpperCase();
 const d=domains(x);d.expire();
 const trace=(state,status,code)=>{state.api_logs.unshift({at:new Date(time(state)).toISOString(),method,route,status,code:code||null});state.api_logs=state.api_logs.slice(0,250);};
 const scenario=x.scenarios.find(v=>v.remaining>0&&v.route===route&&(v.method==='*'||v.method===method));if(scenario){scenario.remaining--;trace(x,scenario.status,'SCENARIO');save(x);fail(scenario.status,'SCENARIO','Não foi possível concluir a operação. Tente novamente.');}
 const baseline=clone(x);
 const repo=createClientArea({read:async name=>clone(x[name]),change:async(name,fn)=>fn(x[name]),extras:id=>d.clientExtras(id),now:()=>new Date(time(x)).toISOString(),uuid});
 try {
 if(method==='POST'&&route==='/api/usuarios/login'){let e=email(body.email),u=x.usuarios.find(v=>v.email===e);if(body.password!==CODE||!u)fail(401,'INVALID_CREDENTIALS','E-mail ou senha inválidos.');if(!u.emailConfirmed)fail(403,'EMAIL_UNCONFIRMED','Confirme seu e-mail antes de entrar. Você pode solicitar novo envio.');write(SESSION,JSON.stringify({id:u.id,expiresAt:time(x)+3600000}));result={user:publicUser(u)};}
 else if(method==='GET'&&route==='/api/usuarios/me')result={user:publicUser(requireUser(x))};
 else if(method==='POST'&&route==='/api/usuarios/logout'){write(SESSION,null);result={ok:true};}
 else if(method==='POST'&&route==='/api/usuarios/cadastro'){
 const e=email(body.email);code(body.password);if(body.password!==body.passwordConfirmation||body.termsAccepted!==true||body.privacyAccepted!==true||body.legalVersion!=='development-preview'||!['cliente','advogado'].includes(body.accountType))fail(400,'INVALID_INPUT','Confira a senha, o perfil inicial e os dois aceites.');
 const cpf=String(body.cpf??'').replace(/\D/g,'');if(!cpfValid(cpf)||!adult(body.birthday,time(x))||!phoneValid(body.phoneE164))fail(400,'INVALID_INPUT','Confira CPF, idade mínima de 18 anos e telefone internacional.');if(x.usuarios.some(u=>u.email===e||u.cpf===cpf))fail(409,'DUPLICATE','Conta já cadastrada. Entre ou recupere sua senha para ativar outro perfil.');
 for(const k of ['name','surname','address','addressNumber','city','uf','country'])text(body[k],k);if(body.country==='BR'){text(body.zipCode,'zipCode');text(body.neighborhood,'neighborhood');}
 const address=Object.fromEntries(['country','zipCode','address','addressNumber','complement','neighborhood','district','city','uf'].map(k=>[k,String(body[k]??'').trim()]));const u={id:uuid(),email:e,name:text(body.name,'name'),surname:text(body.surname,'surname'),middleName:String(body.middleName||''),socialName:String(body.socialName||''),gender:String(body.gender||''),nationality:String(body.nationality||''),maritalStatus:String(body.maritalStatus||''),cpf,birthday:body.birthday,accountType:body.accountType,firstProfile:body.accountType,profiles:{[body.accountType]:{complete:false,steps:[]}},emailConfirmed:false,address,phoneE164:body.phoneE164};x.usuarios.push(u);for(const document of ['terms','privacy'])x.user_consents.push({id:uuid(),userId:u.id,document,version:body.legalVersion,acceptedAt:new Date(time(x)).toISOString()});sendConfirmation(x,u);result={user:publicUser(u)};status=201;
 }
 else if(method==='POST'&&route==='/api/usuarios/reenviar-confirmacao'){const e=email(body.email),u=x.usuarios.find(v=>v.email===e);if(!u||body.password!==CODE)fail(401,'INVALID_CREDENTIALS','E-mail ou senha inválidos.');if(u.emailConfirmed)fail(409,'ALREADY_CONFIRMED','E-mail já confirmado. Entre na conta.');sendConfirmation(x,u);result={ok:true,message:'Envio aceito. Confira a caixa de entrada e spam (caixa de saída fictícia no Mock).'};}
 else if(method==='POST'&&route==='/api/usuarios/confirmar-email'){const msg=x.mail.find(v=>v.kind==='confirmation'&&v.token===body.token);if(!msg)fail(400,'INVALID_TOKEN','Link inválido. Entre para solicitar outro.');const u=x.usuarios.find(v=>v.email===msg.to);if(u?.emailConfirmed){result={ok:true,alreadyConfirmed:true};}else{if(msg.used||msg.expiresAt<=time(x)||!u)fail(400,'INVALID_TOKEN','Link expirado. Entre para solicitar outro.');u.emailConfirmed=true;msg.used=true;result={ok:true};}}
 else if(method==='POST'&&route==='/api/usuarios/esqueceu-senha'){let e=email(body.email);if(x.usuarios.some(u=>u.email===e)){x.mail.unshift({id:uuid(),to:e,kind:'reset',subject:'Redefinição simulada',token:uuid().replaceAll('-','')+uuid().replaceAll('-',''),at:new Date(time(x)).toISOString(),expiresAt:time(x)+3600000,used:false});}result={message:'Se o e-mail estiver cadastrado, consulte a caixa de saída fictícia do Mock.'};}
 else if(method==='POST'&&route==='/api/usuarios/redefinir-senha'){code(body.password);let msg=x.mail.find(v=>typeof body.token==='string'&&typeof v.token==='string'&&(!v.kind||v.kind==='reset')&&v.token===body.token&&!v.used&&v.expiresAt>time(x));if(!msg)fail(400,'INVALID_TOKEN','Link inválido ou expirado.');msg.used=true;write(SESSION,null);result={ok:true};}
 else if(method==='GET'&&route==='/api/cliente/area')result=await repo.area(requireUser(x,'cliente').id);
 else if(method==='POST'&&route.startsWith('/api/cliente/acoes/')){const u=requireUser(x,'cliente'),cmd=route.split('/').pop();if(!completeProfile(u,'cliente'))fail(403,'ONBOARDING_INCOMPLETE','Conclua o onboarding Cliente.');if(cmd==='request_send'){const target=x.map_professionals.find(v=>v.professionalId===body.professionalId);if(!target||!d.eligible(target.lawyerId)||!d.effective(target.lawyerId))fail(403,'PRO_NOT_AVAILABLE','Profissional indisponível para novas solicitações.');}result=await repo.action(u.id,cmd,body);if(cmd==='request_send'){const r=x.solicitacoes.find(v=>v.id===result.requestId);const lawyerId=d.requestOwner(r);if(lawyerId){r.advogadoId=lawyerId;d.notice(lawyerId,'Nova solicitação',r.id,'Solicitação','lawyer_analise_da_solicitacao',r.id);}d.event('requests','request.created',r.id);}}
 else result=await d.route(method,route,body,role=>requireUser(x,role));
 trace(x,status);log(x,method+' '+route);save(x);return {status,data:result};}catch(e){trace(baseline,e.status||500,e.code||'UNEXPECTED');save(baseline);throw e;}});}
 async function decide(id,decision){await init();return serialize(()=>{const x=load(),d=domains(x);d.expire();const r=d.requestDecision(id,decision);log(x,'decisão fictícia',id);save(x);return clone(r);});}
 async function admin(cmd,b={}){await init();return serialize(()=>{const x=load(),d=domains(x);d.expire();let r;if(cmd==='advance_time'){const minutes=b.minutes!==undefined?Number(b.minutes):Number(b.days)*1440;if(!Number.isInteger(minutes)||minutes<1||minutes>365*1440)fail(400,'DEMO_RULE','Avanço inválido');x.clockOffset+=minutes*60000;domains(x).expire();r={now:new Date(time(x)).toISOString()};}else r=d.admin(cmd,b);log(x,'painel '+cmd);save(x);return clone(r);});}
 async function previewMap(userId,radius){await init();return domains(load()).map(userId,Number(radius));}
 async function reset(){await init();return serialize(()=>{write(SESSION,null);save(clone(initial));});}
 return {init,handle,decide,admin,previewMap,reset,now:()=>new Date(time(load())).toISOString(),state:()=>clone(load()),user:()=>{const u=session(load());return u?publicUser(u):null;}};
}
let instance;
export function browserMock(options={}){return instance??=createMock({...options,notify:()=>window.dispatchEvent(new Event('aj-next-mock-change'))});}
