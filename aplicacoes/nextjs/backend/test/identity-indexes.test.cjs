const test = require('node:test');
const assert = require('node:assert/strict');
const {ensureIdentityIndexes} = require('../src/utils/identity-indexes');
test('aguarda a criação dos índices antes de continuar', async () => {
  let release;
  const indexing = new Promise(resolve => { release = resolve; });
  let finished = false;
  const ready = ensureIdentityIndexes({createIndexes: () => indexing}).then(() => { finished = true; });
  await Promise.resolve();
  assert.equal(finished, false);
  release();
  await ready;
  assert.equal(finished, true);
});
test('não ignora erro de índice ou duplicidade', async () => {
  const error = Object.assign(new Error('duplicate'), {code:11000});
  await assert.rejects(ensureIdentityIndexes({createIndexes: async () => { throw error; }}), {code:11000});
});
