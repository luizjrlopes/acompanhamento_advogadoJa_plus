const test = require('node:test');
const assert = require('node:assert/strict');
const {ensureIdentityIndexes} = require('../src/utils/identity-indexes');
test('aguarda a criação dos índices antes de continuar', async () => {
  let finished = false;
  await ensureIdentityIndexes({createIndexes: async () => { finished = true; }});
  assert.equal(finished, true);
});
test('não ignora erro de índice ou duplicidade', async () => {
  const error = Object.assign(new Error('duplicate'), {code:11000});
  await assert.rejects(ensureIdentityIndexes({createIndexes: async () => { throw error; }}), {code:11000});
});
