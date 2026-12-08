'use strict';
// O index principal apenas organiza módulos, sem ler seus contratos.
const $=id=>document.getElementById(id);
// Front Next.js e painel Mock no mesmo site.
const base=new URL('.',document.currentScript.src);
const modules={completion:{label:'Central de Conclusão',path:'modulo_9/index.html',items:{blocks:'Blocos e pendências',screens:'Telas e dependências',states:'Variáveis e estados',plans:'Planos e benefícios',sync:'Sincronização e entregas'}},applications:{label:'Aplicações',items:{front:'Front — Next.js (Mock local)',mock:'Mock — Dashboard local'}},screens:{label:'Telas e Jornadas',path:'modulo_1/front-atual.html',items:{all:'Todas as telas',auth:'AUTH · Autenticação',client:'Cliente',lawyer:'Advogado',student:'Estudante',office:'Escritório',ia:'IA Jurídica',admin:'Administrador',journeys:'Jornadas completas'}},components:{label:'Componentes',path:'modulo_2/index.html',items:{header:'Header',title:'Header de Título',menu:'Menu'}},map:{label:'Mapa de Definições',path:'modulo_3/index.html',items:{all:'Árvore e definições'}},database:{label:'Banco de Dados',path:'modulo_4/index.html',items:{diagram:'Diagrama UML / ER',tables:'Tabelas',sql:'SQL / NoSQL',coverage:'Telas e dados'}},schedule:{"label": "Cronograma", "path": "modulo_5/index.html", "items": {"review": "Revisão sequencial", "table": "Cronograma geral", "calendar": "Calendário", "gantt": "Diagrama de Gantt"}},tasks:{"label": "Tarefas e Pesquisas", "path": "modulo_6/index.html", "items": {"tasks": "Tarefas", "research": "Pesquisas técnicas", "pending": "Pendências"}},deliveries:{"label": "Entregas", "path": "modulo_7/index.html", "items": {"records": "Registro de entregas", "versions": "Versionamento", "approvals": "Homologações"}},labs:{"label": "Laboratórios", "path": "modulo_8/index.html", "items": {"ia": "IA Jurídica", "courts": "Integração com tribunais", "performance": "Desempenho e escalabilidade", "integrations": "Integrações externas"}}};
let selected=null;const buttons=[];
const frameIds=['app-front','app-mock',...Object.keys(modules).filter(k=>k!=='applications')];
function frameFor(key,item){return $(key==='applications'?'app-'+item:key)}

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
  group.onclick=()=>expand(items.hidden);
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
  $('trail').textContent=app?m.items[item]:m.label+' / '+m.items[item];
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
  if(key==='applications'&&!item)show(key);
  else if(Object.hasOwn(modules,key)&&Object.hasOwn(modules[key].items,item))show(key,item);
  else show('home');
}
window.addEventListener('hashchange',initial);
initial();
