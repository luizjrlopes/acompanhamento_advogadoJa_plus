const $=id=>document.getElementById(id), SCHEMA='advogadoja.jornadas.visual';const PREFIX='05_Revisao_Visual/visualizador_jornadas/';const node=(tag,text,cls)=>{let e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};const store=new Map();let MENU=[],selected=null,serial=0;function message(s){$('status').textContent=s}const embedded=document.getElementById('initial');const integrated=!!document.getElementById('integrated-data');let loader=window.AJLoader;function get(p){return loader?loader.get(PREFIX+p):parent.AJJourneyGet(p)}

const provider=embedded ? null : (window.AJLoader || parent.AJViewerProvider);
let canonical;
async function load(id) {
  if (store.has(id)) return store.get(id);
  if (embedded) throw Error('Jornada não incluída neste HTML.');
  const journey=(await provider.routes()).find(x=>x.id===id);
  if (!journey) throw Error('ID incorreto: '+id);
  const screens={};
  const paths=journey.paths.map(p=>({
    id:p.id, title:p.title, description:p.description||'', status:p.status||'',
    steps:p.steps.map(({pageRef,stateRef,title,id,context})=>{
      const key=pageRef+':'+stateRef;
      const page=canonical.contract.pages[pageRef];
      const state=page.states.find(x=>x.id===stateRef);
      screens[key]??={pageRef,stateRef,title:page.identity.name,stateName:state.name};
      return {key,title,id,context};
    })
  }));
  const result={id,group:journey.group,title:journey.title,paths,screens};
  store.set(id,result);
  return result;
}
// O formato de intercâmbio da V1 continua autocontido. Importações permanecem isoladas.
function portable(j) {
  const screens={};
  for(const [key,sc] of Object.entries(j.screens)){
    screens[key]=sc.html===undefined
      ? {...sc,html:provider.preview(canonical,sc.pageRef,sc.stateRef)}
      : sc;
  }
  return {...j,screens};
}
async function choose(id){let n=++serial;selected=id;$('journeySelect').value=id;message('Carregando '+id+'…');try{await load(id);if(n!==serial)return;render();message('');window.scrollTo(0,0)}catch(e){if(n===serial)message('Falha: '+e.message)}}
window.AJJourneySelect=choose;
function validate(doc){if(doc?.schema!==SCHEMA||doc.version!==1||!Array.isArray(doc.journeys)||!doc.journeys.length)throw Error('Formato inválido: utilize JSON exportado por este visualizador (versão 1).');let ids=new Set();for(const j of doc.journeys){if(!MENU.some(x=>x[1]===j.id)||ids.has(j.id)||!j.screens||typeof j.screens!=='object'||!Array.isArray(j.paths)||!j.paths.length)throw Error('Jornada inválida ou duplicada: '+j.id);ids.add(j.id);for(const [k,s] of Object.entries(j.screens)){if(typeof s.html!=='string'||typeof s.title!=='string'||typeof s.stateName!=='string'||typeof s.pageRef!=='string'||s.stateRef===undefined)throw Error('Tela inválida: '+k)}for(const p of j.paths){if(typeof p.title!=='string'||!Array.isArray(p.steps)||!p.steps.length)throw Error('Roteiro inválido em '+j.id);for(const s of p.steps)if(!Object.hasOwn(j.screens,s.key)||typeof s.title!=='string')throw Error('Referência de tela ausente: '+s.key)}}return doc.journeys}

function payload(journeys){return {schema:SCHEMA,version:1,journeys:journeys.map(portable)}}function download(name,content,type){let a=node('a'),u=URL.createObjectURL(new Blob([content],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)}
$('import').onclick=()=>$('file').click();$('file').onchange=async()=>{try{let incoming=[];for(const f of $('file').files)incoming.push(...validate(JSON.parse(await f.text())));if(new Set(incoming.map(j=>j.id)).size!==incoming.length)throw Error('IDs repetidos');if(!confirm('Adicionar ou substituir as jornadas '+incoming.map(j=>j.id).join(', ')+'?'))return;for(const j of incoming)store.set(j.id,j);if(integrated)parent.AJJourneyImported(incoming[0].id);else await choose(incoming[0].id);message('Importação em memória. Exporte para guardar as alterações.')}catch(e){message('Importação não realizada: '+e.message)}finally{$('file').value=''}};
$('export').onclick=()=>{$('exportDialog').showModal()};$('close').onclick=()=>$('exportDialog').close();async function all(){if(!embedded)for(const x of MENU)await load(x[1]);return MENU.filter(x=>store.has(x[1])).map(x=>store.get(x[1]))}async function action(fn){$('exportDialog').close();message('Preparando exportação…');try{await fn();message('Exportação preparada.')}catch(e){message('Falha na exportação: '+e.message)}}$('one').onclick=()=>action(async()=>download(selected+'_jornada.json',JSON.stringify(payload([await load(selected)])), 'application/json'));$('all').onclick=()=>action(async()=>download('jornadas.json',JSON.stringify(payload(await all())), 'application/json'));
$('saveHtml').onclick=()=>action(async()=>{let items=await all(),copy=document.documentElement.cloneNode(true);copy.querySelector('#content').replaceChildren();copy.querySelector('#journeySelect').replaceChildren();copy.querySelector('#status').textContent='';copy.querySelector('dialog').removeAttribute('open');copy.querySelector('body').classList.remove('integrated');for(const x of copy.querySelectorAll('#initial,#integrated-data,[data-view-loader]'))x.remove();let style=copy.querySelector('[data-view-css]');if(style.tagName==='LINK'){let e=node('style');e.setAttribute('data-view-css','');e.textContent=await get('style.css');style.replaceWith(e)}for(const [attr,file] of [['data-view-telas','telas.js'],['data-view-app','app.js']]){let x=copy.querySelector('['+attr+']');if(x.src){x.removeAttribute('src');x.textContent=await get(file)}}let initial=node('script');initial.type='application/json';initial.id='initial';initial.textContent=JSON.stringify({menu:MENU,...payload(items)}).replace(/</g,'\\u003c');copy.querySelector('body').insertBefore(initial,copy.querySelector('[data-view-telas]'));download('AdvogadoJa_Jornadas_Atualizado.html','<!doctype html>'+copy.outerHTML,'text/html;charset=utf-8')});
(async()=>{let cfg=embedded?JSON.parse(embedded.textContent):JSON.parse(await get('data/index.json'));MENU=cfg.menu;if(!embedded)canonical=await provider.catalog();if(embedded)for(const j of validate(cfg))store.set(j.id,j);if(integrated)document.body.classList.add('integrated');for(const [g,id,title] of MENU){let opt=node('option',id+' — '+title);opt.value=id;$('journeySelect').append(opt)}$('journeySelect').onchange=()=>choose($('journeySelect').value);$('viewport').onchange=applyViewport;applyViewport();await choose(integrated?JSON.parse(document.getElementById('integrated-data').textContent).id:MENU[0][1]);if(integrated)parent.AJJourneyReady()})().catch(e=>message(e.message));
