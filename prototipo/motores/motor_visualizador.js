/* Motor do visualizador — não define estilos ou árvores de telas. */
(async()=>{'use strict';
const $=id=>document.getElementById(id), el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;return x},clone=x=>JSON.parse(JSON.stringify(x));
const readJSON=async path=>{const r=await fetch(new URL("../data/"+path,document.baseURI),{cache:"no-store"});if(!r.ok)throw Error(path+' · HTTP '+r.status);return r.json()};
const bytesTo64=bytes=>{let out='';for(let i=0;i<bytes.length;i+=8192)out+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(out)};
async function readEmbeddedModel(element){
    if(typeof DecompressionStream!=='function'){
        throw Error('Este navegador não consegue abrir o pacote compactado. Use um navegador atualizado.');
    }
    const binary=atob(element.textContent.trim());
    const bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const model=await new Response(stream).json();
    element.remove();
    return model;
}
async function loadModel(){const compressed=$('lab-data-gzip');if(compressed)return readEmbeddedModel(compressed);const embedded=$('lab-data');if(embedded)return JSON.parse(embedded.textContent);const [base,cat,manifest,journeys,meta,blocks,decisions,registry,lab,provenance]=await Promise.all(['dados/contrato.json','dados/catalogo_telas.json','assets/manifesto.json','dados/jornadas.json','dados/metadados.json','dados/blocos.json','dados/decisoes_estudo.json','dados/decisoes.json','dados/interacoes.json','dados/origem.json'].map(readJSON));const loadMap=async o=>Object.fromEntries(await Promise.all(Object.entries(o).map(async([id,path])=>[id,await readJSON(path)])));const [layouts,components,pages,assets]=await Promise.all([loadMap(cat.layouts),loadMap(cat.components),loadMap(Object.fromEntries(cat.pages.map(p=>[p.id,p.arquivo]))),Promise.all(manifest.map(async a=>{const r=await fetch(a.arquivo);if(!r.ok)throw Error('Asset '+a.arquivo);return 'data:'+a.mime+';base64,'+bytesTo64(new Uint8Array(await r.arrayBuffer()))}))]);return {contract:{...base,layouts,components,pages},groups:cat.groups,journeys,meta,blocks,decisions,registry,lab,provenance,assets}}
let M;try{M=await loadModel()}catch(e){$('loading').textContent='Não foi possível carregar os arquivos. Abra index.html pelo Live Server ou gere o HTML offline com python exportar.py. '+e.message;return;}
const C=M.contract;
const pages=C.pages,meta=M.meta;
const presentation=createPresentation(M);
const paths=Array.from(presentation.routes.values(),r=>r.path);
const readyPages=new WeakSet();

function resolveAssets(value){
    if(typeof value==='string'&&/^@AJ_ASSET:\d+$/.test(value)){
        return M.assets[Number(value.slice(10))];
    }
    if(value&&typeof value==='object'){
        for(const key of Object.keys(value)){
            const resolved=resolveAssets(value[key]);
            if(resolved!==value[key])value[key]=resolved;
        }
    }
    return value;
}

function prepareAssets(page){
    if(readyPages.has(page))return;
    resolveAssets(page);
    readyPages.add(page);
}

resolveAssets(C.layouts);
resolveAssets(C.components);
const css=$('app-css')?'data:text/css;base64,'+$('app-css').textContent.trim():new URL('../shared/renderer/tela.css',document.baseURI).href;const title=id=>meta[id]?.title||pages[id]?.identity?.name||id;const group=id=>M.groups.find(g=>g[1].includes(id))?.[0]||'Compartilhadas';const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();const mapState=(id,state)=>state;const byRoute=Object.fromEntries(Object.entries(meta).filter(([k,m])=>m.route).map(([k,m])=>[m.route,k]));const targetId=t=>pages[t]?t:byRoute[t];const getStep=(p,i)=>p?.steps[i];
const catalogIds=[...new Set(presentation.journeys.flatMap(j=>[...j.screens.keys()]))];
const activeIds=new Set(catalogIds);
const activePage=id=>activeIds.has(id);
let current=catalogIds[0],state=0,path=null,stepIndex=-1,mode='navigate',data={},local={},context={},seen=[],generation=0,activeDoc=null,focusBefore=null;const frame=$('appFrame');
const devSelectionKey=['localhost','127.0.0.1','[::1]'].includes(location.hostname)
    ? 'aj:dev-presentation:v2:'+location.pathname
    : null;

function rememberDevSelection(){
    if(!devSelectionKey)return;
    try{
        sessionStorage.setItem(devSelectionKey,JSON.stringify({
            key:presentation.cursor.route.key,index:presentation.cursor.index,
            pageRef:presentation.cursor.step.pageRef,stateRef:presentation.cursor.step.stateRef
        }));
    }catch{}
}

function readDevSelection(){
    if(!devSelectionKey)return null;
    try{
        const saved=JSON.parse(sessionStorage.getItem(devSelectionKey));
        const position=presentation.routes.get(saved?.key)?.steps[saved?.index];
        if(position && position.step.pageRef===saved.pageRef && position.step.stateRef===saved.stateRef)return position;
    }catch{
        return null;
    }
}

// Session is the sole authority for shared account conditions; no browser persistence.
const sessionDefaults=M.lab.session.initial, notificationSeed=M.lab.session.notifications;
let session={...clone(sessionDefaults),notifications:clone(notificationSeed),activeArea:'client'},entityRef=null,history=[];
const requirements=s=>(s?.conditions||[]).filter(r=>r.ref?.startsWith('context.')&&Array.isArray(r.in));
const profileOf=p=>['client','lawyer'].includes(p.classification?.profileRef)?p.classification.profileRef:null;
function readShared(key){if(key==='hasUnread')return session.notifications.some(n=>n.unread);if(key==='hasNotifications')return session.notifications.length>0;return key.split('.').reduce((o,k)=>o?.[k],session)}
function setShared(key,value){if(key==='hasUnread'){if(value&&!session.notifications.some(n=>n.unread)){if(!session.notifications.length)session.notifications=clone(notificationSeed);else session.notifications[0].unread=true;}if(!value)session.notifications.forEach(n=>n.unread=false);return}if(key==='hasNotifications'){if(value&&!session.notifications.length)session.notifications=clone(notificationSeed);if(!value)session.notifications=[];return}const parts=key.split('.'),last=parts.pop();let target=session;for(const part of parts)target=target[part]??={};target[last]=value;}
function normalizeSession(){if(session.oab!=='valid')session.online=false;}
function enable(profile){if(!['client','lawyer'].includes(profile))return;session.profile=profile;if(!session.enabledProfiles.includes(profile))session.enabledProfiles.push(profile);if(!session.initialProfile)session.initialProfile=profile;}
function matches(s){return requirements(s).every(r=>r.in.includes(readShared(r.ref.slice(8))))}
function profileHint(p,s){return requirements(s).find(r=>r.ref==='context.profile')?.in[0]||profileOf(p)}
function prep(p,s,step){const hint=profileHint(p,s)||(['client','lawyer','cliente','advogado'].includes(step?.context?.profile)?({cliente:'client',advogado:'lawyer'}[step.context.profile]||step.context.profile):null);if(hint)enable(hint);for(const r of requirements(s)){const key=r.ref.slice(8);if(!r.in.includes(readShared(key)))setShared(key,r.in[0]);}normalizeSession();}
function selectCompatible(p,requested,prepare=false,step=null){const all=p.states,explicit=all.find(s=>s.id===requested);if(prepare){const hint=profileHint(p,explicit)||(['client','lawyer','cliente','advogado'].includes(step?.context?.profile)?({cliente:'client',advogado:'lawyer'}[step.context.profile]||step.context.profile):null);if(hint)enable(hint);else if(p.data.values?.menuContext&&!session.enabledProfiles.length)enable(session.profile);if(explicit){prep(p,explicit,step);return explicit;}let best=all.find(s=>matches(s)&&requirements(s).length)||all.find(matches)||all[0];prep(p,best,step);return best;}
// Application navigation never grants a profile, OAB, plan or office privilege.
const hint=profileHint(p,explicit);if(hint&&!session.enabledProfiles.includes(hint))return null;
const prior=session.profile;if(hint)session.profile=hint;
let best=explicit&&matches(explicit)?explicit:!explicit?(all.find(s=>matches(s)&&requirements(s).length)||all.find(matches)):null;
if(!best)session.profile=prior;return best||null;}
function project(p){const count=session.notifications.filter(n=>n.unread).length,items=session.notifications,unreadFilter=!!local.notificationUnreadOnly;const ns=p.classification?.namespace||[];session.activeArea=ns[0]==='education'?'student':ns[1]==='office'?'office':session.profile;const prof=session.profile;const menuDefaults=p.data.values?.menuContext||{};return {...menuDefaults,profile:prof,profileLabel:session.activeArea==='student'?'Estudante':prof==='lawyer'?'Advogado':'Cliente',clientEnabled:session.enabledProfiles.includes('client'),lawyerEnabled:session.enabledProfiles.includes('lawyer'),oab:session.oab,oabPending:session.oab!=='valid',online:session.online,availabilityLabel:session.online?'Online':'Offline',availabilityDescription:session.online?'Recebendo novas solicitações':'Indisponível para novas solicitações',studentPlan:session.studentPlan,officeLink:session.officeLink,notificationCount:count?String(count):'',hasUnread:count>0,hasNotifications:items.length>0,notificationStatus:Object.fromEntries(items.map(n=>[n.id,n.unread?'Não lida':'Lida'])),notificationUnread:Object.fromEntries(items.map(n=>[n.id,n.unread])),notificationVisible:Object.fromEntries(items.map(n=>[n.id,!unreadFilter||n.unread])),notificationFilterAll:!unreadFilter,notificationFilterUnread:unreadFilter,notificationFilterEmpty:unreadFilter&&!count,entities:session.entities,accountName:'Conta de demonstração',accountRole:prof==='lawyer'?'ADVOGADO':'MINHA CONTA',initials:'AJ',entityRef};}
const roleKeys={Cliente:'client',Advogado:'lawyer'};
function syncSessionControls() {
  const position=presentation.locate(current,state) || presentation.cursor;
  const {journey,path}=position.route;
  const role=path.profileContext;
  const lawyer=roleKeys[role]==='lawyer';
  const states=presentation.statesFor(position);
  const conditions=states.flatMap(requirements);
  const uses=key=>conditions.some(c=>c.ref==='context.'+key);
  const values=key=>new Set(conditions.filter(c=>c.ref==='context.'+key).flatMap(c=>c.in));
  function control(id,visible,value) {
    const field=$(id);
    field.closest('.control').hidden=!visible;
    field.disabled=!visible;
    field.value=String(value);
  }
  setOptions($('stateSelect'),states.map(s=>({value:s.id,label:s.name||'Estado '+s.id})),state);
  control('stateSelect',states.length>1,state);
  const roles=presentation.byProfile(journey,current);
  control('profileSelect',roles.size>1,roleKeys[role]);
  control('oabSelect',lawyer && values('oab').size>1,session.oab);
  control('onlineSelect',lawyer && session.oab==='valid' && values('online').size>1,session.online);
  control('officeSelect',lawyer && values('officeLink').size>1,session.officeLink);
  control('studentSelect',values('studentPlan').size>1,session.studentPlan);
  control('notificationSelect',uses('hasUnread') || uses('hasNotifications'),
    !session.notifications.length?'empty':session.notifications.some(n=>n.unread)?'unread':'read');
  for (const [id,key] of [['studentSelect','studentPlan'],['officeSelect','officeLink']]) {
    const allowed=values(key);
    for (const option of $(id).options) option.hidden=option.disabled=!allowed.has(option.value);
  }
  const hasOptions=document.querySelector('[data-tool="states"] .control:not([hidden])');
  $('stateHint').textContent=journey.id+' · '+role+' · '+(hasOptions
    ? 'Selecione as condições da tela atual.' : 'Esta tela possui um único estado nesta jornada.');
}
function switchScenarioProfile(value) {
  const position=presentation.locate(current,state) || presentation.cursor;
  const choices=presentation.byProfile(position.route.journey,current);
  for (const [role,choice] of choices) {
    if (roleKeys[role]===value) choosePosition(choice);
  }
}
function reconcile(){const p=pages[current],s=p.states.find(x=>x.id===state);if(!matches(s)){const next=p.states.find(x=>matches(x)&&requirements(x).length)||p.states.find(matches);if(next){state=next.id;loadFields(true);}else{const fallback=session.profile==='lawyer'?'lawyer_home':'client_home';openPage(fallback,undefined,false,false);return;}}update();render();}
function changeShared(key,value){setShared(key,value);normalizeSession();reconcile();}
function resetSession(){session={...clone(sessionDefaults),notifications:clone(notificationSeed),activeArea:'client'};entityRef=null;history=[];present(presentation.first(presentation.journeys[0]));}
// Sessão local de demonstração. Nenhum registro é enviado para uma API.
const consentFields = {n26:'terms',privacy_check:'privacy'};
const profileKey = () => session.profile==='lawyer' ? 'lawyer' : 'client';
const demoAccount = 'conta-demonstracao';
function acceptDocument(doc, checked) {
  const profile=profileKey(), version=M.lab.documentos_onboarding[profile][doc];
  const events=session.consents ??= {};
  const records=events[profile] ??= {};
  if (!checked) { delete records[doc]; return; }
  if (records[doc]?.version!==version) {
    records[doc]={account:demoAccount,profile,document:doc,version,acceptedAt:new Date().toISOString()};
  }
}
function accepted(doc){
  const profile=profileKey(), record=session.consents?.[profile]?.[doc];
  return record?.account===demoAccount && record.version===M.lab.documentos_onboarding[profile][doc];
}
function completeOnboarding(){
  if (!accepted('terms') || !accepted('privacy')) {
    $('previewStatus').textContent='Aceite os Termos e confirme a ciência da Política para concluir.';
    activeDoc.querySelector('[data-node-ref="'+(accepted('terms')?'privacy_check':'n26')+'"]')?.focus();
    return;
  }
  goApplication(profileKey()+'_onboarding_complete',0);
}
function backToConsent(){
  if(history.at(-1)?.id==='consents') history.pop();
  openPage('consents',0,false,false);
}
function submitSupport(){
  const fields=[...activeDoc.querySelectorAll('select,textarea,input[required]')];
  const missing=fields.find(field=>!field.value.trim());
  if(missing){
    missing.focus();
    $('previewStatus').textContent='Preencha o assunto e a mensagem.';
    return;
  }
  session.supportNumber=(session.supportNumber??1041)+1;
  session.protocol='SUP-'+session.supportNumber;
  goApplication('ticket_sent',profileKey()==='lawyer'?100:0);
}
function goApplication(id,st,extra={}){
 if(!pages[id]||!activePage(id))return false;
 if(id==='client_onboarding_complete'||id==='lawyer_onboarding_complete'){
   if(!accepted('terms')||!accepted('privacy'))return goApplication('consents',0);
 }
 if(current==='registration_legal_document'&&id==='consents'){backToConsent();return true}
 const dest=pages[id],previousProfile=session.profile;if(!selectCompatible(dest,st,false)){ $('previewStatus').textContent='Destino indisponível no contexto atual: '+title(id)+'. Use Estados e cenários para preparar outro cenário.';return false;}if(id!==current)history.push({id:current,state,profile:previousProfile});if(extra.entityRef)entityRef=extra.entityRef;else if(id!==current&&id!=='client_requests')entityRef=null;return openPage(id,st,false,false);}
function handleIntent(id,intent){if(!intent)return handleControl(id);const k=intent.kind;if(k==='contactChannel'||k==='contactPeriod'){const target=k==='contactChannel'?'contactChannels':'contactPeriods';if(local[target]&&Object.prototype.hasOwnProperty.call(local[target],intent.key)){local[target][intent.key]=!local[target][intent.key];render()}return;}if(k==='contactAlternate'){if(local.contactAlternate&&Object.prototype.hasOwnProperty.call(local.contactAlternate,intent.key)){local.contactAlternate[intent.key]=!!intent.value;if(!intent.value)data[intent.key==='whatsapp'?'whatsappNumber':'contactEmail']='';render()}return;}if(k==='availability'){if(session.oab==='valid'&&session.enabledProfiles.includes('lawyer'))changeShared('online',!session.online);return;}if(k==='navigate'){let st;if(intent.pageRef==='plans')st=id==='menu_to_lawyer_assinatura'?48:0;if(intent.pageRef==='lawyer_home'&&session.oab==='valid'&&!session.online)st=1;goApplication(intent.pageRef,st);return;}if(k==='notificationRead'){let n=session.notifications.find(x=>x.id===intent.itemRef);if(n)n.unread=false;reconcile();return;}if(k==='notificationFilter'){local.notificationUnreadOnly=!!intent.unread;render();return;}if(k==='notificationOpen'){const n=session.notifications.find(x=>x.id===intent.itemRef);if(!n)return;const dest=n.destinations?.[session.profile]||n.pageRef;if(dest)goApplication(dest,undefined,{entityRef:n.entityRef});return;}if(k==='logout'){if(pages.exit_confirm)goApplication('exit_confirm',session.profile==='lawyer'?100:0);else goApplication('login');return;}if(k==='emergency'){inspect(findNode(id));return;}handleControl(id);}
function handleControl(id){const x=findNode(id);if(x.disabled)return;if(mode==='inspect'){inspect(x);return;}const a=resolve(x);if(a.local&&!a.service){a.local();return;}if(a.branches.length===1&&a.branches[0].id&&!a.confirm&&(!a.service||a.branches[0].condition==='Navegação canônica')){follow(a.branches[0]);return;}inspect(x);}

const setOptions=(sel,items,value)=>{sel.replaceChildren(...items.map(x=>{let o=el('option',x.label);o.value=String(x.value);return o}));sel.value=String(value);if(sel.selectedIndex<0)sel.selectedIndex=0};
function showOverview(){openPanel('about')}
let showExamples=true;
let scenario, examplePage;
const fieldValues=new Map();

function loadFields(reset=false) {
  const page=pages[current];
  const selected=page.states.find(s=>s.id===state);
  const {route}=presentation.cursor;
  // Estados extras, mensagens de erro e telas fora da jornada conservam seus próprios dados.
  const position=route.steps.find(p=>p.step.pageRef===current) || route.journey.screens.get(current);
  const useExample=showExamples && position?.step.stateRef===state;
  if (reset) fieldValues.clear();
  if (!fieldValues.has(useExample)) {
    const values=clone(page.data.values || {});
    if (selected.previewValues) Object.assign(values,clone(selected.previewValues));
    if (useExample) scenario.fill(current,values);
    fieldValues.set(useExample,values);
  }
  data=fieldValues.get(useExample);
  if (current==='consents') {
    for (const [field,doc] of Object.entries(consentFields)) data[field]=accepted(doc);
  }
  if (current==='ticket_sent' && session.protocol) {
    data.protocol=session.protocol;
    data.receipt='Protocolo '+session.protocol+' · Resposta por e-mail';
  }
  examplePage=useExample ? scenario.preview(page) : page;
  $('dockDataMode').textContent=showExamples?'Apresentação':'Simulação';
  $('dataMode').value=showExamples?'presentation':'simulation';
  $('dataHint').textContent=showExamples
    ? 'Exemplo de '+scenario.name+' com dados fictícios. Anexos e aceites exigem ação manual.'
    : 'Dados originais da tela para preenchimento manual.';
}
$('dataMode').onchange=event=>{
  showExamples=event.target.value==='presentation';
  loadFields();
  closePanel();
  render();
};

function present(position, variant) {
  if (!position) return;
  const {route, sourceIndex, step} = position;
  presentation.select(position);
  scenario=createScenario(M.lab,route);
  path = route.path;
  stepIndex = sourceIndex;
  history = [];
  entityRef = null;
  openPage(step.pageRef, variant ?? step.stateRef, true, true);
}

function choosePosition(position, variant) {
  closePanel();
  present(position, variant);
}

function branch(parent, text, expanded = false) {
  const details = el('details');
  details.open = expanded;
  details.append(el('summary', text));
  parent.append(details);
  return details;
}

function mark(button) {
  button.classList.add('active');
  button.setAttribute('aria-current', 'step');
  for (let parent=button.parentElement; parent; parent=parent.parentElement) {
    if (parent.tagName==='DETAILS') parent.open=true;
  }
}

function numberAt(index) { return String(index + 1).padStart(2,'0'); }
function stateName(id, ref) { return pages[id].states.find(s=>s.id===ref)?.name || 'Estado '+ref; }
function journeyLabel(j) { return [j.id,j.group,j.title].join(' · '); }

function catalogLabel(j) {
  if (!j.catalog) return journeyLabel(j);
  const audience = j.group==='Público' ? 'pública' : j.group;
  return j.id+' · '+j.catalog.person+' · Jornada '+audience+' — '+j.catalog.purpose;
}

function drawTree() {
  const root = $('navTree'), query = norm($('search').value);
  const selected = presentation.locate(current,state);
  root.replaceChildren();
  for (const j of presentation.journeys) {
    const label = catalogLabel(j);
    const group = branch(root, label, !!query || j===selected?.route.journey);
    group.dataset.journey = j.id;
    const list = el('div',null,'children');
    group.append(list);
    let index = 0;
    for (const id of j.screens.keys()) {
      const pos = numberAt(index++);
      if (!norm([label,j.title,j.group,id,title(id),j.screens.get(id).step.title].join(' ')).includes(query)) continue;
      const isCurrent = selected?.route.journey===j && current===id;
      const position = isCurrent ? selected : presentation.positionFor(j,id);
      // O acesso direto por Telas respeita o cenário da sessão. O roteiro
      // e as setas sempre usam o estado indicado na fonte de apresentação.
      const states = presentation.statesFor(position);
      const preferred = states.find(s=>s.id===position.step.stateRef);
      const compatible = preferred && matches(preferred) ? preferred :
        states.find(s=>requirements(s).length && matches(s) &&
          requirements(preferred).every(c=>requirements(s).some(r=>r.ref===c.ref)));
      const ref = isCurrent ? state : (compatible || preferred || states[0]).id;
      const b = el('button');
      b.dataset.page = id;
      b.dataset.state = ref;
      b.append(el('span',pos+' · '+title(id)));
      if (isCurrent || states.length>1) b.append(el('small',stateName(id,ref)));
      b.onclick = () => choosePosition(position,ref);
      list.append(b);
      if (isCurrent) mark(b);
    }
    if (!list.childElementCount) group.remove();
  }
  if (!root.childElementCount) root.append(el('p','Nenhuma tela encontrada.','muted'));
}

function drawJourneyIndex() {
  const root = $('journeyIndex'), select = $('pathSelect');
  const selected = presentation.locate(current,state);
  const cursor = presentation.cursor;
  root.replaceChildren();
  select.replaceChildren();
  if (cursor!==selected || cursor.step.stateRef!==state) {
    const resume = el('button','Retomar '+cursor.route.journey.id+' · '+cursor.route.path.title+
      ' · '+(cursor.index+1)+'/'+cursor.route.steps.length,'journey-choice');
    resume.onclick = () => choosePosition(cursor);
    root.append(resume);
  }
  for (const j of presentation.journeys) {
    const label = journeyLabel(j);
    const group = branch(root,label,j===selected?.route.journey);
    group.dataset.journey = j.id;
    const options = el('optgroup');
    options.label = label;
    select.append(options);
    let alternatives;
    const multipleProfiles = new Set(j.routes.map(r=>r.path.profileContext)).size>1;
    for (const [index,route] of j.routes.entries()) {
      const {path,steps} = route;
      const name = (multipleProfiles ? path.profileContext+' · ' : '') + path.title;
      const heading = (index===0 ? 'Principal · ' : '') + name;
      options.append(new Option(heading,route.key));
      if (index===1) alternatives = branch(group,'Outros roteiros e alternativas · '+(j.routes.length-1));
      const details = branch(alternatives || group,heading+' · '+steps.length,
        selected?.route===route || (index===0 && selected?.route.journey!==j));
      details.dataset.route = route.key;
      for (const position of steps) {
        const {step} = position;
        const b = el('button',null,'journey-choice');
        b.dataset.step = position.index;
        b.dataset.ref = step.pageRef;
        b.dataset.state = step.stateRef;
        b.append(el('span',numberAt(position.index)+' · '+step.title),el('small',stateName(step.pageRef,step.stateRef)));
        b.onclick = () => choosePosition(position);
        details.append(b);
        if (selected===position && step.stateRef===state) mark(b);
      }
    }
    const extra = branch(group,'Estados complementares');
    extra.dataset.extra = j.id;
    for (const id of j.screens.keys()) {
      const position = selected?.route.journey===j && id===current ? selected : presentation.positionFor(j,id);
      const others = presentation.statesFor(position).filter(s=>s.id!==position.step.stateRef);
      if (!others.length) continue;
      const states = branch(extra,title(id)+' · '+others.length);
      for (const s of others) {
        const b = el('button',s.name,'journey-choice');
        b.dataset.ref=id;
        b.dataset.state=s.id;
        b.onclick=()=>choosePosition(position,s.id);
        states.append(b);
        if (selected===position && state===s.id) mark(b);
      }
    }
    if (extra.childElementCount===1) extra.remove();
  }
  select.value=(selected || cursor).route.key;
}

function syncPresentation() {
  const {cursor} = presentation;
  const {journey,steps,path:route} = cursor.route;
  const next = presentation.neighbor(1);
  const atEnd = cursor.index===steps.length-1;
  const here = cursor.step.pageRef===current;
  const status = [journey.id,(cursor.index+1)+'/'+steps.length];
  if (!here) status.unshift('Pausa');
  else if (state!==cursor.step.stateRef) status.push('Estado '+state);
  if (atEnd) status.push(next ? 'Seguir para '+next.route.journey.id : 'Fim');
  $('stepLabel').textContent=status.join(' · ');
  $('stepLabel').title=route.title+' · '+stateName(current,state);
  $('prevStep').disabled=!presentation.neighbor(-1);
  $('nextStep').disabled=!next;
  const action = atEnd ? (next ? 'Continuar para '+journeyLabel(next.route.journey) : 'Fim da apresentação') : 'Próxima tela';
  $('nextStep').title=action;
  $('nextStep').setAttribute('aria-label',action);
  // Os painéis fechados são reconstruídos ao abrir, sem trabalho por quadro.
  if (dialog.open && !document.querySelector('[data-tool="catalog"]').hidden) drawTree();
  if (dialog.open && !document.querySelector('[data-tool="journey"]').hidden) drawJourneyIndex();
}

function openPage(id,st,keep=false,prepare=true){if(!activePage(id))return false;const p=pages[id],step=keep?getStep(path,stepIndex):null;const chosen=selectCompatible(p,st,prepare,step?.pageRef===id?step:null);if(!chosen){$('previewStatus').textContent='Destino incompatível com o contexto vigente.';return false;}prepareAssets(p);current=id;state=chosen.id;if(!keep){let route=path&&path.steps.some(x=>x.pageRef===id)?path:paths.find(x=>x.steps.some(s=>s.pageRef===id));path=route||null;let at=route?.steps.findIndex(x=>x.pageRef===id&&mapState(id,x.stateRef??0)===state)??-1;if(at<0)at=route?.steps.findIndex(x=>x.pageRef===id)??-1;stepIndex=at;}loadFields(true);local=clone(p.data.local||{});local.menuOpen=prepare&&/menu aberto/i.test(chosen.name||'');context=project(p);$('screen').hidden=false;update();fitPreview(false);render();return true;}
function update(){rememberDevSelection();let p=pages[current],m=meta[current]||{},s=p.states.find(x=>x.id===state);$('crumb').textContent=group(current)+' / '+current;$('screenTitle').textContent=title(current);$('screenLead').textContent=m.rule||m.current||'Referência do contrato de estudo.';
syncSessionControls();syncPresentation();
$('sourcebar').textContent=`${current} · stateRef ${state} · ${['client_home','lawyer_home'].includes(current)?M.provenance.homeSource:M.provenance.otherSource}`;$('screenMeta').replaceChildren();for(const [k,v] of [['Rota',m.route||'Não registrada'],['Status',m.status||'Referência'],['Variáveis',m.vars||'Ver contrato'],['Destino geral',m.next||'Consultar roteiro']]){$('screenMeta').append(el('dt',k),el('dd',v))}$('sourceNotes').textContent=m.notes||'Sem notas específicas na fonte.';drawTransitions(m.transitions||[]);drawDecisions();}
function drawTransitions(ts){$('transitions').replaceChildren();if(!ts.length){$('transitions').append(el('p','Sem transições detalhadas no pageMeta. Os destinos guiados estão no roteiro; não constituem operações implementadas.','muted'));return}for(let t of ts){let d=el('div',null,'transition');d.append(el('strong',t.action),el('span',`${t.condition||'Sem condição adicional registrada'} → ${targetId(t.target)?title(targetId(t.target)):t.target||'Sem destino de tela'} · ${t.status||'sem status'}`,'muted'));$('transitions').append(d)}}
function related(){const refs=new Set(M.blocks.filter(b=>b.pageRefs.includes(current)).flatMap(b=>b.decisionRefs));const old=M.decisions.filter(d=>refs.has(d.id));const rule=(M.lab.inspecao_decisoes||[]).find(r=>r.telas?.includes(current)||(r.prefixo_tela&&current.startsWith(r.prefixo_tela))||r.padrao);const fresh=M.registry.filter(d=>rule&&((rule.categorias||[]).includes(d.category)||(rule.ids||[]).includes(d.id)||(rule.prefixos_id||[]).some(prefix=>d.id.startsWith(prefix))));return [...fresh.map(d=>({id:d.id,title:d.title,text:d.decision,status:d.status})),...old];}
function drawDecisions(){let out=$('decisionList');out.replaceChildren();for(let d of related()){let dt=el('details',null,'decision');dt.append(el('summary',d.id+' · '+d.title),el('p',d.status||'Consultar status na fonte','muted'),el('div',d.text||'', 'notes'));out.append(dt)}}
function render(){const p=examplePage || pages[current],s=p.states.find(x=>x.id===state),step=getStep(path,stepIndex),my=++generation;context=project(p);let cc={...(step?.pageRef===current?step.context:{}),...s.sourceContext,...context};$('actionList').replaceChildren();$('count').textContent='…';$('previewStatus').textContent='';try{ScreenRenderer.renderScreen(frame,C,p,state,{width:frame.clientWidth||Number($('viewportWidth').value)||390,stylesheetURL:css,interactive:true,data,local,context:cc,onRendered:fd=>{if(my!==generation)return;activeDoc=fd;bindFrame(fd);if(entityRef&&current==='client_requests'&&!local.menuOpen){const row=[...fd.querySelectorAll('[data-entity-ref]')].find(n=>n.dataset.entityRef===entityRef);if(row)row.scrollIntoView({block:'center'});}$('previewStatus').textContent=mode==='inspect'?'Modo inspeção: menu e seções funcionais; controles técnicos disponíveis.':'Modo navegação: controles e destinos simulados; sem chamadas reais.'},onSectionChange:fd=>{if(my===generation)refreshActions(fd)},onChange:payload=>{if(my===generation){data=payload.data;local=payload.local;render()}},onNavigate:(id,st)=>{if(my===generation)goApplication(id,st)},onIntent:(id,intent)=>{if(my===generation)handleIntent(id,intent)},onInspect:id=>{if(my===generation)handleControl(id)}})}catch(e){$('previewStatus').textContent='Falha de renderização: '+e.message}}
function findNode(id){return seen.find(x=>x.id===id)||{id,label:id,kind:'elemento',disabled:false}}
function describe(e){let id=e.dataset.nodeRef||e.id;const p=pages[current],f=p.data.fields?.find(x=>x.nodeRef===id&&(x.stateRef==null||x.stateRef===state));let label=(e.getAttribute('aria-label')||f?.label||e.labels?.[0]?.textContent||e.closest('label')?.textContent||e.innerText||e.textContent||e.placeholder?.trim()||e.getAttribute('name')||id).trim().replace(/\s+/g,' ');if(e.tagName==='SELECT'&&f?.label)label=f.label.split('\n')[0];if(!label)label=id||'Campo sem rótulo';if(label.length>120)label=label.slice(0,117)+'…';return {id,label,kind:e.matches('input,select,textarea')?'campo':e.matches('a')?'link':e.matches('button,[role=button]')?'botão':'elemento',disabled:!!e.disabled,field:f,tag:e.tagName,intent:e.dataset.intent?JSON.parse(e.dataset.intent):null};}
function refreshActions(fd){seen=[];const nodes=[...fd.querySelectorAll('button,a,input,select,textarea,[role=button]')];for(let e of nodes){if(e.hidden||!e.getClientRects().length)continue;let item=describe(e);seen.push(item);if(!item.disabled&&item.kind!=='campo')e.style.cursor='pointer';}const list=$('actionList');list.replaceChildren();for(let x of seen){let b=el('button',null,'action-row');b.type='button';b.append(el('span',x.label),el('small',x.disabled?'Desabilitado':x.kind));b.onclick=()=>inspect(x);list.append(b)}$('count').textContent=seen.length+' controles';if(current==='login'&&state===5){let b=el('button','Inspecionar resultado do envio','action-row');b.onclick=()=>inspect({id:'login_result',label:'Resultado do envio',kind:'evento',disabled:false});list.append(b);}if(!seen.length){let b=el('button',current==='splash'?'Inspecionar transição automática':'Inspecionar retorno / contexto','action-row');b.onclick=()=>inspect({id:'auto',label:current==='splash'?'Transição automática':'Retorno / contexto',kind:'evento'});list.append(b)}}function bindFrame(fd){refreshActions(fd);if(fd.documentElement.dataset.labBound)return;fd.documentElement.dataset.labBound='1';
 fd.addEventListener('change',ev=>{
   if(fd!==activeDoc||current!=='consents')return;
   const doc=consentFields[ev.target.dataset.nodeRef];
   if(doc)acceptDocument(doc,ev.target.checked);
 });
 fd.addEventListener('submit',ev=>ev.preventDefault());}
const S=M.lab.servicos_inspecao||{};
const B=(id,condition='',st,step)=>({id,condition,state:st,step});const is=(x,...labels)=>labels.some(l=>norm(x.label).includes(norm(l)));const stepTarget=(dir=1)=>{let i=stepIndex+dir,s=getStep(path,i);return s?B(s.pageRef,'Roteiro selecionado · '+(s.title||title(s.pageRef)),mapState(s.pageRef,s.stateRef??0),i):null};
function resolve(x){const p=pages[current],step=getStep(path,stepIndex),lab=step?.pageRef===current?step.lab||{}:{},m=meta[current]||{},a={kind:x.kind,description:'Comportamento específico ainda não documentado para este controle.',service:null,branches:[],rules:[],confirm:false};let add=(id,c,st,i)=>a.branches.push(B(id,c,st,i));let go=(id,desc,svc)=>{a.description=desc;a.service=svc||null;add(id,'Destino de simulação')};let prev=()=>{const h=history.at(-1);if(h){a.local=()=>{history.pop();openPage(h.id,undefined,false,false)};a.description='Retornar à tela anterior mantendo a sessão.';return}const b=stepTarget(-1);if(b)a.branches.push(b);a.description='Retornar à etapa anterior do roteiro (sem gravação remota).'};let advance=()=>{const b=stepTarget();if(b)a.branches.push(b);a.description='Avançar conforme roteiro do estudo; as validações específicas não são executadas pelo laboratório.'};
if(x.disabled){a.description='Controle desabilitado no estado canônico selecionado.';if(current==='login'&&is(x,'google','apple'))a.description='Apple permanece desabilitado na referência aprovada.';return a}if(x.kind==='campo'){a.description='Entrada de dados local. Não chama serviço durante a digitação neste laboratório.';if(current==='account_type')a.rules.push('Seleciona o perfil inicial; a escolha não cria nova conta nem faz chamada remota.');if(x.field){a.rules.push('Binding: '+(x.field.binding||'não registrado'),'Obrigatório no contrato visual: '+(x.field.required?'sim':'não'),'Tipo: '+x.field.type)}if(current==='login')a.rules.push('Validação de formato/credenciais ocorre no envio conforme C01-D11.');return a}
if(x.intent){const i=x.intent;if(i.kind==='menu'){a.description=i.open?'Abrir menu compartilhado.':'Fechar menu compartilhado.';a.local=()=>{local.menuOpen=!!i.open;render()};return a}if(i.kind==='navigate'){a.description='Destino declarado no componente compartilhado.';add(i.pageRef,'Destino canônico',i.pageRef==='plans'?(x.id==='menu_to_lawyer_assinatura'?48:0):undefined);return a}if(i.kind==='availability'){a.description='Alterar disponibilidade da sessão, somente com OAB válida.';a.local=()=>handleIntent(x.id,i);a.service=S.online;return a}if(i.kind.startsWith('notification')){a.description='Operação simulada sobre a coleção compartilhada de notificações.';a.local=()=>handleIntent(x.id,i);return a}if(i.kind==='logout'){go('exit_confirm','Confirmar encerramento da sessão.');return a}if(i.kind==='emergency'){a.description='Disque 190: nenhuma ligação é executada no protótipo.';return a}}
if(current==='identification'&&x.id==='data_continue'){go('registration_review','Revisar dados da conta. Os documentos pertencem ao onboarding.');return a}
if(current==='registration_review'&&is(x,'editar')){go(x.id==='n17'?'account_type':'identification','Editar dados do cadastro.');return a}
if(current==='consents'&&x.id==='n33'){
 a.description='Concluir o onboarding após os dois registros individuais do perfil.';
 a.local=completeOnboarding;
 a.rules.push(...Object.values(session.consents?.[profileKey()]||{}).map(r=>[r.account,r.profile,r.document,r.version,r.acceptedAt].join(' · ')));
 return a;
}
if(current==='registration_legal_document'&&x.id==='legal_accept'){
 a.description='Registrar somente o documento aberto e retornar ao onboarding.';
 a.local=()=>{acceptDocument([1,2].includes(state)?'terms':'privacy',true);backToConsent()};
 return a;
}
if(current==='client_support'||current==='law_support'){
 if(x.id==='v0_cap_7'||is(x,'central de ajuda')){go('support_help','Consultar a ajuda.');return a}
 if(x.id==='v0_cap_10'||is(x,'falar com')){go('support_contact','Enviar mensagem ao suporte.');return a}
}
if(current==='support_contact'&&is(x,'enviar')){
 a.description='Simular envio por e-mail e gerar um protocolo local.';a.local=submitSupport;return a;
}
if(['support_contact','support_help'].includes(current)&&is(x,'cancelar','suporte')){
 go(profileKey()==='lawyer'?'law_support':'client_support','Voltar ao suporte do perfil.');return a;
}
if(current==='ticket_sent'&&is(x,'falar com')){go('support_contact','Nova mensagem.');return a}
if(current==='splash'){a.description='Verificar sessão com Loading e encaminhar sem espera fixa à Home do primeiro perfil ou a Boas-vindas.';a.service=S.me;add('welcome','Sem sessão válida');add('client_home','Sessão válida · primeiro perfil Cliente');add('lawyer_home','Sessão válida · primeiro perfil Advogado');add('client_onboarding_location','Cliente inicial com onboarding obrigatório incompleto');add('lawyer_professional','Advogado inicial com onboarding obrigatório incompleto');a.rules.push('Falha de rede não equivale a sessão ausente. O clique representa o evento automático, sem temporizador real.');return a}
if(current==='welcome'){a.description='Boas-vindas é exibida após confirmar ausência de sessão. Com sessão válida, abrir a Home do primeiro perfil.';add('login','Continuar sem sessão');add('client_home','Sessão válida · Cliente inicial');add('lawyer_home','Sessão válida · Advogado inicial');return a}
if(current==='login'){
 if(is(x,'google')){a.description='Simular Google pelo Mock via Backend em homologação. Nenhuma chamada externa é executada pelo protótipo.';a.service=S.socialGoogle;add('account_type','Novo cadastro simulado');add('client_home','Conta Cliente existente');add('lawyer_home','Conta Advogado existente');add('login','Cancelamento ou falha',0);return a}
 if(is(x,'apple')){a.description='Apple permanece desabilitado na referência aprovada.';return a}
 if(is(x,'esqueci','senha')&&x.kind==='link'){go('password_recovery','Abrir recuperação compartilhada.');return a}
 if(is(x,'criar uma conta','criar conta','cadastro')){go('account_type','Iniciar cadastro comum, sem duplicar identidade.');return a}
 if(is(x,'reenviar','novo link','reenvio')||['n28'].includes(x.id)){a.description='Solicitar reenvio após credenciais válidas, e-mail não confirmado e controle de abuso.';a.rules.push('60 s de intervalo; Node: 5 envios/hora por conta; confirmação Node: 24 h. Respeitar Firebase nativo.','Endpoint de reenvio não localizado no serviço Front conferido. Não inventado.');add('login','Envio aceito',2);add('login','Falha de envio',4);a.confirm=true;return a}
 if(is(x,'entrar')||x.id==='n20'||x.id==='login_result'){a.description='Autenticar e identificar primeiro perfil, estado do e-mail e onboarding correspondente. As ramificações são escolhidas manualmente para simulação, sem validar credenciais reais.';a.service=S.login;if(x.id!=='login_result')add('login','Visualizar Loading durante envio',5);add('client_home','Credenciais válidas · e-mail confirmado · Cliente inicial concluído');add('client_onboarding_location','Cliente inicial com onboarding pendente');add('lawyer_home','Advogado inicial concluído · OAB pendente',2);add('lawyer_home','Advogado inicial concluído · OAB validada',0);add('lawyer_professional','Advogado inicial com onboarding pendente');add('login','Credenciais válidas, e-mail não confirmado',1);add('login','Credenciais inválidas · manter tela',0);a.rules.push('Não escolher perfil manualmente no Login; não liberar sessão protegida antes da confirmação.','Seguir DEC-NAV-002: a Home padrão é a do primeiro perfil, não a última área.');return a}
 if(is(x,'voltar')){go('welcome','Retorno ilustrativo; confirmar regra específica do estado.');return a}
}
if(current==='password_recovery'&&is(x,'enviar','instruções','recuperar')){a.description='Solicitar recuperação com resposta genérica, sem expor existência da conta. A abertura do link é evento externo simulado.';a.service=S.recover;add('password_recovery','Solicitação aceita ou conta não identificada (mensagem genérica)');add('password_reset','Simular abertura do link externo válido');a.rules.push('Node: 60 min; Firebase: expiração nativa.');return a}
if(current==='password_reset'&&is(x,'redefinir','alterar','salvar')){go('login','Validar token, senhas coincidentes e uso único; após sucesso, retornar ao Login.',S.reset);add('password_recovery','Token vencido/inválido · solicitar novo link');return a}
if(current==='registration_complete'&&is(x,'acesso','login','entrar')){go('login','Retornar ao Login; a confirmação externa de e-mail é obrigatória antes de acessar áreas protegidas.');a.rules.push('O roteiro positivo representa a confirmação externa simulada, não realiza envio nem confirma conta.');return a}
if(current==='registration_review'&&(is(x,'confirmar','criar conta','concluir')||lab.advance===x.id)){go('registration_complete','Enviar o cadastro completo após validações do cadastro comum; conta única, confirmação de e-mail obrigatória.',S.register);return a}
if(current==='consents'&&['n15','n20'].includes(x.id)){
    const terms=x.id==='n15';
    const professional=session.profile==='lawyer';
    const documentState=professional?(terms?2:3):(terms?1:0);
    a.description=terms?'Abrir a minuta dos Termos de Uso do perfil atual.':'Abrir a minuta da Política de Privacidade do perfil atual.';
    add('registration_legal_document','Consulta no onboarding',documentState);
    return a;
}
if(current==='client_onboarding_location'){if(is(x,'permitir','localização e continuar')){a.description='Solicitar permissão de localização; resultado simulado, sem usar geolocalização real.';add('client_location_confirm','Permissão concedida e município identificado');add('client_location_unavailable','Negada ou indisponível');return a}if(is(x,'manual','informar cidade')){go('client_location_manual','Escolher município manualmente.');return a}}
if(current==='client_location_confirm'){if(is(x,'alterar')){go('client_location_manual','Corrigir cidade detectada.');return a}if(is(x,'confirmar')||lab.advance===x.id){go('client_contact_preferences','Confirmar referência de localização no rascunho.');return a}}
if(current==='client_location_unavailable'){if(is(x,'manual')){go('client_location_manual','Informar município manualmente.');return a}if(is(x,'sem localização')){go('client_contact_preferences','Prosseguir sem referência de localização, conforme transição do estudo.');return a}if(is(x,'tentar')){go('client_onboarding_location','Retomar solicitação de localização.');return a}}
if(current==='client_location_manual'&&(is(x,'confirmar','continuar')||lab.advance===x.id)){go('client_location_confirm','Revisar o município selecionado.');return a}
if(current==='client_contact_preferences'&&(is(x,'salvar','continuar','pular')||lab.advance===x.id)){go('consents','Apresentar os documentos do cliente após as preferências opcionais.');return a}
if(current==='client_onboarding_complete'&&(is(x,'começar','home')||lab.advance===x.id)){go('client_home','Abrir Home Cliente após conclusão autorizada.');return a}
if(current==='office_intent'){a.description='Etapa opcional do onboarding profissional; não exige criar escritório.';if(x.id==='v0_cap_10'||is(x,'criar escritório'))add('office_create_onboarding','Criar escritório');else if(x.id==='v0_cap_13'||is(x,'sem escritório'))add('lawyer_review','Prosseguir sem criar escritório');return a}
if(current==='office_create_onboarding'&&is(x,'criar escritório')){go('lawyer_review','Criar escritório conforme permissões; no onboarding, o contrato final de persistência ainda deve ser conciliado.',S.office);a.confirm=true;return a}
if(current==='lawyer_review'&&is(x,'editar')){const edits={v0_cap_13:'academic',v0_cap_22:'professional',v0_cap_31:'oab',v0_cap_40:'areas',v0_cap_49:'public',v0_cap_58:'availability'};if(edits[x.id]){go('lawyer_professional','Revisar a seção correspondente no cadastro profissional.');a.branches[0].section=edits[x.id]}return a}
if(current==='lawyer_review'&&is(x,'concluir')){go('consents','Apresentar os documentos do advogado antes de concluir.');return a}
if(current==='lawyer_onboarding_complete'&&is(x,'começar')){a.description='Abrir Home profissional após conclusão; status OAB determina acesso.';add('lawyer_home','OAB pendente',2);add('lawyer_home','OAB validada',0);return a}
if(current==='lawyer_professional'&&x.id==='oab_defer'){a.description='Informar a OAB posteriormente, sem marcar validação. Permanecer no cadastro profissional.';a.local=()=>{local.section_toggle_oab=false;local.section_toggle_areas=true;render()};return a}
// Shared drawer destinations use the existing component's own references.
if(x.id.startsWith('menu_to_')){const item=Object.values(C.components.menu_drawer.data.values).filter(Array.isArray).flat().find(i=>i.nodeRef===x.id);if(item?.pageRef&&pages[item.pageRef]){const dest=item.pageRef;const professional=x.id==='menu_to_lawyer_assinatura';a.description='Navegação pelo menu compartilhado; simulação local.';add(dest,'Destino canônico',dest==='plans'?(professional?48:0):undefined);return a}}
if(x.id==='shared_menu'||is(x,'abrir menu')){a.description='Abrir menu compartilhado.';a.local=()=>{local.menuOpen=true;render()};return a}
if(x.id==='shared_notifications'||is(x,'notificações')&&x.id.includes('notif')){go('notifications','Consultar notificações.',S.notifications);return a}
if(x.id==='menu_availability'){a.description='Alterar disponibilidade compartilhada, somente com OAB válida.';a.service=S.online;a.local=()=>{if(session.oab==='valid')changeShared('online',!session.online)};return a}
if(current==='lawyer_home'||current==='client_home'){
 if(is(x,'abrir menu')||x.id.startsWith('header_')&&x.label.toLowerCase().includes('menu')){a.description='Abrir componente menu_drawer usando local.menuOpen. Não chama API.';a.local=()=>{local.menuOpen=true;render()};return a}
 if(is(x,'fechar menu')||x.id==='menu_0_0'||x.id==='menu_1_0'||x.id==='menu_2_0'){a.description='Fechar drawer e manter tela corrente.';a.local=()=>{local.menuOpen=false;render()};return a}
 if(is(x,'ficar online','ficar offline','alternar status online')||x.id==='menu_availability'){a.description='Alterar disponibilidade profissional; somente OAB validada.';a.service=S.online;a.local=()=>{changeState(state===1?0:1)};return a}
 if(is(x,'notificações')){go('notifications','Consultar notificações.',S.notifications);return a}
 if(is(x,'sair')){go('login','Encerrar sessão e retornar ao Login (apenas simulação).',S.logout);return a}
 if(is(x,'disque 190')){a.description='Ação de emergência definida no menu; não realiza chamada neste laboratório.';return a}
 if(is(x,'validar oab')){go('lawyer_validacao_da_oab','Acessar validação da OAB.');return a}if(is(x,'atendimentos')&&current==='lawyer_home'){go('lawyer_atendimentos','Acessar atendimentos.');return a}
}
// References by node ID from the original declarative contract and study guide.
let it=p.interactions.filter(i=>i.origin?.nodeRef===x.id);for(let i of it){for(let op of i.actions||[]){if(op.type==='navigate'){let nav=p.navigation.find(n=>n.id===p.states.find(s=>s.id===state)?.navigationRef),dest=nav?.exits.find(t=>t.id===op.targetRef||t.eventRef===op.targetRef);if(dest&&pages[dest.pageRef])add(dest.pageRef,'Navegação canônica',dest.stateRef??0)}if(op.type==='set'&&op.targetRef==='local.menuOpen'){a.description='Alterar estado local do menu.';a.local=()=>{local.menuOpen=!!op.value;render()}}}}if(a.branches.length||a.local)return a;
if(M.lab.pages[current]?.toggles?.[x.id]){a.description='Expandir/recolher seção local do formulário; nenhuma chamada ao backend.';a.local=()=>activeDoc?.querySelector('[data-node-ref="'+x.id+'"]')?.click();return a}if(lab.edit?.[x.id]){go(lab.edit[x.id],'Editar dados já informados, sem criar outro cadastro.');return a}if(lab.back===x.id||is(x,'voltar','retornar')){prev();if(current==='password_reset'||current==='password_recovery'){a.branches=[B('login','Retornar ao Login')]};return a}if(lab.advance===x.id||is(x,'continuar','avançar','começar','concluir')){advance();if(lab.validateFields)a.rules.push('Validar campos obrigatórios, conforme roteiro.');for(let check of lab.checks||[])a.rules.push(check.message);return a}
if(current==='account_type'&&is(x,'cliente','advogado')){a.description='Selecionar perfil inicial do cadastro comum; não altera a sessão de uma conta existente.';return a}
const transitions=(m.transitions||[]).filter(t=>norm(t.action)===norm(x.label));for(let t of transitions){let id=targetId(t.target);if(id)add(id,t.condition||t.action)}if(transitions.length)a.description='Transição documentada no estudo: '+transitions.map(t=>t.status).join(', ');return a}
function navigateTo(id,st){return goApplication(id,st)}
function follow(b){if($('modal').open)$('modal').close();if(!b.id||!pages[b.id])return;const auth=current==='login'||current==='splash'||current==='client_onboarding_complete'||current==='lawyer_onboarding_complete';if(auth&&['client_onboarding_location','lawyer_professional'].includes(b.id)){enable(profileOf(pages[b.id]));openPage(b.id,b.state,false,true);return;}if(auth&&['client_home','lawyer_home'].includes(b.id)){const initial=session.initialProfile||profileOf(pages[b.id]);enable(initial);const home=initial==='lawyer'?'lawyer_home':'client_home';openPage(home,home===b.id?b.state:undefined,false,true);return;}if(current==='exit_confirm'&&b.id==='login'){resetSession();openPage('login',undefined,true,true);return;}if(b.step!=null&&path){const target=getStep(path,b.step);if(target&&goApplication(target.pageRef,target.stateRef)){stepIndex=b.step;update()}return;}if(!goApplication(b.id,b.state))return;if(b.section){for(const k of Object.keys(M.lab.pages[current]?.toggles||{}))local['section_'+k]=k==='toggle_'+b.section;render()}}
function changeState(s){const p=pages[current],chosen=p.states.find(x=>x.id===Number(s));if(!chosen)return;prep(p,chosen);state=chosen.id;loadFields(true);local=clone(p.data.local||{});local.menuOpen=/menu aberto/i.test(chosen.name||'');update();render()}
function modal(titleText){closePanel();$('modalTitle').textContent=titleText;$('modalBody').replaceChildren();focusBefore=document.activeElement;if(!$('modal').open)$('modal').showModal();return $('modalBody')}
function inspect(x){if(!x)return;let a=resolve(x),b=modal(x.label);b.append(el('div',current+' · '+x.id+' · '+x.kind,'eyebrow'),el('h3','Comportamento'),el('p',a.description),el('h3','Serviço / operação'));if(a.service){b.append(el('p',a.service.method+' '+a.service.url),el('p',a.service.fn+' · '+a.service.source+' · interface encontrada no Front; execução e contrato de produção não homologados.','muted'))}else b.append(el('p',x.kind==='campo'||a.local||a.branches.length?'Nenhuma chamada real. Navegação/estado local ou associação de serviço não definida para esta ação.':'Não identificado no material conferido; não inferido.','muted'));if(a.rules.length){b.append(el('h3','Condições e validações'));const u=el('ul');a.rules.forEach(t=>u.append(el('li',t)));b.append(u)}if(a.local){let d=el('div',null,'branch');d.append(el('strong','Alterar estado local da prévia'));let q=el('button','Simular alteração','plain');q.onclick=()=>{$('modal').close();a.local()};d.append(q);b.append(d)}b.append(el('h3','Destinos / resultados'));if(!a.branches.length)b.append(el('p',a.local?'A tela permanece a mesma.':'Sem destino dentro do recorte ou ainda não definido.','muted'));for(let branch of a.branches){let d=el('div',null,'branch');d.append(el('strong',title(branch.id)),el('div',branch.condition,'muted'));let q=el('button','Simular este resultado','plain');q.onclick=()=>follow(branch);d.append(q);b.append(d)}b.append(el('p','A simulação não executa serviço, não verifica credenciais e não modifica o projeto.','warning'));const rel=related().filter(d=>d.status==='approved');if(rel.length){let dt=el('details',null,'info');dt.append(el('summary','Decisões aprovadas relacionadas à tela'));for(let d of rel)dt.append(el('p',d.id+' · '+d.title+' — '+(d.text||''),'notes'));b.append(dt)}}
$('closeModal').onclick=$('closeFooter').onclick=()=>$('modal').close();$('modal').addEventListener('close',()=>{focusBefore?.focus?.()});$('modal').addEventListener('click',e=>{if(e.target===$('modal'))$('modal').close()});
$('overviewBtn').onclick=showOverview;$('search').oninput=drawTree;$('pathSelect').onchange=e=>choosePosition(presentation.routes.get(e.target.value)?.steps[0]);$('stateSelect').onchange=e=>changeState(e.target.value);$('studentSelect').onchange=e=>changeShared('studentPlan',e.target.value);$('officeSelect').onchange=e=>changeShared('officeLink',e.target.value);$('oabSelect').onchange=e=>changeShared('oab',e.target.value);$('onlineSelect').onchange=e=>changeShared('online',e.target.value==='true');$('profileSelect').onchange=e=>switchScenarioProfile(e.target.value);$('notificationSelect').onchange=e=>{if(e.target.value==='empty')setShared('hasNotifications',false);else{setShared('hasNotifications',true);setShared('hasUnread',e.target.value==='unread')}reconcile()};$('resetSession').onclick=()=>{closePanel();resetSession()};$('prevStep').onclick=()=>stepBy(-1);$('nextStep').onclick=()=>stepBy(1);$('reset').onclick=()=>{loadFields(true);local=clone(pages[current].data.local||{});render()};for(const [id,v] of [['inspectMode','inspect'],['navMode','navigate']])$(id).onclick=()=>{mode=v;$('inspectMode').setAttribute('aria-pressed',String(mode==='inspect'));$('navMode').setAttribute('aria-pressed',String(mode==='navigate'));$('previewStatus').textContent=mode==='inspect'?'Modo inspeção.':'Modo navegação simulada. Estado dos campos em memória.';$('dockMode').textContent=mode==='inspect'?'Inspecionar':'Navegar';closePanel()};$('showJson').onclick=()=>{let b=modal('JSON canônico · '+current);b.append(el('p','Página vigente no schema canônico; seções agrupadas conforme esta revisão.','muted'),el('pre',JSON.stringify(pages[current],(k,v)=>typeof v==='string'&&v.startsWith('data:image/')?v.slice(0,40)+'… [asset completo embutido]':v,2)))};$('showTechnical').onclick=()=>{let b=modal('Dados e referências · '+current);let p=pages[current];b.append(el('h3','Dependências'),el('pre',JSON.stringify({components:Object.keys(ScreenRenderer.pageContract(C,current).components),state:p.states.find(x=>x.id===state),navigation:p.navigation,interactions:p.interactions,fields:p.data.fields,sources:p.data.sources,operations:p.data.operations,sourceRefs:meta[current]?.sourceRefs},null,2)))};

const dialog=$('toolDialog'),device=$('device'),slot=$('deviceSlot'),stage=$('stage');
const panelNames={catalog:'Telas por jornada',journey:'Jornadas',format:'Formato da tela',states:'Estados e cenários',inspect:'Inspeção e documentação',about:'Objetivo e arquitetura'};
let lastWidth=0,resizeTimer;

function closePanel(){if(dialog.open)dialog.close()}
function openPanel(key){if(!panelNames[key])return;for(const p of dialog.querySelectorAll('[data-tool]'))p.hidden=p.dataset.tool!==key;const overview=$('overview');overview.hidden=key!=='about';$('toolTitle').textContent=panelNames[key];if(!dialog.open)dialog.showModal();dialog.querySelector('.tool-body').scrollTop=0;document.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.panel===key)));if(key==='catalog'){
    $('search').value='';
    drawTree();
    $('search').focus({preventScroll:true});
  }
  if(key==='journey')drawJourneyIndex();
  if(key==='catalog'||key==='journey'){
    const item=dialog.querySelector('[data-tool="'+key+'"] [aria-current="step"]');
    item?.scrollIntoView({block:'nearest'});
  }
}
for(const b of document.querySelectorAll('[data-panel]'))b.onclick=()=>openPanel(b.dataset.panel);$('closeTools').onclick=$('applyTools').onclick=closePanel;dialog.addEventListener('close',()=>{document.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-expanded','false'))});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}});
function stepBy(delta){present(presentation.neighbor(delta))}
function fitPreview(redraw=true){const aw=Math.max(1,stage.clientWidth-16),ah=Math.max(1,stage.clientHeight-16);const w=$('viewportWidth').value,h=$('viewportHeight').value,fit=$('viewScale').value==='fit';const width=w==='auto'?aw:Number(w);let scale=fit?Math.min(1,aw/width):1;const height=h==='auto'?Math.max(280,Math.floor(ah/scale)):Number(h);if(fit&&h!=='auto')scale=Math.min(scale,ah/height);device.style.width=width+'px';device.style.height=height+'px';frame.style.width=width+'px';frame.style.height=height+'px';device.style.transform='scale('+scale+')';slot.style.width=(width*scale)+'px';slot.style.height=(height*scale)+'px';$('previewSize').textContent=width+' × '+height+' px · '+Math.round(scale*100)+'% de escala visual';$('dockSize').textContent=w==='auto'?'Adaptável':w+' px';const changed=width!==lastWidth;lastWidth=width;if(redraw&&changed){clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>render(),100)}}
for(const id of ['viewportWidth','viewportHeight','viewScale'])$(id).onchange=()=>fitPreview();window.addEventListener('resize',()=>fitPreview());
window.VisualizadorEstado=Object.freeze({snapshot:()=>clone({pageRef:current,stateRef:state,session,local,entityRef,
 dataMode:showExamples?"presentation":"simulation",presentation:{route:presentation.cursor.route.key,index:presentation.cursor.index,length:presentation.cursor.route.steps.length}})});
ScreenRenderer.readContract(C).then(()=>{for(const [v,l] of [[catalogIds.length,'Telas únicas'],[paths.length,'Roteiros e ramificações'],[Object.keys(C.components).length,'Componentes compartilhados'],[M.assets.length,'Assets únicos no pacote']]){let d=el('div',null,'metric');d.append(el('strong',v),el('span',l));$('metrics').append(d)}$('provenance').textContent=JSON.stringify(M.provenance,null,2);for(const j of presentation.journeys){
  const d=el('article',null,'card');
  d.append(el('h2',j.id+' · '+j.group),el('p',j.title));
  const b=el('button','Abrir roteiro','primary');
  b.onclick=()=>choosePosition(presentation.first(j));
  d.append(b);
  $('startCards').append(d);
}
$('inspectMode').setAttribute('aria-pressed','false');$('navMode').setAttribute('aria-pressed','true');$('dockMode').textContent='Navegar';$('loading').hidden=true;present(readDevSelection() || presentation.cursor)}).catch(e=>{$('loading').hidden=false;$('loading').textContent='Erro no contrato: '+e.message});
})();
