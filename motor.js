'use strict';
// O index principal apenas organiza módulos, sem ler seus contratos.
const $=id=>document.getElementById(id);
// Front Next.js e painel Mock no mesmo site.
const base=new URL('.',document.currentScript.src);
const modules={completion:{label:'Central de Conclusão',path:'modulo_9/index.html',items:{blocks:'Blocos e pendências',screens:'Telas e dependências',states:'Variáveis e estados',plans:'Planos e benefícios',sync:'Sincronização e entregas'}},applications:{label:'Aplicações',items:{front:'Front — Next.js (Mock local)',mock:'Mock — Dashboard local'}},screens:{label:'Telas e Jornadas',path:'modulo_1/front-atual.html',items:{all:'Todas as telas',auth:'AUTH · Autenticação',client:'Cliente',lawyer:'Advogado',student:'Estudante',office:'Escritório',ia:'IA Jurídica',admin:'Administrador',journeys:'Jornadas completas'}},studio:{label:'Estúdio de Jornadas',path:'modulo_10/index.html',items:{sequences:'Sequências propostas'}},components:{label:'Componentes',path:'modulo_2/index.html',items:{header:'Header',title:'Header de Título',menu:'Menu'}},map:{label:'Mapa de Definições (histórico)',path:'modulo_3/index.html',items:{all:'Árvore e definições'}},database:{label:'Banco de Dados',path:'modulo_4/index.html',items:{diagram:'Diagrama UML / ER',tables:'Tabelas',sql:'SQL / NoSQL',coverage:'Telas e dados'}},schedule:{"label": "Cronograma", "path": "modulo_5/index.html", "items": {"review": "Revisão sequencial", "table": "Cronograma geral", "calendar": "Calendário", "gantt": "Diagrama de Gantt"}},tasks:{"label": "Tarefas e Pesquisas", "path": "modulo_6/index.html", "items": {"tasks": "Tarefas", "research": "Pesquisas técnicas", "pending": "Pendências"}},deliveries:{"label": "Entregas", "path": "modulo_7/index.html", "items": {"records": "Registro de entregas", "versions": "Versionamento", "approvals": "Homologações"}},labs:{"label": "Laboratórios", "path": "modulo_8/index.html", "items": {"ia": "IA Jurídica", "courts": "Integração com tribunais", "performance": "Desempenho e escalabilidade", "integrations": "Integrações externas"}}};
let selected=null;const buttons=[];
const frameIds=['app-front','app-mock','studio-decisoes','studio-questionario',...Object.keys(modules).filter(k=>k!=='applications')];
const reviewItem=item=>typeof item==='string'&&item.startsWith('rev-');
function frameFor(key,item){return $(key==='applications'?'app-'+item:key==='studio'&&reviewItem(item)?'studio-decisoes':key==='studio'&&item==='questionario'?'studio-questionario':key)}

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
  group.onclick=()=>{const open=items.hidden;expand(open);if(key==='studio'&&open){ensureStudio();ensureReview()}};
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
let studioItems={sequences:'Sequências propostas',questionario:'Questionário','rev-objetivo':'Objetivo e progresso'},studioTreeReady=false;
let originalStudioLoaded=false;
let originalStudioTree=[{id:'sequences',label:'Sequências propostas'}],reviewTree=[{id:'rev-objetivo',label:'Objetivo e progresso'}];
function combinedStudioTree(){return [...originalStudioTree,{id:'questionario',label:'Questionário'},{id:'rev-group',label:'Central de decisões',children:reviewTree}]}
function ensureReview(){const f=$('studio-decisoes');if(!f.hasAttribute('src')){f.addEventListener('load',()=>{if(selected?.key==='studio'&&reviewItem(selected.item))selectView(f,selected.item)});f.src=new URL('modulo_10/decisoes/index.html?embedded=1',base).href}return f}
function ensureQuestionario(){const f=$('studio-questionario');if(!f.hasAttribute('src'))f.src=new URL('modulo_10/questionario/index.html',base).href;return f}
function selectActiveStudio(){if(selected?.key!=='studio')return;const item=selected.item;if(reviewItem(item))selectView(ensureReview(),item);else if(item==='questionario')ensureQuestionario();else selectView(ensureStudio(),item)}
function ensureStudio(){const f=$('studio');if(!f.hasAttribute('src')){f.addEventListener('load',()=>{if(selected?.key==='studio'&&!reviewItem(selected.item)&&selected.item!=='questionario')selectView(f,selected.item)});f.src=new URL(modules.studio.path+'?embedded=1',base).href}return f}
function updateStudioTree(tree){
  const host=$('studioItems'), opened=new Set([...host.querySelectorAll('details[open]')].map(x=>x.dataset.node));
  host.replaceChildren(); studioItems={};
  function walk(nodes,container,ancestors=[]){for(const n of nodes){if(typeof n.label!=='string')continue;
    if(Array.isArray(n.children)){const d=document.createElement('details');d.dataset.node=n.id;const sm=document.createElement('summary');sm.textContent=n.label;d.append(sm);container.append(d);walk(n.children,d,[...ancestors,d]);d.open=opened.has(n.id)||d.querySelector('[aria-current=page]')!==null||(!studioTreeReady&&ancestors.length===0&&n.id!=='rev-group');}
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
  if(key==='studio'){markStudio(item);ensureStudio();ensureReview();if(item==='questionario')ensureQuestionario();else if(notify)selectActiveStudio();return;}else markStudio(null);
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
  if(e.origin===location.origin&&e.source===$('studio-decisoes').contentWindow){
    if(e.data?.type==='aj-review-tree'&&Array.isArray(e.data.tree)){reviewTree=e.data.tree;updateStudioTree(combinedStudioTree());if(selected?.key==='studio'){$('trail').textContent=modules.studio.label+' / '+(studioItems[selected.item]||'Central de decisões');if(reviewItem(selected.item))selectActiveStudio();}return;}
    if(e.data?.type==='aj-review-view'&&selected?.key==='studio'&&Object.hasOwn(studioItems,e.data.item)){location.hash='studio/'+e.data.item;return;}
  }
  if(e.origin===location.origin && e.source===$('studio').contentWindow){
    if(e.data?.type==='aj-studio-tree'&&Array.isArray(e.data.tree)){originalStudioTree=e.data.tree;if(!originalStudioLoaded){studioTreeReady=false;originalStudioLoaded=true;}updateStudioTree(combinedStudioTree());if(selected?.key==='studio'){$('trail').textContent=modules.studio.label+' / '+(studioItems[selected.item]||'Sequências propostas');selectActiveStudio();}return;}
    if(e.data?.type==='aj-studio-view'&&selected?.key==='studio'&&!reviewItem(selected.item)&&selected.item!=='questionario'&&Object.hasOwn(studioItems,e.data.item)){const item=e.data.item;history.replaceState(null,'','#studio/'+item);show('studio',item,false);return;}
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
  if(key==='studio'){show('studio',!item||item==='open'?'sequences':item);}
  else if(key==='applications'&&!item)show(key);
  else if(Object.hasOwn(modules,key)&&Object.hasOwn(modules[key].items,item))show(key,item);
  else show('home');
}
window.addEventListener('hashchange',initial);
updateStudioTree(combinedStudioTree());
initial();
