// Os índices únicos impedem cadastros concorrentes duplicados.
// Falhas (incluindo duplicatas existentes) impedem o início da API.
async function ensureIdentityIndexes(User) {
  await User.createIndexes();
}
module.exports = { ensureIdentityIndexes };
