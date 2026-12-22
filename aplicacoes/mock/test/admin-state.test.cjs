const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');
const {createDomain}=require('../src/domain.cjs');
test('consulta administrativa usa usuários da API e oculta credenciais e tokens',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aj-state-test-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const domain=createDomain(path.join(dir,'base.json'),'SenhaFicticia123');
 const state=domain.adminSnapshot();
 assert.equal(state.users.length,5);
 assert.deepEqual(new Set(state.users.map(u=>u.email)),new Set(['maria@example.test','carlos@example.test','caio@example.test','helena@example.test','pedro@example.test']));
 assert.ok(state.users.every(u=>!('hash' in u)&&!('salt' in u)));
 const login=domain.dispatch('POST','/v1/login',{email:'maria@example.test',password:'SenhaFicticia123'});
 assert.equal(login.data.kind,'authenticated');
 const id=login.data.destination;
 assert.equal(id,'/cliente');
 domain.dispatch('PATCH','/v1/preferences',{time:'18h'},login.cookie);
 assert.equal(domain.adminSnapshot().users.find(u=>u.email==='maria@example.test').preferences.time,'18h');
});

test('migração na API preserva o ID da conta existente e pode ser repetida',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aj-migrate-test-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const file=path.join(dir,'db.json'),domain=createDomain(file,'SenhaFicticia123');
 const before=domain.adminSnapshot().users.find(u=>u.email==='maria@example.test');
 const input={users:[{id:'U1',name:'Maria Oliveira',email:'maria@example.test',roles:['Cliente'],confirmed:true},{id:'U2',name:'Outro',email:'outro@example.test',roles:['Cliente'],confirmed:true}],offices:[],ops:[],requests:[],notifications:[],mail:[],progress:[],history:[],courses:[],modes:{email:'manual'},clock:'2026-12-12T20:00:00-03:00',seq:1};
 const first=domain.migrateLegacy(input),second=domain.migrateLegacy(input);
 assert.deepEqual(first,second);assert.equal(first.users,6);
 assert.equal(domain.adminSnapshot().users.find(u=>u.email==='maria@example.test').id,before.id);
 assert.equal(createDomain(file,'SenhaFicticia123').adminSnapshot().users.length,6);
 const snapshot=fs.readFileSync(file,'utf8');
 assert.throws(()=>domain.migrateLegacy({...input,history:[{id:'H1'}]}),/requer conciliação/);
 assert.equal(fs.readFileSync(file,'utf8'),snapshot);
});

test('operador cria conta fictícia na mesma API e bloqueia duplicações',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aj-create-test-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const domain=createDomain(path.join(dir,'base.json'),'SenhaFicticia123');
 const data={name:'Pessoa Fictícia',email:'nova@example.test',cpf:'FICT-TEST',roles:['Cliente','Advogado']};
 const created=domain.adminCreateUser(data);assert.ok(created.id);
 assert.equal(domain.adminSnapshot().users.find(u=>u.id===created.id).confirmed,false);
 assert.equal(domain.pending().find(o=>o.user===data.email).type,'email');
 assert.equal(domain.dispatch('POST','/v1/login',{email:data.email,password:'SenhaFicticia123'}).data.kind,'unconfirmed');
 assert.throws(()=>domain.adminCreateUser(data),{status:409});
 assert.throws(()=>domain.adminCreateUser({...data,email:'real@example.com'}),{status:400});
});

test('disponibilidade alterada pelo operador aparece na API do advogado',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aj-sync-test-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const d=createDomain(path.join(dir,'db.json'),'SenhaFicticia123');
 const lawyer=d.adminSnapshot().users.find(u=>u.email==='carlos@example.test');
 const session=d.dispatch('POST','/v1/login',{email:lawyer.email,password:'SenhaFicticia123'}).cookie;
 d.adminSetAvailability({userId:lawyer.id,online:false});
 assert.equal(d.dispatch('GET','/v1/availability',{},session).data.online,false);
 d.dispatch('PATCH','/v1/availability',{online:true},session);
 assert.equal(d.adminSnapshot().users.find(u=>u.id===lawyer.id).availability.online,true);
 assert.throws(()=>d.adminSetAvailability({userId:lawyer.id,online:'sim'}),{status:400});
});


test('comando administrativo usa as regras da API e não expõe sessão',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aj-action-test-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const d=createDomain(path.join(dir,'db.json'),'SenhaFicticia123');
 const user=d.adminSnapshot().users.find(u=>u.email==='maria@example.test');
 const result=d.adminActAs({userId:user.id,method:'PATCH',path:'/v1/preferences',body:{time:'19h'}});
 assert.equal(result.time,'19h');assert.ok(!('cookie' in result));
 const login=d.dispatch('POST','/v1/login',{email:user.email,password:'SenhaFicticia123'});
 assert.equal(d.dispatch('GET','/v1/preferences',{},login.cookie).data.time,'19h');
 assert.throws(()=>d.adminActAs({userId:user.id,method:'POST',path:'/v1/checkout',body:{plan:'advogado-plus',method:'pix'}}),{status:403});
 assert.throws(()=>d.adminActAs({userId:user.id,method:'POST',path:'/v1/reset',body:{}}),{status:403});
 assert.throws(()=>d.adminActAs({userId:'inexistente',method:'PATCH',path:'/v1/profile',body:{name:'Teste'}}),{status:404});
 const pending=d.adminCreateUser({name:'Conta Pendente',email:'pendente@example.test',cpf:'FICT-PENDENTE',roles:['Cliente']});
 assert.throws(()=>d.adminActAs({userId:pending.id,method:'PATCH',path:'/v1/profile',body:{name:'Teste'}}),{status:403});
});
