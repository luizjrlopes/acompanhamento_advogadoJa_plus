const test = require('node:test');
const assert = require('node:assert/strict');
const { createDomain } = require('../src/domain.cjs');
const { createRemoteDomain } = require('../src/supabase.cjs');

test('estado remoto persiste e falha de gravação bloqueia operações', async () => {
  const original = global.fetch;
  let snapshot, failWrite = false;
  global.fetch = async (_url, options) => {
    assert.equal(options.headers.apikey, 'segredo-ficticio');
    if (options.method === 'GET') return { ok: true, status: 200, json: async () => snapshot ? [{ dados: structuredClone(snapshot) }] : [] };
    if (failWrite) return { ok: false, status: 503 };
    snapshot = structuredClone(JSON.parse(options.body)[0].dados);
    return { ok: true, status: 204 };
  };
  try {
    const env = { SUPABASE_URL: 'https://ficticio.example.test', SUPABASE_SECRET_KEY: 'segredo-ficticio' };
    const domain = await createRemoteDomain(createDomain, 'Testing123', env);
    const session = (await domain.dispatch('POST', '/v1/login', { email: 'maria@example.test', password: 'Testing123' })).cookie;
    await domain.dispatch('PATCH', '/v1/preferences', { time: '18h' }, session);
    const resumed = await createRemoteDomain(createDomain, 'Testing123', env);
    const session2 = (await resumed.dispatch('POST', '/v1/login', { email: 'maria@example.test', password: 'Testing123' })).cookie;
    assert.equal((await resumed.dispatch('GET', '/v1/preferences', {}, session2)).data.time, '18h');
    failWrite = true;
    await assert.rejects(resumed.dispatch('PATCH', '/v1/preferences', { time: '19h' }, session2));
    await assert.rejects(resumed.dispatch('GET', '/v1/preferences', {}, session2), /reinicie/);
  } finally { global.fetch = original; }
});
