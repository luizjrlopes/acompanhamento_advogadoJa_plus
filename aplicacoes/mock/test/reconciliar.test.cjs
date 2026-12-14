const test=require('node:test');const assert=require('node:assert/strict');
const {reconcileUsers}=require('../src/reconciliar.cjs');
const local={users:[{id:'U1',email:'pessoa@example.test',name:'Pessoa',roles:['Cliente'],confirmed:false},{id:'U2',email:'outra@example.test',name:'Outra',roles:['Advogado']}]};
const remote={users:[{id:'api-1',email:'pessoa@example.test',confirmed:true}]};
test('vincula IDs, preserva os dois estados e é idempotente',()=>{
 let n=0;const factory=(name,email,role)=>({id:'novo-'+(++n),name,email,roles:[role]});
 const first=reconcileUsers(remote,local,factory);
 assert.deepEqual(first.mapping,{U1:'api-1',U2:'novo-1'});
 assert.equal(first.state.users[0].confirmed,true);
 assert.equal(first.state.users[0].migrationSource.localSnapshot.confirmed,false);
 const second=reconcileUsers(first.state,local,factory);
 assert.deepEqual(second.state,first.state);
 assert.deepEqual(second.mapping,first.mapping);
 assert.equal(remote.users.length,1);
});
test('rejeita duplicações e conflito de vínculo',()=>{
 assert.throws(()=>reconcileUsers({users:[{id:'1',email:'a@example.test'},{id:'2',email:'A@example.test'}]},local,()=>{}));
 const state={users:[{id:'1',email:'pessoa@example.test',migrationSource:{localId:'U9'}}]};
 assert.throws(()=>reconcileUsers(state,local,()=>{}),/conflitante/);
});

test('reconcilia escritório e operações sem duplicar nem fabricar propriedades',()=>{
 const {reconcileEntities}=require('../src/reconciliar.cjs');
 const state={users:[{id:'a',name:'Ana'},{id:'b',name:'Bia'}],offices:[],operations:[]};
 const input={offices:[{id:'O1',name:'Escritório',owner:'U1',members:['U1','U2']}],ops:[{id:'P1',service:'oab',user:'U1',status:'pendente',at:'2026-12-12T23:00:00Z',data:{}}]};
 const ids={U1:'a',U2:'b'};
 const first=reconcileEntities(state,input,ids,()=>{throw Error('ID inesperado')});
 assert.deepEqual(first.offices[0].members.map(x=>x.id),['a','b']);
 assert.equal(first.offices[0].modality,undefined);
 assert.equal(first.operations[0].user,'a');
 assert.deepEqual(first.operations[0].data,{number:'000000',uf:'SE',areas:['Cível']});
 assert.deepEqual(first.operations[0].migrationSource.localSnapshot.data,{});
 assert.deepEqual(first.operations[0].migrationSource.syntheticFields,['number','uf','areas']);
 assert.deepEqual(reconcileEntities(first,input,ids,()=>{throw Error('duplicado')}),first);
 assert.deepEqual(state.offices,[]);
 assert.throws(()=>reconcileEntities(state,{...input,ops:[{...input.ops[0],service:'stripe'}]},ids,()=>''),/específica/);
});

test('conciliação integral é idempotente e bloqueia tabelas não implementadas',()=>{
 const {reconcileLegacy}=require('../src/reconciliar.cjs');
 const state={users:[{id:'api-1',email:'pessoa@example.test'}],offices:[],operations:[],subscriptions:[],courses:[{id:'c1',name:'Curso'}]};
 const input={users:[{id:'U1',name:'Pessoa',email:'pessoa@example.test',roles:['Cliente']}],offices:[],ops:[],requests:[],notifications:[],mail:[],progress:[],history:[],courses:[{id:'C1',name:'Curso'}],clock:'2026-01-01',seq:10,modes:{email:'manual'}};
 const first=reconcileLegacy(state,input,()=>{throw Error('não esperado')},()=>{throw Error('não esperado')});
 assert.equal(first.state.courses[0].id,'c1');assert.equal(first.state.courses[0].migrationSource.localId,'C1');
 const second=reconcileLegacy(first.state,input,()=>{throw Error('não esperado')},()=>{throw Error('não esperado')});
 assert.deepEqual(second,first);
 assert.throws(()=>reconcileLegacy(state,{...input,mail:[{id:'M1'}]},()=>{},()=>{}),/requer conciliação/);
});
