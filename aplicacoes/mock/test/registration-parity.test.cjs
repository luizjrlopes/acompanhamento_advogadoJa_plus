const test = require('node:test');
const assert = require('node:assert/strict');
const mock = require('../src/registration.cjs');
const fs = require('node:fs');
const path = require('node:path');
const backendPath = path.join(__dirname, '../../nextjs/backend/src/utils/registration.js');
const backend = fs.existsSync(backendPath) ? require(backendPath) : null;
const versions = {terms:'v1', privacy:'v1'};
const data = {name:'Pessoa',surname:'Teste',country:' Brasil ',zipCode:'49000000',address:'Rua',addressNumber:'1',city:'Aracaju',uf:'SE',neighborhood:'Centro',cpf:'52998224725',birthday:'1990-01-01',email:'pessoa@example.test',phoneE164:'+5579999999999',accountType:'Cliente',termsAccepted:'v1',privacyAccepted:'v1'};
for (const [name, api] of Object.entries(backend ? {mock, backend} : {mock})) {
 test(name + ': país normalizado aplica as regras brasileiras', () => {
  assert.equal(api.validate({data,password:'Senha123'}, {versions}).details.country, 'Brasil');
  assert.throws(() => api.validate({data:{...data,zipCode:'123'},password:'Senha123'}, {versions}), /Endereço brasileiro inválido/);
  assert.throws(() => api.validate({data:{...data,neighborhood:''},password:'Senha123'}, {versions}), /Endereço brasileiro inválido/);
 });
 test(name + ': cadastro normaliza e-mail antes de validar', () => {
  const result = api.validate({data:{...data,email:' Pessoa@Example.Test '},password:'Senha123'}, {versions,mock:name === 'mock'});
  assert.equal(result.email, 'pessoa@example.test');
 });
 test(name + ': endereço estrangeiro aceita código postal alfanumérico', () => {
  const result = api.validate({data:{...data,country:'Portugal',zipCode:'1000-001',uf:'Lisboa',neighborhood:''},password:'Senha123'}, {versions});
  assert.equal(result.details.zipCode, '1000-001');
 });
}
