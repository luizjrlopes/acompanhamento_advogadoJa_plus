const test=require('node:test');const assert=require('node:assert/strict');const project=require('../public/painel/projecao.js');
test('projeção administrativa preserva identidade e reflete situação da API',()=>{
 const state={version:1,users:[{id:'api-1',name:'Pessoa',roles:['Advogado'],oabValidated:true,availability:{online:true},areas:['Cível']}],offices:[{id:'O1',members:[{id:'api-1',role:'Proprietário'}]}],operations:[{id:'P1',user:'api-1',type:'oab',status:'pendente',createdAt:0}],requests:[],subscriptions:[{id:'S1',user:'api-1',status:'ativo',plan:'advogado-plus',until:'2027-01-01'}],notifications:[],courses:[],history:[],migrationSettings:{clock:'2026-12-12',seq:20,modes:{email:'falha'}}};
 const view=project(state);assert.equal(view.users[0].id,'api-1');assert.equal(view.users[0].plan,'Advogado Plus');assert.equal(view.offices[0].owner,'api-1');assert.equal(view.ops[0].user,'api-1');assert.equal(view.modes.email,'falha');
 assert.equal(state.users[0].plan,undefined);assert.throws(()=>project({...state,users:null}),/inválida/);
});

test('projeção exibe solicitações, notificações e assinaturas sem gravar registros paralelos',()=>{
 const state={version:1,users:[{id:'cliente',name:'Pessoa',roles:['Cliente']},{id:'adv',name:'Advogado',roles:['Advogado','Estudante'],availability:{online:true}}],offices:[],operations:[],requests:[{id:'r1',client:'cliente',lawyer:'adv',status:'pendente',deadline:'2099-01-01',channels:['E-mail']}],subscriptions:[{id:'s1',user:'adv',plan:'advogado-plus',status:'ativo',until:'2099-01-01'},{id:'s2',user:'adv',plan:'estudante',status:'ativo',until:'2099-02-01'}],notifications:[{id:'n1',user:'adv',title:'Nova solicitação',message:'Teste',createdAt:'2026-12-14'}],courses:[],history:[]};
 const before=structuredClone(state),view=project(state);assert.deepEqual(state,before);
 assert.equal(view.ops[0].data.request,'r1');assert.equal(view.ops[0].user,'adv');assert.equal(view.ops[0].service,'request');
 assert.equal(view.users[1].plan,'Advogado Plus');assert.equal(view.users[1].studentUntil,'2099-02-01');assert.match(view.notifications[0].text,/Nova solicitação/);
 assert.throws(()=>project({...state,users:[{id:"x'",name:'Pessoa',roles:[]}]}),/Identificador inválido/);
});
