'use strict';
// Motor do Mapa de Definições V2, com carregamento de JSON externo.
(async()=>{

'use strict';
const $=id=>document.getElementById(id), clone=v=>JSON.parse(JSON.stringify(v));
const storageKey='advogadoja.map.p14.v1';
let initial, loadError=false;
async function loadInitial(){
 try{const response=await fetch('../dados/modulo_3/mapa_master.json',{cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);return validateMap(await response.json());}
 catch(err){loadError=true;return {schema:'advogadoja.map',schemaVersion:'1.0.0-draft',layouts:{},components:{},pages:{}};}
}
const STATUS={defined:{label:'Definido',cls:'defined'},review:{label:'Aguardando OK',cls:'progress'},analysis:{label:'Em análise',cls:'analysis'},todo:{label:'A definir',cls:'pending'}};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const isObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v), isStr=v=>typeof v==='string';
const safeKey=k=>isStr(k)&&k.length>0&&!['__proto__','constructor','prototype'].includes(k);
const labelMap={initialization:'Inicialização',auth:'Auth',registration:'Cadastro',client:'Cliente',lawyer:'Advogado',onboarding:'Onboarding',education:'Estudante',office:'Escritório',common:'Compartilhadas',components:'Componentes'};
const kinds=['layouts','components','pages'];
const entityTypes={layouts:'layout',components:'component',pages:'page'};
const namespace=e=>e.classification?.namespace||[];
function identityFields(e){const result={identity:clone(e.identity)};if(Object.hasOwn(e,'classification'))result.classification=clone(e.classification);return result;}
function validIdentity(v,k,kind){return isObj(v)&&isObj(v.identity)&&v.identity.id===k&&v.identity.type===entityTypes[kind]&&isStr(v.identity.name)&&(kind==='layouts'&&!Object.hasOwn(v,'classification')||isObj(v.classification)&&Array.isArray(v.classification.namespace)&&v.classification.namespace.every(isStr))}
function validateMap(v){
 if(!isObj(v)||v.schema!=='advogadoja.map'||v.schemaVersion!=='1.0.0-draft'||!isObj(v.pages)||!isObj(v.components)||(Object.hasOwn(v,'layouts')&&!isObj(v.layouts)))throw Error('Selecione um JSON do mapa, schema advogadoja.map, versão 1.0.0-draft.');
 const clean={schema:v.schema,schemaVersion:v.schemaVersion,layouts:{},components:{},pages:{}};
 for(const kind of kinds)for(const [k,e] of Object.entries(v[kind]||{})){
  if(!safeKey(k)||!validIdentity(e,k,kind)||!isObj(e.map)||!Array.isArray(e.map.modules))throw Error('Identidade, classificação ou módulos inválidos: '+k);
  const ids=new Set(), modules=e.map.modules.map(m=>{
   if(!isObj(m)||!safeKey(m.id)||['__modules','__json'].includes(m.id)||ids.has(m.id)||!isStr(m.name)||!Object.hasOwn(STATUS,m.status)||!Array.isArray(m.definitions))throw Error('Módulo inválido em '+k);ids.add(m.id);
   const di=new Set();const definitions=m.definitions.map(d=>{if(!isObj(d)||!safeKey(d.id)||di.has(d.id)||!isStr(d.title)||!isStr(d.text))throw Error('Definição inválida em '+k);di.add(d.id);return {id:d.id,title:d.title,text:d.text}});
   return {id:m.id,name:m.name,status:m.status,definitions};
  });clean[kind][k]={...identityFields(e),map:{modules}};
 }
 return clean;
}
function load(){try{const saved=localStorage.getItem(storageKey);if(!saved)return clone(initial);const local=validateMap(JSON.parse(saved));local.layouts={...clone(initial.layouts),...local.layouts};return local}catch{return clone(initial)}}
initial=await loadInitial();
let data=load(), selected={kind:'pages',id:'login'}, active='__modules', cardOpen=true, draft=null, current=null, toastTimer, memoryOnly=false, documentEditing=false;
function entries(){return kinds.flatMap(kind=>Object.entries(data[kind]).map(([id,e])=>({kind,id,e})))}
function ensureSelection(){if(!selected||!data[selected.kind]?.[selected.id]){const x=entries()[0];selected=x?{kind:x.kind,id:x.id}:null}}
function item(){return selected?data[selected.kind]?.[selected.id]:null}
function notify(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3500)}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(data));memoryOnly=false;return true}catch{memoryOnly=true;return false}}
function badge(s){const x=STATUS[s]||STATUS.todo;return `<span class="status status-${x.cls}">${x.label}</span>`}
function overall(mods){return mods.length&&mods.every(m=>m.status==='defined')?'defined':mods.some(m=>m.status!=='todo')?'analysis':'todo'}
function pathFor(e,kind){if(kind==='pages'){let [a,stage]=AJJourneys.paths(e.identity.id,e.classification)[0];return [kind,AJJourneys.areas[a],stage,e.identity.name]}let p=namespace(e);if(p[0]===kind)p=p.slice(1);return [kind,...p.slice(0,-1).map(v=>labelMap[v]||v),e.identity.name]}
function renderTree(){
 const q=fold($('search').value.trim()), old=new Set([...$('tree').querySelectorAll('details[open]')].map(x=>x.dataset.path)), fresh=!$('tree').children.length;
 function branch(name,path){return {name,path,folders:new Map(),leaves:[]}}
 const tree=branch('Data','root');
 for(const kind of kinds){const root=branch(kind,kind);tree.folders.set(kind,root);
  if(kind==='pages'&&!q)for(const a of AJJourneys.keys){let folder=branch(AJJourneys.areas[a],kind+'/'+AJJourneys.areas[a]);root.folders.set(folder.name,folder);}
  for(const [id,e] of Object.entries(data[kind])){const paths=kind==='pages'?AJJourneys.paths(id,e.classification).map(([a,stage])=>[kind,AJJourneys.areas[a],stage,e.identity.name]):[pathFor(e,kind)];if(q&&!fold([id,e.identity.name,kind,...namespace(e),e.classification?.profileRef,...paths.flat()].join(' ')).includes(q))continue;
   for(const path of paths){let b=root;for(const part of path.slice(1,-1)){if(!b.folders.has(part))b.folders.set(part,branch(part,b.path+'/'+part));b=b.folders.get(part)}b.leaves.push({id,e,kind});}
  }
  if(kind==='pages')for(const [name,b] of root.folders){let area=AJJourneys.keys.find(k=>AJJourneys.areas[k]===name);if(area)b.folders=new Map([...b.folders].sort(([a],[c])=>AJJourneys.stageList(area).indexOf(a)-AJJourneys.stageList(area).indexOf(c)));}

 }
 const unique=b=>new Set([...b.leaves.map(x=>x.kind+'/'+x.id),...[...b.folders.values()].flatMap(x=>[...unique(x)])]);const count=b=>unique(b).size;
 function includesSelected(b){return b.leaves.some(x=>selected?.kind===x.kind&&selected?.id===x.id)||[...b.folders.values()].some(includesSelected)}
 function draw(b){const n=count(b);if(!n&&q)return '';const expanded=!!q||old.has(b.path)||(fresh&&(b.path==='layouts'||b.path==='pages'||includesSelected(b)))||includesSelected(b);
  return `<li><details data-path="${esc(b.path)}" ${expanded?'open':''}><summary>${esc(b.name)} <span class="tree-count">${n}</span></summary><ul>${[...b.folders.values()].map(draw).join('')}${b.leaves.map(x=>`<li><button class="tree-file ${selected?.kind===x.kind&&selected?.id===x.id?'active':''}" data-kind="${x.kind}" data-id="${esc(x.id)}" title="${esc(x.id)}"><span class="tree-dot"></span><span>${esc(x.e.identity.name)}</span></button></li>`).join('')}</ul></details></li>`}
 $('tree').innerHTML='<ul style="margin:0;padding:0;border:0">'+[...tree.folders.values()].map(draw).join('')+'</ul>';
 if(!count(tree))$('tree').innerHTML='<p class="empty-note">Nenhum resultado.</p>';
 $('counts').textContent=`${Object.keys(data.layouts).length} layout(s) · ${Object.keys(data.components).length} componentes · ${Object.keys(data.pages).length} telas`;
}
function renderCard(){ensureSelection();const e=item();if(!e){$('breadcrumb').textContent='Data';$('panel').innerHTML='<p class="empty-note">Importe um catálogo para começar.</p>';return}
 const mods=e.map.modules, n=mods.reduce((v,m)=>v+m.definitions.length,0), done=mods.filter(m=>m.status==='defined').length;
 $('breadcrumb').textContent=['Data',...pathFor(e,selected.kind)].join(' / ');
 $('panel').innerHTML=`<article class="entity-card ${cardOpen?'open':''}"><div class="entity-head"><div class="entity-title-row"><div class="entity-icon">${selected.kind==='layouts'?'▤':selected.kind==='components'?'◇':'▣'}</div><div class="entity-copy"><h2>${esc(e.identity.name)}</h2><div class="key">${esc(e.identity.id)}${namespace(e).length?' · '+esc(namespace(e).join('.')):''}</div><div class="entity-meta"><span class="definition-count">${mods.length} módulo(s) · ${n} definição(ões) · ${done} módulo(s) definido(s)</span>${badge(overall(mods))}</div></div></div><button id="toggleCard" class="expand-btn" aria-label="Expandir ou recolher" aria-expanded="${cardOpen}">${cardOpen?'−':'+'}</button></div><div class="entity-body"><div class="entity-body-head"><h3>Definições existentes</h3><span>Abra um módulo para ler e editar suas definições.</span></div><div class="definition-grid">${mods.map(m=>`<button class="definition" data-edit="${esc(m.id)}"><div><h4>${esc(m.name)}</h4><p>${m.definitions.length} definição(ões)${m.definitions[0]?.text?' · '+esc(m.definitions[0].text.slice(0,180))+(m.definitions[0].text.length>180?'…':''):''}</p></div>${badge(m.status)}</button>`).join('')||'<p class="empty-note">Nenhum módulo registrado.</p>'}</div><div class="card-footer"><button class="secondary" id="openJson">{ } JSON do registro</button><button class="primary" id="openDefinitions">Abrir definições</button></div></div></article>`;
 $('toggleCard').onclick=()=>{cardOpen=!cardOpen;renderCard()};$('openDefinitions').onclick=()=>openEditor('__modules');$('openJson').onclick=()=>openEditor('__json');$('panel').querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>openEditor(b.dataset.edit));
}
function refresh(){ensureSelection();renderTree();renderCard()}
function newId(prefix,list){let k;do{k=prefix+'_'+Math.random().toString(36).slice(2,10)}while(list.some(x=>x.id===k));return k}
function openEditor(tab){if(!item())return;current={...selected};draft=clone(item());active=tab;documentEditing=false;$('definitionModal').classList.add('show');$('definitionModal').setAttribute('aria-hidden','false');renderEditor()}
function closeEditor(){if(!draft)return;if(JSON.stringify(draft)!==JSON.stringify(data[current.kind][current.id])&&!confirm('Fechar sem salvar as alterações deste editor?'))return;draft=null;current=null;$('definitionModal').classList.remove('show');$('definitionModal').setAttribute('aria-hidden','true');renderCard()}
function saveEditor(){if(!draft)return;data[current.kind][current.id]=clone(draft);const ok=persist();refresh();documentEditing=false;renderEditor();notify(ok?'Alterações salvas no mapa local.':'Alterações mantidas em memória. Exporte o JSON para guardar.');}
function renderHeader(){const e=draft;$('modalTitle').textContent=e.identity.name;$('modalRoute').textContent=[e.identity.id,namespace(e).join('.')].filter(Boolean).join(' · ');$('modalOverall').innerHTML=badge(overall(e.map.modules));}
function renderTabs(){const ms=draft.map.modules;$('tabs').innerHTML=[{id:'__modules',name:'Módulos'},...ms,{id:'__json',name:'{ } JSON'}].map(m=>`<button class="tab ${active===m.id?'active':''}" data-tab="${esc(m.id)}" aria-selected="${active===m.id}">${esc(m.name)}</button>`).join('')+'<button class="tab" data-action="addModule">＋ Módulo</button>'}
function field(label,val,attr,readonly=false){return `<div class="field"><label>${esc(label)}</label><input ${attr} value="${esc(val)}" ${readonly?'readonly':''}></div>`}
function jsonTree(v,label='root',open=false){if(v===null||typeof v!=='object'){let cls=v===null?'null':typeof v;return `<div class="json-leaf"><span class="json-key">${esc(label)}</span><span class="json-${cls}">${esc(JSON.stringify(v))}</span></div>`}const a=Object.entries(v);return `<details class="json-node" ${open?'open':''}><summary><span class="json-key">${esc(label)}</span> <span>${Array.isArray(v)?'[]':'{}'}</span><span class="json-meta">${a.length} ${Array.isArray(v)?'itens':'campos'}</span></summary><div class="json-children">${a.map(([k,x])=>jsonTree(x,k,false)).join('')}</div></details>`}
function renderEditor(){if(!draft)return;renderHeader();renderTabs();const root=$('sheetMain'),ms=draft.map.modules;
 if(active==='__modules'){
  root.innerHTML=`<section class="panel"><div class="module-editor-head"><div><h3>Estrutura de módulos</h3><p class="module-summary">A ordem das abas acompanha a ordem dos módulos. Não há módulos obrigatórios de navegação, Firebase ou dados.</p></div><button class="secondary" data-action="addModule">＋ Adicionar módulo</button></div><div class="module-list">${ms.map((m,i)=>`<div class="module-item"><div class="module-item-head"><div><div class="module-item-title">${esc(m.name)}</div><div class="muted">${esc(m.id)} · ${m.definitions.length} definição(ões)</div></div>${badge(m.status)}<div class="mini-actions"><button class="mini" data-tab="${esc(m.id)}" title="Abrir">→</button><button class="mini" data-action="upModule" data-id="${esc(m.id)}" ${i===0?'disabled':''} title="Subir">↑</button><button class="mini" data-action="downModule" data-id="${esc(m.id)}" ${i===ms.length-1?'disabled':''} title="Descer">↓</button><button class="mini danger" data-action="removeModule" data-id="${esc(m.id)}" title="Remover">×</button></div></div></div>`).join('')||'<p class="empty-note">Adicione um módulo para registrar definições.</p>'}</div></section>`;return;
 }
 if(active==='__json'){
  root.innerHTML=`<div class="json-toolbar"><div><h3>JSON próprio do registro</h3><span>identity + classification (quando existente no contrato) + map. Não contém structure, styles, data ou mocks do contrato.</span></div><button class="secondary" data-action="exportEntity">Exportar registro</button></div><div class="json-code">${jsonTree(draft,draft.identity.id,true)}</div>`;return;
 }
 const m=ms.find(x=>x.id===active);if(!m){active='__modules';return renderEditor()}
 const editing=documentEditing;
 const sectionText=d=>`<p class="document-text ${d.text.trim()?'':'empty'}">${esc(d.text.trim()?d.text:'Definição a desenvolver.')}</p>`;
 root.innerHTML=`<article class="document-page ${editing?'editing':''}"><div class="document-toolbar"><span class="document-kicker">Documento do módulo</span><div class="document-controls">${badge(m.status)}<button class="${editing?'primary':'secondary'}" data-action="${editing?'finishDocument':'editDocument'}">${editing?'Concluir edição':'Editar documento'}</button></div></div><header class="document-heading">${editing?`<input class="document-input document-title-input" aria-label="Nome do módulo" data-mfield="name" value="${esc(m.name)}"><div class="document-meta-edit"><label for="document-status">Status</label><select id="document-status" data-mfield="status">${Object.entries(STATUS).map(([k,v])=>`<option value="${k}" ${m.status===k?'selected':''}>${v.label}</option>`).join('')}</select><span>· ID: ${esc(m.id)}</span></div>`:`<h3>${esc(m.name)}</h3><p class="document-context">${esc(draft.identity.name)} · ${m.definitions.length} ${m.definitions.length===1?'seção':'seções'}</p>`}</header>${editing?'<p class="document-edit-note">Edite os títulos e os textos diretamente nas seções. Use as setas para reorganizá-las.</p>':''}<div class="document-sections">${m.definitions.map((d,i)=>`<section class="document-section">${editing?`<div class="document-section-head"><span class="document-number">${i+1}.</span><input class="document-input document-section-input" aria-label="Título da seção ${i+1}" data-dfield="title" data-id="${esc(d.id)}" value="${esc(d.title)}"><div class="mini-actions"><button class="mini" data-action="upDef" data-id="${esc(d.id)}" ${i===0?'disabled':''} title="Subir seção">↑</button><button class="mini" data-action="downDef" data-id="${esc(d.id)}" ${i===m.definitions.length-1?'disabled':''} title="Descer seção">↓</button><button class="mini danger" data-action="removeDef" data-id="${esc(d.id)}" title="Remover seção">×</button></div></div><textarea class="document-body-input" aria-label="Texto da seção ${i+1}" data-dfield="text" data-id="${esc(d.id)}" placeholder="Escreva a definição...">${esc(d.text)}</textarea>`:`<h4><span class="document-number">${i+1}.</span>${esc(d.title||'Seção sem título')}</h4>${sectionText(d)}`}</section>`).join('')||'<p class="document-empty">Este módulo ainda não possui seções. Edite o documento para registrar suas definições.</p>'}</div>${editing?'<button class="secondary document-add" data-action="addDefinition">＋ Adicionar seção</button>':''}</article>`;
 if(editing)root.querySelectorAll('.document-body-input').forEach(resizeDocumentText);

}
function resizeDocumentText(el){el.style.height="auto";el.style.height=Math.max(82,el.scrollHeight+2)+"px"}
function move(list,id,delta){const i=list.findIndex(x=>x.id===id),j=i+delta;if(i>=0&&j>=0&&j<list.length)[list[i],list[j]]=[list[j],list[i]]}
function download(value,name){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('JSON preparado para exportação.')}
function action(type,id){const ms=draft.map.modules,m=ms.find(x=>x.id===active);
 switch(type){case 'editDocument':documentEditing=true;break;case 'finishDocument':documentEditing=false;break;case 'addModule':{const n={id:newId('module',ms),name:'Novo módulo',status:'todo',definitions:[]};ms.push(n);active=n.id;documentEditing=true;break}
 case 'upModule':move(ms,id,-1);break;case 'downModule':move(ms,id,1);break;
 case 'removeModule':if(!confirm('Remover este módulo e suas definições?'))return;draft.map.modules=ms.filter(x=>x.id!==id);if(active===id)active='__modules';break;
 case 'addDefinition':if(!m)return;m.definitions.push({id:newId('def',m.definitions),title:'Nova definição',text:''});break;
 case 'upDef':move(m.definitions,id,-1);break;case 'downDef':move(m.definitions,id,1);break;
 case 'removeDef':if(!confirm('Remover esta definição?'))return;m.definitions=m.definitions.filter(x=>x.id!==id);break;
 case 'exportEntity':download({schema:data.schema,schemaVersion:data.schemaVersion,...Object.fromEntries(kinds.map(kind=>[kind,current.kind===kind?{[current.id]:draft}:{}]))},'mapa_'+current.id+'.json');return;
 default:return;}renderEditor();}
