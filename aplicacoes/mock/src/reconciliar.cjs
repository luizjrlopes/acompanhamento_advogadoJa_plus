'use strict';
const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]+$/.test(id)&&!['__proto__','prototype','constructor'].includes(id);
const { isDeepStrictEqual } = require('node:util');

// Conciliação em memória: não grava arquivos nem acessa o banco.
function reconcileUsers(remote, legacy, makeUser) {
  if (!Array.isArray(remote.users) || !Array.isArray(legacy.users)) throw Error('Bases sem usuários válidos');
  const result = structuredClone(remote);
  const emailOf = u => typeof u.email === 'string' ? u.email.trim().toLowerCase() : '';
  const byEmail = new Map(), byId = new Map(), localIds = new Set(), localEmails = new Set();
  for (const user of result.users) {
    const email = emailOf(user);
    if (!/^[^\s@]+@[^\s@]+\.test$/i.test(email) || !validId(user.id) || byEmail.has(email) || byId.has(user.id)) throw Error('Usuário remoto inválido ou duplicado');
    byEmail.set(email, user); byId.set(user.id, user);
  }
  const mapping = {};
  for (const original of legacy.users) {
    const email = emailOf(original);
    if (!/^[^\s@]+@[^\s@]+\.test$/i.test(email) || !validId(original.id) || localEmails.has(email) || localIds.has(original.id) || !Array.isArray(original.roles) || !original.roles.length || original.roles.some(role => !['Cliente','Advogado','Estudante'].includes(role))) throw Error('Usuário local inválido ou duplicado');
    localEmails.add(email); localIds.add(original.id);
    let user = byEmail.get(email);
    if (!user) {
      user = makeUser(original.name, email, original.roles[0]);
      if (!user || !validId(user.id) || byId.has(user.id)) throw Error('ID novo inválido ou duplicado');
      user.roles = [...new Set(original.roles)];
      if (typeof original.confirmed === 'boolean') user.confirmed = original.confirmed;
      if (typeof original.lat === 'number') user.lat = original.lat;
      if (typeof original.lon === 'number') user.lon = original.lon;
      if (typeof original.online === 'boolean' && user.availability) user.availability.online = original.online;
      if (typeof original.area === 'string' && original.area) user.areas = [original.area];
      if (original.oab === 'validada') { user.oabValidated = true; user.oab = 'SE FICT-' + original.id; }
      if (original.academic === 'validada') user.academicValidated = true;
      result.users.push(user); byEmail.set(email, user); byId.set(user.id, user);
    }
    const source = user.migrationSource;
    if (source && (source.localId !== original.id || !isDeepStrictEqual(source.localSnapshot, original))) throw Error('Vínculo ou estado local conflitante');
    user.migrationSource = { localId: original.id, localSnapshot: structuredClone(original), syntheticFields: user.oab === 'SE FICT-' + original.id ? ['oab'] : [] };
    mapping[original.id] = user.id;
  }
  return { state: result, mapping };
}

