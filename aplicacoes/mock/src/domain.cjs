const registration=require('./registration.cjs');
const {addMissingProfessionals}=require('./professional-catalog.cjs');
const legalDocuments=require('./legal-documents.json');const legal=legalDocuments.Cliente;
const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');
const CHANNELS=['WhatsApp','Ligação','E-mail'];const PLANS=['advogado-essencial','advogado-plus','sociedade','sociedade-plus','estudante'];
const fail=(status,message)=>{throw Object.assign(new Error(message),{status});};const need=(ok,msg,status=400)=>{if(!ok)fail(status,msg);};const token=()=>crypto.randomBytes(32).toString('hex');const uid=()=>crypto.randomUUID();const hash=(password,salt=crypto.randomBytes(16).toString('hex'))=>({salt,hash:crypto.scryptSync(password,salt,32).toString('hex')});const verify=(p,u)=>typeof p==='string'&&p.length<=256&&crypto.timingSafeEqual(Buffer.from(hash(p,u.salt).hash,'hex'),Buffer.from(u.hash,'hex'));
const validEmail=s=>typeof s==='string'&&s.length<255&&/^[^\s@]+@[^\s@]+\.test$/i.test(s);const text=(s,n=500)=>typeof s==='string'&&s.trim().length>0&&s.length<=n;
const prefs=()=>({channels:[],time:'',periods:[],whatsappNumber:'',contactEmail:'',notifications:true,location:false,marketing:false});const agenda=()=>Array.from({length:7},()=>({active:false,start:'09:00',end:'18:00'}));
function makeUser(name,email,role,password){return{id:uid(),name,email,roles:[role],...hash(password),confirmed:true,phone:'',preferences:prefs(),agenda:agenda(),availability:{online:false,priority:true,consultation:true},oab:'',areas:[],oabValidated:false,academicValidated:false,createdAt:Date.now()};}
function seed(password){const client=makeUser('Maria Oliveira','maria@example.test','Cliente',password);const lawyer=makeUser('Carlos Almeida','carlos@example.test','Advogado',password);Object.assign(lawyer,{oab:'SE 12345',areas:['Cível','Trabalhista'],oabValidated:true,availability:{online:true,priority:true,consultation:true},lat:-10.95,lon:-37.05,locationSimulated:true});Object.assign(client,{lat:-10.94,lon:-37.07,locationSimulated:true});const caio=makeUser('Caio Santos','caio@example.test','Advogado',password);Object.assign(caio,{oab:'SE 667788',areas:['Trabalhista','Previdenciário'],oabValidated:true,availability:{online:true,priority:true,consultation:true},lat:-10.93,lon:-36.96,locationSimulated:true});const helena=makeUser('Helena Martins','helena@example.test','Advogado',password);Object.assign(helena,{oab:'SE 990144',areas:['Imobiliário','Cível'],oabValidated:true,availability:{online:false,priority:true,consultation:true},lat:-10.92,lon:-36.90,locationSimulated:true});const student=makeUser('Pedro Lima','pedro@example.test','Cliente',password);Object.assign(student,{academicValidated:true,clientOnboardingComplete:true,lat:-10.94,lon:-37.07,locationSimulated:true,preferences:{...prefs(),channels:['E-mail'],time:'Manhã'},consents:{Cliente:{terms:{version:legal.terms.version,at:Date.now()},privacy:{version:legal.privacy.version,at:Date.now()}}}});return{version:1,users:[client,lawyer,caio,helena,student],requests:[],subscriptions:[{id:uid(),user:lawyer.id,plan:'advogado-essencial',status:'ativo',until:new Date(Date.now()+30*86400000).toISOString()},{id:uid(),user:caio.id,plan:'advogado-essencial',status:'ativo',until:new Date(Date.now()+30*86400000).toISOString()},{id:uid(),user:helena.id,plan:'advogado-essencial',status:'ativo',until:new Date(Date.now()+30*86400000).toISOString()},{id:uid(),user:student.id,plan:'estudante',status:'ativo',until:new Date(Date.now()+30*86400000).toISOString()}],operations:[],notifications:[],courses:[{id:'curso-intro',name:'Introdução à prática jurídica (fictício)',description:'Curso de teste'}],offices:[],history:[]};}
function createDomain(file,seedPassword){let db=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):seed(seedPassword);need(db.version===1,'Versão de base inválida');const sessions=new Map();function persist(){fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+'.tmp';fs.writeFileSync(tmp,JSON.stringify(db,null,2),{mode:0o600});fs.renameSync(tmp,file);}function normalizeRoles(){let changed=false;for(const u of db.users){if(u.roles.includes('Estudante')){u.roles=u.roles.filter(r=>r!=='Estudante');if(!u.roles.length)u.roles=['Cliente'];changed=true;}}return changed;}const rolesChanged=normalizeRoles();const populationChanged=addMissingProfessionals(db,makeUser,seedPassword,uid);if(!fs.existsSync(file)||rolesChanged||populationChanged)persist();function tx(fn){const old=structuredClone(db);try{const value=fn();persist();return value;}catch(e){db=old;throw e;}}const findUser=id=>db.users.find(u=>u.id===id);const active=(u,student=false)=>db.subscriptions.some(s=>s.user===u.id&&s.status==='ativo'&&Date.parse(s.until)>Date.now()&&(student?s.plan==='estudante':s.plan!=='estudante'));function notify(user,title,message,destination){db.notifications.push({id:uid(),user,title,message,destination,read:false,createdAt:new Date().toISOString()});}function event(type,target){db.history.push({id:uid(),type,target,at:new Date().toISOString()});}function operation(user,type,data){const o={id:uid(),user,type,data,status:'pendente',createdAt:Date.now()};db.operations.push(o);event(type,o.id);return o;}function sessionUser(session){const record=sessions.get(session);if(!record||record.until<Date.now()){sessions.delete(session);return null;}return findUser(record.user)||null;}const userRequired=session=>{const u=sessionUser(session);need(u,'Sessão expirada',401);return u;};const role=(u,r)=>need(u.roles.includes(r),'Acesso não permitido',403);const publicUser=u=>({id:u.id,name:u.name,roles:u.roles,studentAccess:active(u,true)});const profile=u=>({name:u.name,email:u.email,phone:u.phone});const validChannels=v=>Array.isArray(v)&&v.length>0&&v.length<=3&&new Set(v).size===v.length&&v.every(c=>CHANNELS.includes(c));const contactFor=(u,ch,asClient)=>ch==='E-mail'?(asClient&&u.preferences?.contactEmail||u.email):ch==='WhatsApp'?(asClient&&u.preferences?.whatsappNumber||u.phone):u.phone;const expiry=r=>r.status==='pendente'&&Date.parse(r.deadline)<=Date.now()?'expirada':r.status;function professional(p,u){let rad=Math.PI/180;let a=Math.sin((p.lat-u.lat)*rad/2)**2+Math.cos(u.lat*rad)*Math.cos(p.lat*rad)*Math.sin((p.lon-u.lon)*rad/2)**2;return{id:p.id,name:p.name,displayName:p.professionalTitle?`${p.professionalTitle} ${p.name}`:p.name,oab:p.oab,areas:p.areas,city:p.city,uf:p.uf,online:p.availability.online,distanceKm:Number.isFinite(a)?6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a)):null,mapPoint:Number.isFinite(p.lat)&&Number.isFinite(p.lon)?{lat:Math.round(p.lat*100000)/100000,lon:Math.round(p.lon*100000)/100000,simulated:p.locationSimulated===true}:null,types:[p.availability.priority?'Contato prioritário':null,p.availability.consultation?'Consultoria':null].filter(Boolean)};}const eligible=p=>p.roles.includes('Advogado')&&p.oabValidated&&active(p);function viewRequest(r,u){need(r.client===u.id||r.lawyer===u.id,'Solicitação não encontrada',404);const status=expiry(r);const other=findUser(r.client===u.id?r.lawyer:r.client);const released={};if(status==='aceita')for(const ch of r.released||[]){const v=contactFor(other,ch,other.id===r.client);if(v)released[ch]=v;}return{id:r.id,name:other.name,area:r.area,type:r.type,status,deadline:r.deadline,description:r.description,channels:r.channels,rating:r.client===u.id?r.rating:undefined,released};}function course(c,u){return{id:c.id,name:c.name,description:c.description,accessible:u.academicValidated&&active(u,true)};}function checkPassword(p){need(typeof p==='string'&&p.length>=8&&p.length<=256,'Senha inválida');}
function dispatch(method,url,body,session){const {pathname,searchParams:q}=new URL(url,'http://localhost');const b=body||{};const parts=pathname.split('/').filter(Boolean).map(decodeURIComponent);const route=parts[1];need(parts[0]==='v1','Rota inexistente',404);
 const authResult=require('./domain/auth.cjs')({route,method,b,q,session,sessions,db,tx,need,registration,legal,legalDocuments,sessionUser,publicUser,verify,token,makeUser,operation,findUser,hash,event});if(authResult!==undefined)return authResult;
 const u=userRequired(session);
 const clientAccepted=()=>u.consents?.Cliente?.terms?.version===legal.terms.version&&u.consents?.Cliente?.privacy?.version===legal.privacy.version;
 const onboardingResult=require('./domain/onboarding.cjs')({route,method,parts,b,q,u,db,tx,need,role,legal,legalDocuments,clientAccepted});if(onboardingResult!==undefined)return onboardingResult;


 if(method==='POST'&&['logout','logout-all'].includes(route)){if(route==='logout-all'){for(const [sid,record] of sessions)if(record.user===u.id)sessions.delete(sid);}else sessions.delete(session);return{clearCookie:true,data:{}};}
 const accountResult=require('./domain/account.cjs')({route,method,parts,b,u,db,tx,need,role,profile,validChannels,operation,text});if(accountResult!==undefined)return accountResult;
 const professionalsResult=require('./domain/professionals.cjs')({route,method,parts,q,u,db,role,need,findUser,eligible,professional});if(professionalsResult!==undefined)return professionalsResult;
 const requestsResult=require('./domain/requests.cjs')({route,method,parts,q,b,u,db,tx,need,role,findUser,eligible,validChannels,expiry,uid,notify,event,viewRequest,fail});if(requestsResult!==undefined)return requestsResult;
 const verificationResult=require('./domain/verification.cjs')({route,method,parts,b,u,db,tx,need,role,text,operation});if(verificationResult!==undefined)return verificationResult;
 const locationResult=require('./domain/location.cjs')({route,method,b,u,tx,need});if(locationResult!==undefined)return locationResult;
 const billingResult=require('./domain/billing.cjs')({route,method,parts,b,u,db,tx,need,PLANS,operation,event});if(billingResult!==undefined)return billingResult;
 const ratingsResult=require('./domain/ratings.cjs')({route,method,b,u,db,tx,need,event});if(ratingsResult!==undefined)return ratingsResult;
 const officeResult=require('./domain/office.cjs')({route,method,parts,b,u,db,tx,need,role,text,validEmail,operation,uid});if(officeResult!==undefined)return officeResult;
 const availabilityResult=require('./domain/availability.cjs')({route,method,b,u,tx,need,role,eligible});if(availabilityResult!==undefined)return availabilityResult;
 const courseResult=require('./domain/courses.cjs')({route,method,parts,u,db,need,course,active});if(courseResult!==undefined)return courseResult;
 fail(404,'Rota inexistente');}
 function pending(){return db.operations.filter(o=>o.status==='pendente').map(o=>({id:o.id,type:o.type,user:findUser(o.user)?.email,createdAt:o.createdAt,data:Object.fromEntries(Object.entries(o.data).filter(([k])=>k!=='token'))}));}
 function resolve(id,result){return tx(()=>{const o=db.operations.find(o=>o.id===id);need(o&&o.status==='pendente','Operação não está pendente',409);need(['aprovado','recusado','falha'].includes(result),'Resultado inválido');const u=findUser(o.user);if(result==='aprovado'){if(o.type==='email'){need(Date.now()-o.createdAt<86400000,'Confirmação expirada');if(!o.data.token)o.data.token=token();}else if(o.type==='payment'){const s=db.subscriptions.find(s=>s.id===o.id);need(s&&s.status==='pendente','Pagamento inválido');need(s.plan==='estudante'?u.academicValidated:u.oabValidated,'Validação obrigatória');for(const old of db.subscriptions)if(old.user===u.id&&old.status==='ativo'&&(old.plan==='estudante')===(s.plan==='estudante'))old.status='cancelado';s.status='ativo';const end=new Date();end.setMonth(end.getMonth()+1);s.until=end.toISOString();notify(u.id,'Pagamento confirmado','Sua assinatura foi atualizada.','/planos');}else if(o.type==='oab'){u.oabValidated=true;u.oab=o.data.uf+' '+o.data.number;u.areas=o.data.areas;}else if(o.type==='academic'){u.academicValidated=true;u.academic=o.data;}else if(o.type==='invite'){const office=db.offices.find(x=>x.id===o.data.office);const member=db.users.find(x=>x.email===o.data.email.toLowerCase());need(office&&member&&member.oabValidated&&member.oab===o.data.uf+' '+o.data.oab&&Date.now()-o.createdAt<72*3600000&&!db.offices.some(x=>x.members.some(m=>m.id===member.id))&&office.members.length<5,'Convite inválido');office.members.push({id:member.id,name:member.name,role:'Membro'});}else if(o.type==='recovery'){need(Date.now()-o.createdAt<3600000,'Recuperação expirada');}else if(o.type!=='support')fail(409,'Operação ainda não implementada');}else if(o.type==='payment'){const s=db.subscriptions.find(s=>s.id===o.id);if(s)s.status='cancelado';}o.status=result;event(o.type+'.'+result,o.id);return ['email','recovery'].includes(o.type)&&result==='aprovado'?{token:o.data.token,purpose:o.type==='email'?'confirmation':'recovery'}:{};});}
 function adminActAs(input){
  need(input && typeof input.userId==='string' && typeof input.method==='string' && typeof input.path==='string','Comando inválido');
  const allowed=[
   ['PATCH',/^\/v1\/(preferences|agenda|profile|location|availability)$/],
   ['POST',/^\/v1\/(support|checkout|ratings)$/],
   ['POST',/^\/v1\/verification\/(oab|academic)$/],
   ['POST',/^\/v1\/notifications\/read$/],
   ['POST',/^\/v1\/requests(?:\/[a-zA-Z0-9_-]+\/(?:accept|refuse|cancel|close))?$/],
   ['POST',/^\/v1\/office\/(create|invite)$/],
   ['PATCH',/^\/v1\/office$/],
   ['POST',/^\/v1\/subscriptions\/[a-zA-Z0-9_-]+\/cancel$/]
  ];
  need(allowed.some(([method,pattern])=>method===input.method&&pattern.test(input.path)),'Comando não permitido',403);
  const actor=findUser(input.userId);
  need(actor,'Usuário inexistente',404);
  need(actor.confirmed,'Confirme o e-mail primeiro',403);
  const sid=token();sessions.set(sid,{user:input.userId,until:Date.now()+60000});
  try{return dispatch(input.method,input.path,input.body||{},sid).data;}finally{sessions.delete(sid);}
 }
 function adminSetAvailability(input){
  return tx(()=>{
   const u=findUser(input.userId);need(u&&u.roles.includes('Advogado'),'Usuário não encontrado',404);
   need(eligible(u),'Validação OAB e plano ativo obrigatórios',403);
   need(typeof input.online==='boolean','Disponibilidade inválida');
   if(u.availability.online!==input.online){u.availability.online=input.online;event('availability.changed',u.id);}
   return {id:u.id,online:u.availability.online};
  });
 }
 function adminReadNotification(input){
  return tx(()=>{
   const n=db.notifications.find(x=>x.id===input.id);need(n,'Notificação não encontrada',404);
   if(!n.read){n.read=true;event('notification.read',n.id);}
   return {id:n.id,read:true};
  });
 }
 function adminCreateUser(input){
  return tx(()=>{
   const email=typeof input.email==='string'?input.email.trim().toLowerCase():'';
   need(text(input.name,200)&&validEmail(email)&&text(input.cpf,32),'Dados fictícios inválidos');
   need(Array.isArray(input.roles)&&input.roles.length&&input.roles.every(r=>['Cliente','Advogado'].includes(r)),'Perfil inválido');
   need(!db.users.some(u=>u.email===email||u.cpf===input.cpf),'Identidade duplicada',409);
   const u=makeUser(input.name.trim(),email,input.roles[0],seedPassword);
   u.roles=[...new Set(input.roles)];u.cpf=input.cpf;u.confirmed=false;db.users.push(u);
   operation(u.id,'email',{purpose:'confirmation',token:token()});event('user.created',u.id);
   return {id:u.id,name:u.name,email:u.email,roles:u.roles};
  });
 }
 function migrateLegacy(legacy){
  return tx(()=>{
   const {reconcileLegacy}=require('./reconciliar.cjs');
   let r;try{r=reconcileLegacy(db,legacy,(name,email,role)=>makeUser(name,email,role,seedPassword),uid);}catch(e){fail(409,e.message||'Conciliação rejeitada');}
   db=r.state;normalizeRoles();
   return {linkedUsers:Object.keys(r.mapping).length,users:db.users.length,offices:db.offices.length,operations:db.operations.length,courses:db.courses.length};
  });
 }
 function adminSnapshot(){
  const safeUsers=db.users.map(({hash,salt,...u})=>u);
  const safeOperations=db.operations.map(o=>({...o,data:Object.fromEntries(Object.entries(o.data||{}).filter(([key])=>key!=='token'))}));
  return structuredClone({version:db.version,users:safeUsers,offices:db.offices,operations:safeOperations,requests:db.requests,subscriptions:db.subscriptions,notifications:db.notifications,courses:db.courses,history:db.history,migrationSettings:db.migrationSettings||null});
 }
 return{dispatch,pending,resolve,adminSnapshot,migrateLegacy,adminCreateUser,adminSetAvailability,adminReadNotification,adminActAs};}
module.exports={createDomain};
