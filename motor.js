'use strict';
// O index principal apenas organiza módulos, sem ler seus contratos.
const $=id=>document.getElementById(id);
// Front Next.js e painel Mock no mesmo site.
const base=new URL('.',document.currentScript.src);
const modules={completion:{label:'Central de Conclusão',path:'modulo_9/index.html',items:{blocks:'Blocos e pendências',screens:'Telas e dependências',states:'Variáveis e estados',plans:'Planos e benefícios',sync:'Sincronização e entregas'}},applications:{label:'Aplicações',items:{front:'Front — Next.js (Mock local)',mock:'Mock — Dashboard local'}},screens:{label:'Telas e Jornadas',path:'modulo_1/front-atual.html',items:{all:'Todas as telas',auth:'AUTH · Autenticação',client:'Cliente',lawyer:'Advogado',student:'Estudante',office:'Escritório',ia:'IA Jurídica',admin:'Administrador',journeys:'Jornadas completas'}},studio:{label:'Estúdio de Jornadas',path:'modulo_10/index.html',items:{sequences:'Sequências propostas'}},components:{label:'Componentes',path:'modulo_2/index.html',items:{header:'Header',title:'Header de Título',menu:'Menu'}},map:{label:'Mapa de Definições (histórico)',path:'modulo_3/index.html',items:{all:'Árvore e definições'}},database:{label:'Banco de Dados',path:'modulo_4/index.html',items:{diagram:'Diagrama UML / ER',tables:'Tabelas',sql:'SQL / NoSQL',coverage:'Telas e dados'}},schedule:{"label": "Cronograma", "path": "modulo_5/index.html", "items": {"review": "Revisão sequencial", "table": "Cronograma geral", "calendar": "Calendário", "gantt": "Diagrama de Gantt"}},tasks:{"label": "Tarefas e Pesquisas", "path": "modulo_6/index.html", "items": {"tasks": "Tarefas", "research": "Pesquisas técnicas", "pending": "Pendências"}},deliveries:{"label": "Entregas", "path": "modulo_7/index.html", "items": {"records": "Registro de entregas", "versions": "Versionamento", "approvals": "Homologações"}},labs:{"label": "Laboratórios", "path": "modulo_8/index.html", "items": {"ia": "IA Jurídica", "courts": "Integração com tribunais", "performance": "Desempenho e escalabilidade", "integrations": "Integrações externas"}}};
let selected=null;const buttons=[];
const frameIds=['app-front','app-mock','studio-questionario','studio-decisoes',...Object.keys(modules).filter(k=>k!=='applications')];
const auxType=item=>typeof item==='string'?(item.startsWith('quest-')?'questionario':item.startsWith('reg-')?'decisoes':null):null;
function frameFor(key,item){const aux=key==='studio'&&auxType(item);return $(aux?'studio-'+aux:key==='applications'?'app-'+item:key)}

for(const [key,m] of Object.entries(modules)){
  if(key==='applications')continue;
  const section=document.createElement('section'), group=document.createElement('button'), items=document.createElement('div');
  group.className='group';
  group.innerHTML='<span></span><span class="chevron" aria-hidden="true">⌄</span>';
  group.firstChild.textContent=m.label;
  items.className='items';
  items.id=key+'Items';
  group.setAttribute('aria-controls',items.id);
  function expand(open){items.hidden=!open;group.setAttribute('aria-expanded',String(open))}
  expand(false);
  group.onclick=()=>{const open=items.hidden;expand(open);if(key==='studio'&&open){ensureStudio();loadAuxTrees()}};
  for(const [item,label] of Object.entries(m.items)){
    const b=document.createElement('button');
    b.textContent=label;
    b.dataset.module=key;
    b.dataset.item=item;
    b.onclick=()=>{
      location.hash=key+'/'+item;
      if(mobile.matches)setSidebar(false);
    };
    buttons.push(b);
    items.append(b);
  }
  section.append(group,items);
  $('nav').append(section);
}
// O Estúdio envia a árvore derivada do JSON; o índice não duplica jornadas.
let studioItems={sequences:'Sequências propostas'},studioTreeReady=false,studioOriginalReady=false;
let studioTree=[{id:'sequences',label:'Sequências propostas'}],questionTree=[{id:'quest-guide',label:'Objetivo e instruções'},{id:'quest-list',label:'Todas as perguntas'}],recordTree=[{id:'reg-overview',label:'Objetivo e escopo'}],auxLoading=null;
function rebuildStudio(){updateStudioTree([...studioTree,{id:'quest-tree',label:'Questionário',children:questionTree},{id:'reg-tree',label:'Central de decisões',children:recordTree}]);if(selected?.key==='studio')$('trail').textContent=modules.studio.label+' / '+(studioItems[selected.item]||'Carregando…')}
const loadJSON=path=>fetch(new URL(path,base)).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()});
function loadAuxTrees(){if(auxLoading)return auxLoading;auxLoading=Promise.allSettled([loadJSON('modulo_10/questionario/questionario.json').then(q=>{questionTree=[{id:'quest-guide',label:'Objetivo e instruções'},{id:'quest-list',label:'Índice e progresso'},{id:'quest-coverage',label:'Telas e jornadas (referências)'},{id:'quest-decisions',label:'Registros existentes (referência)'},...q.groups.map(g=>({id:'quest-group-'+g.id,label:g.name,children:q.questions.filter(x=>x.group===g.id).map(x=>({id:'quest-'+x.id,label:x.id+' · '+x.question}))}))];rebuildStudio()}),loadJSON('modulo_10/decisoes/registro.json').then(d=>{const approved=d.records.filter(x=>x.status==='approved');recordTree=[{id:'reg-overview',label:'Objetivo e escopo'},...d.categories.map(c=>({id:'reg-cat-'+c.id,label:c.label,children:approved.filter(x=>x.category===c.id).map(x=>({id:'reg-'+x.id,label:x.title}))})).filter(c=>c.children.length)];rebuildStudio()})]);return auxLoading}
function ensureAux(item){const type=auxType(item),f=$('studio-'+type);if(!f.hasAttribute('src')){f.addEventListener('load',()=>{if(selected?.key==='studio'&&auxType(selected.item)===type)selectView(f,selected.item)});f.src=new URL('modulo_10/'+type+'/index.html?embedded=1',base).href}return f}
function selectStudio(){if(selected?.key!=='studio')return;const item=selected.item;if(auxType(item))selectView(ensureAux(item),item);else selectView(ensureStudio(),item)}