// Prepara relacionamentos sem tocar nos backups nem gravar no Supabase.
function reconcileEntities(state, legacy, mapping, makeId) {
  const result = structuredClone(state);
  for (const key of ['offices', 'operations']) if (!Array.isArray(result[key])) throw Error('Lista remota inválida: '+key);
  const bySource = (items, id) => items.find(x => x.migrationSource?.localId === id);
  const unusedId = (items, requested) => {
    if (!items.some(x => x.id === requested)) return requested;
    const id = makeId();
    if (!id || items.some(x => x.id === id)) throw Error('Conflito de identificador');
    return id;
  };
  for (const old of legacy.offices || []) {
    if(!validId(old.id))throw Error('ID de escritório inválido');
    if (!Object.hasOwn(mapping,old.owner) || !Array.isArray(old.members) || old.members.some(id => !Object.hasOwn(mapping,id))) throw Error('Referência de escritório inválida');
    const previous = bySource(result.offices, old.id);
    if (previous) { if (!isDeepStrictEqual(previous.migrationSource.localSnapshot, old)) throw Error('Escritório local divergente'); continue; }
    const members = old.members.map(id => ({id:mapping[id],name:result.users.find(u=>u.id===mapping[id])?.name,role:id===old.owner?'Proprietário':'Membro'}));
    if (!members.some(m=>m.id===mapping[old.owner])) throw Error('Proprietário ausente dos membros');
    result.offices.push({id:unusedId(result.offices,old.id),name:old.name,credits:old.credits,members,migrationSource:{localId:old.id,localSnapshot:structuredClone(old)}});
  }
  for (const old of legacy.ops || []) {
    if(!validId(old.id))throw Error('ID de operação inválido');
    if (!Object.hasOwn(mapping,old.user)) throw Error('Referência de operação inválida');
    const previous = bySource(result.operations, old.id);
    if (previous) { if (!isDeepStrictEqual(previous.migrationSource.localSnapshot, old)) throw Error('Operação local divergente'); continue; }
    if (!['oab','academic'].includes(old.service) || old.status!=='pendente') throw Error('Operação exige conciliação específica');
    const date=Date.parse(old.at);if (!Number.isFinite(date)) throw Error('Data de operação inválida');
    const data=structuredClone(old.data||{});
    const synthetic=[];
    if(old.service==='oab'){
      if(!data.number){data.number='000000';synthetic.push('number');}
      if(!data.uf){data.uf='SE';synthetic.push('uf');}
      if(!Array.isArray(data.areas)||!data.areas.length){data.areas=['Cível'];synthetic.push('areas');}
    }
    result.operations.push({id:unusedId(result.operations,old.id),user:mapping[old.user],type:old.service,data,status:'pendente',createdAt:date,migrationSource:{localId:old.id,localSnapshot:structuredClone(old),syntheticFields:synthetic}});
  }
  return result;
}
function reconcileLegacy(remote, legacy, makeUser, makeId) {
  for (const key of ['requests','notifications','mail','progress','history']) {
    if (!Array.isArray(legacy[key])) throw Error('Tabela local ausente: '+key);
    if (legacy[key].length) throw Error('Tabela requer conciliação específica: '+key);
  }
  if (!Array.isArray(legacy.courses) || !legacy.modes || !legacy.clock) throw Error('Configuração local incompleta');
  const merged = reconcileUsers(remote, legacy, makeUser);
  const result = reconcileEntities(merged.state, legacy, merged.mapping, makeId);
  if (!Array.isArray(result.subscriptions)) throw Error('Assinaturas remotas inválidas');
  const plans={'Advogado Essencial':'advogado-essencial','Advogado Plus':'advogado-plus','Ouro/Sociedade':'sociedade','Sociedade Plus':'sociedade-plus','Estudante':'estudante'};
  for (const original of legacy.users) {
    const id=merged.mapping[original.id], user=result.users.find(u=>u.id===id);
    if (!original.plan || !original.until) continue;
    if (!plans[original.plan] || !Number.isFinite(Date.parse(original.until))) throw Error('Plano local inválido');
    if (result.subscriptions.some(sub=>sub.migrationSource?.localId===original.id)) continue;
    if (remote.users.some(u=>u.id===id)) continue;
    const subscriptionId=makeId();
    if (!subscriptionId || result.subscriptions.some(sub=>sub.id===subscriptionId)) throw Error('ID de assinatura conflitante');
    result.subscriptions.push({id:subscriptionId,user:id,plan:plans[original.plan],status:'ativo',until:original.until,migrationSource:{localId:original.id,plan:original.plan}});
  }
  if (!Array.isArray(result.courses)) throw Error('Cursos remotos inválidos');
  for (const course of legacy.courses) {
    if(!validId(course.id))throw Error('ID de curso inválido');
    let match = result.courses.find(c => c.migrationSource?.localId === course.id);
    if (match) {
      if (!isDeepStrictEqual(match.migrationSource.localSnapshot, course)) throw Error('Curso local divergente');
      continue;
    }
    const candidates = result.courses.filter(c => c.name === course.name);
    if (candidates.length > 1 || (candidates[0] && candidates[0].migrationSource)) throw Error('Curso remoto ambíguo');
    match = candidates[0];
    if (!match) {
      if (result.courses.some(c => c.id === course.id)) throw Error('ID de curso conflitante');
      match = {id:course.id,name:course.name,description:'Curso fictício de homologação',modules:[]};
      result.courses.push(match);
    }
    match.migrationSource = {localId:course.id,localSnapshot:structuredClone(course)};
  }
  const settings = {clock:legacy.clock,seq:legacy.seq,modes:structuredClone(legacy.modes)};
  if (result.migrationSettings && !isDeepStrictEqual(result.migrationSettings,settings)) throw Error('Configuração local divergente');
  result.migrationSettings = settings;
  return {state:result,mapping:merged.mapping};
}
module.exports = { reconcileUsers, reconcileEntities, reconcileLegacy };
