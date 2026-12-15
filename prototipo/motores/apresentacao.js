/* Índice de apresentação. Mantém referências aos passos originais para a simulação. */
function createPresentation(model) {
  'use strict';
  const pages = model.contract.pages;
  const routes = new Map();
  const journeys = [];
  const active = id => Object.hasOwn(pages, id) && !model.meta[id]?.status?.startsWith('Legado');

  for (const source of model.journeys) {
    if (!source.official || source.transversal) continue;
    const journey = {id:source.id, title:source.title, group:source.group, catalog:source.catalog, actors:source.lab.actors, routes:[], screens:new Map()};
    for (const path of source.paths) {
      const key = source.id + '/' + path.id;
      const route = {key, path, journey, steps:[]};
      const seen = new Set();
      for (const [sourceIndex, step] of path.steps.entries()) {
        const id = step.pageRef;
        if (!active(id) || seen.has(id)) continue;
        seen.add(id);
        const position = {route, index:route.steps.length, sourceIndex, step};
        route.steps.push(position);
        if (!journey.screens.has(id)) journey.screens.set(id, position);
      }
      if (!route.steps.length) continue;
      routes.set(key, route);
      journey.routes.push(route);
    }
    if (journey.routes.length) journeys.push(journey);
  }

  // Inclui passos repetidos para identificar variantes exclusivas de cada perfil.
  const occurrences = new Map();
  for (const route of routes.values()) {
    for (const step of route.path.steps) {
      if (!active(step.pageRef)) continue;
      const list = occurrences.get(step.pageRef) || [];
      list.push({route, step});
      occurrences.set(step.pageRef, list);
    }
  }
  function byProfile(journey, id) {
    const choices = new Map();
    for (const route of journey.routes) {
      const role = route.path.profileContext;
      const position = route.steps.find(p=>p.step.pageRef===id);
      if (position && (!choices.has(role) || route===cursor.route)) choices.set(role,position);
    }
    return choices;
  }
  function positionFor(journey, id) {
    const sameJourney = cursor.route.journey===journey;
    return (sameJourney && byProfile(journey,id).get(cursor.route.path.profileContext)) || journey.screens.get(id);
  }

  const stateCache = new WeakMap();
  function statesFor(position) {
    if (stateCache.has(position)) return stateCache.get(position);
    const {route,step} = position;
    const role = route.path.profileContext;
    const profile = {Cliente:'client',Advogado:'lawyer'}[role];
    const states = pages[step.pageRef].states;
    const uses = occurrences.get(step.pageRef);
    const own = new Set(uses.filter(u=>u.route.path.profileContext===role).map(u=>u.step.stateRef));
    const other = new Set(uses.filter(u=>u.route.path.profileContext!==role).map(u=>u.step.stateRef));
    // Documentos compartilhados podem ter IDs distintos sem context.profile.
    const separate = ![...own].some(id=>other.has(id));
    const refs = new Set(uses.filter(u=>u.route.journey===route.journey).map(u=>u.step.stateRef));
    const fixed = new Map([['context.profile',profile]]);
    for (const key of ['context.oab','context.officeLink']) {
      const values = new Set(states.filter(s=>refs.has(s.id)).flatMap(s=>
        (s.conditions||[]).filter(c=>c.ref===key).flatMap(c=>c.in)));
      if (values.size===1) fixed.set(key,[...values][0]);
    }
    const result = states.filter(s=>{
      if (separate && other.has(s.id)) return false;
      return (s.conditions||[]).every(c=>!fixed.has(c.ref) || c.in.includes(fixed.get(c.ref)));
    });
    stateCache.set(position,result);
    return result;
  }

  // A ordem da fonte define a abertura. Roteiros alternativos não são concatenados.
  const first = journey => journey?.routes[0].steps[0];
  let cursor = first(journeys[0]);
  if (!cursor) throw Error('Nenhum roteiro oficial disponível.');
  function neighbor(delta) {
    const {route, index} = cursor;
    return route.steps[index + delta] ||
      (delta > 0 ? first(journeys[journeys.indexOf(route.journey) + 1]) : undefined);
  }
  function locate(id, state) {
    const {route} = cursor;
    const matches = p => p.step.pageRef === id;
    const exact = p => matches(p) && p.step.stateRef === state;
    if (matches(cursor)) return cursor;
    const local = route.journey.routes;
    // Uma tela compartilhada nunca muda a jornada de uma apresentação em andamento.
    return route.steps.find(exact) || local.flatMap(r => r.steps).find(exact) ||
      route.steps.find(matches) || route.journey.screens.get(id) ||
      journeys.map(j => j.screens.get(id)).find(Boolean);
  }
  return {
    journeys, routes, first, neighbor, locate, statesFor, positionFor, byProfile,
    get cursor() { return cursor; },
    select(position) { cursor = position; }
  };
}

// Os exemplos pertencem ao visualizador. Não escrevem no contrato ou na sessão.
function createScenario(lab, route) {
  const config = lab.presentation;
  const role = route.path.profileContext;
  const id = route.journey.actors[role];
  const person = config.people[id];
  if (!person) throw Error('Exemplo ausente em '+route.key+' · '+role);
  const values = {...config.defaults,...person};
  const {name,surname,gender,city,uf,password,birthday} = values;
  const username = (id+'.'+surname).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const email = username+'@example.test';
  Object.assign(values, {
    username, email, recoveryEmail:email, fullName:name+' '+surname,
    initials:name[0]+surname[0], professionalName:(gender==='feminino'?'Dra. ':'Dr. ')+name+' '+surname,
    genderLabel:gender[0].toUpperCase()+gender.slice(1), birthdayLabel:birthday.split('-').reverse().join('/'),
    locationCity:city, locationUf:uf, detectedCity:city+' — '+uf, countryLabel:'Brasil',
    clientSelected:role==='Cliente', lawyerSelected:role==='Advogado', accountLabel:role,
    passwordConfirmation:password, newPassword:password, newPasswordConfirmation:password
  });
  function fill(pageRef, data) {
    const bindings = lab.pages[pageRef]?.bindings || {};
    for (const [field,key] of Object.entries(bindings)) {
      if (Object.hasOwn(data,field) && Object.hasOwn(values,key)) data[field]=values[key];
    }
  }
  function preview(page) {
    const templates=config.captions[page.identity.id];
    if (!templates) return page;
    // Algumas telas históricas guardam o conteúdo em nós de texto literais.
    function projectNode(node) {
      const template=templates[node.id];
      if (typeof template==='string') {
        const text=template.replace(/\{(\w+)\}/g,(_,key)=>values[key] ?? '');
        return {...node,text};
      }
      return node.children ? {...node,children:node.children.map(projectNode)} : node;
    }
    const structure=page.structure.map(item=>({...item,elements:projectNode(item.elements)}));
    return {...page,structure};
  }
  return {name,fill,preview};
}