$('definitionModal').addEventListener('click',e=>{const tab=e.target.closest('[data-tab]'),btn=e.target.closest('[data-action]');if(tab){active=tab.dataset.tab;documentEditing=false;$('sheetMain').scrollTop=0;renderEditor()}else if(btn){action(btn.dataset.action,btn.dataset.id)}else if(e.target===$('definitionModal'))closeEditor()});
$('sheetMain').addEventListener('input',e=>{if(!draft)return;const m=draft.map.modules.find(x=>x.id===active);if(!m)return;const f=e.target.dataset.mfield,df=e.target.dataset.dfield;if(f==='name'||f==='status'){m[f]=e.target.value;renderTabs();renderHeader();if(f==='status'){renderEditor()}}else if(df==='title'||df==='text'){const d=m.definitions.find(x=>x.id===e.target.dataset.id);if(d)d[df]=e.target.value;if(df==='text'&&e.target.classList.contains('document-body-input'))resizeDocumentText(e.target)}});
$('closeModal').onclick=closeEditor;$('cancelModal').onclick=closeEditor;$('saveBtn').onclick=saveEditor;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&draft)closeEditor()});
$('tree').addEventListener('click',e=>{const b=e.target.closest('[data-kind][data-id]');if(!b)return;selected={kind:b.dataset.kind,id:b.dataset.id};cardOpen=true;refresh()});$('search').oninput=renderTree;
$('exportMap').onclick=()=>{if(loadError&&!entries().length){notify('Importe o mapa antes de exportar.');return;}download(data,'mapa_master.json');};$('importMap').onclick=()=>$('fileMap').click();$('importCatalog').onclick=()=>$('fileCatalog').click();
$('fileMap').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;const imported=validateMap(JSON.parse(await file.text()));if(!confirm('Importar o mapa e atualizar registros com os mesmos IDs? Registros não presentes no arquivo serão mantidos.'))return;for(const kind of kinds)data[kind]={...data[kind],...imported[kind]};persist();loadError=false;$('loadNotice').hidden=true;refresh();notify('Mapa importado. Definições dos registros importados foram restauradas.')}catch(err){notify('Importação recusada: '+err.message)}finally{e.target.value=''}};
function blankVisual(){return {modules:[{id:'visual',name:'Visual / UX',status:'todo',definitions:[{id:'structure',title:'Estrutura visual',text:''},{id:'content',title:'Conteúdo e composição',text:''},{id:'variants',title:'Estados e variações',text:''},{id:'responsive',title:'Responsividade e apresentação',text:''}]}]}}
$('fileCatalog').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;const raw=JSON.parse(await file.text());if(!isObj(raw)||raw.schema!=='advogadoja'||!kinds.every(kind=>isObj(raw[kind])))throw Error('Selecione o contrato_aplicacao.json do Projeto 14.');const rows=[];for(const kind of kinds)for(const [id,v] of Object.entries(raw[kind])){if(!safeKey(id)||!validIdentity(v,id,kind))throw Error('Identidade ou classificação inválida: '+id);rows.push({kind,id,v})}if(!confirm('Atualizar somente identity e classification? Definições existentes serão preservadas; novos registros começam a definir.'))return;let added=0;for(const {kind,id,v} of rows){const existing=data[kind][id];if(!existing)added++;data[kind][id]={...identityFields(v),map:existing?existing.map:blankVisual()}}persist();refresh();notify(`Catálogo atualizado: ${rows.length} registros, ${added} novos. Ausentes foram preservados.`)}catch(err){notify('Catálogo recusado: '+err.message)}finally{e.target.value=''}};
refresh();
if(loadError){const note=$('loadNotice');note.hidden=false;note.textContent=entries().length?'Não foi possível ler o JSON do projeto. Exibindo a cópia local salva no navegador. Para carregar o arquivo do projeto, use Importar mapa JSON e selecione dados/modulo_3/mapa_master.json.':'O navegador não conseguiu carregar o JSON automaticamente. Clique em Importar mapa JSON e selecione dados/modulo_3/mapa_master.json, ou abra o projeto por um servidor HTTP local.';}

})().catch(err=>{console.error(err);const n=document.getElementById('loadNotice');n.hidden=false;n.textContent='Não foi possível inicializar o mapa: '+err.message;});
