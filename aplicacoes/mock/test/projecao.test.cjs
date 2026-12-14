const test=require('node:test');const assert=require('node:assert/strict');const project=require('../public/painel/projecao.js');
test('projeção administrativa preserva identidade e reflete situação da API',()=>{
 const state={version:1,users:[{id:'api-1',name:'Pessoa',roles:['Advogado'],oabValidated:true,availability:{online:true},areas:['Cível']}],offices:[{id:'O1',members:[{id:'api-1',role:'Proprietário'}]}],operations:[{id:'P1',user:'api-1',type:'oab',status:'pendente',createdAt:0}],requests:[],subscriptions:[{id:'S1',user:'api-1',status:'ativo',plan:'advogado-plus',until:'2027-01-01'}],notifications:[],courses:[],history:[],migrationSettings:{clock:'2026-12-12',seq:20,modes:{email:'falha'}}};
 const view=project(state);assert.equal(view.users[0].id,'api-1');assert.equal(view.users[0].plan,'Advogado Plus');assert.equal(view.offices[0].owner,'api-1');assert.equal(view.ops[0].user,'api-1');assert.equal(view.modes.email,'falha');
 assert.equal(state.users[0].plan,undefined);assert.throws(()=>project({...state,users:null}),/inválida/);
});
