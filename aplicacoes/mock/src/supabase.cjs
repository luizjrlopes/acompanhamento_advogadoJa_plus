const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

// Uma única instância do Mock serializa as operações e guarda seu JSON no Supabase.
async function createRemoteDomain(createDomain, password, env = process.env) {
  const url = new URL(env.SUPABASE_URL || '');
  if (url.protocol !== 'https:' || url.origin !== env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) throw new Error('Supabase não configurado');
  const endpoint = url.origin + '/rest/v1/mock_estado';
  const headers = { apikey: env.SUPABASE_SECRET_KEY, 'content-type': 'application/json' };
  async function call(method, suffix, body) {
    const response = await fetch(endpoint + suffix, { method, headers: { ...headers, ...(method === 'POST' ? { Prefer: 'resolution=merge-duplicates,return=minimal' } : {}) }, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('Persistência do Mock indisponível');
    return response.status === 204 || method === 'POST' ? null : response.json();
  }
  const rows = await call('GET', '?id=eq.mock&select=dados');
  if (!Array.isArray(rows) || rows.length > 1) throw new Error('Estado remoto inválido');
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'advogadoja-mock-')), 'base.json');
  if (rows.length) fs.writeFileSync(file, JSON.stringify(rows[0].dados), { mode: 0o600 });
  let domain = createDomain(file, password);
  async function save(content) { await call('POST', '?on_conflict=id', [{ id: 'mock', dados: JSON.parse(content) }]); }
  if (!rows.length) await save(fs.readFileSync(file, 'utf8'));
  let queue = Promise.resolve();
  let unavailable = false;
  function run(method, ...args) {
    const operation = queue.then(async () => {
      if (unavailable) throw new Error('Persistência indisponível; reinicie o Mock');
      const before = fs.readFileSync(file, 'utf8');
      let result;
      try {
        result = domain[method](...args);
        const after = fs.readFileSync(file, 'utf8');
        if (before !== after) {
          try { await save(after); } catch (error) { unavailable = true; throw error; }
        }
        return result;
      } catch (error) {
        if (fs.readFileSync(file, 'utf8') !== before) {
          fs.writeFileSync(file, before, { mode: 0o600 });
          domain = createDomain(file, password);
        }
        throw error;
      }
    });
    queue = operation.catch(() => {});
    return operation;
  }
  return { dispatch: (...args) => run('dispatch', ...args), pending: (...args) => run('pending', ...args), resolve: (...args) => run('resolve', ...args), adminSnapshot: (...args) => run('adminSnapshot', ...args), migrateLegacy: (...args) => run('migrateLegacy', ...args), adminCreateUser: (...args) => run('adminCreateUser', ...args), adminSetAvailability: (...args) => run('adminSetAvailability', ...args), adminReadNotification: (...args) => run('adminReadNotification', ...args), adminActAs: (...args) => run('adminActAs', ...args) };
}
module.exports = { createRemoteDomain };