function ensureStudio(){const f=$('studio');if(!f.hasAttribute('src')){f.addEventListener('load',()=>{if(selected?.key==='studio'&&!auxType(selected.item))selectView(f,selected.item)});f.src=new URL(modules.studio.path+'?embedded=1',base).href}return f}
function updateStudioTree(tree){
  const host=$('studioItems'), opened=new Set([...host.querySelectorAll('details[open]')].map(x=>x.dataset.node));
  host.replaceChildren(); studioItems={};
  function walk(nodes,container,ancestors=[]){for(const n of nodes){if(typeof n.label!=='string')continue;
    if(Array.isArray(n.children)){const d=document.createElement('details');d.dataset.node=n.id;const sm=document.createElement('summary');sm.textContent=n.label;d.append(sm);container.append(d);walk(n.children,d,[...ancestors,d]);d.open=opened.has(n.id)||d.querySelector('[aria-current=page]')!==null||(!studioTreeReady&&ancestors.length===0&&!['quest-tree','reg-tree'].includes(n.id));}
    else if(typeof n.id==='string'){studioItems[n.id]=n.label;const b=document.createElement('button');b.textContent=n.label;b.dataset.studioItem=n.id;b.onclick=()=>{location.hash='studio/'+n.id;if(mobile.matches)setSidebar(false)};if(selected?.key==='studio'&&selected.item===n.id)b.setAttribute('aria-current','page');container.append(b);}
  }}walk(tree,host);studioTreeReady=true;modules.studio.items=studioItems;
  if(selected?.key==='studio')markStudio(selected.item);
}
function markStudio(item){for(const b of $('studioItems').querySelectorAll('[data-studio-item]')){if(b.dataset.studioItem===item){b.setAttribute('aria-current','page');for(let p=b.parentElement;p&&p!==$('studioItems');p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;}else b.removeAttribute('aria-current');} }
const mobile=matchMedia('(max-width:760px)');
function setSidebar(open){
  $('sidebar').hidden=!open;
  $('toggle').setAttribute('aria-expanded',String(open));
}
$('toggle').onclick=()=>setSidebar($('sidebar').hidden);
mobile.addEventListener('change',()=>{if(selected && selected.key!=='applications')setSidebar(!mobile.matches)});

function selectView(frame,item){
  frame.contentWindow.postMessage({type:'aj-module-select',item},location.origin);
}
function show(key,item,notify=true){
  const app=key==='applications' && !!item;
  const engineering=!!item && !app;
  const frame=item?frameFor(key,item):null;
  for(const id of frameIds)$(id).hidden=$(id)!==frame;
  $('landing').hidden=!!item;
  $('workspace').hidden=!item;
  $('start').hidden=key!=='home';
  $('apps').hidden=key!=='applications'||app;
  $('top').classList.toggle('compact',app);
  $('home').hidden=app;
  $('back').hidden=key==='home';
  $('back').href=app?'#applications':'#home';
  $('back').textContent=app?'← Aplicações':'← Índice';
  $('trail').hidden=!item;
  $('toggle').hidden=!engineering;
  if(!engineering)setSidebar(false);
  else if(!selected || selected.key==='applications')setSidebar(!mobile.matches);
  selected=item?{key,item}:null;
  if(!item)return;
  const m=modules[key];
  $('trail').textContent=app?m.items[item]:m.label+' / '+(m.items[item]||'Carregando…');
  if(app){
    if(!frame.hasAttribute('src'))frame.src=new URL(window.AJ_CENTRAL_CONFIG?.[item] || (item==='front'?'aplicacoes/front/app/':'aplicacoes/mock/index.html'),base).href;
    return;
  }
  const group=$(key+'Items');
  group.hidden=false;
  group.previousElementSibling.setAttribute('aria-expanded','true');
  for(const b of buttons){
    if(b.dataset.module===key&&b.dataset.item===item)b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  }
  if(key==='studio'){markStudio(item);loadAuxTrees();ensureStudio();if(auxType(item))ensureAux(item);if(notify)selectStudio();return;}else markStudio(null);
  if(key==='screens'){const target=new URL(m.path+'?section='+encodeURIComponent(item),base).href;if(!frame.hasAttribute('src')){frame.addEventListener('load',()=>{if(selected?.key==='screens')selectView(frame,selected.item)});frame.src=target;}else if(notify && frame.dataset.section!==item){frame.contentWindow.postMessage({type:'aj-module-select',item},location.origin);}frame.dataset.section=item;return;}
  if(!frame.hasAttribute('src')){
    frame.addEventListener('load',()=>{
      // Estas abas já estão no menu da Central. O módulo avulso mantém as suas.
      const nav=frame.contentDocument?.querySelector('.sectionbar, #macro, nav[aria-label="Visões do banco"], nav.viewnav');
      if(nav)nav.style.display='none';
      if(selected?.key===key)selectView(frame,selected.item);
    });
    frame.src=new URL(m.path+'?section='+encodeURIComponent(item),base).href;
  }else if(notify)selectView(frame,item);
}
window.addEventListener('message',e=>{
  if(e.origin===location.origin&&selected?.key==='studio'&&auxType(selected.item)){
    const type=auxType(selected.item),frame=$('studio-'+type);if(e.source===frame.contentWindow){
      if((type==='questionario'&&e.data?.type==='aj-question-ready')||(type==='decisoes'&&e.data?.type==='aj-reg-ready')){selectStudio();return;}
      if((type==='questionario'&&e.data?.type==='aj-question-view')||(type==='decisoes'&&e.data?.type==='aj-reg-view')){const item=e.data.item;if(typeof item==='string'&&auxType(item)===type&&Object.hasOwn(studioItems,item)){history.replaceState(null,'','#studio/'+item);show('studio',item,false)}return;}
    }
  }
  if(e.origin===location.origin && e.source===$('studio').contentWindow){
    if(e.data?.type==='aj-studio-tree'&&Array.isArray(e.data.tree)){studioTree=e.data.tree;if(!studioOriginalReady){studioTreeReady=false;studioOriginalReady=true}rebuildStudio();if(selected?.key==='studio'&&!auxType(selected.item))selectStudio();return;}
    if(e.data?.type==='aj-studio-view'&&selected?.key==='studio'&&!auxType(selected.item)&&Object.hasOwn(studioItems,e.data.item)){const item=e.data.item;history.replaceState(null,'','#studio/'+item);show('studio',item,false);return;}
  }

  if(e.origin===location.origin && e.source===$('completion').contentWindow && e.data?.type==='aj-p14-synced'){for(const k of ['map','database','schedule','tasks','deliveries'])$(k).removeAttribute('src');return;}

  const key=selected?.key, item=e.data?.item;
  if(!key || key==='applications' || e.origin!==location.origin || e.source!==$(key).contentWindow ||
     e.data?.type!=='aj-module-changed' || !Object.hasOwn(modules[key].items,item) || selected.item===item)return;
  history.replaceState(null,'','#'+key+'/'+item);
  show(key,item,false);
});
function initial(){
  let [key,item]=location.hash.slice(1).split('/');
  if(key==='screens'&&['pre','post'].includes(item))item=item==='pre'?'auth':'all';
  if(key==='studio'){if(item==='questionario')item='quest-guide';if(item==='rev-objetivo')item='reg-overview';if(/^rev-Q00[1-7]$/.test(item||''))item=item==='rev-Q007'?'reg-DEC-ID-001':'reg-DEC-AUTH-'+item.slice(-3);if(/^rev-Q/.test(item||''))item='quest-'+item.slice(4);show('studio',!item||item==='open'?'sequences':item);}
  else if(key==='applications'&&!item)show(key);
  else if(Object.hasOwn(modules,key)&&Object.hasOwn(modules[key].items,item))show(key,item);
  else show('home');
}
window.addEventListener('hashchange',initial);
rebuildStudio();initial();
