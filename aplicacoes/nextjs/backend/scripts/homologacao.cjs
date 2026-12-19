require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { User, UserConsent, LegalDocument } = require('../src/model/usuarios');
const { Subscription, Operation, Office, Request, Course } = require('../src/model/comercial');
const { accounts, build } = require('./homologacao-fixtures.cjs');

const command = process.argv[2];
const flags = process.argv.slice(3);
const dryRun = flags.includes('--dry-run');
const option = name => flags.find(value => value.startsWith(`--${name}=`))?.slice(name.length + 3);
const models = { users: User, consents: UserConsent, subscriptions: Subscription, operations: Operation, offices: Office, requests: Request, courses: Course };
const validCommands = ['seed', 'verify', 'status', 'reset-journey', 'reset-all'];
const writeCommands = ['seed', 'reset-journey', 'reset-all'];

function guard() {
  if (!validCommands.includes(command)) throw Error('Comando de homologação inválido');
  if (process.env.NODE_ENV === 'production' || process.env.APP_ENV !== 'homologation') throw Error('Execução permitida somente com APP_ENV=homologation e fora de produção');
  const uri = process.env.MONGODB_URI;
  const name = process.env.SEED_TARGET_DB_NAME;
  if (!uri || name !== 'advogadoja') throw Error('Configure a URI já usada pelo Backend e SEED_TARGET_DB_NAME=advogadoja');
  let parsed;
  try { parsed = new URL(uri); } catch { throw Error('MONGODB_URI inválida'); }
  const uriDatabase = decodeURIComponent(parsed.pathname.slice(1));
  if (!['mongodb:', 'mongodb+srv:'].includes(parsed.protocol) || (uriDatabase && uriDatabase !== name))
    throw Error('O banco da URI difere do banco Atlas atual');
  if (command.startsWith('reset-') && !dryRun && option('confirm') !== name) throw Error(`Confirme a restauração com --confirm=${name}`);
  if (command === 'reset-journey' && !['J01','J02','J03','J04','J05','J06','J07','J08','J09','J10','J11','H01'].includes(option('jornada')))
    throw Error('Informe --jornada=J03 (ou outro ID oficial)');
  if (writeCommands.includes(command) && !dryRun && (!process.env.HOMOLOGATION_TEST_PASSWORD || process.env.HOMOLOGATION_TEST_PASSWORD.length < 8))
    throw Error('Configure HOMOLOGATION_TEST_PASSWORD fora do repositório');
  return { uri, name };
}

function rowsFor(fixtures, journey) {
  return Object.entries(fixtures).flatMap(([kind, rows]) => rows.filter(row => !journey || row.journeys.includes(journey))
    .map(row => ({ kind, model: models[kind], slug: row.slug, doc: { ...row.doc, homologationSeed: `v1:${kind}:${row.slug}` } })));
}

async function existing(row) {
  const query = row.model.findById(row.doc._id);
  if (row.kind === 'users') query.select('+homologationSeed');
  return query.lean();
}

function assertOwned(row, current) {
  if (!current) return;
  if (current.homologationSeed !== row.doc.homologationSeed) throw Error(`ID reservado ocupado por dado alheio: ${row.kind}/${row.slug}`);
  if (row.kind === 'users' && current.email !== row.doc.email) throw Error(`Identidade alterada: ${row.slug}`);
}

async function preflight(rows) {
  const state = new Map();
  for (const row of rows) {
    const current = await existing(row);
    assertOwned(row, current);
    if (row.kind === 'users' && !current) {
      const other = await User.findOne({ $or: [{ email: row.doc.email }, { cpf: row.doc.cpf }] }).select('email').lean();
      if (other) throw Error(`E-mail ou identificador fictício já ocupado: ${row.slug}`);
    }
    state.set(row.doc._id, current);
  }
  return state;
}

async function main() {
  const { uri, name } = guard();
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000, dbName: name });
  try {
    const collections = await mongoose.connection.db.listCollections({}, { nameOnly: true }).toArray();
    if (!collections.length) throw Error('O banco advogadoja ainda não existe ou não contém coleções; seed interrompido');
    const passwordHash = writeCommands.includes(command) && !dryRun ? await bcrypt.hash(process.env.HOMOLOGATION_TEST_PASSWORD, 12) : undefined;
    const all = rowsFor(build(passwordHash));
    const selected = command === 'reset-journey' ? rowsFor(build(passwordHash), option('jornada')) : all;
    const state = await preflight(selected);
    if (command === 'status') {
      const groups = Object.fromEntries(Object.keys(models).map(kind => [kind, { expected: all.filter(row => row.kind === kind).length, found: all.filter(row => row.kind === kind && state.get(row.doc._id)).length }]));
      console.log(JSON.stringify({ version: 'v1', database: name, groups, accounts: accounts.map(({ slug, state, journeys }) => ({ slug, state, journeys })) }, null, 2));
      return;
    }
    if (command === 'verify') {
      const missing = all.filter(row => !state.get(row.doc._id)).map(row => `${row.kind}/${row.slug}`);
      const issues = [...missing];
      for (const role of ['Cliente', 'Advogado']) for (const kind of ['terms', 'privacy']) {
        if (!(await LegalDocument.exists({ profile: role, kind, version: 'v0.1' }))) issues.push(`documento legal ausente: ${role}/${kind}/v0.1`);
      }
      for (const row of all.filter(row => state.get(row.doc._id))) {
        if (row.kind === 'subscriptions' && state.get(row.doc._id).until <= new Date()) issues.push(`assinatura vencida: ${row.slug}`);
        if (row.kind === 'requests' && row.doc.status === 'pendente' && state.get(row.doc._id).deadline <= new Date()) issues.push(`solicitação expirada: ${row.slug}`);
        if (row.kind === 'consents' && !(await User.exists({ _id: row.doc.user }))) issues.push(`aceite órfão: ${row.slug}`);
        if (row.kind === 'requests' && !(await User.exists({ _id: row.doc.client })) || row.kind === 'requests' && !(await User.exists({ _id: row.doc.lawyer }))) issues.push(`solicitação órfã: ${row.slug}`);
        if (row.kind === 'operations' && !(await User.exists({ _id: row.doc.user }))) issues.push(`operação órfã: ${row.slug}`);
        if (row.kind === 'subscriptions' && !(await User.exists({ _id: row.doc.user }))) issues.push(`assinatura órfã: ${row.slug}`);
        if (row.kind === 'offices' && (await User.countDocuments({ _id: { $in: row.doc.members.map(member => member.user) } })) !== row.doc.members.length) issues.push(`escritório com membro ausente: ${row.slug}`);
      }
      console.log(JSON.stringify({ version: 'v1', database: name, checked: all.length, issues }, null, 2));
      if (issues.length) process.exitCode = 1;
      return;
    }
    const report = { version: 'v1', command, journey: option('jornada') || null, dryRun, database: name, inserted: [], updated: [], ignored: [] };
    for (const row of selected) {
      const current = state.get(row.doc._id);
      if (command === 'seed' && current) { report.ignored.push(`${row.kind}/${row.slug}`); continue; }
      if (current) {
        report.updated.push(`${row.kind}/${row.slug}`);
        if (!dryRun) await row.model.replaceOne({ _id: row.doc._id, homologationSeed: row.doc.homologationSeed }, row.doc, { runValidators: true });
      } else {
        report.inserted.push(`${row.kind}/${row.slug}`);
        if (!dryRun) await row.model.create(row.doc);
      }
    }
    console.log(JSON.stringify(report, null, 2));
  } finally { await mongoose.disconnect(); }
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
